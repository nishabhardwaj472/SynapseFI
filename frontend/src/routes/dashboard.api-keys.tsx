import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Eye, EyeOff, KeyRound, Plus, RefreshCcw, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader, StatCard } from "@/components/finbridge/page-header";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/dashboard/api-keys")({
  head: () => ({ meta: [{ title: "API Keys — FinBridge AI" }] }),
  component: ApiKeys,
});

function ApiKeys() {
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "User";

  const keys = [
    { name: "Production · main", env: "live", prefix: "sk_live_", suffix: "Xa92pQ", created: "2026-03-12", last: "2 min ago", calls: "1.2M" },
    { name: "Production · payouts worker", env: "live", prefix: "sk_live_", suffix: "9KdLm1", created: "2026-02-04", last: "8 min ago", calls: "640k" },
    { name: "Staging", env: "test", prefix: "sk_test_", suffix: "p0Q1Wm", created: "2026-01-22", last: "1 hr ago", calls: "84k" },
    { name: `Local dev · ${firstName}`, env: "test", prefix: "sk_test_", suffix: "vY42aZ", created: "2025-12-01", last: "3 days ago", calls: "12k" },
  ];

  return (
    <>
      <PageHeader
        title="API Keys"
        description="Manage secret keys, rotate, and inspect request logs."
        action={
          <Button className="bg-brand text-brand-foreground hover:bg-brand/90 gap-1.5">
            <Plus className="size-3.5" /> Generate key
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total keys" value="4" icon={<KeyRound className="size-4" />} />
        <StatCard label="Calls today" value="86,210" delta="↑ 4.2%" />
        <StatCard label="Avg latency" value="38ms" delta="↓ 6ms" />
        <StatCard label="Error rate" value="0.02%" delta="↓ 0.01%" />
      </div>

      <Card className="bg-card/60 border-border mb-6 overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Secret keys</div>
            <div className="text-xs text-muted-foreground">Never share secret keys with the browser.</div>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Env</TableHead>
              <TableHead>Key</TableHead>
              <TableHead>Calls</TableHead>
              <TableHead>Last used</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {keys.map((k) => {
              const id = k.prefix + k.suffix;
              return (
                <TableRow key={id}>
                  <TableCell className="font-medium">{k.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={k.env === "live" ? "border-brand/40 text-brand-cyan" : "border-warning/40 text-warning"}>
                      {k.env}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {k.prefix}{visible[id] ? "X9pq2mL0qW8" : "•••••••••••"}{k.suffix}
                  </TableCell>
                  <TableCell className="font-mono">{k.calls}</TableCell>
                  <TableCell className="text-muted-foreground">{k.last}</TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex gap-0.5">
                      <Button size="icon" variant="ghost" className="size-8" onClick={() => setVisible(v => ({ ...v, [id]: !v[id] }))}>
                        {visible[id] ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                      </Button>
                      <Button size="icon" variant="ghost" className="size-8"><Copy className="size-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="size-8"><RefreshCcw className="size-3.5" /></Button>
                      <Button size="icon" variant="ghost" className="size-8 text-destructive"><Trash2 className="size-3.5" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>

      <Card className="bg-card/60 border-border overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Recent request logs</div>
            <div className="text-xs text-muted-foreground">Live stream from edge nodes</div>
          </div>
          <Badge variant="outline" className="gap-1.5">
            <span className="size-1.5 rounded-full bg-success animate-pulse" /> Streaming
          </Badge>
        </div>
        <div className="font-mono text-xs divide-y divide-border">
          {[
            { time: "12:42:18", method: "POST", path: "/v1/payments/intents", status: 200, latency: 38 },
            { time: "12:42:14", method: "GET",  path: "/v1/kyc/sessions/ses_92", status: 200, latency: 24 },
            { time: "12:42:11", method: "POST", path: "/v1/fraud/score", status: 200, latency: 51 },
            { time: "12:42:08", method: "POST", path: "/v1/transactions", status: 429, latency: 12 },
            { time: "12:42:01", method: "GET",  path: "/v1/balances", status: 200, latency: 18 },
          ].map((l, i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-2 hover:bg-background/40">
              <span className="text-muted-foreground">{l.time}</span>
              <span className={`w-12 ${l.method === "POST" ? "text-brand-cyan" : "text-brand-purple"}`}>{l.method}</span>
              <span className="flex-1 truncate">{l.path}</span>
              <span className={l.status >= 400 ? "text-destructive" : "text-success"}>{l.status}</span>
              <span className="text-muted-foreground w-16 text-right">{l.latency}ms</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
