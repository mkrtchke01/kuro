import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import SmartImage from "@/components/SmartImage";
import Carousel from "@/components/Carousel";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import FeedbackButton from "@/components/FeedbackButton";
import { Icon } from "@/components/icons";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Проект не найден" };
  return { title: project.title, description: project.excerpt };
}

export default async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== slug).slice(0, 3);
  const facts = [
    { label: "Категория", value: project.category },
    { label: "Год", value: project.year },
    { label: "Площадь", value: project.area },
    { label: "Локация", value: project.location },
  ];

  return (
    <>
      <PageHead eyebrow={project.category} crumb={project.title} title={project.title} lead={project.excerpt} />

      {/* fact strip */}
      <section className="section--tight" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="container grid cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <div className="card__meta" style={{ marginBottom: 6 }}>{f.label}</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: "1.4rem" }}>{f.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* hero image */}
      <section className="section--tight">
        <div className="container">
          <SmartImage src={project.cover} alt={project.title} ratio="16/9" priority sizes="100vw" />
        </div>
      </section>

      {/* gallery carousel */}
      <section className="section--tight bg-paper">
        <div className="container">
          <Carousel eyebrow="Галерея" title="Кадры проекта" slideWidth="min(720px, 90vw)">
            {project.gallery.map((src, i) => (
              <SmartImage key={i} src={src} alt={`${project.title} — кадр ${i + 1}`} ratio="16/10" sizes="(max-width:980px) 90vw, 720px" />
            ))}
          </Carousel>
        </div>
      </section>

      {/* narrative */}
      <section className="section">
        <div className="container hero__grid">
          <Reveal>
            <span className="eyebrow">Задача</span>
            <h2>Контекст и идея</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">{project.excerpt}</p>
            <p>Мы начали с анализа места: ориентации по сторонам света, видовых точек и характера окружения. Объёмное решение выросло из этих ограничений, а не наоборот.</p>
            <p>Материальная палитра подчинена контексту — натуральные фактуры, сдержанный цвет и продуманный сценарий естественного света в течение дня.</p>
            <div className="flex gap-2 wrap mt-2">
              {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* related */}
      <section className="section bg-paper">
        <div className="container">
          <div className="carousel__head"><h2 className="mb-0">Другие проекты</h2><Link href="/projects" className="link-arrow">Все проекты <Icon name="arrow" width={16} height={16} /></Link></div>
          <div className="grid cols-3">
            {related.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </div>
      </section>

      <section className="section bg-ink center">
        <div className="container" style={{ maxWidth: "50ch", marginInline: "auto" }}>
          <h2>Хотите похожий проект?</h2>
          <p>Обсудим вашу задачу и предложим решение под ваш участок и бюджет.</p>
          <div className="mt-3"><FeedbackButton className="btn btn--clay">Обсудить проект</FeedbackButton></div>
        </div>
      </section>
    </>
  );
}
