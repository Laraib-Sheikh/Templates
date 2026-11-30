import { LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { initials } from "@/lib/data";
import { requireBusiness } from "@/lib/server/auth";

/** Signed-in user with a log-out button. Server Component; render inside <Suspense>. */
export async function UserCard() {
  const { user, business } = await requireBusiness();
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border p-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-foreground">
        {initials(user.name)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{user.name}</p>
        <p className="truncate text-xs text-muted-foreground">{business.name}</p>
      </div>
      <form action={logout}>
        <button
          type="submit"
          aria-label="Log out"
          title="Log out"
          className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <LogOut className="size-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

export function UserCardSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border p-3" aria-hidden="true">
      <span className="size-9 rounded-full bg-muted" />
      <div className="flex-1 space-y-1.5">
        <div className="h-3 w-24 rounded bg-muted" />
        <div className="h-3 w-32 rounded bg-muted" />
      </div>
    </div>
  );
}
