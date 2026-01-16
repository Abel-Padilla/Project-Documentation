"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { DocumentContent } from "@/components/document-content"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface Section {
  title: string
  content: string
}

export interface DocSection {
  title: string
  sections: Section[]
}

const documentationData: DocSection[] = [
  {
    title: "Getting started",
    sections: [
      {
        title: "Start here",
        content: `Welcome to the documentation! This guide will help you get started with our platform.

**What you'll learn:**

- How to create your first project
- Understanding the basic concepts
- Setting up your workspace

**Quick tip:** Press \`Cmd + K\` to open the command palette at any time.`,
      },
      {
        title: "What is a block?",
        content: `Everything in our system is a block. Text, images, code, tables — they're all blocks that you can move and customize.

**Types of blocks:**

- Text blocks for paragraphs and headings
- Media blocks for images, videos, and files
- Database blocks for structured data
- Embed blocks for external content

**Moving blocks:**

Drag the \`⋮⋮\` handle on the left to reorder blocks. You can also use \`Cmd + Shift + ↑/↓\` to move blocks up or down.`,
      },
      {
        title: "Create a page",
        content: `Pages are containers for your content. Each page can contain unlimited blocks and nested sub-pages.

**To create a new page:**

- Click \`+ New page\` in the sidebar
- Or press \`Cmd + N\` anywhere
- Or type \`/page\` in any text block

**Page properties:**

- Icon: Click the emoji to change
- Cover: Add a banner image
- Title: The page name shown in sidebar`,
      },
      {
        title: "Create a subpage",
        content: `Subpages help you organize related content hierarchically.

**Creating subpages:**

- Hover over a page in the sidebar and click \`+\`
- Type \`/subpage\` inside any page
- Drag any page onto another to nest it

**Navigation:**

Use breadcrumbs at the top of each page to navigate the hierarchy. Click any parent to jump directly to it.`,
      },
    ],
  },
  {
    title: "Workspace & sidebar",
    sections: [
      {
        title: "Sidebar basics",
        content: `The sidebar is your navigation hub. It shows all your pages, favorites, and shared content.

**Sidebar sections:**

- **Favorites:** Quick access to pinned pages
- **Private:** Your personal pages
- **Shared:** Pages shared with teammates
- **Trash:** Recently deleted items

**Collapsing:** Click the \`«\` button or press \`Cmd + \\\` to toggle the sidebar.`,
      },
      {
        title: "Search & quick find",
        content: `Find anything instantly with our powerful search.

**Using search:**

Press \`Cmd + P\` to open quick find. Start typing to search across:

- Page titles
- Page content
- Comments
- People

**Search operators:**

- \`in:page-name\` — Search within a specific page
- \`created:today\` — Filter by creation date
- \`from:@username\` — Filter by author`,
      },
      {
        title: "Customizing workspace",
        content: `Personalize your workspace to match your workflow.

**Settings you can change:**

- **Appearance:** Light, dark, or system theme
- **Default page width:** Full or centered
- **Start page:** Which page opens first
- **Sidebar items:** Show/hide sections

Navigate to \`Settings & members\` in the sidebar to access these options.`,
      },
    ],
  },
  {
    title: "Pages & blocks",
    sections: [
      {
        title: "Text formatting",
        content: `Rich text formatting helps you structure your content.

**Inline formatting:**

- \`Cmd + B\` — **Bold**
- \`Cmd + I\` — *Italic*
- \`Cmd + U\` — Underline
- \`Cmd + Shift + S\` — ~~Strikethrough~~
- \`Cmd + E\` — \`Inline code\`

**Block formatting:**

Type \`/\` to see all block types:
- \`/h1\`, \`/h2\`, \`/h3\` — Headings
- \`/bullet\` — Bulleted list
- \`/number\` — Numbered list
- \`/toggle\` — Toggle list
- \`/quote\` — Quote block`,
      },
      {
        title: "Code blocks",
        content: `Code blocks support syntax highlighting for 50+ languages.

**Creating code blocks:**

Type \`/code\` or use triple backticks:

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

**Features:**

- Language selector in top right
- Copy button for quick copying
- Line numbers (optional)
- Word wrap toggle`,
      },
      {
        title: "Media & embeds",
        content: `Embed rich media directly in your pages.

**Supported media:**

- Images: PNG, JPG, GIF, SVG
- Videos: MP4, YouTube, Vimeo
- Audio: MP3, WAV, Spotify
- Files: PDF, documents, spreadsheets

**Embedding external content:**

Use \`/embed\` and paste a URL to embed:
- Figma designs
- Google Docs
- GitHub repos
- Twitter posts
- And 500+ more integrations`,
      },
    ],
  },
  {
    title: "Databases",
    sections: [
      {
        title: "What is a database?",
        content: `Databases are structured collections of pages with properties.

**Think of it as:**

A spreadsheet where each row is a full page. You get the organization of a spreadsheet with the flexibility of documents.

**Use cases:**

- Project management
- Content calendars
- Bug tracking
- Meeting notes
- CRM
- Personal wikis`,
      },
      {
        title: "Database views",
        content: `View your data in multiple ways without changing the underlying structure.

**Available views:**

- **Table:** Spreadsheet-like grid
- **Board:** Kanban-style columns
- **List:** Compact list view
- **Calendar:** Date-based layout
- **Gallery:** Visual card grid
- **Timeline:** Gantt-style view

**Creating views:**

Click \`+ Add view\` at the top of any database to create a new view with its own filters and sorts.`,
      },
      {
        title: "Properties & formulas",
        content: `Properties define the structure of your database items.

**Property types:**

- Text, Number, Select, Multi-select
- Date, Person, Files & media
- Checkbox, URL, Email, Phone
- Formula, Relation, Rollup

**Formula examples:**

\`\`\`
// Days until deadline
dateBetween(prop("Due Date"), now(), "days")

// Full name
prop("First Name") + " " + prop("Last Name")

// Status color
if(prop("Done"), "🟢", "🔴")
\`\`\``,
      },
    ],
  },
  {
    title: "Sharing & collaboration",
    sections: [
      {
        title: "Share your work",
        content: `Collaborate with others by sharing pages and workspaces.

**Sharing options:**

- **Invite to workspace:** Full member access
- **Share to web:** Public read-only link
- **Share with individuals:** Email-based sharing

**Permission levels:**

- \`Full access\` — Can edit and share
- \`Can edit\` — Can edit, cannot share
- \`Can comment\` — Can view and comment
- \`Can view\` — Read-only access`,
      },
      {
        title: "Comments & mentions",
        content: `Communicate with your team directly in context.

**Adding comments:**

- Select text and click \`Comment\`
- Click the speech bubble on any block
- Type \`[[\` to link to pages

**Mentioning people:**

Type \`@\` followed by a name to mention someone. They'll receive a notification.

**Resolving comments:**

Click \`Resolve\` to mark a comment thread as complete. Resolved comments are hidden but not deleted.`,
      },
      {
        title: "Version history",
        content: `Track changes and restore previous versions.

**Accessing history:**

Click \`•••\` in the top right, then \`Page history\`.

**What's tracked:**

- All text changes
- Block additions and deletions
- Property changes
- Who made each change

**Restoring versions:**

Click any snapshot to preview it, then \`Restore\` to revert. This creates a new snapshot, so you can always undo.`,
      },
    ],
  },
]

export default function DocumentationPage() {
  const [activeSection, setActiveSection] = useState<{ docIndex: number; sectionIndex: number }>({
    docIndex: 0,
    sectionIndex: 0,
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState<number[]>([0])

  const currentDoc = documentationData[activeSection.docIndex]
  const currentSection = currentDoc.sections[activeSection.sectionIndex]

  const handleSectionClick = (docIndex: number, sectionIndex: number) => {
    setActiveSection({ docIndex, sectionIndex })
    setSidebarOpen(false)
  }

  const toggleExpanded = (docIndex: number) => {
    setExpandedSections((prev) => (prev.includes(docIndex) ? prev.filter((i) => i !== docIndex) : [...prev, docIndex]))
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-background/95 backdrop-blur-sm border-b border-border">
        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle menu">
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        <span className="font-medium text-sm">Documentation</span>
        <ThemeToggle />
      </header>

      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          data={documentationData}
          activeSection={activeSection}
          onSectionClick={handleSectionClick}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          expandedSections={expandedSections}
          onToggleExpanded={toggleExpanded}
        />

        {/* Main Content */}
        <main className="flex-1 lg:ml-[280px] pt-14 lg:pt-0">
          <div className="hidden lg:flex justify-end items-center px-6 py-3 border-b border-border">
            <ThemeToggle />
          </div>
          <DocumentContent
            docTitle={currentDoc.title}
            section={currentSection}
            allSections={currentDoc.sections}
            currentSectionIndex={activeSection.sectionIndex}
          />
        </main>
      </div>
    </div>
  )
}
