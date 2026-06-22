import PageHead from "@/components/PageHead";
import SmartImage from "@/components/SmartImage";
import Reveal from "@/components/Reveal";
import FeedbackButton from "@/components/FeedbackButton";
import { team } from "@/lib/data";

export const metadata = {
  title: "Команда",
  description: "Архитекторы, дизайнеры и специалисты бюро «КОНТУР».",
};

export default function TeamPage() {
  return (
    <>
      <PageHead
        eyebrow="Команда"
        crumb="Команда"
        title="Люди, которые проектируют"
        lead="Компактная команда, где над вашим проектом работает конкретный архитектор — от первой встречи до сдачи объекта."
      />

      <section className="section">
        <div className="container grid cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={(i % 3) * 80} className="card">
              <SmartImage src={m.img} alt={m.name} ratio="4/5" sizes="(max-width:880px) 100vw, 33vw" />
              <div className="card__body">
                <h3 className="card__title" style={{ fontSize: "1.25rem" }}>{m.name}</h3>
                <div className="tag" style={{ marginBottom: 12 }}>{m.role}</div>
                <p className="muted mb-0" style={{ fontSize: "0.92rem" }}>{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-ink center">
        <div className="container" style={{ maxWidth: "52ch", marginInline: "auto" }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>Вакансии</span>
          <h2>Ищем единомышленников</h2>
          <p>Если вы архитектор или дизайнер и разделяете наш подход — напишите нам. Мы всегда рады сильным людям.</p>
          <div className="mt-3"><FeedbackButton className="btn btn--clay">Откликнуться</FeedbackButton></div>
        </div>
      </section>
    </>
  );
}
