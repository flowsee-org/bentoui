import { useState } from 'react'
import { BentoSection } from './components/Bento'
import type { BentoItem, Pattern } from './components/Bento'
import { getDemoSectionProps } from './data'
import bentoCss from './index.css?raw'

type ViewTab = 'preview' | 'code'
type CodeTab = 'tsx' | 'css'

function buildUsageSnippet(pattern: Pattern, columns: 3 | 4, items: BentoItem[]) {
  const sampleItems = items
    .map(
      (item) => `  {
    id: '${item.id}',
    kind: '${item.kind ?? 'project'}',
    coverSrc: '${item.coverSrc}',
    title: '${item.title.replace(/'/g, "\\'")}',
    category: '${item.category.replace(/'/g, "\\'")}',
    meta: '${item.meta.replace(/'/g, "\\'")}',${item.summary ? `\n    summary: '${item.summary.replace(/'/g, "\\'")}',` : ''}
    href: '${item.href}',${item.placement ? `\n    placement: '${item.placement}',` : ''}${item.tall ? `\n    tall: true,` : ''}
  }`,
    )
    .join(',\n')

  return `import { BentoSection, type BentoItem } from './components/Bento'

const items: BentoItem[] = [
${sampleItems}
]

export function Example() {
  return (
    <BentoSection
      pattern="${pattern}"${pattern === 'showcase' ? `\n      columns={${columns}}` : ''}
      items={items}
    />
  )
}
`
}

export default function App() {
  const [dark, setDark] = useState(false)
  const [direction, setDirection] = useState<'rtl' | 'ltr'>('rtl')
  const [pattern, setPattern] = useState<Pattern>('showcase')
  const [columns, setColumns] = useState<3 | 4>(3)
  const [viewTab, setViewTab] = useState<ViewTab>('preview')
  const [codeTab, setCodeTab] = useState<CodeTab>('tsx')
  const [copied, setCopied] = useState(false)

  const locale = direction === 'ltr' ? 'en' : 'fa'
  const effectiveColumns = pattern === 'showcase' ? columns : 3
  const sectionProps = getDemoSectionProps(pattern, effectiveColumns, locale)

  const activeCode =
    codeTab === 'tsx'
      ? buildUsageSnippet(pattern, effectiveColumns, sectionProps.items)
      : bentoCss

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const control =
    'rounded-xl border border-line bg-white px-4 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-neutral-700 dark:bg-neutral-900'
  const activeControl =
    'border-accent bg-tint text-accent dark:border-orange-400 dark:bg-orange-950/60 dark:text-orange-300'

  return (
    <div className={dark ? 'dark' : ''} dir={direction}>
      <div className="min-h-screen bg-canvas font-sans text-ink antialiased dark:bg-neutral-950 dark:text-neutral-100">
        <nav
          aria-label={locale === 'fa' ? 'تنظیمات پیش‌نمایش' : 'Preview controls'}
          className="mx-auto flex max-w-[1232px] flex-wrap items-center justify-between gap-3 px-4 py-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <button className={control} onClick={() => setDark(!dark)} aria-pressed={dark}>
              {locale === 'fa' ? 'تم تیره' : 'Dark Mode'}
            </button>
            <button
              className={control}
              onClick={() => setDirection(direction === 'rtl' ? 'ltr' : 'rtl')}
              aria-pressed={direction === 'ltr'}
            >
              {locale === 'fa' ? 'چیدمان LTR' : 'RTL Layout'}
            </button>
            <label className="flex items-center gap-2 text-sm">
              {locale === 'fa' ? 'ترکیب' : 'Pattern'}
              <select
                value={pattern}
                className={control}
                onChange={(event) => setPattern(event.target.value as Pattern)}
              >
                <option value="showcase">Showcase</option>
                <option value="editorial">Editorial</option>
                <option value="mixed">Mixed</option>
              </select>
            </label>
            {pattern === 'showcase' && (
              <button
                className={control}
                aria-pressed={columns === 4}
                onClick={() => setColumns(columns === 3 ? 4 : 3)}
              >
                {locale === 'fa' ? 'دسکتاپ چهارستونه' : '4-Column Desktop'}
              </button>
            )}
          </div>

          <div role="tablist" className="flex items-center gap-2">
            <a
              href="https://github.com/flowsee-org/bentoui/issues/new/choose?utm_source=bentoui_demo&utm_medium=header&utm_campaign=feedback"
              target="_blank"
              rel="noreferrer"
              className={`${control} text-accent hover:border-accent dark:text-orange-300`}
            >
              {locale === 'fa' ? 'رأی به الگوهای بعدی ↗' : 'Vote Next Patterns ↗'}
            </a>
            <button
              role="tab"
              aria-selected={viewTab === 'preview'}
              className={`${control} ${viewTab === 'preview' ? activeControl : ''}`}
              onClick={() => setViewTab('preview')}
            >
              {locale === 'fa' ? 'پیش‌نمایش' : 'Preview'}
            </button>
            <button
              role="tab"
              aria-selected={viewTab === 'code'}
              className={`${control} ${viewTab === 'code' ? activeControl : ''}`}
              onClick={() => setViewTab('code')}
            >
              {locale === 'fa' ? 'کد' : 'Code'}
            </button>
          </div>
        </nav>

        <main className="px-4 pb-16">
          {viewTab === 'preview' ? (
            <BentoSection
              {...sectionProps}
              onItemClick={(_item, e) => e.preventDefault()}
              onAllClick={(e) => e.preventDefault()}
            />
          ) : (
            <section className="mx-auto max-w-[1200px] overflow-hidden rounded-3xl border border-line bg-white dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 dark:border-neutral-800">
                <div role="tablist" className="flex items-center gap-2">
                  <button
                    role="tab"
                    aria-selected={codeTab === 'tsx'}
                    className={`${control} ${codeTab === 'tsx' ? activeControl : ''}`}
                    onClick={() => setCodeTab('tsx')}
                  >
                    TSX
                  </button>
                  <button
                    role="tab"
                    aria-selected={codeTab === 'css'}
                    className={`${control} ${codeTab === 'css' ? activeControl : ''}`}
                    onClick={() => setCodeTab('css')}
                  >
                    CSS (@theme)
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {copied
                    ? locale === 'fa'
                      ? 'کپی شد!'
                      : 'Copied!'
                    : locale === 'fa'
                      ? 'کپی کد'
                      : 'Copy Code'}
                </button>
              </div>
              <pre
                dir="ltr"
                className="max-h-[600px] overflow-auto p-5 text-left font-mono text-xs leading-6 text-ink dark:text-neutral-200"
              >
                <code>{activeCode}</code>
              </pre>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
