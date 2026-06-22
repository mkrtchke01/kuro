import Link from "next/link";
import SmartImage from "./SmartImage";

export default function ProjectCard({ project, priority = false }) {
  return (
    <Link href={`/projects/${project.slug}`} className="card" style={{ display: "block" }}>
      <SmartImage src={project.cover} alt={project.title} ratio="4/3" priority={priority} sizes="(max-width: 880px) 100vw, 33vw" />
      <div className="card__body">
        <div className="card__meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
          <span>{project.area}</span>
        </div>
        <h3 className="card__title">{project.title}</h3>
        <p className="muted mb-0">{project.excerpt}</p>
      </div>
    </Link>
  );
}
