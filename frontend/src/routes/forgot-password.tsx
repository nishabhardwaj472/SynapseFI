import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { AuthShell } from "@/components/finbridge/auth-shell";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Recover account — FinBridge AI" }] }),
  component: Forgot,
});

function Forgot() {
  const [step, setStep] = useState<"email" | "otp">("email");

  return (
    <AuthShell
      title={step === "email" ? "Recover account" : "Verify it's you"}
      subtitle={step === "email"
        ? "We'll send a 6-digit code to your email."
        : "Enter the 6-digit code sent to your inbox."}
      footer={<Link to="/login" className="text-brand-cyan hover:underline">← Back to sign in</Link>}
    >
      {step === "email" ? (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep("otp"); }}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@startup.com" className="bg-card/60" />
          </div>
          <Button type="submit" className="w-full bg-brand text-brand-foreground hover:bg-brand/90">Send code</Button>
        </form>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-center">
            <InputOTP maxLength={6}>
              <InputOTPGroup>
                {[0,1,2,3,4,5].map(i => <InputOTPSlot key={i} index={i} className="bg-card/60 border-border" />)}
              </InputOTPGroup>
            </InputOTP>
          </div>
          <Button className="w-full bg-brand text-brand-foreground hover:bg-brand/90">Verify & reset</Button>
          <button onClick={() => setStep("email")} className="block w-full text-xs text-muted-foreground hover:text-foreground">
            Didn't get it? Resend code
          </button>
        </div>
      )}
    </AuthShell>
  );
}
