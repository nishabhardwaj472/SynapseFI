import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell, SocialButtons } from "@/components/finbridge/auth-shell";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/lib/api";
import { toast } from "sonner";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create account — FinBridge AI" }] }),
  component: Signup,
});

function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Signup button clicked");

    const name = `${firstName.trim()} ${lastName.trim()}`.trim();
    console.log({ name, email, password });

    if (!firstName || !email || !password) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    try {
      setIsSubmitting(true);

      const { data } = await api.post("/auth/signup", { name, email, password });

      console.log("✅ [Auth] Signup response received:", data);

      // Auto-login the user after successful registration
      if (data.token) {
        login(data.data, data.token);
        toast.success("Account created! Welcome to FinBridge AI.");
        navigate({ to: "/dashboard" });
      } else {
        // Backend succeeded but returned no token — redirect to login
        toast.success("Account created! Please sign in to continue.");
        navigate({ to: "/login" });
      }
    } catch (error: any) {
      console.error("❌ [Auth] Signup failed:", error.response?.data || error);
      const message =
        error.response?.data?.message ||
        "Something went wrong. Please try again.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start building with $50 of free API credit."
      footer={<>Already have an account? <Link to="/login" className="text-brand-cyan hover:underline">Sign in</Link></>}
    >
      <SocialButtons />
      <div className="flex items-center gap-3 my-6 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" /> OR SIGN UP WITH EMAIL <div className="h-px flex-1 bg-border" />
      </div>
      <form className="space-y-4" onSubmit={handleSignup}>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="first">First name</Label>
            <Input
              id="first"
              placeholder="Ada"
              className="bg-card/60"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last">Last name</Label>
            <Input
              id="last"
              placeholder="Lovelace"
              className="bg-card/60"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            placeholder="ada@startup.com"
            className="bg-card/60"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="At least 12 characters"
            className="bg-card/60"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand text-brand-foreground hover:bg-brand/90"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          By signing up you agree to the Terms and Privacy Policy.
        </p>
      </form>
    </AuthShell>
  );
}
