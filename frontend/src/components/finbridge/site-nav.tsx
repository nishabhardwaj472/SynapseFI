import { Link } from "@tanstack/react-router";
import { ArrowRight, Zap, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export function SiteNav() {
  const { isAuthenticated, user } = useAuth();
  
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/60 backdrop-blur-2xl relative">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent pointer-events-none" />
      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="size-8 rounded-lg bg-gradient-to-br from-brand-cyan via-brand to-brand-purple grid place-items-center shadow-lg shadow-brand/40 ring-1 ring-white/10 group-hover:shadow-brand/60 group-hover:scale-105 transition-all duration-200">
              <Zap className="size-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[15px] font-semibold tracking-tight">
              FinBridge <span className="text-gradient-brand">AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
            {[
              { href: "/dashboard/marketplace", label: "Marketplace" },
              { href: "/dashboard/docs", label: "Developers", isLink: true },
              { href: "#pricing", label: "Pricing" },
              { href: "#features", label: "Solutions" },
            ].map((item) => (
              item.isLink ? (
                <Link
                  key={item.label}
                  to={item.href as any}
                  className="px-3 py-1.5 rounded-lg hover:text-foreground hover:bg-white/5 transition-all duration-150"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-3 py-1.5 rounded-lg hover:text-foreground hover:bg-white/5 transition-all duration-150"
                >
                  {item.label}
                </a>
              )
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <Link to="/dashboard">
              <Button
                size="sm"
                className="btn-glow bg-brand text-brand-foreground hover:bg-brand/90 ring-1 ring-brand/50 gap-1.5 font-medium"
              >
                <LayoutDashboard className="size-3.5" /> Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button
                  size="sm"
                  className="btn-glow bg-brand text-brand-foreground hover:bg-brand/90 ring-1 ring-brand/50 gap-1.5 font-medium"
                >
                  Get API Keys <ArrowRight className="size-3.5" />
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
