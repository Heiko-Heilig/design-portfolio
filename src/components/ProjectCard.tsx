import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-xl border border-black/10 dark:border-white/10 overflow-hidden hover:shadow-sm transition-shadow"
    >
      <div
        className="h-40 sm:h-48 w-full"
        style={{
          background:
            `linear-gradient(135deg, ${project.accentColor} 0%, rgba(0,0,0,0) 100%)`,
        }}
      />
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-semibold tracking-tight">
            {project.title}
          </h3>
          <span className="text-xs sm:text-sm text-black/60 dark:text-white/60">
            {project.year}
          </span>
        </div>
        <p className="mt-2 text-sm text-black/70 dark:text-white/70">
          {project.summary}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}


