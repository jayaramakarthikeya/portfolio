"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import type { Project } from "@/lib/projects"

// Same search + keyboard navigation as the blog listing (see posts.tsx),
// but rows open the Project's external link.
export function ProjectsList({ projects }: { projects: Project[] }) {
  const [isSearching, setIsSearching] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedItemRef = useRef<HTMLDivElement>(null)

  const query = searchQuery.toLowerCase()
  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query) ||
      p.tags.some((tag) => tag.includes(query))
  )

  useEffect(() => {
    setSelectedIndex(0)
  }, [searchQuery])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && !isSearching) {
        e.preventDefault()
        setIsSearching(true)
      } else if (e.key === "Escape" && isSearching) {
        setIsSearching(false)
        setSearchQuery("")
        document.activeElement instanceof HTMLElement &&
          document.activeElement.blur()
      } else if (
        isSearching &&
        (((e.ctrlKey || e.metaKey) && (e.key === "j" || e.key === "k")) ||
          e.key === "ArrowDown" ||
          e.key === "ArrowUp")
      ) {
        e.preventDefault()
        setSelectedIndex((prev) => {
          const isDownward =
            e.key === "ArrowDown" || ((e.ctrlKey || e.metaKey) && e.key === "j")
          const next = isDownward
            ? Math.min(prev + 1, filtered.length - 1)
            : Math.max(prev - 1, 0)
          selectedItemRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          })
          return next
        })
      } else if (isSearching && e.key === "Enter" && filtered.length > 0) {
        const href = filtered[selectedIndex]?.href
        if (href) window.open(href, "_blank", "noopener,noreferrer")
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isSearching, filtered, selectedIndex])

  return (
    <>
      {isSearching && (
        <div className="fixed bottom-4 left-4 right-4 max-w-2xl mx-auto bg-black/50 backdrop-blur-sm border border-gray-800 p-2">
          <div className="flex items-center text-gray-400">
            <span className="text-accent mr-2">/</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none"
              autoFocus
              placeholder="search projects..."
              aria-label="Search projects"
              role="searchbox"
              aria-expanded={filtered.length > 0}
              aria-controls="search-results"
            />
          </div>
        </div>
      )}

      <div id="search-results" className="space-y-8">
        {filtered.map((project, index) => {
          const isSelected = isSearching && index === selectedIndex
          return (
            <div
              key={project.slug}
              ref={isSelected ? selectedItemRef : null}
              className={`group ${
                isSelected
                  ? "bg-gradient-to-r from-accent/10 to-transparent -mx-2 px-2 border-l-2 border-l-accent/50"
                  : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative w-full sm:w-48 sm:shrink-0 aspect-video overflow-hidden rounded-md bg-gray-900">
                  <Image
                    src={project.image}
                    alt={`${project.title} demo`}
                    fill
                    sizes="(min-width: 640px) 192px, 100vw"
                    unoptimized={project.image.endsWith(".gif")}
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-4">
                    {project.href ? (
                      <Link
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-0 break-words text-gray-200 hover:text-accent transition-colors duration-200"
                      >
                        {project.title.toLowerCase()}
                      </Link>
                    ) : (
                      <span className="min-w-0 break-words text-gray-200">
                        {project.title.toLowerCase()}
                      </span>
                    )}
                    <span className="text-xs sm:text-sm text-gray-500 sm:text-gray-400 sm:text-right sm:shrink-0 break-words">
                      {project.tags.join(" • ")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-400 leading-relaxed break-words">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
