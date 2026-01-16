"use client"

import type React from "react"
import { useEffect, useState, useRef } from "react"
import type { Section } from "@/app/page"
import { ChevronRight } from "lucide-react"

interface DocumentContentProps {
  docTitle: string
  section: Section
  allSections: Section[]
  currentSectionIndex: number
}

export function DocumentContent({ docTitle, section, allSections, currentSectionIndex }: DocumentContentProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [key, setKey] = useState(0)
  const prevSectionRef = useRef(section.title)

  useEffect(() => {
    if (prevSectionRef.current !== section.title) {
      setIsVisible(false)
      setKey((k) => k + 1)
      prevSectionRef.current = section.title
    }

    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 50)

    return () => clearTimeout(timer)
  }, [section.title])

  const extractHeadings = (content: string): string[] => {
    const lines = content.split("\n")
    return lines
      .filter((line) => line.startsWith("**") && line.endsWith("**"))
      .map((line) => line.replace(/\*\*/g, "").replace(/:$/, ""))
  }

  const headings = extractHeadings(section.content)

  const renderContent = (content: string) => {
    const lines = content.split("\n")
    const elements: React.ReactNode[] = []
    let inCodeBlock = false
    let codeBlockContent: string[] = []

    lines.forEach((line, index) => {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre
              key={`code-block-${index}`}
              className="my-4 p-4 rounded-lg bg-muted/50 dark:bg-[#1e1e1e] overflow-x-auto font-mono text-sm border border-border"
            >
              <code className="text-foreground/90">{codeBlockContent.join("\n")}</code>
            </pre>,
          )
          codeBlockContent = []
          inCodeBlock = false
        } else {
          inCodeBlock = true
        }
        return
      }

      if (inCodeBlock) {
        codeBlockContent.push(line)
        return
      }

      // Bold text as subheading
      if (line.startsWith("**") && line.endsWith("**")) {
        elements.push(
          <h3
            key={index}
            id={line
              .replace(/\*\*/g, "")
              .replace(/[^a-zA-Z0-9]/g, "-")
              .toLowerCase()}
            className="font-semibold text-foreground mt-8 mb-3 text-base"
          >
            {line.replace(/\*\*/g, "")}
          </h3>,
        )
        return
      }

      // Inline code
      if (line.includes("`")) {
        const parts = line.split(/(`[^`]+`)/)
        elements.push(
          <p key={index} className="my-2 text-foreground/80 leading-relaxed">
            {parts.map((part, i) => {
              if (part.startsWith("`") && part.endsWith("`")) {
                return (
                  <code
                    key={i}
                    className="px-1.5 py-0.5 rounded bg-[#f1f1f0] dark:bg-[#2f2f2f] text-[#eb5757] dark:text-[#f8a5a5] font-mono text-[13px]"
                  >
                    {part.slice(1, -1)}
                  </code>
                )
              }
              return <span key={i}>{part}</span>
            })}
          </p>,
        )
        return
      }

      // List items
      if (line.startsWith("- ")) {
        elements.push(
          <li key={index} className="ml-4 text-foreground/80 list-disc leading-relaxed marker:text-muted-foreground">
            {line.slice(2)}
          </li>,
        )
        return
      }

      // Empty lines
      if (line.trim() === "") {
        elements.push(<div key={index} className="h-3" />)
        return
      }

      // Regular paragraph
      elements.push(
        <p key={index} className="text-foreground/80 leading-relaxed">
          {line}
        </p>,
      )
    })

    return elements
  }

  return (
    <div className="flex">
      {/* Main Content */}
      <div className="flex-1 max-w-3xl mx-auto px-6 py-8 lg:px-12 lg:py-10">
        <div
          key={key}
          className={`transition-all duration-500 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
            <span className="hover:text-foreground cursor-pointer transition-colors">Help Center</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="hover:text-foreground cursor-pointer transition-colors">Reference</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">{docTitle}</span>
          </nav>

          {/* Title */}
          <h1 className="text-3xl lg:text-[40px] font-bold text-foreground mb-8 leading-tight text-balance">
            {section.title}
          </h1>

          {/* Content */}
          <article className="prose prose-neutral dark:prose-invert max-w-none">
            {renderContent(section.content)}
          </article>
        </div>
      </div>

      {/* Table of Contents - Desktop only */}
      {headings.length > 0 && (
        <aside className="hidden xl:block w-56 flex-shrink-0 py-10 pr-8">
          <div
            className={`sticky top-24 transition-all duration-500 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Contents</h4>
            <ul className="space-y-2">
              {headings.map((heading, index) => (
                <li key={index}>
                  <a
                    href={`#${heading.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors block py-0.5"
                  >
                    {heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </div>
  )
}
