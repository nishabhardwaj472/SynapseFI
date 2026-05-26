import { Banknote, Building2, ShieldCheck, Sparkles, CreditCard, Fingerprint } from "lucide-react";

const nodes = [
  { x: 14, y: 25, label: "KYC",      Icon: Fingerprint, color: "var(--brand-cyan)",   delay: "0s" },
  { x: 14, y: 75, label: "Payments", Icon: CreditCard,  color: "var(--brand)",        delay: "0.3s" },
  { x: 86, y: 20, label: "Banks",    Icon: Building2,   color: "var(--brand-cyan)",   delay: "0.6s" },
  { x: 86, y: 50, label: "Lending",  Icon: Banknote,    color: "var(--brand-purple)", delay: "0.9s" },
  { x: 86, y: 80, label: "Fraud",    Icon: ShieldCheck, color: "var(--warning)",      delay: "1.2s" },
];

export function ApiFlow() {
  return (
    <div className="relative w-full aspect-[21/9] rounded-2xl border border-border bg-card/30 overflow-hidden glass-deep">
      {/* Layered background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-dot-grid opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,color-mix(in_oklab,var(--brand)_14%,transparent),transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,color-mix(in_oklab,var(--brand-cyan)_8%,transparent),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_50%,color-mix(in_oklab,var(--brand-purple)_8%,transparent),transparent_40%)]" />

      {/* SVG lines with glow filter */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="flowGradLeft" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="oklch(0.84 0.16 198)" stopOpacity="0.05" />
            <stop offset="50%"  stopColor="oklch(0.72 0.19 230)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="oklch(0.72 0.19 230)" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="flowGradRight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="oklch(0.72 0.19 230)" stopOpacity="0.1" />
            <stop offset="50%"  stopColor="oklch(0.72 0.19 230)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="oklch(0.72 0.20 295)" stopOpacity="0.05" />
          </linearGradient>
          <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="hubGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Lines from left nodes to center */}
        {nodes.slice(0, 2).map((n, i) => (
          <line
            key={`l-${i}`}
            x1={n.x + 6} y1={n.y}
            x2={50} y2={50}
            stroke="url(#flowGradLeft)"
            strokeWidth="0.5"
            filter="url(#lineGlow)"
            className="animate-flow"
            style={{ animationDelay: n.delay }}
          />
        ))}

        {/* Lines from center to right nodes */}
        {nodes.slice(2).map((n, i) => (
          <line
            key={`r-${i}`}
            x1={50} y1={50}
            x2={n.x - 6} y2={n.y}
            stroke="url(#flowGradRight)"
            strokeWidth="0.5"
            filter="url(#lineGlow)"
            className="animate-flow"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}

        {/* Moving particle dots */}
        {nodes.slice(0, 2).map((n, i) => (
          <circle key={`pd-${i}`} r="0.8" fill="oklch(0.84 0.16 198)" opacity="0.8" filter="url(#hubGlow)">
            <animateMotion
              dur={`${2.5 + i * 0.5}s`}
              repeatCount="indefinite"
              path={`M ${n.x + 6},${n.y} L 50,50`}
            />
            <animate attributeName="opacity" values="0;0.8;0" dur={`${2.5 + i * 0.5}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {nodes.slice(2).map((n, i) => (
          <circle key={`pd-r-${i}`} r="0.8" fill="oklch(0.72 0.20 295)" opacity="0.8" filter="url(#hubGlow)">
            <animateMotion
              dur={`${2.2 + i * 0.4}s`}
              repeatCount="indefinite"
              path={`M 50,50 L ${n.x - 6},${n.y}`}
            />
            <animate attributeName="opacity" values="0;0.8;0" dur={`${2.2 + i * 0.4}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>

      {/* Center hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="relative">
          {/* Outer pulse rings */}
          <div className="absolute inset-0 rounded-2xl scale-[1.6] bg-brand/10 animate-pulse" style={{ animationDuration: "2.5s" }} />
          <div className="absolute inset-0 rounded-2xl scale-[2.2] bg-brand/5 animate-pulse" style={{ animationDuration: "2.5s", animationDelay: "0.4s" }} />
          <div
            className="size-20 rounded-2xl bg-gradient-to-br from-brand via-brand-purple to-brand-cyan grid place-items-center shadow-2xl animate-pulse-ring relative"
            style={{ boxShadow: "0 0 40px -4px var(--glow-brand), 0 0 80px -16px var(--glow-purple), inset 0 1px 0 oklch(1 0 0 / 20%)" }}
          >
            <Sparkles className="size-8 text-white" strokeWidth={1.5} />
          </div>
          <div className="mt-3 text-center">
            <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-brand-cyan text-glow-cyan">FinBridge Core</div>
          </div>
        </div>
      </div>

      {/* Peripheral nodes */}
      {nodes.map((n) => (
        <div
          key={n.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
          style={{ left: `${n.x}%`, top: `${n.y}%`, animationDelay: n.delay }}
        >
          <div className="flex flex-col items-center gap-1.5 animate-float" style={{ animationDelay: n.delay }}>
            <div
              className="size-12 rounded-xl glass-deep grid place-items-center ring-1 ring-white/10 transition-transform hover:scale-110"
              style={{
                boxShadow: `0 0 20px -6px ${n.color}, inset 0 1px 0 oklch(1 0 0 / 10%)`,
              }}
            >
              <n.Icon className="size-5" style={{ color: n.color, filter: `drop-shadow(0 0 4px ${n.color})` }} />
            </div>
            <div className="text-[9px] font-mono uppercase tracking-[0.15em] text-muted-foreground">{n.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
