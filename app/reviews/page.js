import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import Carousel from "@/components/Carousel";
import FeedbackButton from "@/components/FeedbackButton";
import { Icon } from "@/components/icons";
import { reviews, stats } from "@/lib/data";

export const metadata = {
  title: "Отзывы",
  description: "Отзывы клиентов архитектурного бюро «КОНТУР».",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHead
        eyebrow="Отзывы"
        crumb="Отзывы"
        title="Слово клиентов"
        lead="Лучшее доказательство нашей работы — люди, которые живут и работают в созданных нами пространствах."
      />

      <section className="section--tight" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="container grid cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="center">
              <div className="stat__num">{s.num}</div>
              <div className="stat__label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container grid cols-2">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={(i % 2) * 90} className="card" style={{ padding: "clamp(24px,3vw,40px)" }}>
              <div className="flex" style={{ color: "var(--clay)", gap: 4, marginBottom: 14 }}>
                {Array.from({ length: r.rating }).map((_, j) => <Icon key={j} name="star" width={18} height={18} />)}
              </div>
              <p style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", lineHeight: 1.5, color: "var(--ink)" }}>«{r.text}»</p>
              <footer className="mt-2"><strong>{r.name}</strong><div className="muted" style={{ fontSize: "0.85rem" }}>{r.project}</div></footer>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container">
          <Carousel eyebrow="Ещё отзывы" title="В одну строку" slideWidth="min(420px, 84vw)">
            {reviews.map((r, i) => (
              <div key={i} className="card" style={{ padding: 28, height: "100%" }}>
                <p className="mb-0" style={{ color: "var(--ink)" }}>«{r.text.slice(0, 120)}…»</p>
                <div className="muted mt-2" style={{ fontSize: "0.85rem" }}>— {r.name}</div>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section center">
        <div className="container" style={{ maxWidth: "50ch", marginInline: "auto" }}>
          <h2>Станьте следующим довольным клиентом</h2>
          <p className="muted">Расскажите о вашей задаче — начнём с бесплатной консультации.</p>
          <div className="mt-3"><FeedbackButton className="btn btn--clay">Оставить заявку</FeedbackButton></div>
        </div>
      </section>
    </>
  );
}
