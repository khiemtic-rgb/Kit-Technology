import type { Locale } from '../i18n';
import type { InsightCategory } from '../content.config';
import type { IconName } from './icons';

/**
 * Topic groups on /vi/blog/. They only filter the list on the page: post addresses stay
 * /vi/blog/<category>/<slug>/. A group with no post is not shown.
 */
export type InsightGroupId = 'dx' | 'tech' | 'project' | 'health' | 'products' | 'news';

type InsightGroup = {
  id: InsightGroupId;
  label: { vi: string; en: string };
  icon: IconName;
  categories?: InsightCategory[];
  tag?: string;
  /** Show the button only from this many posts (company news must be real, dated, approved). */
  minPosts?: number;
};

export const INSIGHT_GROUPS: InsightGroup[] = [
  { id: 'dx', label: { vi: 'Chuyển đổi số', en: 'Digital transformation' }, icon: 'monitor', categories: ['digital-transformation', 'business'] },
  { id: 'tech', label: { vi: 'Công nghệ và AI', en: 'Technology and AI' }, icon: 'ai', categories: ['ai', 'technology', 'engineering'] },
  { id: 'project', label: { vi: 'Dự án CNTT', en: 'IT projects' }, icon: 'document', tag: 'du-an-cntt' },
  { id: 'health', label: { vi: 'Y tế, nhà thuốc', en: 'Healthcare, pharmacy' }, icon: 'pharmacy', categories: ['healthcare'] },
  { id: 'products', label: { vi: 'Sản phẩm KIT', en: 'KIT products' }, icon: 'container', categories: ['products', 'solutions', 'faq'] },
  { id: 'news', label: { vi: 'Tin KIT', en: 'KIT news' }, icon: 'enterprise', categories: ['company-news'], minPosts: 3 },
];

export function insightGroupsOf(entry: { data: { category: InsightCategory; tags: string[] } }): InsightGroupId[] {
  return INSIGHT_GROUPS.filter(
    (g) => g.categories?.includes(entry.data.category) || (g.tag && entry.data.tags.includes(g.tag)),
  ).map((g) => g.id);
}

export function insightsHubContent(locale: Locale) {
  const vi = locale === 'vi';
  return {
    seo: vi
      ? {
          title: 'Kiến thức CNTT cho cơ quan, doanh nghiệp',
          description:
            'Hướng dẫn về số hóa hồ sơ, phần mềm, dự án CNTT, sao lưu dữ liệu và chuyển đổi số cho cơ quan, bệnh viện, doanh nghiệp tại Thái Nguyên.',
        }
      : {
          title: 'IT insights for organisations and businesses',
          description: 'Short guides on digitising records, software, IT projects and running IT systems.',
        },
    hero: {
      title: vi ? 'Kiến thức công nghệ cho cơ quan và doanh nghiệp' : 'Technology insights for organisations and businesses',
      lead: vi
        ? 'Hướng dẫn ngắn, dễ làm theo về số hóa hồ sơ, phần mềm, dự án CNTT và vận hành hệ thống.'
        : 'Short, practical guides on digitising records, software, IT projects and running IT systems.',
    },
    filterLabel: vi ? 'Chuyên mục' : 'Topics',
    all: vi ? 'Tất cả' : 'All',
    readMore: vi ? 'Đọc tiếp' : 'Read more',
    more: vi ? 'Xem thêm bài' : 'Show more',
    count: vi ? 'Đang hiện {shown} / {total} bài' : 'Showing {shown} of {total}',
    empty: vi ? 'Chưa có bài viết.' : 'No articles yet.',
  };
}

const CATEGORY_LABELS: Record<InsightCategory, { vi: string; en: string; icon: IconName }> = {
  ai: { vi: 'AI', en: 'AI', icon: 'ai' },
  healthcare: { vi: 'Nhà thuốc', en: 'Pharmacy', icon: 'pharmacy' },
  'digital-transformation': { vi: 'Chuyển đổi số', en: 'Digital transformation', icon: 'monitor' },
  engineering: { vi: 'Kỹ thuật', en: 'Engineering', icon: 'code' },
  'company-news': { vi: 'Công ty', en: 'Company', icon: 'enterprise' },
  business: { vi: 'Kinh doanh', en: 'Business', icon: 'analytics' },
  technology: { vi: 'Công nghệ', en: 'Technology', icon: 'cloud' },
  solutions: { vi: 'Giải pháp', en: 'Solutions', icon: 'puzzle' },
  products: { vi: 'Sản phẩm', en: 'Products', icon: 'container' },
  faq: { vi: 'Câu hỏi thường gặp', en: 'FAQ', icon: 'assistant' },
};

export function insightCategoryMeta(category: InsightCategory, locale: Locale) {
  const row = CATEGORY_LABELS[category];
  return {
    label: locale === 'vi' ? row.vi : row.en,
    icon: row.icon,
  };
}

export function formatInsightShortDate(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
