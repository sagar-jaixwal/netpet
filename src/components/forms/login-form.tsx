"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";

import { loginAction, type AuthActionState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AuthActionState = {};

export function LoginForm() {
  const searchParams = useSearchParams();
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const errorParam = searchParams.get("error");
  const next = searchParams.get("next") ?? "/admin";

  return (
    <div className="w-full max-w-md rounded-2xl border border-[var(--brand-line)] bg-white p-8 shadow-sm">
      <Link
        href="/"
        className="font-[family-name:var(--font-display)] text-2xl text-[var(--brand-ink)]"
      >
        COPLOK
      </Link>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl text-[var(--brand-ink)]">
        Admin sign in
      </h1>
      <p className="mt-2 text-sm text-[var(--brand-muted)]">
        Secure staff access only. Roles are resolved server-side from Supabase —
        never from the client.
      </p>

      <form action={formAction} className="mt-8 space-y-4">
        <input type="hidden" name="next" value={next} />
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            minLength={8}
          />
        </div>

        {state.error || errorParam ? (
          <p className="text-sm text-destructive">
            {state.error ||
              (errorParam === "forbidden"
                ? "Your account is not authorized for admin access."
                : "Authentication failed.")}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
