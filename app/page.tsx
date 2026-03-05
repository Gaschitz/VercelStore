import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { StorefrontGallery } from "@/components/storefront-gallery"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Shield, Zap } from "lucide-react"

export default function StorefrontPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/60 bg-card">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-20 md:flex-row md:py-24">
            <div className="flex-1 text-center md:text-left">
              <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[#00a0d1]">
                For Archicad Professionals
              </p>
              <h1 className="mb-5 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Extend your design workflow
              </h1>
              <p className="mb-8 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
                Discover curated add-ons built by architects, for architects.
                Every tool is reviewed, tested, and ready for production work.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <Button size="lg" className="gap-2">
                  Browse Add-Ons
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/submit">Become a Creator</Link>
                </Button>
              </div>
            </div>

            <div className="relative w-full max-w-md flex-shrink-0">
              <div className="overflow-hidden rounded-2xl shadow-xl shadow-border/20">
                <Image
                  src="/images/hero-illustration.jpg"
                  alt="Archicad Add-On Store illustration showing modular architectural tools"
                  width={480}
                  height={480}
                  className="h-auto w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Value props */}
        <section className="border-b border-border/60">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border/60 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              {
                icon: <Shield className="h-5 w-5" />,
                color: "#00a0d1",
                title: "Verified & Tested",
                desc: "Every add-on is reviewed for compatibility and stability before it reaches the store.",
              },
              {
                icon: <Zap className="h-5 w-5" />,
                color: "#f2616e",
                title: "One-Click Install",
                desc: "Seamless integration with your Archicad environment. No manual setup required.",
              },
              {
                icon: <Sparkles className="h-5 w-5" />,
                color: "#a56db6",
                title: "Built by Experts",
                desc: "Created by practicing architects and BIM specialists who understand the craft.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 px-6 py-8"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: item.color + "15",
                    color: item.color,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className="mb-1 text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10">
            <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
              Browse Add-Ons
            </h2>
            <p className="text-muted-foreground">
              Find the right tools to accelerate your next project.
            </p>
          </div>
          <StorefrontGallery />
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
