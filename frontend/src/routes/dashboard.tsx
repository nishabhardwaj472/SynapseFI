import { Link, Outlet, createFileRoute, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Store, KeyRound, BarChart3, Sparkles, ArrowLeftRight,
  Receipt, BookOpen, Settings, Search, Bell, Zap, ChevronDown, Plus,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — FinBridge AI" }] }),
  component: DashboardLayout,
});

const nav: { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean }[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/marketplace", label: "API Marketplace", icon: Store },
  { to: "/dashboard/api-keys", label: "API Keys", icon: KeyRound },
  { to: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/dashboard/recommendations", label: "AI Recommendations", icon: Sparkles },
  { to: "/dashboard/transactions", label: "Transactions", icon: ArrowLeftRight },
  { to: "/dashboard/billing", label: "Billing", icon: Receipt },
  { to: "/dashboard/docs", label: "Developer Docs", icon: BookOpen },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

function DashboardLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const cursorRef = useRef<HTMLDivElement>(null);
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();

  // Protect route
  useEffect(() => {
    if (!isLoading && !user) {
      navigate({ to: "/login" });
    }
  }, [user, isLoading, navigate]);

  // Mouse-follow ambient glow
  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex relative overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="size-8 border-2 border-brand-cyan border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {/* Mouse-follow cursor glow */}
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />

      {/* Ambient background orbs (dashboard level) */}
      <div className="orb orb-brand animate-orb-drift pointer-events-none" style={{ width: 700, height: 700, top: "-20%", right: "-10%", opacity: 0.07 }} aria-hidden="true" />
      <div className="orb orb-purple animate-orb-drift-reverse pointer-events-none" style={{ width: 500, height: 500, bottom: "-15%", left: "20%", opacity: 0.06 }} aria-hidden="true" />

      {/* ── Sidebar ─────────────────────────────────── */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar sticky top-0 h-screen overflow-hidden relative">
        {/* Sidebar ambient glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-brand-cyan/8 blur-[60px] rounded-full animate-orb-drift" />
          <div className="absolute bottom-20 -right-8 w-32 h-32 bg-brand-purple/8 blur-[50px] rounded-full animate-orb-drift-reverse" />
        </div>
        {/* Sidebar top edge glow line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" aria-hidden="true" />

        {/* Logo */}
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-border relative z-10">
          <div className="size-8 rounded-lg bg-gradient-to-br from-brand-cyan via-brand to-brand-purple grid place-items-center shadow-lg shadow-brand/40 ring-1 ring-white/10">
            <Zap className="size-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-semibold tracking-tight text-[15px]">
            FinBridge <span className="text-gradient-brand">AI</span>
          </span>
        </div>

        {/* Workspace switcher */}
        <div className="px-3 py-4 relative z-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-card/50 border border-border hover:bg-card/80 hover:border-border/80 transition-all duration-200 group edge-light">
                <div className="size-7 rounded-md bg-gradient-to-br from-brand to-brand-purple ring-1 ring-white/10 shrink-0" />
                <div className="flex-1 text-left min-w-0">
                  <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Workspace</div>
                  <div className="text-sm font-medium truncate">Drift Finance</div>
                </div>
                <ChevronDown className="size-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 glass-deep border-border/60">
              <DropdownMenuLabel>Switch workspace</DropdownMenuLabel>
              <DropdownMenuItem>Drift Finance</DropdownMenuItem>
              <DropdownMenuItem>Kola Pay</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem><Plus className="size-3.5 mr-2" /> New workspace</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Nav section label */}
        <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground/60 px-5 mb-2 relative z-10">
          Control Plane
        </div>

        {/* Nav links */}
        <nav className="px-3 space-y-0.5 flex-1 overflow-y-auto relative z-10">
          {nav.map((item, idx) => {
            const active = item.exact ? path === item.to : path.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                style={{ animationDelay: `${idx * 40}ms` }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 relative group ${
                  active
                    ? "sidebar-link-active font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/60"
                }`}
              >
                <item.icon
                  className={`size-4 shrink-0 transition-all duration-200 ${
                    active ? "text-brand-cyan drop-shadow-[0_0_6px_var(--brand-cyan)]" : "group-hover:text-foreground"
                  }`}
                />
                <span>{item.label}</span>
                {active && (
                  <div className="ml-auto size-1.5 rounded-full bg-brand-cyan shadow-[0_0_6px_var(--brand-cyan)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Usage widget */}
        <div className="p-3 border-t border-border relative z-10">
          <div className="p-3.5 rounded-xl bg-card/40 border border-border glass edge-light">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="text-muted-foreground font-mono">API Usage</span>
              <span className="font-mono text-brand-cyan font-medium">62%</span>
            </div>
            <div className="h-1.5 rounded-full bg-background/60 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-cyan to-brand"
                style={{ width: "62%", boxShadow: "0 0 8px var(--brand-cyan)" }}
              />
            </div>
            <div className="mt-2 text-[10px] text-muted-foreground font-mono">620k / 1M calls this cycle</div>
          </div>
        </div>
      </aside>

      {/* ── Main area ───────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col relative z-10">
        {/* Topbar */}
        <header className="h-16 sticky top-0 z-40 border-b border-border bg-background/60 backdrop-blur-2xl flex items-center gap-4 px-6 glow-line-top">
          <div className="flex-1 max-w-md relative group">
            <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-brand-cyan transition-colors z-10" />
            <Input
              placeholder="Search APIs, transactions, docs..."
              className="pl-9 bg-card/40 h-9 border-border/60 hover:border-border focus:border-brand-cyan/60 focus:shadow-[0_0_0_1px_var(--brand-cyan),0_0_12px_-4px_var(--glow-cyan)] transition-all duration-200"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-muted-foreground border border-border rounded px-1.5 py-0.5 bg-card/40">⌘K</kbd>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <Badge variant="outline" className="hidden md:flex gap-1.5 bg-card/50 border-border/60 hover:border-success/40 transition-colors">
              <span className="relative flex size-1.5">
                <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                <span className="relative inline-flex rounded-full size-1.5 bg-success" style={{ boxShadow: "0 0 6px var(--success)" }} />
              </span>
              <span className="text-xs">Live mode</span>
            </Badge>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative hover:bg-card/60 hover:shadow-[0_0_16px_-4px_var(--glow-brand)] transition-all duration-200">
                  <Bell className="size-4" />
                  <span className="absolute top-2 right-2 size-1.5 rounded-full bg-brand-cyan" style={{ boxShadow: "0 0 6px var(--brand-cyan)" }} />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-80 p-0 glass-deep border-border/60">
                <div className="p-4 border-b border-border">
                  <div className="font-medium">Notifications</div>
                  <div className="text-xs text-muted-foreground">3 unread</div>
                </div>
                <div className="divide-y divide-border">
                  {[
                    { t: "Fraud alert", d: "2 high-risk transactions blocked", c: "warning" },
                    { t: "API key rotated", d: "sk_live_••••92 by Maya", c: "brand-cyan" },
                    { t: "Billing", d: "Invoice #4291 was paid", c: "success" },
                  ].map((n) => (
                    <div key={n.t} className="p-3 flex gap-3 hover:bg-card/40 transition-colors cursor-pointer">
                      <div className="size-2 rounded-full mt-1.5 shrink-0" style={{ background: `var(--${n.c})`, boxShadow: `0 0 6px var(--${n.c})` }} />
                      <div>
                        <div className="text-sm font-medium">{n.t}</div>
                        <div className="text-xs text-muted-foreground">{n.d}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-card/60 transition-all duration-200 group">
                  <div className="size-7 rounded-full bg-gradient-to-br from-brand-purple to-brand ring-1 ring-white/10 group-hover:ring-brand-purple/40 group-hover:shadow-[0_0_12px_-2px_var(--glow-purple)] transition-all duration-200" />
                  <ChevronDown className="size-3 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-deep border-border/60">
                <DropdownMenuLabel>
                  <div className="text-sm font-medium">{user?.name || "User"}</div>
                  <div className="text-xs text-muted-foreground">{user?.email || "user@startup.com"}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link to="/dashboard/settings">Settings</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/dashboard/billing">Billing</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => {
                    logout();
                    navigate({ to: "/login" });
                  }}
                  className="text-red-400 focus:text-red-400 focus:bg-red-400/10 cursor-pointer"
                >
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 max-w-[1600px] mx-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
