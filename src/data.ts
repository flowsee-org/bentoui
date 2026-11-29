import type { BentoItem, Pattern } from './components/Bento'

export type Locale = 'fa' | 'en'
type DemoKey = 'dashboard' | 'identity' | 'thinking' | 'systems' | 'analytics'

const asset = (name: string) => `${import.meta.env.BASE_URL}bento/${name}.png`

const baseItems: Record<Locale, Record<DemoKey, Omit<BentoItem, 'placement' | 'tall' | 'eager'>>> = {
  fa: {
    dashboard: {
      id: 'dashboard',
      kind: 'project',
      coverSrc: asset('dashboard'),
      coverAlt: 'نمایی از داشبورد فضای کار تیمی',
      title: 'فضای کار برای تیم‌های فردا',
      category: 'طراحی محصول / SaaS',
      meta: '۱۴۰۵',
      href: '/work/team-workspace',
    },
    identity: {
      id: 'identity',
      kind: 'project',
      coverSrc: asset('identity'),
      coverAlt: 'هویت بصری برند',
      title: 'هویتی برای یک شروع تازه',
      category: 'هویت بصری / برندینگ',
      meta: '۱۴۰۵',
      summary: 'از مسئله تا تجربه‌ای روشن؛ طراحی یک محصول برای تیم‌های در حال رشد.',
      href: '/work/fresh-identity',
    },
    thinking: {
      id: 'thinking',
      kind: 'article',
      coverSrc: asset('thinking'),
      coverAlt: 'تفکر طراحی و تجربه کاربری',
      title: 'طراحی بهتر، با تصمیم‌های کمتر',
      category: 'بلاگ / تجربه کاربری',
      meta: '۵ دقیقه مطالعه',
      summary: 'چطور با حذف پیچیدگی‌ها، مسیر کاربر را کوتاه‌تر و تجربه را روشن‌تر کنیم؟',
      href: '/blog/fewer-decisions',
    },
    systems: {
      id: 'systems',
      kind: 'article',
      coverSrc: asset('systems'),
      coverAlt: 'سیستم طراحی ماژولار',
      title: 'یک سیستم، هزار امکان',
      category: 'بلاگ / دیزاین سیستم',
      meta: '۸ دقیقه مطالعه',
      href: '/blog/design-systems',
    },
    analytics: {
      id: 'analytics',
      kind: 'project',
      coverSrc: asset('dashboard'),
      coverAlt: 'داشبورد تحلیل داده',
      title: 'داده‌ها، روشن‌تر از همیشه',
      category: 'داشبورد / تجربه کاربری',
      meta: '۱۴۰۴',
      href: '/work/analytics',
    },
  },
  en: {
    dashboard: {
      id: 'dashboard',
      kind: 'project',
      coverSrc: asset('dashboard'),
      coverAlt: 'Team workspace dashboard preview',
      title: 'A Workspace Built for Tomorrow’s Teams',
      category: 'Product Design / SaaS',
      meta: '2026',
      href: '/work/team-workspace',
    },
    identity: {
      id: 'identity',
      kind: 'project',
      coverSrc: asset('identity'),
      coverAlt: 'Brand visual identity',
      title: 'An Identity for a Fresh Start',
      category: 'Visual Identity / Branding',
      meta: '2026',
      summary: 'From problem framing to a clear experience; crafting a product for growing teams.',
      href: '/work/fresh-identity',
    },
    thinking: {
      id: 'thinking',
      kind: 'article',
      coverSrc: asset('thinking'),
      coverAlt: 'UX design thinking',
      title: 'Better Design with Fewer Decisions',
      category: 'Blog / UX Design',
      meta: '5 min read',
      summary: 'How removing unnecessary complexity shortens user flows and sharpens clarity.',
      href: '/blog/fewer-decisions',
    },
    systems: {
      id: 'systems',
      kind: 'article',
      coverSrc: asset('systems'),
      coverAlt: 'Modular design system',
      title: 'One System, A Thousand Possibilities',
      category: 'Blog / Design Systems',
      meta: '8 min read',
      href: '/blog/design-systems',
    },
    analytics: {
      id: 'analytics',
      kind: 'project',
      coverSrc: asset('dashboard'),
      coverAlt: 'Analytics dashboard',
      title: 'Data, Clearer Than Ever',
      category: 'Dashboard / UX',
      meta: '2025',
      href: '/work/analytics',
    },
  },
}

const orders: Record<Pattern, DemoKey[]> = {
  showcase: ['dashboard', 'identity', 'thinking', 'systems'],
  editorial: ['thinking', 'systems', 'dashboard', 'identity'],
  mixed: ['dashboard', 'thinking', 'identity', 'systems', 'analytics'],
}

const layouts: Record<Pattern, Partial<Record<DemoKey, string>>> = {
  showcase: {
    dashboard: 'md:col-start-2 md:row-start-1 lg:col-span-2 lg:row-start-1',
    identity: 'md:col-start-1 md:row-start-2 lg:row-span-2 lg:row-start-1',
    thinking: 'md:col-start-1 md:row-start-1 lg:col-start-3 lg:row-start-2',
    systems: 'md:col-start-2 md:row-start-2 lg:col-start-2 lg:row-start-2',
  },
  editorial: {
    thinking: 'md:col-start-2 md:row-start-1 lg:col-start-3 lg:row-span-2',
    systems: 'md:col-start-1 md:row-start-1 lg:col-span-2 lg:row-start-1',
    dashboard: 'md:col-start-2 md:row-start-2 lg:col-start-2 lg:row-start-2',
    identity: 'md:col-start-1 md:row-start-2 lg:col-start-1 lg:row-start-2',
  },
  mixed: {
    dashboard: 'md:col-start-2 md:row-start-1 lg:col-span-2',
    thinking: 'md:col-start-1 md:row-start-1',
    identity: 'md:col-start-1 md:row-start-2 lg:col-start-2',
    systems: 'md:col-start-2 md:row-start-2 lg:col-start-3',
    analytics: 'md:col-span-2 md:row-start-3 lg:col-span-1 lg:col-start-1 lg:row-start-2',
  },
}

const fourColumns: Partial<Record<DemoKey, string>> = {
  dashboard: 'md:col-start-2 md:row-start-1 lg:col-start-3 lg:col-span-2',
  identity: 'md:col-start-1 md:row-start-2 lg:col-span-2 lg:row-span-2 lg:row-start-1',
  thinking: 'md:col-start-1 md:row-start-1 lg:col-start-4 lg:row-start-2',
  systems: 'md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-start-2',
}

const sectionCopy: Record<
  Locale,
  {
    eyebrow: string
    subtitle: string
    allLabel: string
    projectActionLabel: string
    articleActionLabel: string
    titles: Record<Pattern, string>
  }
> = {
  fa: {
    eyebrow: 'منتخب کارها و نوشته‌ها',
    subtitle: 'روایت پروژه‌ها، تجربه‌ها و ایده‌هایی که به محصول تبدیل می‌شوند.',
    allLabel: 'مشاهده همهٔ کارها و نوشته‌ها',
    projectActionLabel: 'مشاهده کیس‌استادی',
    articleActionLabel: 'خواندن یادداشت',
    titles: {
      showcase: 'از ایده تا تجربه',
      editorial: 'فکرها، پشت کارها',
      mixed: 'کار می‌کنیم، یاد می‌گیریم',
    },
  },
  en: {
    eyebrow: 'Selected Work & Writing',
    subtitle: 'Stories of projects, experiments, and ideas turned into products.',
    allLabel: 'View all work & writing',
    projectActionLabel: 'View case study',
    articleActionLabel: 'Read article',
    titles: {
      showcase: 'From Idea to Experience',
      editorial: 'Ideas Behind the Work',
      mixed: 'We Build, We Learn',
    },
  },
}

export function getDemoSectionProps(pattern: Pattern, columns: 3 | 4, locale: Locale) {
  const positions = columns === 4 ? fourColumns : layouts[pattern]
  const items: BentoItem[] = orders[pattern].map((key) => ({
    ...baseItems[locale][key],
    placement: positions[key],
    tall: (pattern === 'showcase' && key === 'identity') || (pattern === 'editorial' && key === 'thinking'),
    eager: key === 'dashboard',
  }))
  const copy = sectionCopy[locale]

  return {
    items,
    pattern,
    columns,
    eyebrow: copy.eyebrow,
    title: copy.titles[pattern],
    subtitle: copy.subtitle,
    allLabel: copy.allLabel,
    projectActionLabel: copy.projectActionLabel,
    articleActionLabel: copy.articleActionLabel,
  }
}
