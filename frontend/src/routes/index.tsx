import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Check, Code2, ShieldCheck, Sparkles, Zap, Cpu, Layers,
  BarChart3, Lock, Webhook, Quote, Star, Github, Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SiteNav } from "@/components/finbridge/site-nav";
import { ApiFlow } from "@/components/finbridge/api-flow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FinBridge AI — Unified Banking APIs for Fintech Startups" },
      { name: "description", content: "Build fintech products faster with one API for payments, KYC, lending, fraud detection, and transactions. AI-driven compliance." },
      { property: "og:title", content: "FinBridge AI — Unified Banking APIs" },
      { property: "og:description", content: "Connect to global financial infrastructure through a single integration." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* Hero */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        {/* Layered ambient orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-brand/18 blur-[160px] rounded-full pointer-events-none animate-orb-drift" />
        <div className="absolute top-10 left-1/4 w-[400px] h-[300px] bg-brand-cyan/10 blur-[100px] rounded-full pointer-events-none animate-orb-drift-reverse" />
        <div className="absolute top-20 right-1/4 w-[350px] h-[250px] bg-brand-purple/10 blur-[90px] rounded-full pointer-events-none animate-float-slow" />
        <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
        <div className="absolute inset-0 bg-dot-grid opacity-15 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center text-center animate-fade-up">
            <Badge variant="outline" className="gap-2 px-3 py-1.5 bg-card/60 border-brand-cyan/30 text-brand-cyan glass">
              <span className="relative flex size-2">
                <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-brand-cyan" style={{ boxShadow: "0 0 6px var(--brand-cyan)" }} />
              </span>
              Now supporting SEPA Instant &amp; FedNow
            </Badge>
            <h1 className="mt-7 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.03] text-balance max-w-4xl">
              Build Fintech Products Faster with{" "}
              <span className="text-gradient-brand">Unified Banking APIs</span>
            </h1>
            <p className="mt-7 max-w-[58ch] text-lg text-muted-foreground leading-relaxed text-pretty">
              Connect to global financial infrastructure through a single integration.
              Orchestrate payments, identity verification, and lending with AI-driven compliance.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link to="/signup">
                <Button size="lg" className="btn-glow bg-brand text-brand-foreground hover:bg-brand/90 ring-1 ring-brand/50 gap-2 font-semibold px-7">
                  <Zap className="size-4" /> Get API Keys
                </Button>
              </Link>
              <Link to="/dashboard/marketplace">
                <Button size="lg" variant="outline" className="bg-card/50 border-border/70 hover:border-border hover:bg-card/80 gap-2 transition-all duration-200">
                  Explore APIs <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-mono text-muted-foreground/60 uppercase tracking-[0.15em]">
              <span>SOC 2 Type II</span><span className="opacity-20">·</span>
              <span>PCI DSS Level 1</span><span className="opacity-20">·</span>
              <span>ISO 27001</span><span className="opacity-20">·</span>
              <span>GDPR</span>
            </div>
          </div>
          <div className="mt-20 animate-fade-up" style={{ animationDelay: "150ms" }}>
            <ApiFlow />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 border-t border-border bg-card/20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-mono uppercase tracking-widest text-brand-cyan mb-3">// platform</div>
            <h2 className="text-4xl font-semibold tracking-tight">One platform. Every financial primitive.</h2>
            <p className="mt-3 text-muted-foreground">From card issuance to KYC, route every banking workflow through a single AI-optimized gateway.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { Icon: Layers,     title: "Unified Ledger",      desc: "Synchronize transactions across 40+ global banking institutions with a single schema.", c: "brand" },
              { Icon: Cpu,        title: "AI Risk Engine",       desc: "Real-time fraud detection trained on billion-scale fintech datasets.", c: "brand-cyan" },
              { Icon: ShieldCheck,title: "Compliant by Design",  desc: "SOC2 + GDPR ready infrastructure with automated KYC auditing modules.", c: "brand-purple" },
              { Icon: Webhook,    title: "Realtime Webhooks",    desc: "Sub-100ms event delivery with guaranteed exactly-once semantics.", c: "brand-cyan" },
              { Icon: BarChart3,  title: "Deep Analytics",       desc: "Revenue, latency, fraud trends and customer growth in one dashboard.", c: "brand" },
              { Icon: Lock,       title: "Zero-trust Vault",     desc: "Hardware-backed key storage and per-tenant encryption envelopes.", c: "brand-purple" },
            ].map((f, i) => (
              <Card key={f.title}
                className="p-6 bg-card/50 border-border float-card glass group hover:border-brand/30 relative overflow-hidden"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />
                <div
                  className="size-11 rounded-xl grid place-items-center mb-5 transition-all duration-300 group-hover:scale-105"
                  style={{
                    background: `color-mix(in oklab, var(--${f.c}) 14%, transparent)`,
                    boxShadow: `0 0 20px -6px color-mix(in oklab, var(--${f.c}) 40%, transparent), inset 0 0 0 1px color-mix(in oklab, var(--${f.c}) 25%, transparent)`,
                  }}
                >
                  <f.Icon className="size-5" style={{ color: `var(--${f.c})`, filter: `drop-shadow(0 0 4px var(--${f.c}))` }} />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendation */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-brand-purple mb-3">// ai recommender</div>
            <h2 className="text-4xl font-semibold tracking-tight">Describe your idea. Get your stack.</h2>
            <p className="mt-4 text-muted-foreground max-w-prose">
              Our AI assistant analyzes your product, regulatory geography and growth model, then assembles a recommended API bundle with confidence scores and cost projections.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Natural-language startup brief",
                "Bundle suggestions with 95%+ confidence",
                "Estimated monthly cost & latency",
                "One-click activation flow",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm">
                  <div className="size-5 rounded-full bg-brand/15 grid place-items-center ring-1 ring-brand/30">
                    <Check className="size-3 text-brand-cyan" strokeWidth={3} />
                  </div>
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/dashboard/recommendations" className="inline-block mt-8">
              <Button variant="outline" className="bg-card/60 gap-2">
                Try the AI assistant <Sparkles className="size-4 text-brand-purple" />
              </Button>
            </Link>
          </div>

          <Card className="p-6 bg-card/50 glass-deep border-border/60 float-card gradient-border relative overflow-hidden">
            <div className="flex items-center gap-3 pb-4 border-b border-border/60">
              <div
                className="size-9 rounded-full bg-gradient-to-br from-brand-purple to-brand grid place-items-center animate-ai-pulse"
                style={{ boxShadow: "0 0 20px -4px var(--glow-purple)" }}
              >
                <Sparkles className="size-4 text-white" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-sm font-semibold">FinBridge Assistant</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="size-1.5 rounded-full bg-success inline-block" style={{ boxShadow: "0 0 5px var(--success)" }} />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">online · v4.2</span>
                </div>
              </div>
            </div>
            <div className="pt-5 space-y-4">
              <div className="text-sm text-muted-foreground">Describe your product →</div>
              <div className="p-3 rounded-lg bg-background/60 border border-border italic text-sm">
                "I'm building a buy-now-pay-later app for creators in LATAM."
              </div>
              <div className="text-xs font-mono uppercase tracking-widest text-brand-cyan">Recommended bundle</div>
              <div className="space-y-2">
                {[
                  { name: "Atlas Loan Engine", match: 98, color: "brand-purple" },
                  { name: "Verifi Global KYC",  match: 96, color: "brand-cyan"   },
                  { name: "Sentinel Fraud AI",  match: 92, color: "brand"        },
                  { name: "Stripe Connect Pro", match: 89, color: "brand-cyan"   },
                ].map((r) => (
                  <div key={r.name} className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/60 hover:border-brand/30 transition-all duration-200">
                    <div className="flex items-center gap-3">
                      <div className="size-2 rounded-full" style={{ background: `var(--${r.color})`, boxShadow: `0 0 6px var(--${r.color})` }} />
                      <span className="text-sm">{r.name}</span>
                    </div>
                    <span className="text-[10px] font-mono font-semibold" style={{ color: `var(--${r.color})`, textShadow: `0 0 8px var(--${r.color})` }}>{r.match}% MATCH</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border text-xs text-muted-foreground">
                <span>Est. cost</span>
                <span className="font-mono text-foreground">$1,240 / mo</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 border-t border-border bg-card/20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-mono uppercase tracking-widest text-brand-cyan mb-3">// pricing</div>
            <h2 className="text-4xl font-semibold tracking-tight">Pay for what you use.</h2>
            <p className="mt-3 text-muted-foreground">Transparent usage-based pricing. No seat fees, no surprises.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { name: "Hobby", price: "$0", desc: "For tinkering and prototypes.", features: ["10k API calls / mo", "Sandbox endpoints", "Community support"], cta: "Start free" },
              { name: "Startup", price: "$249", desc: "For growing fintech teams.", features: ["1M API calls / mo", "All marketplace APIs", "AI recommender", "Webhook delivery SLAs"], cta: "Start trial", featured: true },
              { name: "Enterprise", price: "Custom", desc: "For regulated platforms at scale.", features: ["Unlimited volume", "VPC peering", "Dedicated risk model", "24/7 on-call support"], cta: "Talk to sales" },
            ].map((p) => (
              <Card key={p.name} className={`p-7 bg-card/50 border-border float-card glass relative overflow-hidden ${p.featured ? "gradient-border" : ""}`}
                style={p.featured ? { boxShadow: "var(--shadow-glow-brand)" } : undefined}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />
                {p.featured && <Badge className="mb-3 bg-brand text-brand-foreground">Most popular</Badge>}
                <div className="text-sm text-muted-foreground">{p.name}</div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
                  {p.price !== "Custom" && <span className="text-muted-foreground text-sm">/mo</span>}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <ul className="mt-6 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 text-brand-cyan" /> {f}
                    </li>
                  ))}
                </ul>
                <Button className={`w-full mt-7 ${p.featured ? "bg-brand text-brand-foreground hover:bg-brand/90" : ""}`} variant={p.featured ? "default" : "outline"}>
                  {p.cta}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-mono uppercase tracking-widest text-brand-cyan mb-3">// loved by builders</div>
            <h2 className="text-4xl font-semibold tracking-tight">Trusted by next-gen fintech teams.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { name: "Maya Chen", role: "CTO, Drift Finance", quote: "We replaced four vendors with FinBridge in two weeks. Latency dropped 40%." },
              { name: "Idris Okafor", role: "Founder, Kola Pay", quote: "The AI recommender shaped our entire compliance stack. It's like having a fintech architect on staff." },
              { name: "Lena Petrova", role: "Head of Risk, Northern Capital", quote: "Sentinel Fraud AI caught patterns our internal models missed for years." },
            ].map((t, i) => (
              <Card key={t.name} className="p-6 bg-card/50 border-border float-card glass relative overflow-hidden animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/15 to-transparent" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="size-3.5 fill-brand-cyan text-brand-cyan" />)}
                </div>
                <Quote className="size-5 text-muted-foreground mb-3" />
                <p className="text-sm leading-relaxed">{t.quote}</p>
                <div className="mt-5 pt-5 border-t border-border">
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Developer-first */}
      <section className="py-24 border-t border-border bg-card/20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-brand-cyan mb-3">// developer-first</div>
            <h2 className="text-4xl font-semibold tracking-tight">Built by engineers, for engineers.</h2>
            <p className="mt-4 text-muted-foreground max-w-prose">
              Typed SDKs in 8 languages, OpenAPI 3.1 specs, Postman collections, idempotency keys by default, and a CLI you'll actually want to use.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["TypeScript", "Python", "Go", "Rust", "Ruby", "PHP", "Java", "Kotlin"].map((l) => (
                <Badge key={l} variant="outline" className="bg-card/60 font-mono text-xs">{l}</Badge>
              ))}
            </div>
          </div>
          <Card className="p-0 border-border overflow-hidden terminal-panel float-card">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-card/30">
              <div className="flex gap-1.5">
                <div className="size-2.5 rounded-full bg-destructive/40" />
                <div className="size-2.5 rounded-full bg-warning/40" />
                <div className="size-2.5 rounded-full bg-success/40" />
              </div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">finbridge-sdk.ts</div>
              <Code2 className="size-3.5 text-muted-foreground" />
            </div>
            <pre className="p-5 text-xs font-mono leading-relaxed overflow-x-auto">
<span className="text-brand-purple">import</span>{" "}<span>{"{ FinBridge }"}</span>{" "}<span className="text-brand-purple">from</span>{" "}<span className="text-success">'@finbridge/sdk'</span>
{"\n\n"}
<span className="text-brand-purple">const</span> client = <span className="text-brand-purple">new</span> <span className="text-brand-cyan">FinBridge</span>({"{"}{"\n"}
{"  "}apiKey: process.env.<span className="text-warning">FB_SECRET</span>,{"\n"}
{"}"});{"\n\n"}
<span className="text-muted-foreground">{"// AI-routed verification across 190+ countries"}</span>{"\n"}
<span className="text-brand-purple">const</span> result = <span className="text-brand-purple">await</span> client.kyc.<span className="text-brand-cyan">verify</span>({"{"}{"\n"}
{"  "}type: <span className="text-success">'biometric'</span>,{"\n"}
{"  "}level: <span className="text-success">'advanced'</span>,{"\n"}
{"}"});{"\n\n"}
console.<span className="text-brand-cyan">log</span>(result.status); <span className="text-muted-foreground">{"// → 'verified'"}</span>
            </pre>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,color-mix(in_oklab,var(--brand)_12%,transparent),transparent_65%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,color-mix(in_oklab,var(--brand-cyan)_6%,transparent),transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">Ship in days,<br />not quarters.</h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-prose mx-auto leading-relaxed">Start with a free sandbox key. Go live whenever you're ready.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/signup">
              <Button size="lg" className="btn-glow bg-brand text-brand-foreground hover:bg-brand/90 ring-1 ring-brand/40 gap-2 font-semibold px-8">
                Create account <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="bg-card/50 border-border/70 hover:bg-card/80 hover:border-border transition-all duration-200">View live demo</Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-12 relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/25 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row gap-10 justify-between">
          <div className="space-y-3 max-w-xs">
            <div className="flex items-center gap-2">
              <div className="size-6 rounded-md bg-gradient-to-br from-brand-cyan via-brand to-brand-purple" />
              <span className="font-semibold tracking-tight">FinBridge <span className="text-brand-cyan">AI</span></span>
            </div>
            <p className="text-sm text-muted-foreground">Next-generation financial infrastructure for the AI economy.</p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="size-8 rounded-md bg-card/60 grid place-items-center text-muted-foreground hover:text-foreground"><Github className="size-4" /></a>
              <a href="#" className="size-8 rounded-md bg-card/60 grid place-items-center text-muted-foreground hover:text-foreground"><Twitter className="size-4" /></a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-12">
            {[
              { title: "Product", links: ["Marketplace", "AI Recommender", "Pricing", "Changelog"] },
              { title: "Developers", links: ["Documentation", "API Reference", "SDKs", "Status"] },
              { title: "Company", links: ["About", "Security", "Customers", "Contact"] },
            ].map((c) => (
              <div key={c.title} className="space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{c.title}</div>
                {c.links.map((l) => (
                  <a key={l} href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 mt-12 pt-6 border-t border-border flex justify-between text-xs text-muted-foreground">
          <span>© 2026 FinBridge Technologies Inc.</span>
          <span className="font-mono">v4.2.0 · all systems operational</span>
        </div>
      </footer>
    </div>
  );
}
