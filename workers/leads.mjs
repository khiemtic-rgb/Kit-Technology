/**
 * Contact / demo form handler (replaces formsubmit.co).
 *
 * POST /api/lien-he/  →  validate  →  save to D1 (LEADS_DB)  →  303 back to the page.
 * The notification email is sent after the row is saved (ctx.waitUntil), through
 * Cloudflare Email Routing (send_email binding LEAD_EMAIL) to the Worker secret LEAD_TO.
 * If the email fails the request is still saved with email_status = 'failed';
 * the daily cron retries up to MAX_EMAIL_ATTEMPTS times.
 * Rows older than 24 months are deleted by the same cron (privacy policy, section 6).
 */

export const LEAD_PATH = '/api/lien-he/';

const MAX_BODY_BYTES = 20_000;
const MAX_EMAIL_ATTEMPTS = 5;
const RATE_WINDOW_MINUTES = 10;
const RATE_MAX_PER_WINDOW = 5;
const FROM_ADDRESS = 'website@kittech.vn';
const ALLOWED_HOSTS = new Set(['kittech.vn', 'www.kittech.vn']);

const LIMITS = {
  name: 120,
  phone: 20,
  email: 160,
  message: 4000,
  consent_version: 64,
  consent_at: 40,
  page: 200,
  org: 160,
  service_group: 80,
  budget: 60,
  province: 60,
  attachment_url: 500,
};

/** Form types: the old contact/demo forms and the request types on /vi/yeu-cau/ (requestTypes in src/lib/services.ts). */
export const FORM_TYPES = {
  contact: 'Liên hệ',
  demo: 'Đăng ký demo',
  'tu-van': 'Yêu cầu tư vấn',
  'bao-gia': 'Yêu cầu báo giá',
  'khao-sat': 'Đăng ký khảo sát CNTT',
  'du-an': 'Yêu cầu dự án',
  'ho-so-nang-luc': 'Yêu cầu hồ sơ năng lực',
  'hop-tac': 'Đăng ký hợp tác',
  // Chỉ workers/dat-hang.mjs tạo loại này; form liên hệ gửi lên 'dat-hang' bị đổi thành 'contact'.
  'dat-hang': 'Đơn đặt hàng',
};

/** Types whose form marks "Tên đơn vị" as required. */
const ORG_REQUIRED = new Set(['bao-gia', 'khao-sat', 'du-an', 'ho-so-nang-luc', 'hop-tac']);

export function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
}

function safePage(raw) {
  const page = clean(raw, LIMITS.page);
  if (/^\/(vi|en)\/[a-z0-9\-/]*$/i.test(page)) return page.endsWith('/') ? page : `${page}/`;
  return '/vi/lien-he/';
}

function backTo(origin, page, query) {
  return Response.redirect(`${origin}${page}?${query}#contact-form`, 303);
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Same-site check: the form must be posted from a kittech.vn page (or the same host in local dev). */
export function sameSite(request, url) {
  const origin = request.headers.get('origin');
  if (!origin) return true; // some privacy browsers drop Origin on same-site POST
  try {
    const host = new URL(origin).hostname;
    return host === url.hostname || ALLOWED_HOSTS.has(host);
  } catch {
    return false;
  }
}

export function validateLead(fields) {
  const formType =
    Object.hasOwn(FORM_TYPES, fields.form_type) && fields.form_type !== 'dat-hang' ? fields.form_type : 'contact';
  const details = {
    org: clean(fields.org, LIMITS.org),
    service_group: clean(fields.service_group, LIMITS.service_group),
    budget: clean(fields.budget, LIMITS.budget),
    province: clean(fields.province, LIMITS.province),
    attachment_url: clean(fields.attachment_url, LIMITS.attachment_url),
  };
  const lead = {
    form_type: formType,
    name: clean(fields.name, LIMITS.name),
    phone: clean(fields.phone, LIMITS.phone),
    email: clean(fields.email, LIMITS.email),
    message: clean(fields.message, LIMITS.message),
    consent: fields.consent === 'yes',
    consent_version: clean(fields.consent_version, LIMITS.consent_version),
    consent_at: clean(fields.consent_at, LIMITS.consent_at),
    page: safePage(fields.page),
  };
  const errors = [];
  if (ORG_REQUIRED.has(formType) && !details.org) errors.push('org');
  if (details.attachment_url && !/^https?:\/\/\S+$/i.test(details.attachment_url)) errors.push('attachment_url');
  // Extra request fields are stored with the message (same D1 columns, no schema change).
  const extra = [
    details.org && `Đơn vị: ${details.org}`,
    details.service_group && `Nhóm nhu cầu: ${details.service_group}`,
    details.budget && `Ngân sách dự kiến: ${details.budget}`,
    details.province && `Tỉnh/thành: ${details.province}`,
    details.attachment_url && `Tài liệu đính kèm: ${details.attachment_url}`,
  ].filter(Boolean);
  if (extra.length && lead.message) {
    lead.message = `${extra.join('\n')}\n\n${lead.message}`.slice(0, LIMITS.message + 1000);
  }
  if (!lead.consent) errors.push('consent');
  if (!lead.consent_version) errors.push('consent_version');
  if (!lead.name) errors.push('name');
  if (!/^[0-9+().\s-]{8,20}$/.test(lead.phone)) errors.push('phone');
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.push('email');
  if (!lead.message) errors.push('message');
  return { lead, errors };
}

/** Băm địa chỉ mạng để giới hạn số lần gửi; không lưu địa chỉ thật. */
export async function clientHash(request) {
  const ip = request.headers.get('cf-connecting-ip') || '';
  return ip ? (await sha256Hex(`kittech-leads:${ip}`)).slice(0, 32) : '';
}

export async function tooMany(env, ipHash) {
  if (!ipHash) return false;
  const recent = await env.LEADS_DB.prepare(
    `SELECT COUNT(*) AS n FROM lead WHERE ip_hash = ?1 AND created_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ?2)`,
  )
    .bind(ipHash, `-${RATE_WINDOW_MINUTES} minutes`)
    .first();
  return Number(recent?.n || 0) >= RATE_MAX_PER_WINDOW;
}

export async function insertLead(env, lead, ipHash, request) {
  await env.LEADS_DB.prepare(
    `INSERT INTO lead (id, created_at, form_type, name, phone, email, message, page,
       consent_version, consent_at, ip_hash, user_agent, email_status, email_attempts)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, 'pending', 0)`,
  )
    .bind(
      lead.id,
      lead.created_at,
      lead.form_type,
      lead.name,
      lead.phone,
      lead.email || null,
      lead.message,
      lead.page,
      lead.consent_version,
      lead.consent_at || lead.created_at,
      ipHash || null,
      clean(request.headers.get('user-agent'), 200) || null,
    )
    .run();
}

export async function handleLeadPost(request, env, ctx) {
  const url = new URL(request.url);
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
  }

  let fields;
  try {
    const length = Number(request.headers.get('content-length') || 0);
    if (length > MAX_BODY_BYTES) throw new Error('too_large');
    const form = await request.formData();
    fields = Object.fromEntries([...form.entries()].map(([k, v]) => [k, typeof v === 'string' ? v : '']));
  } catch {
    return backTo(url.origin, '/vi/lien-he/', 'error=1');
  }

  const page = safePage(fields.page);

  // Honeypot: bots fill the hidden field. Pretend success, store nothing.
  if (clean(fields.website, 200)) return backTo(url.origin, page, 'sent=1');

  if (!sameSite(request, url)) return backTo(url.origin, page, 'error=1');

  const { lead, errors } = validateLead(fields);
  if (errors.length) return backTo(url.origin, page, 'error=1');

  if (!env.LEADS_DB) {
    console.error('[leads] LEADS_DB binding missing — request not saved');
    return backTo(url.origin, page, 'error=1');
  }

  try {
    const ipHash = await clientHash(request);
    if (await tooMany(env, ipHash)) return backTo(url.origin, page, 'error=rate');

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    await insertLead(env, { ...lead, id, created_at: createdAt }, ipHash, request);

    ctx.waitUntil(sendLeadEmail(env, { id, created_at: createdAt, ...lead }));
    return backTo(url.origin, page, 'sent=1');
  } catch (err) {
    console.error('[leads] save failed', err instanceof Error ? err.message : String(err));
    return backTo(url.origin, page, 'error=1');
  }
}

/** RFC 2047 encoded-word for UTF-8 headers. */
function encodeHeader(text) {
  return `=?UTF-8?B?${toBase64(text)}?=`;
}

function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function wrap76(b64) {
  return b64.replace(/.{1,76}/g, '$&\r\n').trimEnd();
}

export function buildLeadMime(lead, to) {
  const kind = FORM_TYPES[lead.form_type] || 'Liên hệ';
  const subject = `[kittech.vn] ${kind}: ${lead.name}`;
  const body = [
    `${kind} mới từ kittech.vn`,
    '',
    `Họ tên: ${lead.name}`,
    `Điện thoại: ${lead.phone}`,
    `Email: ${lead.email || '(không có)'}`,
    `Trang: https://kittech.vn${lead.page}`,
    `Thời gian (UTC): ${lead.created_at}`,
    '',
    'Nội dung:',
    lead.message,
    '',
    `Đồng ý xử lý dữ liệu: có — phiên bản ${lead.consent_version}, lúc ${lead.consent_at || lead.created_at}`,
    `Mã yêu cầu: ${lead.id}`,
  ].join('\r\n');
  const replyTo = lead.email && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(lead.email) ? lead.email : '';
  const headers = [
    `From: ${encodeHeader('Website KIT Technology')} <${FROM_ADDRESS}>`,
    `To: <${to}>`,
    ...(replyTo ? [`Reply-To: <${replyTo}>`] : []),
    `Subject: ${encodeHeader(subject)}`,
    `Message-ID: <${lead.id}@kittech.vn>`,
    `Date: ${new Date().toUTCString()}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
  ];
  return `${headers.join('\r\n')}\r\n\r\n${wrap76(toBase64(body))}\r\n`;
}

async function markEmail(env, id, status, error) {
  await env.LEADS_DB.prepare(
    `UPDATE lead SET email_status = ?2, email_attempts = email_attempts + 1,
       email_last_error = ?3, email_updated_at = ?4 WHERE id = ?1`,
  )
    .bind(id, status, error ? String(error).slice(0, 300) : null, new Date().toISOString())
    .run();
}

export async function sendLeadEmail(env, lead) {
  const to = (env.LEAD_TO || '').trim();
  try {
    if (!env.LEAD_EMAIL || !to) throw new Error('LEAD_EMAIL binding or LEAD_TO secret missing');
    const { EmailMessage } = await import('cloudflare:email');
    const message = new EmailMessage(FROM_ADDRESS, to, buildLeadMime(lead, to));
    await env.LEAD_EMAIL.send(message);
    await markEmail(env, lead.id, 'sent', null);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[leads] email failed', lead.id, msg);
    try {
      await markEmail(env, lead.id, 'failed', msg);
    } catch (e) {
      console.error('[leads] could not record email failure', e instanceof Error ? e.message : String(e));
    }
  }
}

/** Cron: retry unsent notifications, then delete rows past the 24-month retention. */
export async function leadsMaintenance(env) {
  if (!env.LEADS_DB) return;
  const { results } = await env.LEADS_DB.prepare(
    `SELECT * FROM lead WHERE email_status IN ('pending', 'failed') AND email_attempts < ?1
       AND created_at < strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-5 minutes')
     ORDER BY created_at LIMIT 20`,
  )
    .bind(MAX_EMAIL_ATTEMPTS)
    .all();
  for (const row of results || []) await sendLeadEmail(env, row);

  await env.LEADS_DB.prepare(
    `DELETE FROM lead WHERE created_at < strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-24 months')`,
  ).run();
}
