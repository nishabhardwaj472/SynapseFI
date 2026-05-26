import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  CreditCard, Fingerprint, Banknote, ShieldCheck, ArrowLeftRight,
  Search, Flame, TrendingUp, Building2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/finbridge/page-header";

export const Route = createFileRoute("/dashboard/marketplace")({
  head: () => ({ meta: [{ title: "API Marketplace — FinBridge AI" }] }),
  component: Marketplace,
});

const categories = ["All", "Payments", "Identity", "Lending", "Fraud", "Banking", "Treasury"] as const;

const apis = [
  { name: "Stripe Connect Pro", cat: "Payments", icon: CreditCard, color: "brand", price: "$0.02 / tx", pop: 98, active: true, desc: "Multi-party marketplace payments & global payouts." },
  { name: "Verifi Global KYC", cat: "Identity", icon: Fingerprint, color: "brand-cyan", price: "$0.45 / req", pop: 96, active: true, desc: "Biometric liveness + document verification in 190+ countries." },
  { name: "Atlas Loan Engine", cat: "Lending", icon: Banknote, color: "brand-purple", price: "Usage-based", pop: 92, active: false, desc: "Instant credit assessment and disbursement infrastructure." },
  { name: "Sentinel Fraud AI", cat: "Fraud", icon: ShieldCheck, color: "warning", price: "$0.01 / event", pop: 89, active: true, desc: "Real-time transaction monitoring with ML risk scoring." },
  { name: "Vault Transactions", cat: "Banking", icon: ArrowLeftRight, color: "success", price: "$0.005 / tx", pop: 84, active: false, desc: "Unified transaction history across 40+ institutions." },
  { name: "Treasury Yield API", cat: "Treasury", icon: TrendingUp, color: "brand", price: "0.1% AUM", pop: 78, active: false, desc: "Programmable yield on idle balances, instant settle." },
  { name: "Open Banking Connect", cat: "Banking", icon: Building2, color: "brand-cyan", price: "$0.10 / link", pop: 76, active: false, desc: "Account linking across 12,000+ global banks." },
  { name: "RegRoute Compliance", cat: "Identity", icon: ShieldCheck, color: "brand-purple", price: "Tier-based", pop: 71, active: false, desc: "Automated AML, OFAC and PEP screening." },
];

function Marketplace() {
  const [active, setActive] = useState<string>("All");
  const [q, setQ] = useState("");

  const filtered = apis.filter(a =>
    (active === "All" || a.cat === active) &&
    (q === "" || a.name.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <>
      <PageHeader
        title="API Marketplace"
        description="Browse 200+ specialized financial integrations."
        action={
          <Badge variant="outline" className="gap-1.5 bg-card/60">
            <Flame className="size-3 text-warning" /> 4 trending this week
          </Badge>
        }
      />

      <Card className="p-3 mb-6 bg-card/60 border-border flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search APIs..." className="pl-9 bg-background/60 border-border" />
        </div>
        <div className="flex gap-1 flex-wrap">
          {categories.map((c) => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                active === c
                  ? "bg-brand text-brand-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}>
              {c}
            </button>
          ))}
        </div>
      </Card>

      <div className="mb-6">
        <div className="text-xs font-mono uppercase tracking-widest text-warning mb-3 flex items-center gap-2">
          <Flame className="size-3" /> Trending now
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {apis.slice(0, 4).map((a) => (
            <ApiCard key={a.name} {...a} compact />
          ))}
        </div>
      </div>

      <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">All APIs ({filtered.length})</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((a) => <ApiCard key={a.name} {...a} />)}
      </div>
    </>
  );
}

function ApiCard({
  name, cat, icon: Icon, color, price, pop, active, desc, compact,
}: typeof apis[number] & { compact?: boolean }) {
  return (
    <Card className={`p-5 bg-card/60 border-border hover:border-brand/40 transition-all group ${compact ? "" : ""}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="size-10 rounded-lg grid place-items-center group-hover:scale-105 transition-transform"
          style={{ background: `color-mix(in oklab, var(--${color}) 15%, transparent)` }}>
          <Icon className="size-5" style={{ color: `var(--${color})` }} />
        </div>
        <div className="flex flex-col items-end gap-1">
          <Badge variant="outline" className="text-[10px] font-mono uppercase bg-card">{cat}</Badge>
          <div className="flex items-center gap-1.5">
            <span className={`size-1.5 rounded-full ${active ? "bg-success animate-pulse" : "bg-muted-foreground/40"}`} />
            <span className="text-[10px] text-muted-foreground">{active ? "Active" : "Available"}</span>
          </div>
        </div>
      </div>
      <h3 className="font-medium">{name}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{desc}</p>
      <div className="mt-4 flex items-center gap-1.5">
        <div className="flex-1 h-1 rounded-full bg-background overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand-cyan to-brand" style={{ width: `${pop}%` }} />
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">{pop}</span>
      </div>
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
        <span className="text-xs font-mono">{price}</span>
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" className="h-7 text-xs">Docs</Button>
          <Button size="sm" className={`h-7 text-xs ${active ? "bg-card text-foreground border border-border hover:bg-card" : "bg-brand text-brand-foreground hover:bg-brand/90"}`}>
            {active ? "Manage" : "Activate"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
