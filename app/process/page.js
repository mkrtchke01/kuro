import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import FeedbackButton from "@/components/FeedbackButton";
import { processSteps } from "@/lib/data";

export const metadata = {
  title: "Процесс",
  description: "Как устроена работа над проектом в бюро «КОНТУР»: от брифа до авторского надзора.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHead
        eyebrow="Процесс"
        crumb="Процесс"
        title="Как мы работаем"
        lead="Прозрачный путь из шести этапов. На каждом — понятный результат и согласование, прежде чем двигаться дальше."
      />

      <section className="section">
        <div className="container">
          <div className="dlist">
            {processSteps.map((s, i) => (
              <Reveal key={s.num} className="dlist__item">
                <div className="dlist__num">{s.num}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p className="muted mb-0" style={{ maxWidth: "60ch" }}>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container hero__grid">
          <Reveal className="hero__media"><SmartImage src="/img/art-3.svg" alt="Рабочий процесс" ratio="4/3" sizes="(max-width:980px) 100vw, 50vw" /></Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">Сроки и гарантии</span>
            <h2>Понятно на каждом шаге</h2>
            <p>Эскизный проект частного дома занимает 1,5–3 месяца, рабочая документация — ещё 2–4. Мы фиксируем сроки и стоимость в договоре и держим вас в курсе на всех этапах.</p>
            <p>Все ключевые решения согласуются до перехода к чертежам — так мы исключаем дорогие переделки на стройке.</p>
            <div className="mt-3"><FeedbackButton className="btn btn--clay">Запросить смету и сроки</FeedbackButton></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
