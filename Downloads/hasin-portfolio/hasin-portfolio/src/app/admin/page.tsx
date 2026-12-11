import type { Metadata } from "next";
import { AdminApp } from "@/admin/AdminApp";

// Private editor. Nothing on the public site links here, and search engines are told to skip it.
export const metadata: Metadata = {
  title: "Portfolio editor",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
