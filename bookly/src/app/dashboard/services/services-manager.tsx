"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { Clock, Eye, EyeOff, Pencil, Plus, Scissors, Trash2, Wallet } from "lucide-react";
import { deleteService, saveService, toggleService } from "@/app/actions/catalog";
import type { ActionResult } from "@/app/actions/shared";
import { formatDuration, serviceColorKeys, serviceColors, type Service } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Badge, Card, FormField, FormMessage, Input, Label, Textarea } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";

export function ServicesManager({ services }: { services: Service[] }) {
  const [editing, setEditing] = useState<Service | "new" | null>(null);
  const [pending, startTransition] = useTransition();

  const categories = [...new Set(services.map((s) => s.category))];

  function remove(s: Service) {
    if (!confirm(`Delete “${s.name}”? Past appointments keep their history. To stop online bookings only, hide it instead.`)) return;
    startTransition(async () => {
      await deleteService(s.id);
    });
  }

  return (
    <>
      <PageHeader
        title="Services"
        description="What clients can book, how long it takes and what it costs."
        actions={
          <Button onClick={() => setEditing("new")}>
            <Plus className="size-4" aria-hidden="true" /> Add service
          </Button>
        }
      />

      {services.length === 0 && (
        <Card className="flex flex-col items-center p-12 text-center">
          <Scissors className="size-10 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 font-medium">No services yet</p>
          <p className="text-sm text-muted-foreground">Add your first service so clients can book it.</p>
        </Card>
      )}

      <div className={cn("space-y-10", pending && "opacity-70")}>
        {categories.map((category, ci) => {
          const items = services.filter((s) => s.category === category);
          return (
            <section key={category} aria-labelledby={`cat-${ci}`}>
              <h2 id={`cat-${ci}`} className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                {category} <span className="font-normal">({items.length})</span>
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((s) => (
                  <Card key={s.id} className={cn("flex flex-col overflow-hidden", !s.active && "opacity-70")}>
                    <div className={cn("h-1.5 border-b", serviceColors[s.color])} aria-hidden="true" />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-semibold">{s.name}</h3>
                        <div className="-mt-1 -mr-2 flex">
                          <IconButton label={`Edit ${s.name}`} onClick={() => setEditing(s)}>
                            <Pencil className="size-4" aria-hidden="true" />
                          </IconButton>
                          <IconButton
                            label={s.active ? `Hide ${s.name} from booking page` : `Show ${s.name} on booking page`}
                            onClick={() => startTransition(async () => void (await toggleService(s.id)))}
                          >
                            {s.active ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                          </IconButton>
                          <IconButton label={`Delete ${s.name}`} onClick={() => remove(s)}>
                            <Trash2 className="size-4" aria-hidden="true" />
                          </IconButton>
                        </div>
                      </div>
                      <p className="mt-1 flex-1 text-sm text-muted-foreground">{s.description}</p>

                      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                        <div className="rounded-lg bg-muted/60 p-3">
                          <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="size-3.5" aria-hidden="true" /> Duration
                          </dt>
                          <dd className="mt-1 font-semibold">{formatDuration(s.duration)}</dd>
                        </div>
                        <div className="rounded-lg bg-muted/60 p-3">
                          <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Wallet className="size-3.5" aria-hidden="true" /> Price
                          </dt>
                          <dd className="mt-1 font-semibold tabular-nums">{formatCurrency(s.price)}</dd>
                        </div>
                      </dl>

                      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                        <Badge tone={s.active ? "success" : "neutral"}>{s.active ? "Bookable online" : "Hidden"}</Badge>
                        {s.deposit ? <Badge>{formatCurrency(s.deposit)} deposit</Badge> : null}
                        <span className="ml-auto text-muted-foreground">
                          {s.bookingsThisMonth} booking{s.bookingsThisMonth === 1 ? "" : "s"} this month
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <Dialog
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === "new" ? "Add service" : "Edit service"}
      >
        {editing !== null && (
          <ServiceForm
            key={editing === "new" ? "new" : editing.id}
            service={editing === "new" ? null : editing}
            categories={categories}
            onDone={() => setEditing(null)}
          />
        )}
      </Dialog>
    </>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </button>
  );
}

function ServiceForm({
  service,
  categories,
  onDone,
}: {
  service: Service | null;
  categories: string[];
  onDone: () => void;
}) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(saveService, null);
  const errors = state && !state.ok ? state.fieldErrors ?? {} : {};
  const [color, setColor] = useState(service?.color ?? "coral");

  useEffect(() => {
    if (state?.ok) onDone();
  }, [state, onDone]);

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2" noValidate>
      {service && <input type="hidden" name="id" value={service.id} />}
      <input type="hidden" name="color" value={color} />
      <FormField label="Name" htmlFor="svc-name" error={errors.name} className="sm:col-span-2">
        <Input id="svc-name" name="name" defaultValue={service?.name} required aria-invalid={!!errors.name} />
      </FormField>
      <FormField label="Category" htmlFor="svc-category" hint="Services are grouped by category.">
        <Input id="svc-category" name="category" list="svc-categories" defaultValue={service?.category ?? categories[0] ?? "General"} />
        <datalist id="svc-categories">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </FormField>
      <FormField label="Duration (minutes)" htmlFor="svc-duration" error={errors.duration}>
        <Input id="svc-duration" name="duration" type="number" min={5} max={720} step={5} defaultValue={service?.duration ?? 60} aria-invalid={!!errors.duration} />
      </FormField>
      <FormField label="Price ($)" htmlFor="svc-price" error={errors.price}>
        <Input id="svc-price" name="price" type="number" min={0} step="0.01" defaultValue={service?.price ?? ""} aria-invalid={!!errors.price} />
      </FormField>
      <FormField label="Deposit ($)" htmlFor="svc-deposit" error={errors.deposit} hint="Optional. Leave empty for none.">
        <Input id="svc-deposit" name="deposit" type="number" min={0} step="0.01" defaultValue={service?.deposit ?? ""} aria-invalid={!!errors.deposit} />
      </FormField>
      <FormField label="Description" htmlFor="svc-description" className="sm:col-span-2">
        <Textarea id="svc-description" name="description" defaultValue={service?.description} className="min-h-20" />
      </FormField>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium">Calendar color</legend>
        <div className="mt-2 flex gap-2">
          {serviceColorKeys.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={c}
              aria-pressed={color === c}
              onClick={() => setColor(c)}
              className={cn(
                "size-8 rounded-full border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                serviceColors[c],
                color === c ? "ring-2 ring-ring ring-offset-2 ring-offset-card" : "",
              )}
            />
          ))}
        </div>
      </fieldset>
      <div className="flex items-center gap-2 sm:col-span-2">
        <input id="svc-active" name="active" type="checkbox" defaultChecked={service?.active ?? true} className="size-4 accent-[var(--brand)]" />
        <Label htmlFor="svc-active">Bookable on your online booking page</Label>
      </div>
      <div className="sm:col-span-2">
        <FormMessage state={state} />
      </div>
      <div className="flex justify-end gap-2 sm:col-span-2">
        <Button type="button" variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={pending}>
          {service ? "Save changes" : "Add service"}
        </Button>
      </div>
    </form>
  );
}
