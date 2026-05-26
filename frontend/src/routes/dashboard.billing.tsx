import { createFileRoute } from "@tanstack/react-router";
import { Check, CreditCard, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader, StatCard } from "@/components/finbridge/page-header";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

export const Route = createFileRoute("/dashboard/billing")({
  head: () => ({ meta: [{ title: "Billing — FinBridge AI" }] }),
  component: Billing,
});

const plans = [
  { name: "Hobby", price: "$0", desc: "Tinkering and prototypes.", features: ["10k calls / mo", "Community support"], cta: "Downgrade" },
  { name: "Startup", price: "$249", desc: "Growing fintech teams.", features: ["1M calls / mo", "All marketplace APIs", "AI recommender"], cta: "Current plan", current: true },
  { name: "Enterprise", price: "Custom", desc: "Regulated platforms at scale.", features: ["Unlimited volume", "VPC peering", "24/7 on-call"], cta: "Upgrade" },
];

const invoices = [
  { id: "INV-4291", date: "2026-05-01", amount: "$1,489.20", status: "Paid" },
  { id: "INV-4190", date: "2026-04-01", amount: "$1,302.40", status: "Paid" },
  { id: "INV-4082", date: "2026-03-01", amount: "$1,178.10", status: "Paid" },
  { id: "INV-3971", date: "2026-02-01", amount: "$982.00", status: "Paid" },
];

const usage = [
  { api: "Payments", calls: "412k", cost: "$824.00" },
  { api: "KYC", calls: "82k", cost: "$369.00" },
  { api: "Fraud Detection", calls: "612k", cost: "$61.20" },
  { api: "Lending", calls: "12k", cost: "$240.00" },
];

function Billing() {
  return (
    <>
      <PageHeader
        title="Billing"
        description="Manage subscription, monitor usage, and download invoices."
        action={<Button variant="outline" className="bg-card/60 gap-1.5"><CreditCard className="size-3.5" /> Payment methods</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Current plan" value="Startup" hint="$249 / mo base" />
        <StatCard label="Usage this cycle" value="$1,489" delta="↑ 14%" />
        <StatCard label="Next invoice" value="Jun 1, 2026" hint="auto-charge" deltaTone="neutral" />
        <StatCard label="Credits remaining" value="$32.80" />
      </div>

      <Card className="p-6 bg-card/60 border-border mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm font-medium">Usage progress</div>
            <div className="text-xs text-muted-foreground">620,481 / 1,000,000 calls included</div>
          </div>
          <Badge variant="outline" className="font-mono">62%</Badge>
        </div>
        <Progress value={62} className="h-2" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
          {usage.map((u) => (
            <div key={u.api} className="p-3 rounded-lg bg-background/60 border border-border">
              <div className="text-xs text-muted-foreground">{u.api}</div>
              <div className="mt-1 text-lg font-medium font-mono">{u.cost}</div>
              <div className="text-[10px] text-muted-foreground font-mono">{u.calls} calls</div>
            </div>
          ))}
        </div>
      </Card>

      <div className="text-sm font-medium mb-3">Plans</div>
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {plans.map((p) => (
          <Card key={p.name} className={`p-6 bg-card/60 border-border ${p.current ? "ring-1 ring-brand" : ""}`}>
            {p.current && <Badge className="mb-2 bg-brand text-brand-foreground">Current</Badge>}
            <div className="text-sm text-muted-foreground">{p.name}</div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-3xl font-semibold tracking-tight">{p.price}</span>
              {p.price !== "Custom" && <span className="text-muted-foreground text-sm">/mo</span>}
            </div>
            <p className="text-xs text-muted-foreground mt-2">{p.desc}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="size-3.5 text-brand-cyan" /> {f}</li>
              ))}
            </ul>
            <Button variant={p.current ? "outline" : "default"} className={`w-full mt-6 ${!p.current ? "bg-brand text-brand-foreground hover:bg-brand/90" : ""}`} disabled={p.current}>
              {p.cta}
            </Button>
          </Card>
        ))}
      </div>

      <Card className="bg-card/60 border-border overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div className="text-sm font-medium">Invoice history</div>
          <Button size="sm" variant="ghost" className="gap-1.5"><Download className="size-3.5" /> Export all</Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((i) => (
              <TableRow key={i.id}>
                <TableCell className="font-mono">{i.id}</TableCell>
                <TableCell className="text-muted-foreground">{i.date}</TableCell>
                <TableCell className="font-mono">{i.amount}</TableCell>
                <TableCell><Badge variant="outline" className="text-success border-success/40">{i.status}</Badge></TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="ghost" className="gap-1.5"><Download className="size-3.5" /> PDF</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
