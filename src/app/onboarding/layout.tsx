import type { Metadata } from "next";

export const metadata: Metadata = { title: "Get started · Yap101" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
