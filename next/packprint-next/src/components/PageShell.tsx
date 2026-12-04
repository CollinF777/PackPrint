"use client";
// Wraps each page's content. The home page is full-width (its hero and bands stretch edge to edge), while every other page sits inside a centered container.
import { usePathname } from "next/navigation";

export default function PageShell({ children }: { children: React.ReactNode }) {
  const isHome = usePathname() === "/";
  return <main className={isHome ? "flex-1" : "container-page flex-1 py-10"}>{children}</main>;
}