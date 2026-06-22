import PageHead from "@/components/PageHead";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import FeedbackButton from "@/components/FeedbackButton";
import { projects } from "@/lib/data";

export const metadata = {
  title: "Проекты",
  description: "Портфолио архитектурного бюро «КОНТУР»: частные дома, интерьеры, общественные и жилые объекты.",
};

export default function ProjectsPage() {
  const categories = ["Все", ...Array.from(new Set(projects.map((p) => p.category)))];
  return (
    <>
      <PageHead
        eyebrow="Портфолио"
        crumb="Проекты"
        title="Реализованные проекты"
        lead="Каждый проект — отдельная история места и заказчика. Выберите категорию или откройте любой кейс целиком."
      />

      <section className="section">
        <div className="container">
          <div className="flex gap-2 wrap" style={{ marginBottom: 48 }}>
            {categories.map((c, i) => (
              <span key={c} className="tag" style={i === 0 ? { background: "var(--ink)", color: "var(--bone)", borderColor: "var(--ink)" } : {}}>{c}</span>
            ))}
          </div>
          <div className="grid cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 70}>
                <ProjectCard project={p} priority={i < 3} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper center">
        <div className="container" style={{ maxWidth: "50ch", marginInline: "auto" }}>
          <h2>Вашего проекта здесь пока нет</h2>
          <p className="muted">Это можно исправить. Расскажите, что вы задумали.</p>
          <div className="mt-3"><FeedbackButton className="btn btn--clay">Начать проект</FeedbackButton></div>
        </div>
      </section>
    </>
  );
}
