import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { signOut } from "./login/actions";
import "./admin.css";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | RayneOps Admin" },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin">
      <aside className="admin-side">
        <div className="admin-brand"><span>R</span> RAYNEOPS <small>ADMIN</small></div>
        <Suspense fallback={<nav aria-label="Admin" />}><AdminNav /></Suspense>
        <form action={signOut}>
          <button className="admin-signout" type="submit">Sign out</button>
        </form>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
