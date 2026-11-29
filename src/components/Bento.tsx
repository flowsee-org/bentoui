import { type MouseEvent, type ReactNode, useId } from 'react'

export type Pattern = 'showcase' | 'editorial' | 'mixed'

export interface BentoItem {
  id: string
  kind?: 'project' | 'article'
  coverSrc: string
  coverAlt?: string
  title: string
  category: string
  meta: string
  summary?: string
  actionLabel?: string
  href: string
  placement?: string
  tall?: boolean
  eager?: boolean
}

export function BentoArrow() {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-accent dark:bg-orange-950/60 dark:text-orange-300"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="block ltr:-scale-x-100"
      >
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </svg>
    </span>
  )
}

export interface BentoMediaProps {
  src: string
  alt?: string
  eager?: boolean
  className?: string
}

export function BentoMedia({ src, alt = '', eager = false, className = '' }: BentoMediaProps) {
  return (
    <div className={`relative min-h-[120px] flex-1 overflow-hidden rounded-2xl ${className}`}>
      <img
        src={src}
        alt={alt}
        width="744"
        height="440"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  )
}

export interface BentoContentProps {
  meta: string
  category: string
  title: string
  summary?: string
  action: string
  tall?: boolean
  titleId?: string
}

export function BentoContent({
  meta,
  category,
  title,
  summary,
  action,
  tall = false,
  titleId,
}: BentoContentProps) {
  return (
    <div className="flex shrink-0 flex-col gap-2 px-2">
      <div className="flex min-h-[22px] flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs leading-5">
        <span className="text-muted dark:text-neutral-400">
          <bdi>{meta}</bdi>
        </span>
        <span className="text-accent dark:text-orange-300">
          <bdi>{category}</bdi>
        </span>
      </div>
      <h3 id={titleId} className="wrap-break-word text-2xl font-bold leading-9">
        <bdi>{title}</bdi>
      </h3>
      {tall && summary && (
        <p className="hidden text-sm leading-[22px] text-muted dark:text-neutral-400 lg:block">
          <bdi>{summary}</bdi>
        </p>
      )}
      <div className="flex min-h-10 items-center justify-between gap-4">
        <span className="text-xs leading-5">{action}</span>
        <BentoArrow />
      </div>
    </div>
  )
}

export interface BentoCardProps {
  id?: string
  href: string
  placement?: string
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void
  className?: string
  children: ReactNode
}

export function BentoCard({
  id,
  href,
  placement = '',
  onClick,
  className = '',
  children,
}: BentoCardProps) {
  return (
    <article data-card={id} className={`min-w-0 ${placement} ${className}`}>
      <a
        href={href}
        onClick={onClick}
        className="group flex h-full min-h-[360px] flex-col gap-4 rounded-3xl border border-line bg-white p-3 pb-5 text-start text-ink transition-[border-color,box-shadow] duration-200 hover:border-accent hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-orange-400 dark:focus-visible:outline-orange-300 motion-reduce:transition-none"
      >
        {children}
      </a>
    </article>
  )
}

export interface BentoGridProps {
  pattern?: Pattern
  columns?: 3 | 4
  className?: string
  children: ReactNode
}

export function BentoGrid({
  pattern = 'showcase',
  columns = 3,
  className = '',
  children,
}: BentoGridProps) {
  return (
    <div
      data-pattern={pattern}
      className={`grid grid-cols-1 auto-rows-[minmax(360px,auto)] gap-6 md:grid-cols-2 ${
        columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export interface BentoSectionProps {
  items: BentoItem[]
  pattern?: Pattern
  columns?: 3 | 4
  eyebrow?: string
  title?: string
  subtitle?: string
  allLabel?: string
  allHref?: string
  projectActionLabel?: string
  articleActionLabel?: string
  onItemClick?: (item: BentoItem, e: MouseEvent<HTMLAnchorElement>) => void
  onAllClick?: (e: MouseEvent<HTMLAnchorElement>) => void
}

export function BentoSection({
  items,
  pattern = 'showcase',
  columns = 3,
  eyebrow = 'Selected Work & Writing',
  title = 'From Idea to Experience',
  subtitle = 'Stories of projects, experiments, and ideas turned into products.',
  allLabel = 'View all work & writing',
  allHref = '/work',
  projectActionLabel = 'View case study',
  articleActionLabel = 'Read article',
  onItemClick,
  onAllClick,
}: BentoSectionProps) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="mx-auto flex w-full max-w-[1200px] flex-col gap-8">
      <header className="flex flex-col gap-3 text-start">
        <p className="text-xs leading-5 text-accent dark:text-orange-300">{eyebrow}</p>
        <h2
          id={headingId}
          className="text-[30px] font-bold leading-[44px] text-ink dark:text-neutral-100 md:text-[40px] md:leading-[52px]"
        >
          {title}
        </h2>
        <p className="text-sm leading-[22px] text-muted dark:text-neutral-400">{subtitle}</p>
      </header>
      <BentoGrid pattern={pattern} columns={columns}>
        {items.map((item) => {
          const action =
            item.actionLabel ??
            (item.kind === 'article' ? articleActionLabel : projectActionLabel)
          return (
            <BentoCard
              key={item.id}
              id={item.id}
              href={item.href}
              placement={item.placement}
              onClick={onItemClick ? (e) => onItemClick(item, e) : undefined}
            >
              <BentoMedia src={item.coverSrc} alt={item.coverAlt} eager={item.eager} />
              <BentoContent
                meta={item.meta}
                category={item.category}
                title={item.title}
                summary={item.summary}
                action={action}
                tall={item.tall}
              />
            </BentoCard>
          )
        })}
      </BentoGrid>
      <a
        href={allHref}
        onClick={onAllClick}
        className="self-start rounded-lg py-3 text-sm text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:text-orange-300"
      >
        {allLabel}
      </a>
    </section>
  )
}
