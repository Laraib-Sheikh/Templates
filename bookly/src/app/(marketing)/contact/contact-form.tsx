"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { sendContactMessage } from "@/app/actions/contact";
import type { ActionResult } from "@/app/actions/shared";
import { Button } from "@/components/ui/button";
import { Card, FormField, FormMessage, Input, Textarea } from "@/components/ui/primitives";

/** Saved to the database and emailed to `siteConfig.supportEmail` by a Server Action. */
export function ContactForm() {
  const [formKey, setFormKey] = useState(0);
  return <Form key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}

function Form({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(sendContactMessage, null);
  const errors = state && !state.ok ? state.fieldErrors ?? {} : {};

  if (state?.ok) {
    return (
      <Card className="flex flex-col items-center p-10 text-center">
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold">Message sent</h3>
        <p className="mt-2 text-sm text-muted-foreground">Thanks for reaching out. We’ll get back to you shortly.</p>
        <Button variant="secondary" className="mt-6" onClick={onReset}>
          Send another
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <FormField label="First name" htmlFor="first" error={errors.first}>
          <Input id="first" name="first" required autoComplete="given-name" aria-invalid={!!errors.first} />
        </FormField>
        <FormField label="Last name" htmlFor="last">
          <Input id="last" name="last" autoComplete="family-name" />
        </FormField>
        <FormField label="Work email" htmlFor="email" error={errors.email} className="sm:col-span-2">
          <Input id="email" name="email" type="email" required autoComplete="email" aria-invalid={!!errors.email} />
        </FormField>
        <FormField label="Message" htmlFor="message" error={errors.message} className="sm:col-span-2">
          <Textarea id="message" name="message" required placeholder="How can we help?" aria-invalid={!!errors.message} />
        </FormField>
        <div className="sm:col-span-2">
          <FormMessage state={state} />
        </div>
        <Button type="submit" size="lg" className="sm:col-span-2" disabled={pending}>
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          Send message
        </Button>
      </form>
    </Card>
  );
}
