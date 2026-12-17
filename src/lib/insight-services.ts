import type { InsightEntry } from './insights';
import { getService, type ServiceGroup } from './services';

/**
 * Which service page a blog post links to ("Dịch vụ liên quan" under the article).
 * Front matter `service: <slug>` wins. Then, on the title and slug: the specific rules, then
 * "AI" in the title, then the general rules, then the category default. Posts about KIT
 * products, company news and unlisted pages (legal texts) get no service link. A hidden
 * service is never linked.
 */

const NO_SERVICE_CATEGORIES = new Set(['products', 'solutions', 'faq', 'company-news']);

/** Checked in order on the title and slug without accents. */
const SPECIFIC_RULES: { slug: string; re: RegExp }[] = [
  { slug: 'tu-van-lap-du-an-cntt', re: /lap du an|du an cntt|nghien cuu kha thi|chu truong dau tu|thiet ke co so/ },
  { slug: 'tu-van-giam-sat-du-an-cntt', re: /giam sat du an|tu van giam sat/ },
  { slug: 'tu-van-kiem-thu-phan-mem', re: /kiem thu|\btesting\b/ },
  { slug: 'so-hoa-du-lieu', re: /so hoa|ho so dien tu|luu tru tai lieu|\bocr\b/ },
  { slug: 'cloud-may-chu', re: /sao luu|backup|\bcloud\b|may chu|\bserver\b|hosting|dam may/ },
  { slug: 'bao-tri-ho-tro-ky-thuat', re: /bao tri|ho tro ky thuat|go live|sau ban giao|sau trien khai/ },
  { slug: 'website-thuong-mai-dien-tu', re: /website|\bseo\b|thuong mai dien tu|ban hang online|landing page|trang web/ },
  { slug: 'truyen-thong-noi-dung-so', re: /noi dung|content|truyen thong|fanpage|marketing|thuong hieu/ },
  { slug: 'dao-tao-chuyen-giao', re: /dao tao|chuyen giao/ },
  { slug: 'ai-tu-dong-hoa', re: /tri tue nhan tao|chatbot|\bagent\b|\brag\b|\bllm\b|tu dong hoa|automation/ },
];

const GENERAL_RULES: { slug: string; re: RegExp }[] = [
  { slug: 'phan-mem-ung-dung', re: /phan mem|\berp\b|\bcrm\b|\bapi\b|tich hop|quan ly|\bsaas\b/ },
  { slug: 'tu-van-chuyen-doi-so', re: /chuyen doi so|digital transformation/ },
];

const CATEGORY_DEFAULT: Record<string, string> = {
  ai: 'ai-tu-dong-hoa',
  'digital-transformation': 'tu-van-chuyen-doi-so',
  business: 'tu-van-chuyen-doi-so',
  technology: 'phan-mem-ung-dung',
  engineering: 'phan-mem-ung-dung',
  healthcare: 'phan-mem-ung-dung',
};

function plain(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ');
}

export function insightServiceSlug(entry: InsightEntry): string | undefined {
  const own = (entry.data as { service?: string }).service;
  if (own) return own;
  if (entry.data.listed === false || NO_SERVICE_CATEGORIES.has(entry.data.category)) return undefined;
  if (entry.data.tags.includes('du-an-cntt')) return 'tu-van-lap-du-an-cntt';
  const slug = entry.id.split('/').pop() ?? '';
  const text = ` ${plain(`${entry.data.title} ${slug}`)} `;
  const specific = SPECIFIC_RULES.find((r) => r.re.test(text));
  if (specific) return specific.slug;
  // "AI" only in capitals: the Vietnamese word "ai" (who) must not match.
  if (/\bAI\b/.test(entry.data.title) || entry.data.category === 'ai') return 'ai-tu-dong-hoa';
  return GENERAL_RULES.find((r) => r.re.test(text))?.slug ?? CATEGORY_DEFAULT[entry.data.category];
}

export function insightService(entry: InsightEntry): ServiceGroup | undefined {
  const slug = insightServiceSlug(entry);
  const service = slug ? getService(slug) : undefined;
  return service?.status === 'live' ? service : undefined;
}
