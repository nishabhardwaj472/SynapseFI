import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/finbridge/page-header";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/dashboard/settings")({
  head: () => ({ meta: [{ title: "Settings — FinBridge AI" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "";
  const lastName = user?.name?.split(" ").slice(1).join(" ") || "";

  return (
    <>
      <PageHeader title="Settings" description="Workspace, team, and security preferences." />

      <div className="grid lg:grid-cols-[200px_1fr] gap-6">
        <nav className="space-y-1 text-sm h-fit sticky top-20">
          {["Profile", "Workspace", "Team", "Security", "Notifications", "Webhooks", "API limits"].map((s, i) => (
            <button key={s} className={`block w-full text-left px-3 py-2 rounded-md ${
              i === 0 ? "bg-brand/15 text-brand-cyan" : "text-muted-foreground hover:text-foreground hover:bg-card/60"
            }`}>{s}</button>
          ))}
        </nav>

        <div className="space-y-6">
          <Card className="p-6 bg-card/60 border-border">
            <div className="text-sm font-medium mb-1">Profile</div>
            <div className="text-xs text-muted-foreground mb-6">Your personal information visible to teammates.</div>
            <div className="flex items-center gap-4 mb-6">
              <div className="size-16 rounded-full bg-gradient-to-br from-brand-purple to-brand" />
              <div>
                <Button variant="outline" size="sm" className="bg-background/60">Upload photo</Button>
                <div className="text-xs text-muted-foreground mt-1">PNG or JPG · max 2MB</div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>First name</Label><Input defaultValue={firstName} className="bg-background/60" /></div>
              <div className="space-y-2"><Label>Last name</Label><Input defaultValue={lastName} className="bg-background/60" /></div>
              <div className="space-y-2 md:col-span-2"><Label>Email</Label><Input defaultValue={user?.email || ""} className="bg-background/60" readOnly /></div>
            </div>
          </Card>

          <Card className="p-6 bg-card/60 border-border">
            <div className="text-sm font-medium mb-1">Security</div>
            <div className="text-xs text-muted-foreground mb-6">Authentication and session protections.</div>
            <div className="space-y-5">
              {[
                { name: "Two-factor authentication", desc: "Require a 6-digit code at sign-in.", checked: true },
                { name: "Session timeout", desc: "Auto sign out after 1 hour of inactivity.", checked: true },
                { name: "IP allowlist", desc: "Restrict API requests to known IPs.", checked: false },
                { name: "Audit log streaming", desc: "Stream audit events to your SIEM.", checked: false },
              ].map((s, i, arr) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium">{s.name}</div>
                      <div className="text-xs text-muted-foreground">{s.desc}</div>
                    </div>
                    <Switch defaultChecked={s.checked} />
                  </div>
                  {i < arr.length - 1 && <Separator className="mt-5" />}
                </div>
              ))}
            </div>
          </Card>

          <div className="flex justify-end gap-2">
            <Button variant="outline" className="bg-card/60">Cancel</Button>
            <Button className="bg-brand text-brand-foreground hover:bg-brand/90">Save changes</Button>
          </div>
        </div>
      </div>
    </>
  );
}
