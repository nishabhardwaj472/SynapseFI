import { createFileRoute } from "@tanstack/react-router";
import {
  Activity, Zap, ShieldAlert, TrendingUp, Wallet, Plug,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
  Tooltip, PieChart, Pie, Cell, BarChart, Bar,
} from "recharts";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader, StatCard } from "@/components/finbridge/page-header";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({ meta: [{ title: "Overview — FinBridge AI" }] }),
  component: DashboardHome,
});

const usage = Array.from({ length: 30 }, (_, i) => ({
  d: `${i + 1}`,
  calls: Math.round(30000 + Math.sin(i / 3) * 12000 + Math.random() * 8000 + i * 800),
  errors: Math.round(200 + Math.random() * 400),
}));

const pie = [
  { name: "Payments",     value: 38, color: "var(--brand)" },
  { name: "KYC",          value: 22, color: "var(--brand-cyan)" },
  { name: "Lending",      value: 18, color: "var(--brand-purple)" },
  { name: "Fraud",        value: 14, color: "var(--warning)" },
  { name: "Transactions", value:  8, color: "var(--success)" },
];

const revenue = Array.from({ length: 12 }, (_, i) => ({
  m: ["J","F","M","A","M","J","J","A","S","O","N","D"][i],
  v: Math.round(30 + Math.random() * 40 + i * 4),
}));

const tooltipStyle = {
  background: "oklch(0.13 0.016 265)",
  border: "1px solid oklch(1 0 0 / 8%)",
  borderRadius: 10,
  fontSize: 12,
  boxShadow: "0 8px 32px -4px oklch(0 0 0 / 60%)",
};

function DashboardHome() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <>
      <PageHeader
        title={`Good afternoon, ${firstName}`}
        description="Here's what's happening across your fintech stack today."
        action={
          <div className="flex gap-2">
            <Button variant="outline" className="bg-card/50 border-border/60 hover:border-border hover:bg-card/80 transition-all duration-200">
              Export
            </Button>
            <Button className="btn-glow bg-brand text-brand-foreground hover:bg-brand/90 ring-1 ring-brand/40 gap-1.5 font-medium">
              <Zap className="size-3.5" /> New integration
            </Button>
          </div>
        }
      />

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
        <StatCard label="Total API calls"       value="1.24M"   delta="↑ 12.4%"      hint="vs last week"  icon={<Activity    className="size-4" />} glowColor="cyan"    />
        <StatCard label="Active integrations"   value="12"      delta="+2"            hint="this month"    icon={<Plug        className="size-4" />} glowColor="brand"   />
        <StatCard label="Monthly usage"         value="62%"     delta="620k / 1M"     deltaTone="neutral"  icon={<TrendingUp  className="size-4" />}                     />
        <StatCard label="Success rate"          value="99.98%"  delta="↑ 0.02%"                           icon={<Zap         className="size-4" />} glowColor="success" />
        <StatCard label="Fraud alerts"          value="14"      delta="↓ 31%"         deltaTone="down" hint="this week" icon={<ShieldAlert className="size-4" />} glowColor="warning" />
        <StatCard label="Revenue (MTD)"         value="$48,210" delta="↑ 18.2%"                           icon={<Wallet      className="size-4" />} glowColor="purple"  />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* API Usage chart */}
        <Card className="lg:col-span-2 p-6 bg-card/50 border-border float-card glass relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_oklab,var(--brand-cyan)_8%,transparent),transparent)]  pointer-events-none" />
          <div className="flex items-center justify-between mb-6 relative z-10">
            <div>
              <div className="text-sm font-semibold">API Usage</div>
              <div className="text-xs text-muted-foreground mt-0.5">Last 30 days · all endpoints</div>
            </div>
            <Badge variant="outline" className="bg-card/60 font-mono text-[10px] border-brand-cyan/30 text-brand-cyan">+12.4% WoW</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={usage}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="oklch(0.84 0.16 198)" stopOpacity={0.5} />
                  <stop offset="60%"  stopColor="oklch(0.72 0.19 230)" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="oklch(0.72 0.19 230)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(1 0 0 / 4%)" vertical={false} />
              <XAxis dataKey="d" stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="calls" stroke="oklch(0.84 0.16 198)" strokeWidth={2} fill="url(#g1)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* API Categories pie */}
        <Card className="p-6 bg-card/50 border-border float-card glass relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-purple/30 to-transparent" />
          <div className="text-sm font-semibold mb-0.5">API Categories</div>
          <div className="text-xs text-muted-foreground mb-4">Distribution of usage</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pie} dataKey="value" innerRadius={52} outerRadius={82} paddingAngle={3} stroke="none">
                {pie.map((p) => <Cell key={p.name} fill={p.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {pie.map((p) => (
              <div key={p.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ background: p.color, boxShadow: `0 0 6px ${p.color}` }} />
                  <span className="text-muted-foreground">{p.name}</span>
                </div>
                <span className="font-mono">{p.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue bar chart */}
        <Card className="lg:col-span-2 p-6 bg-card/50 border-border float-card glass relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm font-semibold">Revenue Analytics</div>
              <div className="text-xs text-muted-foreground mt-0.5">Monthly recurring revenue from API usage</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenue}>
              <CartesianGrid stroke="oklch(1 0 0 / 4%)" vertical={false} />
              <XAxis dataKey="m" stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: "oklch(1 0 0 / 3%)" }} contentStyle={tooltipStyle} />
              <Bar dataKey="v" fill="oklch(0.72 0.19 230)" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Fraud alerts */}
        <Card className="p-6 bg-card/50 border-border float-card glass relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warning/30 to-transparent" />
          <div className="text-sm font-semibold mb-0.5">Recent Fraud Alerts</div>
          <div className="flex items-center gap-1.5 mb-4">
            <span className="text-xs text-muted-foreground">Sentinel AI</span>
            <span className="relative flex size-1.5">
              <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full size-1.5 bg-success" style={{ boxShadow: "0 0 5px var(--success)" }} />
            </span>
            <span className="text-xs text-success">live</span>
          </div>
          <div className="space-y-2.5">
            {[
              { id: "tx_98f2", amt: "$12,400", risk: 0.92, c: "destructive" },
              { id: "tx_72a1", amt: "$890",    risk: 0.81, c: "warning" },
              { id: "tx_a01c", amt: "$3,200",  risk: 0.74, c: "warning" },
              { id: "tx_5e90", amt: "$120",    risk: 0.68, c: "warning" },
            ].map((t, i) => (
              <div
                key={t.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-background/40 border border-border hover:border-border/80 hover:bg-background/60 transition-all duration-200 animate-fade-in group"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div
                  className="size-9 rounded-lg grid place-items-center shrink-0 transition-all duration-200"
                  style={{
                    background: `color-mix(in oklab, var(--${t.c}) 12%, transparent)`,
                    boxShadow: `inset 0 0 0 1px color-mix(in oklab, var(--${t.c}) 25%, transparent), 0 0 12px -4px color-mix(in oklab, var(--${t.c}) 30%, transparent)`,
                  }}
                >
                  <ShieldAlert className="size-4" style={{ color: `var(--${t.c})`, filter: `drop-shadow(0 0 3px var(--${t.c}))` }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-mono truncate">{t.id}</div>
                  <div className="text-xs text-muted-foreground">{t.amt}</div>
                </div>
                <div
                  className="text-xs font-mono font-semibold shrink-0"
                  style={{ color: `var(--${t.c})`, textShadow: `0 0 8px var(--${t.c})` }}
                >
                  {(t.risk * 100).toFixed(0)}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
