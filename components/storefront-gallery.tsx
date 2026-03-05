"use client"

import { useState } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Search,
  Download,
  Star,
  ArrowRight,
  Layers,
  Ruler,
  PenTool,
  Grid3X3,
  BarChart3,
  Workflow,
} from "lucide-react"

const categories = [
  "All",
  "Modeling",
  "Documentation",
  "Visualization",
  "Productivity",
  "Structural",
  "MEP",
]

type AddOn = {
  id: number
  name: string
  description: string
  author: string
  category: string
  downloads: string
  rating: number
  color: string
  icon: React.ReactNode
  featured?: boolean
}

const addons: AddOn[] = [
  {
    id: 1,
    name: "Wall Optimizer Pro",
    description:
      "Automatically optimize wall joins and intersections for cleaner floor plans and sections.",
    author: "StudioTools",
    category: "Modeling",
    downloads: "12.4k",
    rating: 4.8,
    color: "#00a0d1",
    icon: <Layers className="h-5 w-5" />,
    featured: true,
  },
  {
    id: 2,
    name: "Dimension Suite",
    description:
      "Advanced dimensioning toolkit with automatic chain dimensions, elevation marks, and area calculations.",
    author: "Archimetrics",
    category: "Documentation",
    downloads: "9.1k",
    rating: 4.7,
    color: "#f2616e",
    icon: <Ruler className="h-5 w-5" />,
    featured: true,
  },
  {
    id: 3,
    name: "Sketch Renderer",
    description:
      "Transform 3D views into beautiful hand-drawn style renderings directly inside Archicad.",
    author: "VisualArch",
    category: "Visualization",
    downloads: "7.8k",
    rating: 4.9,
    color: "#a56db6",
    icon: <PenTool className="h-5 w-5" />,
  },
  {
    id: 4,
    name: "Room Book Extended",
    description:
      "Enhanced room scheduling with automated finish schedules, area summaries, and export options.",
    author: "BuildData",
    category: "Documentation",
    downloads: "6.3k",
    rating: 4.5,
    color: "#ffb333",
    icon: <Grid3X3 className="h-5 w-5" />,
  },
  {
    id: 5,
    name: "Energy Analyzer",
    description:
      "Run quick energy performance analyses on your BIM model with thermal zone detection.",
    author: "GreenBIM",
    category: "Structural",
    downloads: "4.2k",
    rating: 4.6,
    color: "#5eaeb6",
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    id: 6,
    name: "Workflow Automator",
    description:
      "Create custom macro workflows to automate repetitive tasks and batch-process elements.",
    author: "AutoArch",
    category: "Productivity",
    downloads: "8.7k",
    rating: 4.4,
    color: "#00a0d1",
    icon: <Workflow className="h-5 w-5" />,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="h-3.5 w-3.5 fill-[#ffb333] text-[#ffb333]" />
      <span className="text-sm font-medium text-foreground">{rating}</span>
    </div>
  )
}

function AddOnCard({ addon }: { addon: AddOn }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-border/40 hover:-translate-y-0.5">
      <div
        className="flex h-40 items-center justify-center"
        style={{ backgroundColor: addon.color + "0D" }}
      >
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: addon.color + "1A", color: addon.color }}
        >
          {addon.icon}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-tight text-foreground">
            {addon.name}
          </h3>
          {addon.featured && (
            <Badge className="shrink-0 border-none bg-[#ffb333]/15 text-[#b07800] hover:bg-[#ffb333]/15">
              Featured
            </Badge>
          )}
        </div>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {addon.description}
        </p>

        <div className="flex items-center justify-between border-t border-border/60 pt-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">
              by {addon.author}
            </span>
            <div className="flex items-center gap-3">
              <StarRating rating={addon.rating} />
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Download className="h-3 w-3" />
                {addon.downloads}
              </span>
            </div>
          </div>
          <Button size="sm" className="gap-1.5">
            Install
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export function StorefrontGallery() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered = addons.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      activeCategory === "All" || a.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <section>
      {/* Search & Filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search add-ons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-foreground text-background"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((addon) => (
            <AddOnCard key={addon.id} addon={addon} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20">
          <Search className="mb-3 h-8 w-8 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">
            No add-ons match your search.
          </p>
        </div>
      )}
    </section>
  )
}
