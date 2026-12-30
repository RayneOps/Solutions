import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Optimistic gate for /admin/**: refreshes the Supabase session cookies and
 * redirects anonymous visitors to the login page. This is NOT the security
 * boundary — every admin page, server action and API route re-verifies the
 * user and admin allow-list (see lib/admin/auth.ts) and the database enforces
 * the same rule with RLS.
 */
export async function proxy(request: NextRequest) {
  const isLogin = request.nextUrl.pathname === "/admin/login";
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const toLogin = () => NextResponse.redirect(new URL("/admin/login", request.url));

  const harden = (res: NextResponse) => {
    res.headers.set("Cache-Control", "no-store");
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  };

  if (!url || !key) return harden(isLogin ? NextResponse.next() : toLogin());

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await supabase.auth.getUser();
  if (!data.user && !isLogin) return harden(toLogin());
  return harden(response);
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
