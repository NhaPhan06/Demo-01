import Link from "next/link";
import "@/styles/site/ProjectList.css";
import { imgProps } from "@/lib/img";
import { projectLine } from "@/lib/projectLine";

export default function ProjectList({ projects = [] }) {
  return (
    <div className="pl-grid">
      {projects.map((project) => (
        <Link key={project.postId} href={`/du-an/${project.slug}`}>
          <span>
            <img {...imgProps(project.images || "/assets/img/background/project.jpg", { width: 828, ratio: 0.75, sizes: "(max-width: 768px) 100vw, 33vw" })} alt={project.title} loading="lazy" decoding="async" />
          </span>
          <h3>{project.title}</h3>
          <p>{projectLine(project)}</p>
        </Link>
      ))}
    </div>
  );
}
