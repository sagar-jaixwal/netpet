import { Suspense } from "react";

import { LoginForm } from "@/components/forms/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--brand-wash)] px-6 py-16">
      <Suspense
        fallback={
          <div className="h-80 w-full max-w-md animate-pulse rounded-2xl bg-white/80" />
        }
      >
        <LoginForm />
      </Suspense>
    </main>
  );
}
