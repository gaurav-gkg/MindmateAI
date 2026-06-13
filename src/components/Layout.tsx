import type { ReactNode } from "react";
import Header from "./Header";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl">
      <Header />
      <main className="mt-6 pb-10">{children}</main>
    </div>
  );
}
