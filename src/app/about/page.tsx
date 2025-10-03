import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Heiko Polinski — UX Designer",
};

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">About</h1>
      <p className="text-black/70 dark:text-white/70 max-w-2xl">
        I’m a UX designer focused on simple, accessible experiences that drive
        measurable outcomes. I work end-to-end across discovery, IA, flows,
        and high-fidelity design.
      </p>
      <p className="text-black/70 dark:text-white/70 max-w-2xl">
        This site is a minimal starter. Replace this copy with your bio and links.
      </p>
    </div>
  );
}


