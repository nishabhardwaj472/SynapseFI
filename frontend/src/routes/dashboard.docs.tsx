import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/finbridge/page-header";

export const Route = createFileRoute("/dashboard/docs")({
  head: () => ({ meta: [{ title: "Developer Docs — FinBridge AI" }] }),
  component: Docs,
});

const groups = [
  { name: "Getting started", items: ["Quickstart", "Authentication", "Idempotency", "Errors"] },
  { name: "Core APIs", items: ["Payments", "KYC", "Lending", "Fraud Detection", "Transactions"] },
  { name: "Webhooks", items: ["Events", "Signing", "Replay"] },
  { name: "SDKs", items: ["TypeScript", "Python", "Go", "Rust"] },
];

const endpoints = [
  { method: "POST", path: "/v1/payments/intents", desc: "Create a payment intent", status: 200 },
  { method: "GET",  path: "/v1/payments/intents/:id", desc: "Retrieve payment intent", status: 200 },
  { method: "POST", path: "/v1/kyc/sessions", desc: "Start a verification session", status: 201 },
  { method: "POST", path: "/v1/fraud/score", desc: "Score a transaction in real-time", status: 200 },
  { method: "POST", path: "/v1/lending/decisions", desc: "Request a credit decision", status: 200 },
];

const code = `import { FinBridge } from '@finbridge/sdk';

const client = new FinBridge({
  apiKey: process.env.FB_SECRET,
});

// Create a payment intent
const intent = await client.payments.intents.create({
  amount: 4200,
  currency: 'usd',
  customer: 'cus_92x',
  metadata: { order_id: 'ord_018' },
});

console.log(intent.id); // → 'pi_4Z2qM91Lp'`;

function Docs() {
  const [active, setActive] = useState("Quickstart");

  return (
    <>
      <PageHeader title="Developer Docs" description="OpenAPI 3.1 specs, typed SDKs, copy-pasteable snippets." />

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_320px] gap-6">
        {/* Left nav */}
        <Card className="p-4 bg-card/60 border-border h-fit sticky top-20">
          <div className="relative mb-3">
            <Search className="size-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" />
            <Input placeholder="Search docs..." className="pl-8 h-8 bg-background/60 text-xs" />
          </div>
          <div className="space-y-4">
            {groups.map((g) => (
              <div key={g.name}>
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1.5 px-1">{g.name}</div>
                <div className="space-y-0.5">
                  {g.items.map((i) => (
                    <button key={i} onClick={() => setActive(i)}
                      className={`block w-full text-left px-2 py-1 rounded text-sm transition-colors ${
                        active === i ? "bg-brand/15 text-brand-cyan" : "text-muted-foreground hover:text-foreground hover:bg-background/40"
                      }`}>
                      {i}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Main */}
        <div className="space-y-6 min-w-0">
          <Card className="p-6 bg-card/60 border-border">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
              <span>Core APIs</span> <span>/</span> <span>Payments</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">{active}</h2>
            <p className="mt-2 text-muted-foreground">
              Create, retrieve, and manage payment intents with adaptive routing across global rails.
            </p>
            <div className="flex gap-2 mt-4">
              <Badge variant="outline" className="text-success border-success/40">v1 stable</Badge>
              <Badge variant="outline">REST</Badge>
              <Badge variant="outline">Webhooks</Badge>
            </div>
          </Card>

          <Card className="bg-card/60 border-border overflow-hidden">
            <div className="px-5 py-3 border-b border-border text-sm font-medium">Endpoints</div>
            <div className="divide-y divide-border">
              {endpoints.map((e) => (
                <div key={e.path} className="px-5 py-3 flex items-center gap-4 font-mono text-xs hover:bg-background/40">
                  <span className={`w-14 font-semibold ${e.method === "POST" ? "text-brand-cyan" : "text-brand-purple"}`}>{e.method}</span>
                  <span className="flex-1 truncate">{e.path}</span>
                  <span className="text-muted-foreground hidden md:inline">{e.desc}</span>
                  <Badge variant="outline" className="text-success border-success/40">{e.status}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-background/80 border-border overflow-hidden">
            <div className="px-5 py-3 border-b border-border flex items-center justify-between">
              <div className="flex gap-2">
                {["TypeScript", "Python", "cURL", "Go"].map((l, i) => (
                  <button key={l} className={`px-2.5 py-1 rounded text-xs ${i === 0 ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{l}</button>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs"><Copy className="size-3" /> Copy</Button>
            </div>
            <pre className="p-5 text-xs font-mono leading-relaxed overflow-x-auto text-zinc-200">
{code}
            </pre>
          </Card>

          <Card className="bg-card/60 border-border overflow-hidden">
            <div className="px-5 py-3 border-b border-border text-sm font-medium">Response · 200 OK</div>
            <pre className="p-5 text-xs font-mono leading-relaxed overflow-x-auto">
{`{
  "id": "pi_4Z2qM91Lp",
  "amount": 4200,
  "currency": "usd",
  "status": "requires_confirmation",
  "client_secret": "pi_4Z2qM91Lp_secret_••••",
  "created": 1716412800
}`}
            </pre>
          </Card>
        </div>

        {/* Right rail */}
        <Card className="p-4 bg-card/60 border-border h-fit hidden lg:block sticky top-20">
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">On this page</div>
          <div className="space-y-1 text-xs">
            {["Overview", "Authentication", "Endpoints", "Code samples", "Webhooks", "Errors"].map((s) => (
              <a key={s} href="#" className="block text-muted-foreground hover:text-foreground py-0.5">{s}</a>
            ))}
          </div>
          <div className="mt-5 pt-5 border-t border-border">
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">Status</div>
            <div className="flex items-center gap-2 text-xs">
              <span className="size-1.5 rounded-full bg-success animate-pulse" /> All systems operational
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
