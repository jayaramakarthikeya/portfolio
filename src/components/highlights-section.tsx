import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

export type Highlight = {
  text: string
  href?: string
  // Demo GIF or photo. Without one, the card shows `label` as a typographic tile.
  image?: string
  // Short muted looping clip; `image` is used as its poster frame.
  video?: string
  label?: string
}

function Media({ item }: { item: Highlight }) {
  return (
    <div className="relative w-full aspect-video overflow-hidden rounded-md bg-gray-900 border border-gray-800">
      {item.video ? (
        <video
          src={item.video}
          poster={item.image}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : item.image ? (
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          unoptimized={item.image.endsWith(".gif")}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent/20 via-gray-900 to-gray-900">
          <span className="text-2xl font-bold text-white tracking-tight">
            {item.label}
          </span>
        </div>
      )}
    </div>
  )
}

export function HighlightsSection({ items }: { items: Highlight[] }) {
  return (
    <section className="mb-16 animate-fade-in-up">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center text-white">
        <span className="text-accent mr-2">*</span> highlights
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {items.map((item) => {
          const body = (
            <>
              <Media item={item} />
              <p className="mt-3 text-sm text-gray-300 leading-relaxed break-words group-hover:text-accent transition-colors duration-200">
                {/* Keep the arrow attached to the last word so it never wraps alone */}
                {item.text.slice(0, item.text.lastIndexOf(" ") + 1)}
                <span className="whitespace-nowrap">
                  {item.text.slice(item.text.lastIndexOf(" ") + 1)}
                  {item.href && (
                    <ArrowUpRight className="inline w-4 h-4 ml-1 text-gray-500 group-hover:text-accent transition-colors duration-200" />
                  )}
                </span>
              </p>
            </>
          )
          return (
            <li key={item.text} className="min-w-0">
              {item.href ? (
                <Link href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
                  {body}
                </Link>
              ) : (
                <div className="group">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
