import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Search, Filter } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/finbridge/page-header";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

export const Route = createFileRoute("/dashboard/transactions")({
  head: () => ({ meta: [{ title: "Transactions — FinBridge AI" }] }),
  component: Transactions,
});

const apis = ["Payments", "KYC", "Lending", "Fraud", "Transactions"];
const statuses = ["succeeded", "pending", "failed", "blocked"] as const;
const txs = Array.from({ length: 24 }, (_, i) => {
  const status = statuses[i % statuses.length];
  return {
    id: `tx_${(Math.random().toString(36).slice(2, 10))}`,
    amount: (Math.random() * 5000 + 20).toFixed(2),
    currency: ["USD", "EUR", "BRL", "MXN"][i % 4],
    api: apis[i % apis.length],
    status,
    time: `2026-05-${(20 - (i % 20)).toString().padStart(2, "0")} 14:${(60 - i).toString().padStart(2, "0")}`,
    fraud: Math.round(Math.random() * 100),
  };
});

const statusColor: Record<string, string> = {
  succeeded: "success",
  pending: "warning",
  failed: "destructive",
  blocked: "destructive",
};

function Transactions() {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 10;
  const filtered = txs.filter(t => t.id.includes(q) || t.api.toLowerCase().includes(q.toLowerCase()));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));

  return (
    <>
      <PageHeader
        title="Transactions"
        description="Every transaction across your activated APIs, with fraud scoring."
        action={
          <Button variant="outline" className="bg-card/60 gap-1.5">
            <Download className="size-3.5" /> Export CSV
          </Button>
        }
      />

      <Card className="p-3 mb-4 bg-card/60 border-border flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by ID or API..." className="pl-9 bg-background/60" />
        </div>
        <Button variant="outline" className="bg-background/60 gap-1.5"><Filter className="size-3.5" /> Filters</Button>
        <div className="flex gap-1">
          {(["All", ...statuses] as const).map(s => (
            <Badge key={s} variant="outline" className="bg-background/60 cursor-pointer capitalize">{s}</Badge>
          ))}
        </div>
      </Card>

      <Card className="bg-card/60 border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>API</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Fraud score</TableHead>
              <TableHead className="text-right">Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((t) => (
              <TableRow key={t.id} className="hover:bg-background/40">
                <TableCell className="font-mono text-xs">{t.id}</TableCell>
                <TableCell className="font-mono">{t.currency} {t.amount}</TableCell>
                <TableCell><Badge variant="outline" className="bg-background/60">{t.api}</Badge></TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize" style={{ color: `var(--${statusColor[t.status]})`, borderColor: `color-mix(in oklab, var(--${statusColor[t.status]}) 40%, transparent)` }}>
                    {t.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1 rounded-full bg-background overflow-hidden">
                      <div className="h-full" style={{
                        width: `${t.fraud}%`,
                        background: t.fraud > 70 ? "var(--destructive)" : t.fraud > 40 ? "var(--warning)" : "var(--success)",
                      }} />
                    </div>
                    <span className="text-xs font-mono w-7">{t.fraud}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right text-muted-foreground text-xs font-mono">{t.time}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex items-center justify-between p-4 border-t border-border text-sm">
          <div className="text-xs text-muted-foreground">Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}</div>
          <div className="flex gap-1">
            <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
            <Button size="sm" variant="outline" disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next</Button>
          </div>
        </div>
      </Card>
    </>
  );
}
