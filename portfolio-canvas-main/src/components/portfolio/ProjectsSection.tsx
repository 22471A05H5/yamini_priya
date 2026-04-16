import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { ExternalLink, Github, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { FC } from "react";
import TiltCard from "@/components/TiltCard";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  featured?: boolean;
}

type ProjectCardProps = {
  project: Project;
  index: number;
};

const projects: Project[] = [
  {
    title: "Hospital Management System",
    description:
      "A comprehensive web app for managing patients, doctors, appointments, and billing with role-based access and real-time dashboards.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack online store with product catalog, cart, checkout, and payment integration.",
    tech: ["React", "Firebase", "Tailwind CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management App",
    description:
      "Kanban-style productivity app with drag-and-drop, team collaboration, and deadline tracking.",
    tech: ["React", "Node.js", "MySQL"],
    github: "#",
  },
  {
    title: "Weather Dashboard",
    description:
      "Real-time weather app with location-based forecasts, interactive charts, and city search.",
    tech: ["JavaScript", "API", "CSS"],
    github: "#",
    live: "#",
  },
];

const ProjectCard: FC<ProjectCardProps> = ({ project, index }) => (
  <TiltCard className={project.featured ? "sm:col-span-2 md:col-span-2" : ""}>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card-strong glow-hover rounded-xl overflow-hidden group"
    >
      {/* Top gradient bar */}
      <div className="h-1.5 bg-gradient-to-r from-primary to-accent" />

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                <Star size={12} /> Featured
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <a
              href={project.github}
              className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            {project.live && (
              <a
                href={project.live}
                className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                aria-label="Live Demo"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-muted text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  </TiltCard>
);

const ProjectsSection = () => (
  <SectionWrapper id="projects">
    <SectionHeading title="Projects" subtitle="Some things I've built" />

    <div className="grid sm:grid-cols-2 gap-6">
      {projects.map((project, i) => (
        <ProjectCard key={project.title} project={project} index={i} />
      ))}
    </div>
  </SectionWrapper>
);

export default ProjectsSection;
