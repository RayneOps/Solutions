import { Suspense } from "react";
import { isAuthConfigured } from "@/lib/supabase/server";
import { signIn } from "./actions";

const MESSAGES: Record<string, string> = {
  invalid: "Incorrect email or password.",
  forbidden: "This account is not authorised for the admin area.",
  rate: "Too many attempts. Please wait a few minutes.",
  config: "Authentication is not configured on this deployment.",
};

async function ErrorMessage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  if (!error || !MESSAGES[error]) return null;
  return <p className="form-error" role="alert">{MESSAGES[error]}</p>;
}

export default function LoginPage(props: { searchParams: Promise<{ error?: string }> }) {
  const configured = isAuthConfigured();
  return (
    <div className="login">
      <form className="login-card" action={signIn}>
        <h1>Admin sign-in</h1>
        <p>Restricted to authorised RayneOps administrators.</p>
        {!configured && (
          <p className="form-error" role="alert">
            Supabase is not configured (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY). Sign-in is unavailable.
          </p>
        )}
        <Suspense><ErrorMessage searchParams={props.searchParams} /></Suspense>
        <label>Email<input name="email" type="email" autoComplete="username" required disabled={!configured} /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required disabled={!configured} /></label>
        <button className="button-primary" type="submit" disabled={!configured}>Sign in <span aria-hidden>→</span></button>
      </form>
    </div>
  );
}
