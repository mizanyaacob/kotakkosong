import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { FloatingShapes } from '@/components/animations/FloatingShapes'

// The policy text lives in src/content/privacy/*.md, copied from the game project. This reads only what those
// files use: #, ##, a bold line as a sub-heading, "- " lists with one nested level, **bold**, links and emails.

const linkClass = 'font-medium text-soft-black underline decoration-yellow decoration-2 underline-offset-4 hover:bg-yellow/30'
const listClass = 'list-disc space-y-3 pl-5 marker:text-yellow'

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|https:\/\/[^\s]+[^\s.,]|[\w.]+@[\w.]+\w)/).map((part, i) => {
    if (part.startsWith('**')) {
      return (
        <strong key={i} className="text-soft-black">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('https://')) {
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className={`break-words ${linkClass}`}>
          {part.replace('https://', '')}
        </a>
      )
    }
    if (/^[\w.]+@[\w.]+\w$/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className={linkClass}>
          {part}
        </a>
      )
    }
    return part
  })
}

function block(text: string, key: number) {
  const lines = text.split('\n')
  if (lines[0].startsWith('- ')) {
    const items: { text: string; children: string[] }[] = []
    for (const line of lines) {
      if (line.startsWith('- ')) items.push({ text: line.slice(2), children: [] })
      else items[items.length - 1].children.push(line.trim().slice(2))
    }
    return (
      <ul key={key} className={listClass}>
        {items.map((item, i) => (
          <li key={i}>
            {inline(item.text)}
            {item.children.length > 0 && (
              <ul className={`mt-3 ${listClass}`}>
                {item.children.map((child, j) => (
                  <li key={j}>{inline(child)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    )
  }
  if (/^\*\*\d\. [^*]+\*\*$/.test(text)) {
    return (
      <h3 key={key} className="pt-2 text-lg font-semibold text-soft-black">
        {text.slice(2, -2)}
      </h3>
    )
  }
  return (
    <p key={key}>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {inline(line)}
        </span>
      ))}
    </p>
  )
}

interface PolicyPageProps {
  lang: 'en' | 'ms'
  label: string
  other: { href: string; name: string }
}

export function PolicyPage({ lang, label, other }: PolicyPageProps) {
  const source = readFileSync(join(process.cwd(), `src/content/privacy/raya-rumble.${lang}.md`), 'utf8')
  const [head, ...sections] = source.replace(/\r\n/g, '\n').trim().split(/\n(?=## )/)
  const [title, date, ...intro] = head.trim().split(/\n\n+/)

  return (
    <div lang={lang}>
      <section className="relative overflow-hidden bg-soft-black pt-40 pb-20">
        <FloatingShapes count={5} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(255,212,0,0.07)_0%,transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-yellow" />
            <span className="text-xs font-semibold uppercase tracking-widest text-yellow">{label}</span>
          </div>
          <h1 className="font-heading mb-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            {title.slice(2)}
          </h1>
          <p className="text-sm text-white/60">{date}</p>
          <Link
            href={other.href}
            className="mt-4 inline-block text-sm font-semibold text-yellow underline underline-offset-4"
          >
            {other.name}
          </Link>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl space-y-12 px-6 text-base leading-relaxed text-soft-black/80 lg:px-8">
          <div className="space-y-6">{intro.map(block)}</div>
          {sections.map((section, i) => {
            const [heading, ...blocks] = section.trim().split(/\n\n+/)
            return (
              <div key={heading} className={`space-y-4 ${i === 0 ? 'rounded-2xl bg-light-gray p-8' : ''}`}>
                <h2 className="font-heading text-2xl font-bold text-soft-black">{heading.slice(3)}</h2>
                {blocks.map(block)}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
