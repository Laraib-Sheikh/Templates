"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { Check, Trash2, UserPlus } from "lucide-react";
import { changePassword, deleteAccount, updateProfile } from "@/app/actions/account";
import { addStaff, removeStaff } from "@/app/actions/catalog";
import type { ActionResult } from "@/app/actions/shared";
import type { StaffMember } from "@/lib/data";
import type { Business, SessionUser } from "@/lib/server/auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, FormField, FormMessage, Input, Select } from "@/components/ui/primitives";

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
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

/** A switch that submits with its form (as a checkbox named `name`). */
function Switch({ name, defaultChecked, label }: { name: string; defaultChecked: boolean; label: string }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <>
      <input type="checkbox" name={name} checked={checked} readOnly hidden />
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => setChecked(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          checked ? "bg-brand" : "bg-border",
        )}
      >
        <span className={cn("inline-block size-5 rounded-full bg-white shadow transition-transform", checked ? "translate-x-5.5" : "translate-x-0.5")} />
      </button>
    </>
  );
}

function Saved({ state }: { state: ActionResult | null }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!state?.ok) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(t);
  }, [state]);
  if (!visible || !state?.ok) return null;
  return (
    <span className="inline-flex items-center gap-1 text-sm text-success" role="status">
      <Check className="size-4" aria-hidden="true" /> {state.message ?? "Saved"}
    </span>
  );
}

const notificationOptions = [
  { id: "product", label: "Product updates", description: "News about features and improvements." },
  { id: "billing", label: "Billing alerts", description: "Receipts, failed payments and plan changes." },
  { id: "weekly", label: "Weekly report", description: "A summary of your key metrics every Monday." },
] as const;

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const hourLabel = (h: number) => (h === 0 || h === 24 ? "12 AM" : h === 12 ? "12 PM" : h < 12 ? `${h} AM` : `${h - 12} PM`);

export function SettingsForm({ user, business, staff }: { user: SessionUser; business: Business; staff: StaffMember[] }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(updateProfile, null);
  const errors = state && !state.ok ? state.fieldErrors ?? {} : {};

  return (
    <div className="space-y-6">
      <Card className="p-6 sm:p-8">
        <form action={action} noValidate>
          <Section title="Profile" description="Your name and the email you log in with.">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Full name" htmlFor="name" error={errors.name}>
                <Input id="name" name="name" defaultValue={user.name} autoComplete="name" aria-invalid={!!errors.name} />
              </FormField>
              <FormField label="Email" htmlFor="email" error={errors.email}>
                <Input id="email" name="email" type="email" defaultValue={user.email} autoComplete="email" aria-invalid={!!errors.email} />
              </FormField>
            </div>
          </Section>

          <Section title="Business" description="Shown to clients on your booking page.">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Business name" htmlFor="businessName" error={errors.businessName}>
                <Input id="businessName" name="businessName" defaultValue={business.name} autoComplete="organization" aria-invalid={!!errors.businessName} />
              </FormField>
              <FormField label="Address" htmlFor="address">
                <Input id="address" name="address" defaultValue={business.address} autoComplete="street-address" />
              </FormField>
              <FormField label="Booking link" htmlFor="slug" error={errors.slug} hint="Letters, numbers and dashes." className="sm:col-span-2">
                <div className="flex items-center rounded-lg border border-border focus-within:ring-2 focus-within:ring-ring">
                  <span className="pl-3 text-sm text-muted-foreground">/book/</span>
                  <input
                    id="slug"
                    name="slug"
                    defaultValue={business.slug}
                    className="h-10 w-full rounded-lg bg-transparent pr-3 text-sm focus:outline-none"
                    aria-invalid={!!errors.slug}
                  />
                </div>
              </FormField>
              <FormField label="Opens at" htmlFor="openHour">
                <Select id="openHour" name="openHour" defaultValue={business.openHour}>
                  {Array.from({ length: 24 }, (_, h) => (
                    <option key={h} value={h}>{hourLabel(h)}</option>
                  ))}
                </Select>
              </FormField>
              <FormField label="Closes at" htmlFor="closeHour" error={errors.hours}>
                <Select id="closeHour" name="closeHour" defaultValue={business.closeHour}>
                  {Array.from({ length: 24 }, (_, i) => i + 1).map((h) => (
                    <option key={h} value={h}>{hourLabel(h)}</option>
                  ))}
                </Select>
              </FormField>
              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-medium">Closed on</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {weekdays.map((d, i) => (
                    <label key={d} className="relative">
                      <input type="checkbox" name="closedDays" value={i} defaultChecked={business.closedDays.includes(i)} className="peer sr-only" />
                      <span className="inline-flex cursor-pointer rounded-full border border-border px-3 py-1.5 text-sm font-medium peer-checked:border-brand peer-checked:bg-brand-soft peer-checked:text-brand peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                        {d}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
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
                  <Switch name={`notify_${opt.id}`} label={opt.label} defaultChecked={business.notify[opt.id]} />
                </li>
              ))}
            </ul>
          </Section>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            <div className="mr-auto">
              <FormMessage state={state} />
            </div>
            <Saved state={state} />
            <Button type="submit" disabled={pending}>
              Save changes
            </Button>
          </div>
        </form>
      </Card>

      <Card className="p-6 sm:p-8">
        <Section title="Team" description="Each team member gets their own calendar column and can be booked online.">
          <TeamManager staff={staff} />
        </Section>
      </Card>

      <Card className="p-6 sm:p-8">
        <Section title="Password" description={user.hasPassword ? "Change the password you log in with." : "You sign in with Google or GitHub. Set a password to also log in with email."}>
          <PasswordForm hasPassword={user.hasPassword} />
        </Section>
        <Section title="Danger zone" description="Permanently delete your account and all of its data.">
          <DeleteAccount />
        </Section>
      </Card>
    </div>
  );
}

function TeamManager({ staff }: { staff: StaffMember[] }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(addStaff, null);
  const [removing, startRemove] = useTransition();
  const [removeError, setRemoveError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <div className="space-y-4">
      <ul className={cn("divide-y divide-border rounded-lg border border-border", removing && "opacity-60")}>
        {staff.map((s) => (
          <li key={s.id} className="flex items-center gap-3 p-3 text-sm">
            <div className="min-w-0 flex-1">
              <p className="font-medium">{s.name}</p>
              {s.role && <p className="text-muted-foreground">{s.role}</p>}
            </div>
            <button
              type="button"
              aria-label={`Remove ${s.name}`}
              disabled={removing}
              onClick={() => {
                if (!confirm(`Remove ${s.name} from the team? Their past appointments stay in your history.`)) return;
                startRemove(async () => {
                  const res = await removeStaff(s.id);
                  setRemoveError(res.ok ? null : res.error ?? null);
                });
              }}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      {removeError && <p className="text-sm text-danger" role="alert">{removeError}</p>}
      <form ref={formRef} action={action} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end" noValidate>
        <FormField label="Name" htmlFor="staff-name">
          <Input id="staff-name" name="name" />
        </FormField>
        <FormField label="Role" htmlFor="staff-role">
          <Input id="staff-role" name="role" placeholder="e.g. Stylist" />
        </FormField>
        <Button type="submit" variant="secondary" disabled={pending}>
          <UserPlus className="size-4" aria-hidden="true" /> Add
        </Button>
        <div className="sm:col-span-3">
          <FormMessage state={state} />
        </div>
      </form>
    </div>
  );
}

function PasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(changePassword, null);
  const errors = state && !state.ok ? state.fieldErrors ?? {} : {};
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="grid gap-4 sm:grid-cols-2" noValidate>
      {hasPassword && (
        <FormField label="Current password" htmlFor="current" error={errors.current}>
          <Input id="current" name="current" type="password" autoComplete="current-password" aria-invalid={!!errors.current} />
        </FormField>
      )}
      <FormField label="New password" htmlFor="new-password" error={errors.password} hint="At least 8 characters.">
        <Input id="new-password" name="password" type="password" autoComplete="new-password" aria-invalid={!!errors.password} />
      </FormField>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Button type="submit" variant="secondary" disabled={pending}>
          {hasPassword ? "Update password" : "Set password"}
        </Button>
        <Saved state={state} />
      </div>
    </form>
  );
}

function DeleteAccount() {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(deleteAccount, null);
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-danger/30 bg-danger/5 p-4">
      <p className="text-sm">
        This deletes your business, team, services, clients and every appointment. There is no going back.
      </p>
      {open ? (
        <form action={action} className="mt-4 flex flex-wrap items-end gap-3">
          <FormField label="Type DELETE to confirm" htmlFor="confirm-delete" error={state && !state.ok ? state.fieldErrors?.confirm : undefined}>
            <Input id="confirm-delete" name="confirm" autoComplete="off" className="w-48" />
          </FormField>
          <Button type="submit" variant="danger" size="sm" disabled={pending}>
            Delete my account
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </form>
      ) : (
        <Button type="button" variant="danger" size="sm" className="mt-4" onClick={() => setOpen(true)}>
          Delete account
        </Button>
      )}
    </div>
  );
}
