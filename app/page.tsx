import Link from "next/link";
import { Wrench, BookOpenText, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/wordmark";

const features = [
  {
    icon: Wrench,
    title: "Knows your exact car",
    body: "Year, trim, engine, build sheet. Every answer is tuned to what's actually in your driveway.",
  },
  {
    icon: BookOpenText,
    title: "Reads your manual",
    body: "147,000 pages of service documentation, parsed and ready. No more PDF scrolling at 11pm.",
  },
  {
    icon: Users,
    title: "Learns from the community",
    body: "Forums, Reddit, YouTube — distilled into one answer with sources. The 47-page thread is over.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-bg">
      {/* Vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hero-vignette"
      />

      {/* Nav */}
      <header className="relative z-20">
        <div className="container flex h-16 items-center justify-between">
          <Wordmark />
          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="#how">How it works</Link>
            </Button>
            <Button asChild variant="default" size="sm">
              <Link href="/chat">Open Garage</Link>
            </Button>
          </nav>
        </div>
        <div className="hairline-b" />
      </header>

      {/* Hero */}
      <section className="relative z-10">
        <div className="container pt-24 pb-28 md:pt-36 md:pb-40">
          <div className="max-w-4xl">
            <p className="mb-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-px w-8 bg-white/20" />
              For people who turn their own wrenches
            </p>
            <h1 className="text-[44px] leading-[1.02] tracking-tighter sm:text-[56px] md:text-[72px] lg:text-[84px] font-medium text-foreground">
              Your garage,
              <br />
              <span className="text-foreground/95">finally intelligent.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
              Ask anything about your car. Get answers from your manual, the
              forums, and the people who&apos;ve been there — in one quiet,
              focused workspace.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Button asChild size="xl" variant="default">
                <Link href="/chat">Open Garage</Link>
              </Button>
              <Button asChild size="xl" variant="ghost">
                <Link href="#how">How it works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="how" className="relative z-10">
        <div className="hairline-t" />
        <div className="container py-20 md:py-28">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-4">
              The workspace
            </p>
            <h2 className="text-3xl md:text-4xl tracking-tight font-medium leading-tight">
              One pane. Your car&apos;s entire knowledge graph.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="glass rounded-xl p-7 transition-all duration-300 ease-confident hover:bg-white/[0.025]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white/[0.04] border border-white/[0.06] mb-7">
                  <Icon className="h-4 w-4 text-foreground/85" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-medium tracking-tight mb-2">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet CTA */}
      <section className="relative z-10">
        <div className="hairline-t" />
        <div className="container py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl tracking-tight font-medium leading-tight">
                Less searching.
                <br />
                <span className="text-muted-foreground">More fixing.</span>
              </h2>
            </div>
            <Button asChild size="lg" variant="outline">
              <Link href="/chat">Open the garage →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10">
        <div className="hairline-t" />
        <div className="container flex flex-col sm:flex-row items-start sm:items-center justify-between py-10 gap-4">
          <Wordmark />
          <p className="text-xs text-muted-foreground tracking-wide">
            Built for people who get shit done.
          </p>
        </div>
      </footer>
    </div>
  );
}
