import type { ReactNode } from "react";
import { AuthAside } from "@/components/auth-aside";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <AuthAside />
      <main id="main" className="relative flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 size-96 rounded-full bg-secondary/20 blur-[100px]" />
          <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        </div>
        <div className="relative w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
