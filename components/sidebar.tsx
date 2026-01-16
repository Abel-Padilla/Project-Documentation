"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ChevronRight, Search, Book } from "lucide-react"
import type { DocSection } from "@/app/page"

interface SidebarProps {
  data: DocSection[]
  activeSection: { docIndex: number; sectionIndex: number }
  onSectionClick: (docIndex: number, sectionIndex: number) => void
  isOpen: boolean
  onClose: () => void
  expandedSections: number[]
  onToggleExpanded: (docIndex: number) => void
}

export function Sidebar({
  data,
  activeSection,
  onSectionClick,
  isOpen,
  onClose,
  expandedSections,
  onToggleExpanded,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredData = searchQuery
    ? data
        .map((doc, docIndex) => ({
          ...doc,
          docIndex,
          sections: doc.sections
            .map((section, sectionIndex) => ({ ...section, sectionIndex }))
            .filter((section) => section.title.toLowerCase().includes(searchQuery.toLowerCase())),
        }))
        .filter((doc) => doc.sections.length > 0)
    : data.map((doc, docIndex) => ({
        ...doc,
        docIndex,
        sections: doc.sections.map((section, sectionIndex) => ({ ...section, sectionIndex })),
      }))

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/20 dark:bg-black/50 backdrop-blur-sm z-40 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-[280px] bg-sidebar border-r border-sidebar-border",
          "transition-transform duration-300 ease-in-out",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Search - Notion style */}
          <div className="p-3 pt-4">
            <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-secondary/50 hover:bg-secondary/70 transition-colors cursor-pointer">
              <Search className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
            </div>
          </div>

          {/* Reference Docs Header */}
          <div className="px-4 py-3">
            <div className="flex items-center gap-2">
              <Book className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold text-foreground">Reference Docs</h2>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-2">
            <div className="space-y-0.5">
              {filteredData.map((doc) => {
                const isExpanded = expandedSections.includes(doc.docIndex) || searchQuery.length > 0
                const hasActiveChild = activeSection.docIndex === doc.docIndex

                return (
                  <div key={doc.docIndex}>
                    {/* Section Header - Collapsible */}
                    <button
                      onClick={() => onToggleExpanded(doc.docIndex)}
                      className={cn(
                        "w-full flex items-center justify-between px-2 py-1.5 rounded-md text-sm",
                        "hover:bg-sidebar-accent/50 transition-colors",
                        hasActiveChild ? "text-foreground" : "text-foreground/80",
                      )}
                    >
                      <span className="font-medium">{doc.title}</span>
                      <ChevronRight
                        className={cn(
                          "h-4 w-4 text-muted-foreground transition-transform duration-200",
                          isExpanded && "rotate-90",
                        )}
                      />
                    </button>

                    {/* Subsections */}
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-200",
                        isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
                      )}
                    >
                      <ul className="py-1 space-y-0.5">
                        {doc.sections.map((section) => {
                          const isActive =
                            activeSection.docIndex === doc.docIndex &&
                            activeSection.sectionIndex === section.sectionIndex

                          return (
                            <li key={section.sectionIndex}>
                              <button
                                onClick={() => onSectionClick(doc.docIndex, section.sectionIndex)}
                                className={cn(
                                  "w-full text-left px-4 py-1.5 text-sm rounded-md transition-colors",
                                  "hover:bg-sidebar-accent",
                                  isActive
                                    ? "bg-sidebar-accent text-foreground font-medium"
                                    : "text-muted-foreground hover:text-foreground",
                                )}
                              >
                                {section.title}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>
          </nav>
        </div>
      </aside>
    </>
  )
}
