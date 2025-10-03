import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export default function Home() {
  return (
    <div className="space-y-10 sm:space-y-12">
      <section className="space-y-3">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          UX Design Portfolio
        </h1>
        <p className="text-black/70 dark:text-white/70 max-w-2xl">
          Selected case studies across fintech, commerce, and SaaS. I design
          clear, accessible experiences and measure outcomes.
        </p>
      </section>

      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
