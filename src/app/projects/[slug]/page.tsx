import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project" };
  return { title: project.title, description: project.summary };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <article className="space-y-8">
      <div className="space-y-3">
        <Link href="/projects" className="text-sm hover:underline underline-offset-4">
          ← Back to Projects
        </Link>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          {project.title}
        </h1>
        <p className="text-black/70 dark:text-white/70 max-w-2xl">{project.summary}</p>
        <div className="flex flex-wrap gap-3 text-sm text-black/70 dark:text-white/70">
          <span className="rounded-full bg-black/[0.04] dark:bg-white/[0.06] px-2 py-1">{project.year}</span>
          <span className="rounded-full bg-black/[0.04] dark:bg-white/[0.06] px-2 py-1">{project.role}</span>
          {project.tags.map((t) => (
            <span key={t} className="rounded-full bg-black/[0.04] dark:bg-white/[0.06] px-2 py-1">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div
        className="h-48 w-full rounded-xl"
        style={{ background: `linear-gradient(135deg, ${project.accentColor} 0%, rgba(0,0,0,0) 100%)` }}
      />

      <section className="space-y-6">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
          <p className="text-black/80 dark:text-white/80">
            This is a minimal template. Replace with your problem framing, goals,
            constraints, and success metrics. Add before/after visuals and key decisions.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-lg font-semibold tracking-tight">Process</h3>
          <p className="text-black/80 dark:text-white/80">
            Summarize research, exploration, and iteration. Link to prototypes or
            artifacts as needed.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="text-lg font-semibold tracking-tight">Outcome</h3>
          <p className="text-black/80 dark:text-white/80">
            Share measurable impact and learnings. Keep it concise and focused on results.
          </p>
        </div>
      </section>
    </article>
  );
}


