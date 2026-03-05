import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Upload,
  CheckCircle2,
  Users,
  Search,
  Download,
  Star,
} from "lucide-react"

const steps = [
  {
    number: "01",
    color: "#00a0d1",
    icon: <Search className="h-6 w-6" />,
    title: "Discover",
    description:
      "Browse our curated library of add-ons. Filter by category, rating, or search for exactly what your project needs.",
  },
  {
    number: "02",
    color: "#f2616e",
    icon: <Download className="h-6 w-6" />,
    title: "Install",
    description:
      "One click to add any tool directly to your Archicad environment. No configuration files, no restarts, no friction.",
  },
  {
    number: "03",
    color: "#a56db6",
    icon: <Star className="h-6 w-6" />,
    title: "Create",
    description:
      "Build better buildings. Every add-on is designed to remove bottlenecks so you can focus on the architecture.",
  },
]

const principles = [
  {
    color: "#00a0d1",
    title: "Quality Over Quantity",
    description:
      "We manually review every submission for compatibility, performance, and usability before it goes live.",
  },
  {
    color: "#ffb333",
    title: "Open Ecosystem",
    description:
      "Any developer can submit. We believe the best tools come from architects who understand the daily workflow.",
  },
  {
    color: "#5eaeb6",
    title: "Always Compatible",
    description:
      "All add-ons are tested against the latest Archicad versions. Deprecated tools are flagged and archived.",
  },
  {
    color: "#f2616e",
    title: "Privacy First",
    description:
      "Add-ons never access project data without explicit consent. Your intellectual property stays yours.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60 bg-card">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-20 md:flex-row md:py-24">
            <div className="flex-1">
              <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[#a56db6]">
                How It Works
              </p>
              <h1 className="mb-5 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
                A better way to extend Archicad
              </h1>
              <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
                The Add-On Store is a curated ecosystem where architects find
                tools and developers find their audience. Here is how the
                pieces fit together.
              </p>
            </div>
            <div className="relative w-full max-w-sm flex-shrink-0">
              <div className="overflow-hidden rounded-2xl shadow-xl shadow-border/20">
                <Image
                  src="/images/about-illustration.jpg"
                  alt="Illustration showing the add-on ecosystem from creation to use"
                  width={400}
                  height={400}
                  className="h-auto w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-14 max-w-lg">
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground">
              Three steps. Zero friction.
            </h2>
            <p className="text-muted-foreground">
              We designed the experience to be as intuitive as the software you
              already use every day.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col">
                <div className="mb-5 flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: step.color + "15",
                      color: step.color,
                    }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="text-3xl font-bold"
                    style={{ color: step.color + "30" }}
                  >
                    {step.number}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Principles */}
        <section className="border-y border-border/60 bg-card">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="mb-14 max-w-lg">
              <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground">
                Our principles
              </h2>
              <p className="text-muted-foreground">
                These commitments guide every decision we make about what enters
                the store.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {principles.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-border/60 bg-background p-6"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                    <h3 className="text-sm font-semibold text-foreground">
                      {p.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* For Creators */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col items-center gap-10 md:flex-row">
            <div className="flex-1">
              <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[#5eaeb6]">
                For Creators
              </p>
              <h2 className="mb-5 text-balance text-3xl font-bold tracking-tight text-foreground">
                Built something great? Share it.
              </h2>
              <p className="mb-6 max-w-lg text-pretty leading-relaxed text-muted-foreground">
                The Creator Portal is designed for developers and power-users
                who build tools for the Archicad community. Submit your add-on,
                and our review team will handle the rest.
              </p>
              <ul className="mb-8 flex flex-col gap-3">
                {[
                  "Simple submission form with drag-and-drop upload",
                  "Dedicated review within 48 hours",
                  "Analytics dashboard for your published add-ons",
                  "Direct feedback channel from users",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5eaeb6]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="gap-2" asChild>
                <Link href="/submit">
                  Go to Creator Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="flex w-full max-w-xs flex-col gap-4">
              {[
                {
                  icon: <Upload className="h-5 w-5" />,
                  color: "#00a0d1",
                  label: "Add-ons submitted",
                  value: "340+",
                },
                {
                  icon: <Users className="h-5 w-5" />,
                  color: "#f2616e",
                  label: "Active creators",
                  value: "120+",
                },
                {
                  icon: <Download className="h-5 w-5" />,
                  color: "#a56db6",
                  label: "Total installs",
                  value: "85k+",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 rounded-xl border border-border/60 bg-card p-5"
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: stat.color + "15",
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
