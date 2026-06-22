import PageHead from "@/components/PageHead";
import SmartImage from "@/components/SmartImage";
import Reveal from "@/components/Reveal";
import FeedbackButton from "@/components/FeedbackButton";
import { Icon } from "@/components/icons";
import { services, faq } from "@/lib/data";

export const metadata = {
  title: "Услуги",
  description: "Архитектурное проектирование, дизайн интерьеров, ландшафт, авторский надзор, консалтинг и 3D-визуализация.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        eyebrow="Услуги"
        crumb="Услуги"
        title="Что мы делаем"
        lead="Полный цикл — от идеи до сданного объекта. Любую услугу можно заказать отдельно или собрать комплекс под задачу."
      />

      <section className="section">
        <div className="container" style={{ display: "grid", gap: "clamp(40px,6vw,90px)" }}>
          {services.map((s, i) => (
            <Reveal key={s.slug} id={s.slug} className="hero__grid" style={{ scrollMarginTop: 100 }}>
              <div className="hero__media" style={{ order: i % 2 ? 2 : 1, aspectRatio: "4/3" }}>
                <SmartImage src={s.img} alt={s.title} ratio="4/3" sizes="(max-width:980px) 100vw, 50vw" />
              </div>
              <div style={{ order: i % 2 ? 1 : 2 }}>
                <span className="eyebrow">0{i + 1}</span>
                <h2>{s.title}</h2>
                <p className="lead" style={{ fontSize: "1.15rem" }}>{s.short}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "1.2rem 0", display: "grid", gap: 10 }}>
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-2 items-center" style={{ alignItems: "flex-start" }}>
                      <span style={{ color: "var(--clay)", marginTop: 2 }}><Icon name="check" width={18} height={18} /></span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2 wrap items-center">
                  <span className="tag">{s.price}</span>
                  <FeedbackButton className="link-arrow" >Заказать услугу</FeedbackButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container" style={{ maxWidth: 860, marginInline: "auto" }}>
          <Reveal className="center" style={{ marginBottom: 40 }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Частые вопросы</span>
            <h2>Коротко о сотрудничестве</h2>
          </Reveal>
          <div className="dlist">
            {faq.map((f) => (
              <details key={f.q} className="dlist__item" style={{ gridTemplateColumns: "1fr" }}>
                <summary style={{ cursor: "pointer", fontFamily: "var(--serif)", fontSize: "1.25rem", listStyle: "none" }}>{f.q}</summary>
                <p className="muted mt-2 mb-0">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
