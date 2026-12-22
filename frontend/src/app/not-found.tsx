import Link from "next/link";
import { Compass } from "lucide-react";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-screen place-items-center overflow-hidden px-6 text-center">
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute top-1/4 left-1/2 size-96 -translate-x-1/2 animate-float rounded-full bg-secondary/25 blur-[100px]" />
      <div className="relative">
        <div className="flex justify-center"><Logo /></div>
        <p className="mt-10 text-8xl font-extrabold tracking-tight text-gradient">404</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">This path isn&apos;t on the map yet</h1>
        <p className="mt-2 text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="inline-flex h-11 items-center rounded-xl border border-line bg-white px-5 text-sm font-semibold text-ink hover:border-primary/40">Home</Link>
          <Link href="/dashboard" className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark"><Compass className="size-4" />Go to dashboard</Link>
        </div>
      </div>
    </main>
  );
}
