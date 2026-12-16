import type { Locale } from '../i18n';

/**
 * Version of the consent wording + privacy policy shown next to every form.
 * Bump it (and keep the old text in git history) whenever the consent sentence
 * or the privacy policy changes. It is sent with every submission as
 * `consent_version`, together with `consent_at` (ISO time of submit).
 */
export const CONSENT_VERSION = 'consent-v1-2026-12-16';

/** Effective date printed on the policy page. */
export const PRIVACY_POLICY_DATE = '16/12/2026';

/**
 * While true, the policy page shows a "draft" notice and is noindex.
 * Set to false only after KIT has filled every [KIT xác nhận] placeholder.
 */
export const PRIVACY_POLICY_DRAFT = true;

export function privacyPath(locale: Locale): string {
  return locale === 'vi' ? '/vi/chinh-sach-bao-mat-du-lieu/' : '/en/privacy-policy/';
}
