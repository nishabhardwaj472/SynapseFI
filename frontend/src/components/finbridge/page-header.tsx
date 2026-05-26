import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

export function PageHeader({ title, description, action }: {
  title: string; description?: string; action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8 animate-fade-up">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && (
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, delta, deltaTone = "up", icon, hint, glowColor }: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral";
  icon?: ReactNode;
  hint?: string;
  glowColor?: "brand" | "cyan" | "purple" | "success" | "warning";
}) {
  const toneColor =
    deltaTone === "up" ? "text-success" :
    deltaTone === "down" ? "text-destructive" :
    "text-muted-foreground";

  const glowMap: Record<string, string> = {
    brand:   "color-mix(in oklab, var(--brand) 20%, transparent)",
    cyan:    "color-mix(in oklab, var(--brand-cyan) 20%, transparent)",
    purple:  "color-mix(in oklab, var(--brand-purple) 20%, transparent)",
    success: "color-mix(in oklab, var(--success) 20%, transparent)",
    warning: "color-mix(in oklab, var(--warning) 20%, transparent)",
  };
  const glowShadow = glowColor ? `0 0 16px -4px ${glowMap[glowColor]}` : undefined;

  return (
    <Card
      className="p-5 bg-card/50 border-border float-card glass relative overflow-hidden group"
      style={glowColor ? { boxShadow: `var(--shadow-float), ${glowMap[glowColor]} 0 0 30px -10px` } : undefined}
    >
      {/* Subtle inner top glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      <div className="flex items-start justify-between mb-3">
        <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground">{label}</div>
        {icon && (
          <div
            className="text-muted-foreground group-hover:text-foreground transition-colors p-1.5 rounded-lg"
            style={{
              background: glowColor ? glowMap[glowColor] : "oklch(1 0 0 / 4%)",
              boxShadow: glowShadow,
            }}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="text-2xl font-semibold tracking-tight stat-value">{value}</div>

      <div className="mt-1.5 flex items-center gap-1.5 text-xs">
        {delta && deltaTone !== "neutral" && (
          <span className={`flex items-center gap-0.5 font-medium ${toneColor}`}>
            {deltaTone === "up" ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
            {delta}
          </span>
        )}
        {delta && deltaTone === "neutral" && (
          <span className={`font-medium ${toneColor}`}>{delta}</span>
        )}
        {hint && <span className="text-muted-foreground">{hint}</span>}
      </div>
    </Card>
  );
}
