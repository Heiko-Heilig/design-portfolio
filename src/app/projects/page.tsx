import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected UX case studies and product design work.",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Projects</h1>
        <p className="text-black/70 dark:text-white/70 max-w-2xl">
          Curated work across fintech, commerce, and SaaS. Each case study
          includes problem framing, approach, and outcomes.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}


