import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell, SocialButtons } from "@/components/finbridge/auth-shell";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/lib/api";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — FinBridge AI" }] }),
  component: Login,
});

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setIsSubmitting(true);
      
      const { data } = await api.post("/auth/login", { email, password });
      
      console.log("✅ [Auth] Login response received:", data);
      
      // Extract the JWT cookie/token and user data
      if (data.token) {
        login(data.data, data.token);
      } else {
        console.warn("⚠️ [Auth] No token returned in response body, relying on cookies.");
        login(data.data, "http-only-cookie-set");
      }

      toast.success("Welcome back!");
      navigate({ to: "/dashboard" });
    } catch (error: any) {
      console.error("❌ [Auth] Login failed:", error.response?.data || error);
      const message = error.response?.data?.message || "Invalid credentials. Please try again.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to access your FinBridge dashboard."
      footer={<>Don't have an account? <Link to="/signup" className="text-brand-cyan hover:underline">Create one</Link></>}
    >
      <SocialButtons />
      <div className="flex items-center gap-3 my-6 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" /> OR CONTINUE WITH EMAIL <div className="h-px flex-1 bg-border" />
      </div>
      <form className="space-y-4" onSubmit={handleLogin}>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="you@startup.com" 
            className="bg-card/60" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" className="text-xs text-muted-foreground hover:text-foreground">Forgot?</Link>
          </div>
          <Input 
            id="password" 
            type="password" 
            placeholder="••••••••" 
            className="bg-card/60" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <Button type="submit" disabled={isSubmitting} className="w-full bg-brand text-brand-foreground hover:bg-brand/90">
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </AuthShell>
  );
}
