import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BarChart3, Filter, Layers, Shield, Zap } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

const difficultyColors = {
  "入门": "bg-accent-primary/10 text-accent-primary border-accent-primary/20",
  "进阶": "bg-accent-secondary/10 text-accent-secondary border-accent-secondary/20",
  "高级": "bg-accent-destructive/10 text-accent-destructive border-accent-destructive/20",
};

const iconMap = [BarChart3, Filter, Layers, Shield, Zap, Filter, BarChart3, Layers, Shield, Zap];

export default function ProjectCard({ project }: ProjectCardProps) {
  const Icon = iconMap[project.id - 1] || BarChart3;
  const badgeClass = difficultyColors[project.difficulty];

  return (
    <Link
      href={`/project/${project.id}`}
      className="group block bg-bg-secondary border border-border-default rounded-xl overflow-hidden hover:border-border-active/50 transition-all duration-200 hover:-translate-y-1"
    >
      <div className="relative w-full aspect-video overflow-hidden">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${badgeClass}`}>
            {project.difficulty}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-bg-primary/60 backdrop-blur-sm flex items-center justify-center">
            <Icon className="w-3.5 h-3.5 text-accent-primary" />
          </div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-text-primary mb-1 group-hover:text-accent-primary transition-colors duration-150">
          {project.title}
        </h3>
        <p className="text-xs text-text-muted mb-3 font-mono tracking-wide">
          {project.titleEn}
        </p>
        <p className="text-sm text-text-secondary line-clamp-2 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent-primary/5 text-accent-primary/80 border border-accent-primary/10"
            >
              {skill}
            </span>
          ))}
          {project.skills.length > 3 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs text-text-muted">
              +{project.skills.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-sm text-text-muted group-hover:text-accent-primary transition-colors duration-150">
          <span>进入项目</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150" />
        </div>
      </div>
    </Link>
  );
}
