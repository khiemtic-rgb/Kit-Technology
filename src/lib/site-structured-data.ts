import type { Locale } from '../i18n';
import { absoluteUrl, LOGO_PATH, SITE_NAME, SITE_URL } from './site';
import vi from '../i18n/vi.json';
import { company } from './company';

/** Khu vực KIT nhận làm và khảo sát tận nơi (đã xác nhận 16/12/2026): toàn tỉnh Thái Nguyên. */
export const AREA_SERVED_THAI_NGUYEN = {
  '@type': 'AdministrativeArea',
  name: 'Tỉnh Thái Nguyên',
  address: { '@type': 'PostalAddress', addressRegion: 'Thái Nguyên', addressCountry: 'VN' },
};

/** Văn phòng KIT. Trang dịch vụ trỏ tới đây qua provider @id. */
export function buildLocalBusinessStructuredData() {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    legalName: company.legalName,
    taxID: company.taxCode,
    url: absoluteUrl('/vi/'),
    image: absoluteUrl('/images/logo-kit-header.png'),
    telephone: '+84984660399',
    email: vi.contact.emailAddress,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'KĐT Hồ Xương Rồng, phường Phan Đình Phùng',
      addressLocality: 'Thái Nguyên',
      addressRegion: 'Thái Nguyên',
      addressCountry: 'VN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 21.5831444, longitude: 105.844119 },
    areaServed: AREA_SERVED_THAI_NGUYEN,
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  };
}

export function buildOrganizationStructuredData() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: company.legalName,
    url: SITE_URL,
    ...(company.foundedYear ? { foundingDate: String(company.foundedYear) } : {}),
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(LOGO_PATH),
    },
    sameAs: ['https://novixa.vn'],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+84-984-660-399',
        contactType: 'customer service',
        areaServed: 'VN',
        availableLanguage: ['Vietnamese', 'English'],
        email: 'contact@kittech.vn',
      },
    ],
  };
}

export function buildWebSiteStructuredData(locale: Locale = 'vi') {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: locale === 'vi' ? 'vi-VN' : 'en-US',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function buildSiteGraphStructuredData(locale: Locale = 'vi'): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [buildOrganizationStructuredData(), buildLocalBusinessStructuredData(), buildWebSiteStructuredData(locale)],
  };
}
