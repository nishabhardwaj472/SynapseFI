import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, User, Wallet, Check, Zap, AlertTriangle, Shield, MapPin, Cpu } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/finbridge/page-header";
import api from "@/lib/api";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/recommendations")({
  head: () => ({ meta: [{ title: "AI Recommendations — FinBridge AI" }] }),
  component: Recs,
});

// ── Types ────────────────────────────────────────────────────────────────────

interface RecommendedApi {
  name: string;
  category: string;
  confidence: number;
  estimatedCost: string;
  monthlyEstimate: number;
  reason: string;
  priority: "critical" | "recommended" | "optional";
  color: string;
}

interface PricingEstimate {
  totalMonthly: number;
  currency: string;
  assumption: string;
  breakdown: { item: string; cost: number }[];
}

interface AiRecommendation {
  _id: string;
  startupType: string;
  summary: string;
  recommendedApis: RecommendedApi[];
  pricingEstimate: PricingEstimate;
  complianceNotes: string[];
  architectureSuggestions: string[];
  riskLevel: "Low" | "Medium" | "High" | "Critical";
  fraudRiskFactors: string[];
  geographicConsiderations: string[];
}

interface Msg {
  role: "user" | "ai";
  content: string;
  recommendation?: AiRecommendation;
  error?: boolean;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const RISK_COLOR: Record<string, string> = {
  Low:      "success",
  Medium:   "warning",
  High:     "destructive",
  Critical: "destructive",
};

const SUGGESTION_CHIPS = [
  "Lending startup",
  "Cross-border payments",
  "Embedded wallet",
  "Crypto on-ramp",
];

// ── Component ─────────────────────────────────────────────────────────────────

function Recs() {
  const [input, setInput] = useState("I'm building a BNPL app for creators in LATAM.");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      content:
        "Hey, I'm FinBridge AI. Describe your product idea or use case, and I'll assemble a recommended API bundle with confidence scores and cost projections.",
    },
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [latestRec, setLatestRec] = useState<AiRecommendation | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const ask = async () => {
    if (!input.trim() || isThinking) return;

    const userMsg: Msg = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    console.log("🤖 [Recommendations] Sending idea to /api/ai/recommend:", userMsg.content);

    try {
      const { data } = await api.post("/ai/recommend", { startupIdea: userMsg.content });
      console.log("✅ [Recommendations] AI response received:", data);

      const rec: AiRecommendation = data.data;
      setLatestRec(rec);

      const aiMsg: Msg = {
        role: "ai",
        content: rec.summary ||
          `Based on your idea, here's a recommended API stack optimised for ${rec.startupType}:`,
        recommendation: rec,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error: any) {
      console.error("❌ [Recommendations] AI request failed:", error.response?.data || error);
      const message =
        error.response?.data?.message ||
        "Something went wrong. Please try again in a moment.";
      toast.error(message);
      const errMsg: Msg = {
        role: "ai",
        content: message,
        error: true,
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const totalMonthly = latestRec?.pricingEstimate?.totalMonthly ?? 0;
  const breakdown = latestRec?.pricingEstimate?.breakdown ?? [];
  const displayBreakdown = breakdown.length > 0
    ? breakdown
    : latestRec?.recommendedApis.map((r) => ({ item: r.name, cost: r.monthlyEstimate })) ?? [];

  return (
    <>
      <PageHeader
        title="AI Recommendations"
        description="Describe your startup. Get a tailored API bundle in seconds."
        action={
          <Badge variant="outline" className="gap-1.5 bg-card/50 border-brand-purple/40 text-brand-purple">
            <Sparkles className="size-3" /> Powered by Gemini
          </Badge>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* ── Chat panel ────────────────────────────────── */}
        <Card className="lg:col-span-2 bg-card/50 border-border float-card glass flex flex-col h-[640px] relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />

          {/* Chat header */}
          <div className="flex items-center gap-3 p-4 border-b border-border bg-card/30">
            <div
              className="size-9 rounded-full bg-gradient-to-br from-brand-purple to-brand grid place-items-center shrink-0 animate-ai-pulse"
              style={{ boxShadow: "0 0 20px -4px var(--glow-purple)" }}
            >
              <Sparkles className="size-4 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">FinBridge AI Assistant</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="relative flex size-1.5">
                  <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full size-1.5 bg-success" style={{ boxShadow: "0 0 5px var(--success)" }} />
                </span>
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  online · gemini-1.5-flash
                </span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex gap-3 animate-fade-in ${m.role === "user" ? "flex-row-reverse" : ""}`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {/* Avatar */}
                <div
                  className={`size-8 shrink-0 rounded-full grid place-items-center ${
                    m.role === "ai"
                      ? "bg-gradient-to-br from-brand-purple to-brand"
                      : "bg-card border border-border"
                  }`}
                  style={m.role === "ai" ? { boxShadow: "0 0 12px -4px var(--glow-purple)" } : undefined}
                >
                  {m.role === "ai"
                    ? <Sparkles className="size-3.5 text-white" strokeWidth={1.5} />
                    : <User className="size-3.5 text-muted-foreground" />}
                </div>

                {/* Bubble */}
                <div className={`max-w-[82%] space-y-3 ${m.role === "user" ? "items-end" : ""}`}>
                  <div
                    className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === "ai"
                        ? m.error
                          ? "bg-destructive/10 border border-destructive/30 rounded-tl-sm"
                          : "bg-card/60 border border-border/60 accent-bar-brand rounded-tl-sm glass"
                        : "bg-brand/15 border border-brand/30 rounded-tr-sm"
                    }`}
                    style={m.role === "user" ? { boxShadow: "0 0 20px -8px var(--glow-brand)" } : undefined}
                  >
                    {m.error && <AlertTriangle className="size-3.5 inline mr-1.5 text-destructive" />}
                    {m.content}
                  </div>

                  {/* Recommendation cards */}
                  {m.recommendation && (
                    <div className="space-y-2 animate-fade-up">
                      {m.recommendation.recommendedApis.map((r, ri) => (
                        <div
                          key={r.name}
                          className="flex items-center gap-3 p-3.5 rounded-xl bg-background/50 border border-border hover:border-brand/40 hover:bg-background/70 transition-all duration-200 group cursor-pointer animate-slide-in-left"
                          style={{ animationDelay: `${ri * 80}ms` }}
                        >
                          <div
                            className="size-9 rounded-lg grid place-items-center shrink-0"
                            style={{
                              background: `color-mix(in oklab, var(--${r.color}) 15%, transparent)`,
                              boxShadow: `0 0 12px -4px color-mix(in oklab, var(--${r.color}) 40%, transparent)`,
                            }}
                          >
                            <Sparkles
                              className="size-4"
                              style={{ color: `var(--${r.color})`, filter: `drop-shadow(0 0 4px var(--${r.color}))` }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <div className="text-sm font-medium truncate">{r.name}</div>
                              {r.priority === "critical" && (
                                <Badge variant="outline" className="text-[9px] h-4 px-1.5 border-destructive/40 text-destructive shrink-0">
                                  critical
                                </Badge>
                              )}
                            </div>
                            <div className="text-xs text-muted-foreground">{r.category} · {r.estimatedCost}</div>
                            <div className="mt-1.5 h-0.5 rounded-full bg-border overflow-hidden w-20">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${r.confidence}%`,
                                  background: `var(--${r.color})`,
                                  boxShadow: `0 0 4px var(--${r.color})`,
                                  transition: "width 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                                }}
                              />
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div
                              className="text-xs font-mono font-semibold"
                              style={{ color: `var(--${r.color})`, textShadow: `0 0 8px var(--${r.color})` }}
                            >
                              {r.confidence}%
                            </div>
                            <div className="text-[10px] text-muted-foreground">match</div>
                          </div>
                          <Button size="sm" variant="outline" className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 h-7 text-xs">
                            Activate
                          </Button>
                        </div>
                      ))}

                      {/* Compliance + architecture info */}
                      {(m.recommendation.complianceNotes.length > 0 || m.recommendation.architectureSuggestions.length > 0) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1 animate-fade-in" style={{ animationDelay: "400ms" }}>
                          {m.recommendation.complianceNotes.length > 0 && (
                            <div className="p-3 rounded-xl bg-background/40 border border-border text-xs space-y-1.5">
                              <div className="flex items-center gap-1.5 font-medium text-warning">
                                <Shield className="size-3" /> Compliance
                              </div>
                              {m.recommendation.complianceNotes.slice(0, 3).map((note, ni) => (
                                <div key={ni} className="text-muted-foreground leading-relaxed">• {note}</div>
                              ))}
                            </div>
                          )}
                          {m.recommendation.architectureSuggestions.length > 0 && (
                            <div className="p-3 rounded-xl bg-background/40 border border-border text-xs space-y-1.5">
                              <div className="flex items-center gap-1.5 font-medium text-brand-cyan">
                                <Cpu className="size-3" /> Architecture
                              </div>
                              {m.recommendation.architectureSuggestions.slice(0, 3).map((sug, si) => (
                                <div key={si} className="text-muted-foreground leading-relaxed">• {sug}</div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Geographic notes */}
                      {m.recommendation.geographicConsiderations.length > 0 && (
                        <div className="p-3 rounded-xl bg-background/40 border border-border text-xs space-y-1.5 animate-fade-in" style={{ animationDelay: "500ms" }}>
                          <div className="flex items-center gap-1.5 font-medium text-brand-purple">
                            <MapPin className="size-3" /> Geographic considerations
                          </div>
                          {m.recommendation.geographicConsiderations.map((note, gi) => (
                            <div key={gi} className="text-muted-foreground leading-relaxed">• {note}</div>
                          ))}
                        </div>
                      )}

                      {/* Risk level badge */}
                      <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: "560ms" }}>
                        <span className="text-xs text-muted-foreground">Risk level:</span>
                        <Badge
                          variant="outline"
                          className="text-xs capitalize"
                          style={{
                            color: `var(--${RISK_COLOR[m.recommendation.riskLevel] || "warning"})`,
                            borderColor: `color-mix(in oklab, var(--${RISK_COLOR[m.recommendation.riskLevel] || "warning"}) 40%, transparent)`,
                          }}
                        >
                          {m.recommendation.riskLevel}
                        </Badge>
                      </div>

                      {/* Activate bundle CTA */}
                      <div
                        className="flex items-center justify-between p-3.5 rounded-xl border border-brand/25 animate-fade-in"
                        style={{ background: "color-mix(in oklab, var(--brand) 8%, transparent)", animationDelay: "620ms" }}
                      >
                        <div className="text-sm font-medium">Activate all as a bundle</div>
                        <Button size="sm" className="btn-glow bg-brand text-brand-foreground hover:bg-brand/90 gap-1.5 h-7 text-xs">
                          <Check className="size-3" /> Activate bundle
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Thinking indicator */}
            {isThinking && (
              <div className="flex gap-3 animate-fade-in">
                <div className="size-8 rounded-full bg-gradient-to-br from-brand-purple to-brand grid place-items-center animate-ai-pulse">
                  <Sparkles className="size-3.5 text-white" strokeWidth={1.5} />
                </div>
                <div className="p-3.5 rounded-2xl rounded-tl-sm bg-card/60 border border-border/60 glass flex items-center gap-2">
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <div
                      key={i}
                      className="size-1.5 rounded-full bg-brand-purple animate-pulse"
                      style={{ animationDelay: `${delay}s`, boxShadow: "0 0 6px var(--brand-purple)" }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Scroll anchor */}
            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          <div className="p-4 border-t border-border bg-card/20">
            <div className="flex gap-2">
              <div className="flex-1 relative group">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      ask();
                    }
                  }}
                  placeholder="Describe your startup idea..."
                  className="min-h-[44px] max-h-32 bg-background/50 resize-none border-border/60 hover:border-border focus:border-brand-purple/60 focus:shadow-[0_0_0_1px_var(--brand-purple),0_0_12px_-4px_var(--glow-purple)] transition-all duration-200 rounded-xl"
                />
              </div>
              <Button
                onClick={ask}
                disabled={isThinking || !input.trim()}
                className="btn-glow bg-brand text-brand-foreground hover:bg-brand/90 self-stretch px-4"
              >
                <Send className="size-4" />
              </Button>
            </div>
            <div className="flex gap-2 mt-3 flex-wrap">
              {SUGGESTION_CHIPS.map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(`I'm building a ${s.toLowerCase()}.`)}
                  className="text-[11px] px-3 py-1.5 rounded-full bg-card/60 border border-border text-muted-foreground hover:text-foreground hover:border-brand/40 hover:bg-card/80 transition-all duration-200"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* ── Sidebar panels ────────────────────────────── */}
        <div className="space-y-4">
          {/* Bundle estimate */}
          <Card className="p-5 bg-card/50 border-border float-card glass relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />
            <div className="flex items-center gap-2 mb-4">
              <Zap className="size-3.5 text-brand-cyan" style={{ filter: "drop-shadow(0 0 4px var(--brand-cyan))" }} />
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground">Bundle Estimate</div>
            </div>
            <div className="text-3xl font-semibold tracking-tight">
              {totalMonthly > 0 ? (
                <>${totalMonthly.toLocaleString()}</>
              ) : (
                <span className="text-muted-foreground text-xl">Ask AI →</span>
              )}
              {totalMonthly > 0 && (
                <span className="text-base font-normal text-muted-foreground"> / mo</span>
              )}
            </div>
            {latestRec?.pricingEstimate?.assumption && (
              <div className="text-xs text-muted-foreground mt-1">{latestRec.pricingEstimate.assumption}</div>
            )}
            {displayBreakdown.length > 0 && (
              <div className="mt-5 space-y-2.5 pt-4 border-t border-border/50">
                {displayBreakdown.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div
                        className="size-1.5 rounded-full"
                        style={{
                          background: `var(--brand${i % 2 === 0 ? "-cyan" : "-purple"})`,
                          boxShadow: `0 0 5px var(--brand${i % 2 === 0 ? "-cyan" : "-purple"})`,
                        }}
                      />
                      <span className="text-muted-foreground truncate max-w-[120px]">{item.item}</span>
                    </div>
                    <span className="font-mono">${item.cost}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Suggested bundles — static UI config, not dynamic */}
          <Card className="p-5 bg-card/50 border-border float-card glass relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
            <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground mb-4">Suggested Bundles</div>
            <div className="space-y-2">
              {[
                { name: "BNPL Starter",     apis: 4, save: "12%", color: "brand-purple" },
                { name: "Neobank Core",     apis: 6, save: "18%", color: "brand-cyan"   },
                { name: "Cross-border Pro", apis: 5, save: "15%", color: "brand"        },
              ].map((b) => (
                <div
                  key={b.name}
                  className="p-3.5 rounded-xl bg-background/40 border border-border hover:border-brand/40 hover:bg-background/60 cursor-pointer transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium group-hover:text-foreground">{b.name}</div>
                    <Badge variant="outline" className="text-[10px] text-success border-success/40 bg-success/8">
                      save {b.save}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
                    <Wallet className="size-3" /> {b.apis} APIs · usage-based
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
