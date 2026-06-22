import Link from "next/link";
import PageHead from "@/components/PageHead";
import SmartImage from "@/components/SmartImage";
import Reveal from "@/components/Reveal";
import Carousel from "@/components/Carousel";
import FeedbackButton from "@/components/FeedbackButton";
import { Icon } from "@/components/icons";
import { studio, stats, principles, team } from "@/lib/data";

export const metadata = {
  title: "О бюро",
  description: "История, принципы и команда архитектурного бюро «КОНТУР».",
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow="О бюро"
        crumb="О бюро"
        title="Архитектура, которая слушает место"
        lead={`«${studio.name}» — мастерская из ${studio.city}а. С ${studio.founded} года мы проектируем дома, интерьеры и общественные пространства полного цикла.`}
      />

      <section className="section">
        <div className="container hero__grid">
          <Reveal className="hero__media"><SmartImage src="/img/art-11.svg" alt="Студия" ratio="4/5" sizes="(max-width:980px) 100vw, 45vw" /></Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">Кто мы</span>
            <h2>Небольшая команда, личное участие</h2>
            <p>Мы намеренно остаёмся компактным бюро: над каждым проектом работает архитектор, который ведёт его от первой встречи до сдачи. Это значит — никаких «передач по конвейеру» и потери смыслов.</p>
            <p>За {2026 - studio.founded} лет мы прошли путь от частных интерьеров до жилых кварталов, но принцип остался прежним: архитектура начинается с уважения к месту и человеку.</p>
            <div className="grid cols-2 mt-3">
              {stats.slice(0, 4).map((s) => (
                <div key={s.label}><div className="stat__num" style={{ fontSize: "2.4rem" }}>{s.num}</div><div className="stat__label">{s.label}</div></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container">
          <Reveal className="center mx-auto" style={{ maxWidth: "56ch", marginBottom: 48 }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Принципы</span>
            <h2>Во что мы верим</h2>
          </Reveal>
          <div className="grid cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 100} className="card" style={{ padding: "clamp(24px,3vw,40px)" }}>
                <div className="dlist__num" style={{ marginBottom: 12 }}>0{i + 1}</div>
                <h3>{p.title}</h3>
                <p className="muted mb-0">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Carousel eyebrow="Команда" title="Люди бюро" cta={{ href: "/team", label: "Вся команда" }} slideWidth="min(320px, 78vw)">
            {team.map((m) => (
              <figure key={m.name} className="card" style={{ margin: 0 }}>
                <SmartImage src={m.img} alt={m.name} ratio="1/1" sizes="320px" />
                <figcaption className="card__body">
                  <h3 className="card__title" style={{ fontSize: "1.15rem" }}>{m.name}</h3>
                  <div className="muted" style={{ fontSize: "0.85rem" }}>{m.role}</div>
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section bg-ink center">
        <div className="container" style={{ maxWidth: "52ch", marginInline: "auto" }}>
          <h2>Давайте создадим что-то достойное</h2>
          <p>Расскажите о задаче — предложим решение и формат сотрудничества.</p>
          <div className="mt-3"><FeedbackButton className="btn btn--clay">Связаться с бюро</FeedbackButton></div>
        </div>
      </section>
    </>
  );
}
