import { createFileRoute } from "@tanstack/react-router";
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid,
  ResponsiveContainer, Tooltip, BarChart, Bar, RadialBarChart, RadialBar, PolarAngleAxis,
} from "recharts";
import { DollarSign, Zap, Shield, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader, StatCard } from "@/components/finbridge/page-header";

export const Route = createFileRoute("/dashboard/analytics")({
  head: () => ({ meta: [{ title: "Analytics — FinBridge AI" }] }),
  component: Analytics,
});

const revenue = Array.from({ length: 30 }, (_, i) => ({
  d: i + 1, v: Math.round(1500 + Math.sin(i / 4) * 600 + i * 80 + Math.random() * 300),
}));
const latency = Array.from({ length: 24 }, (_, i) => ({
  h: i,
  p50: 22 + Math.round(Math.random() * 8),
  p95: 60 + Math.round(Math.random() * 25),
  p99: 110 + Math.round(Math.random() * 50),
}));
const fraud = Array.from({ length: 12 }, (_, i) => ({
  m: ["J","F","M","A","M","J","J","A","S","O","N","D"][i],
  blocked: Math.round(80 + Math.random() * 60),
  flagged: Math.round(120 + Math.random() * 80),
}));
const growth = [{ name: "Customers", value: 86, fill: "oklch(0.72 0.19 230)" }];

const tooltip = {
  background: "oklch(0.13 0.016 265)",
  border: "1px solid oklch(1 0 0 / 8%)",
  borderRadius: 10,
  fontSize: 12,
  boxShadow: "0 8px 32px -4px oklch(0 0 0 / 60%)",
};

function Analytics() {
  return (
    <>
      <PageHeader title="Analytics" description="Revenue, performance, fraud, and growth across your platform." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="MRR"                value="$48,210" delta="↑ 18.2%"  icon={<DollarSign className="size-4" />} glowColor="purple"  />
        <StatCard label="P95 latency"        value="62ms"    delta="↓ 8ms"   deltaTone="down" icon={<Zap    className="size-4" />} glowColor="cyan"    />
        <StatCard label="Fraud caught (30d)" value="$182k"   delta="↑ 24%"   icon={<Shield    className="size-4" />} glowColor="warning" />
        <StatCard label="Active customers"   value="2,481"   delta="↑ 11.4%" icon={<Users     className="size-4" />} glowColor="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* Revenue chart */}
        <Card className="lg:col-span-2 p-6 bg-card/50 border-border float-card glass relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_oklab,var(--brand-purple)_8%,transparent),transparent)] pointer-events-none" />
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div>
              <div className="text-sm font-semibold">Revenue (30d)</div>
              <div className="text-xs text-muted-foreground mt-0.5">Usage-based + subscription</div>
            </div>
            <Badge variant="outline" className="font-mono text-[10px] border-brand-purple/30 text-brand-purple">+18.2%</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenue}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="oklch(0.72 0.20 295)" stopOpacity={0.55} />
                  <stop offset="60%"  stopColor="oklch(0.72 0.20 295)" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="oklch(0.72 0.20 295)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(1 0 0 / 4%)" vertical={false} />
              <XAxis dataKey="d" stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltip} />
              <Area type="monotone" dataKey="v" stroke="oklch(0.72 0.20 295)" strokeWidth={2} fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Customer growth radial */}
        <Card className="p-6 bg-card/50 border-border float-card glass relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
          <div className="text-sm font-semibold mb-0.5">Customer Growth</div>
          <div className="text-xs text-muted-foreground mb-4">Toward annual goal of 3,000</div>
          <div className="relative">
            <ResponsiveContainer width="100%" height={200}>
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={growth} startAngle={90} endAngle={-270}>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar
                  background={{ fill: "oklch(1 0 0 / 5%)" }}
                  dataKey="value"
                  cornerRadius={20}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            {/* Center overlay */}
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none mt-4">
              <div className="text-3xl font-semibold tracking-tight text-gradient-brand">86%</div>
              <div className="text-xs text-muted-foreground">2,481 / 3,000</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Latency chart */}
        <Card className="p-6 bg-card/50 border-border float-card glass relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" />
          <div className="text-sm font-semibold mb-0.5">Request Latency</div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full inline-block" style={{ background: "oklch(0.84 0.16 198)", boxShadow: "0 0 6px oklch(0.84 0.16 198)" }} />
              P50
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full inline-block" style={{ background: "oklch(0.72 0.19 230)", boxShadow: "0 0 6px oklch(0.72 0.19 230)" }} />
              P95
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full inline-block" style={{ background: "oklch(0.72 0.20 295)", boxShadow: "0 0 6px oklch(0.72 0.20 295)" }} />
              P99
            </span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={latency}>
              <CartesianGrid stroke="oklch(1 0 0 / 4%)" vertical={false} />
              <XAxis dataKey="h" stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltip} />
              <Line dataKey="p50" stroke="oklch(0.84 0.16 198)" strokeWidth={2} dot={false} />
              <Line dataKey="p95" stroke="oklch(0.72 0.19 230)" strokeWidth={2} dot={false} />
              <Line dataKey="p99" stroke="oklch(0.72 0.20 295)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Fraud trends chart */}
        <Card className="p-6 bg-card/50 border-border float-card glass relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warning/40 to-transparent" />
          <div className="text-sm font-semibold mb-0.5">Fraud Trends</div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full inline-block" style={{ background: "oklch(0.84 0.18 75)", boxShadow: "0 0 6px oklch(0.84 0.18 75)" }} />
              Flagged
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full inline-block" style={{ background: "oklch(0.62 0.24 27)", boxShadow: "0 0 6px oklch(0.62 0.24 27)" }} />
              Blocked
            </span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={fraud}>
              <CartesianGrid stroke="oklch(1 0 0 / 4%)" vertical={false} />
              <XAxis dataKey="m" stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.60 0.015 255)" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: "oklch(1 0 0 / 3%)" }} contentStyle={tooltip} />
              <Bar dataKey="flagged" stackId="a" fill="oklch(0.84 0.18 75)" radius={[0,0,0,0]} />
              <Bar dataKey="blocked" stackId="a" fill="oklch(0.62 0.24 27)" radius={[5,5,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </>
  );
}
