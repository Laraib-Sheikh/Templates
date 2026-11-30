"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { currentUser } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, Input, Label } from "@/components/ui/primitives";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 border-b border-border py-8 first:pt-0 last:border-0 last:pb-0 md:grid-cols-3">
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="md:col-span-2">{children}</div>
    </div>
  );
}

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        checked ? "bg-brand" : "bg-border",
      )}
    >
      <span
        className={cn(
          "inline-block size-5 rounded-full bg-white shadow transition-transform",
          checked ? "translate-x-5.5" : "translate-x-0.5",
        )}
      />
    </button>
  );
}

const notificationOptions = [
  { id: "product", label: "Payment received", description: "Email me as soon as a client pays an invoice." },
  { id: "billing", label: "Overdue reminders", description: "Remind clients automatically 3 days after the due date." },
  { id: "weekly", label: "Monthly summary", description: "Revenue, expenses and profit on the 1st of each month." },
];

export function SettingsForm() {
  const [saved, setSaved] = useState(false);
  const [notify, setNotify] = useState<Record<string, boolean>>({
    product: true,
    billing: true,
    weekly: false,
  });

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    // TODO: persist settings to your backend.
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <Card className="p-6 sm:p-8">
      <form onSubmit={handleSave}>
        <Section title="Profile" description="This information is shown to your teammates.">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" defaultValue={currentUser.name} autoComplete="name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={currentUser.email} autoComplete="email" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="company">Business name</Label>
              <Input id="company" placeholder="Shown on your invoices" autoComplete="organization" />
            </div>
          </div>
        </Section>

        <Section title="Notifications" description="Choose which emails you'd like to receive.">
          <ul className="space-y-5">
            {notificationOptions.map((opt) => (
              <li key={opt.id} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">{opt.label}</p>
                  <p className="text-sm text-muted-foreground">{opt.description}</p>
                </div>
                <Switch
                  label={opt.label}
                  checked={notify[opt.id]}
                  onChange={(v) => setNotify((n) => ({ ...n, [opt.id]: v }))}
                />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Danger zone" description="Permanently delete your account and all of its data.">
          <div className="rounded-lg border border-danger/30 bg-danger/5 p-4">
            <p className="text-sm">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <Button type="button" variant="danger" size="sm" className="mt-4">
              Delete account
            </Button>
          </div>
        </Section>

        <div className="mt-8 flex items-center justify-end gap-3">
          {saved && (
            <span className="inline-flex items-center gap-1 text-sm text-success" role="status">
              <Check className="size-4" aria-hidden="true" /> Saved
            </span>
          )}
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </Card>
  );
}
