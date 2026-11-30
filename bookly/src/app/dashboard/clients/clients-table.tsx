"use client";

import { useActionState, useEffect, useMemo, useState, useTransition } from "react";
import { Plus, Search, UserX } from "lucide-react";
import { deleteClient, saveClient } from "@/app/actions/catalog";
import type { ActionResult } from "@/app/actions/shared";
import type { Client, ClientStatus } from "@/lib/data";
import { formatIso } from "@/lib/dates";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Badge, Card, FormField, FormMessage, Input, Textarea } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";

const filters: ("All" | ClientStatus)[] = ["All", "Regular", "New", "Lapsed"];
const tone = { Regular: "success", New: "brand", Lapsed: "neutral" } as const;

export function ClientsTable({ clients, initialQuery = "" }: { clients: Client[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState<(typeof filters)[number]>("All");
  const [editing, setEditing] = useState<Client | "new" | null>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clients.filter(
      (c) =>
        (status === "All" || c.status === status) &&
        (!q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.includes(q)),
    );
  }, [clients, query, status]);

  return (
    <>
      <PageHeader
        title="Clients"
        description="Everyone who has booked with you, their visits and spend."
        actions={
          <Button onClick={() => setEditing("new")}>
            <Plus className="size-4" aria-hidden="true" /> Add client
          </Button>
        }
      />
      <Card>
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email or phone"
              aria-label="Search clients"
              className="h-9 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="relative flex gap-1 overflow-x-auto" role="group" aria-label="Filter by status">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setStatus(f)}
                aria-pressed={status === f}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  status === f ? "bg-brand-soft text-brand" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th scope="col" className="px-4 py-3 font-medium">Client</th>
                <th scope="col" className="px-4 py-3 font-medium">Favorite service</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Visits</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Total spent</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Last visit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((c) => (
                <tr key={c.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setEditing(c)}>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="text-left font-medium hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditing(c);
                      }}
                    >
                      {c.name}
                    </button>
                    <p className="text-muted-foreground">
                      {c.email}
                      {c.phone && ` · ${c.phone}`}
                    </p>
                  </td>
                  <td className="px-4 py-3">{c.favoriteService}</td>
                  <td className="px-4 py-3">
                    <Badge tone={tone[c.status]}>{c.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{c.visits}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(c.spent)}</td>
                  <td className="px-4 py-3 text-right text-muted-foreground tabular-nums">
                    {c.lastVisit ? formatIso(c.lastVisit, { month: "short", day: "numeric", year: "numeric" }) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <div className="flex flex-col items-center py-16 text-center">
              <UserX className="size-10 text-muted-foreground" aria-hidden="true" />
              <p className="mt-3 font-medium">No clients found</p>
              <p className="text-sm text-muted-foreground">
                {clients.length ? "Try a different search or filter." : "Clients appear here when they book."}
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
          Showing {rows.length} of {clients.length} clients
        </div>
      </Card>

      <Dialog open={editing !== null} onClose={() => setEditing(null)} title={editing === "new" ? "Add client" : "Client details"}>
        {editing !== null && (
          <ClientForm
            key={editing === "new" ? "new" : editing.id}
            client={editing === "new" ? null : editing}
            onDone={() => setEditing(null)}
          />
        )}
      </Dialog>
    </>
  );
}

function ClientForm({ client, onDone }: { client: Client | null; onDone: () => void }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(saveClient, null);
  const [deleting, startDelete] = useTransition();
  const errors = state && !state.ok ? state.fieldErrors ?? {} : {};

  useEffect(() => {
    if (state?.ok) onDone();
  }, [state, onDone]);

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2" noValidate>
      {client && <input type="hidden" name="id" value={client.id} />}
      {client && (
        <dl className="grid grid-cols-3 gap-2 rounded-xl bg-muted/60 p-3 text-center text-sm sm:col-span-2">
          <div>
            <dt className="text-xs text-muted-foreground">Visits</dt>
            <dd className="font-semibold tabular-nums">{client.visits}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Spent</dt>
            <dd className="font-semibold tabular-nums">{formatCurrency(client.spent)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Last visit</dt>
            <dd className="font-semibold">{client.lastVisit ? formatIso(client.lastVisit, { month: "short", day: "numeric" }) : "—"}</dd>
          </div>
        </dl>
      )}
      <FormField label="Name" htmlFor="cl-name" error={errors.name}>
        <Input id="cl-name" name="name" defaultValue={client?.name} aria-invalid={!!errors.name} />
      </FormField>
      <FormField label="Phone" htmlFor="cl-phone">
        <Input id="cl-phone" name="phone" type="tel" defaultValue={client?.phone} />
      </FormField>
      <FormField label="Email" htmlFor="cl-email" error={errors.email} className="sm:col-span-2">
        <Input id="cl-email" name="email" type="email" defaultValue={client?.email} aria-invalid={!!errors.email} />
      </FormField>
      <FormField label="Notes" htmlFor="cl-notes" className="sm:col-span-2" hint="Only visible to your team.">
        <Textarea id="cl-notes" name="notes" defaultValue={client?.notes} className="min-h-20" placeholder="Allergies, preferences, formulas…" />
      </FormField>
      <div className="sm:col-span-2">
        <FormMessage state={state} />
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
        {client && (
          <Button
            type="button"
            variant="ghost"
            className="text-danger"
            disabled={deleting}
            onClick={() => {
              if (!confirm(`Delete ${client.name} and all of their appointments? This can’t be undone.`)) return;
              startDelete(async () => {
                await deleteClient(client.id);
                onDone();
              });
            }}
          >
            Delete client
          </Button>
        )}
        <div className="ml-auto flex gap-2">
          <Button type="button" variant="secondary" onClick={onDone}>
            Cancel
          </Button>
          <Button type="submit" disabled={pending}>
            {client ? "Save changes" : "Add client"}
          </Button>
        </div>
      </div>
    </form>
  );
}
