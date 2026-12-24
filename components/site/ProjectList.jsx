import Link from "next/link";
import "@/styles/site/ProjectList.css";
import { imgProps } from "@/lib/img";

export default function ProjectList({ projects = [] }) {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <div key={project.postId} className="project-item">
          <Link href={`/du-an/${project.slug}`}>
            <img {...imgProps(project.images || "/assets/img/background/project.jpg", { width: 828, ratio: 0.75, sizes: "(max-width: 768px) 100vw, 33vw" })} alt={project.title} loading="lazy" decoding="async" />
            <div className="project-overlay">
              <h3>{project.title}</h3>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
