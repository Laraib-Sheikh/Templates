"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, Input, Label, Textarea } from "@/components/ui/primitives";

/**
 * Demo form: it validates in the browser and shows a success state.
 * Connect it to your email provider or a server action in `handleSubmit`.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send `new FormData(e.currentTarget)` to your backend.
    setSent(true);
  }

  if (sent) {
    return (
      <Card className="flex flex-col items-center p-10 text-center">
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold">Message sent</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for reaching out. We’ll get back to you shortly.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setSent(false)}>
          Send another
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="first">First name</Label>
          <Input id="first" name="first" required autoComplete="given-name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="last">Last name</Label>
          <Input id="last" name="last" required autoComplete="family-name" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" name="message" required placeholder="How can we help?" />
        </div>
        <Button type="submit" size="lg" className="sm:col-span-2">
          Send message
        </Button>
      </form>
    </Card>
  );
}
