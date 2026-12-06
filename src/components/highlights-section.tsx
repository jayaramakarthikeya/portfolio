import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export type Highlight = {
  text: string
  href?: string
}

export function HighlightsSection({ items }: { items: Highlight[] }) {
  return (
    <section className="mb-16 animate-fade-in-up">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center text-white">
        <span className="text-accent mr-2">*</span> highlights
      </h2>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.text} className="flex gap-3 text-gray-300 min-w-0 break-words">
            <span className="text-accent shrink-0">-</span>
            {item.href ? (
              <Link
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:text-accent transition-colors duration-200"
              >
                {item.text}
                <ArrowUpRight className="inline w-4 h-4 ml-1 text-gray-500 group-hover:text-accent transition-colors duration-200" />
              </Link>
            ) : (
              <span>{item.text}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
