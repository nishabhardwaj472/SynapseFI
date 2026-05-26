import { Link } from "@tanstack/react-router";
import { Zap, Quote } from "lucide-react";

export function AuthShell({ title, subtitle, children, footer }: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background grid lg:grid-cols-2">
      {/* Left brand panel */}
      <div className="hidden lg:flex relative overflow-hidden border-r border-border p-12 flex-col justify-between">
        {/* Background layers */}
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0 bg-dot-grid opacity-15" />

        {/* Ambient orbs */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-brand/15 blur-[120px] rounded-full animate-orb-drift" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-brand-purple/15 blur-[120px] rounded-full animate-orb-drift-reverse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-cyan/8 blur-[80px] rounded-full animate-float-slow" />

        {/* Right edge glow */}
        <div className="absolute top-0 right-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-cyan/30 to-transparent" />

        {/* Logo */}
        <Link to="/" className="relative flex items-center gap-2.5 z-10 group">
          <div className="size-8 rounded-lg bg-gradient-to-br from-brand-cyan via-brand to-brand-purple grid place-items-center shadow-lg shadow-brand/40 ring-1 ring-white/10 group-hover:scale-105 transition-transform duration-200">
            <Zap className="size-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-[15px] font-semibold tracking-tight">
            FinBridge <span className="text-gradient-brand">AI</span>
          </span>
        </Link>

        {/* Testimonial */}
        <div className="relative z-10 space-y-6 max-w-md">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-cyan text-glow-cyan">
            // the operating system for fintech
          </div>
          <div className="glass-deep rounded-2xl p-6 border-border/50 float-card relative">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-t-2xl" />
            <Quote className="size-5 text-brand-cyan/60 mb-4" />
            <p className="text-[17px] font-medium tracking-tight leading-snug text-balance">
              "FinBridge is what Stripe would build for the AI era. We replaced four vendors in a single sprint."
            </p>
            <div className="flex items-center gap-3 mt-6 pt-5 border-t border-border/50">
              <div className="size-10 rounded-full bg-gradient-to-br from-brand-purple to-brand ring-1 ring-white/10" />
              <div>
                <div className="text-sm font-medium">Maya Chen</div>
                <div className="text-xs text-muted-foreground">CTO, Drift Finance</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer trust badges */}
        <div className="relative z-10 text-[10px] font-mono text-muted-foreground/50 tracking-widest">
          SOC 2 · PCI DSS Level 1 · ISO 27001 · GDPR
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex flex-col p-6 sm:p-12 justify-center relative overflow-hidden">
        {/* Subtle ambient bg for form side */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,color-mix(in_oklab,var(--brand)_6%,transparent),transparent_60%)] pointer-events-none" />

        <Link to="/" className="lg:hidden flex items-center gap-2.5 mb-10 relative z-10">
          <div className="size-7 rounded-lg bg-gradient-to-br from-brand-cyan via-brand to-brand-purple ring-1 ring-white/10" />
          <span className="font-semibold tracking-tight">FinBridge <span className="text-brand-cyan">AI</span></span>
        </Link>

        <div className="w-full max-w-sm mx-auto animate-fade-up relative z-10">
          <h1 className="text-[28px] font-semibold tracking-tight">{title}</h1>
          {subtitle && (
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{subtitle}</p>
          )}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-sm text-muted-foreground">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

export function SocialButtons() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {["Google", "GitHub", "Apple"].map((p) => (
        <button
          key={p}
          className="flex items-center justify-center gap-2 h-10 rounded-xl border border-border bg-card/50 hover:bg-card/80 hover:border-border/80 text-sm transition-all duration-200 float-card group"
        >
          <span className="size-4 rounded-sm bg-gradient-to-br from-brand-cyan to-brand-purple ring-1 ring-white/10 shrink-0" />
          <span className="text-xs font-medium">{p}</span>
        </button>
      ))}
    </div>
  );
}
