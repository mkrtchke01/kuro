import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import Carousel from "@/components/Carousel";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import FeedbackButton from "@/components/FeedbackButton";
import { Icon } from "@/components/icons";
import { projects, services, reviews, stats, studio } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">Архитектура · Интерьеры · {studio.founded}</span>
            <h1>Пространство, в&nbsp;котором хочется&nbsp;жить</h1>
            <p className="lead mt-2">
              Бюро «{studio.name}» проектирует дома, интерьеры и общественные здания,
              честные к месту, материалу и человеку. От первого эскиза до сданного объекта.
            </p>
            <div className="flex gap-2 wrap mt-4">
              <FeedbackButton className="btn btn--clay">Обсудить проект</FeedbackButton>
              <Link href="/projects" className="btn btn--ghost">
                Смотреть проекты <Icon name="arrow" width={16} height={16} />
              </Link>
            </div>
          </div>
          <Reveal className="hero__media">
            <SmartImage src="/img/art-1.svg" alt="Флагманский проект бюро" ratio="4/5" priority sizes="(max-width: 980px) 100vw, 45vw" />
            <div className="hero__badge">
              <div className="stat__num" style={{ fontSize: "2.2rem" }}>240+</div>
              <div className="stat__label">проектов по всей России</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="section--tight" style={{ borderBlock: "1px solid var(--line)" }}>
        <div className="container grid cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="center">
              <div className="stat__num">{s.num}</div>
              <div className="stat__label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="section">
        <div className="container hero__grid">
          <Reveal>
            <span className="eyebrow">О бюро</span>
            <h2>Мы начинаем не&nbsp;с&nbsp;формы, а&nbsp;с&nbsp;места</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">
              Климат, рельеф, свет и контекст определяют решение раньше эстетики. Такой подход
              даёт архитектуру, которая не устаревает и достойно стареет вместе со своими хозяевами.
            </p>
            <p>
              За {2026 - studio.founded} лет мы реализовали более 240 объектов — от компактных
              квартир до жилых кварталов. Работаем полным циклом и сопровождаем стройку авторским надзором.
            </p>
            <Link href="/about" className="link-arrow mt-2">Подробнее о бюро <Icon name="arrow" width={16} height={16} /></Link>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS CAROUSEL */}
      <section className="section bg-paper">
        <div className="container">
          <Carousel
            eyebrow="Избранное"
            title="Проекты, которыми гордимся"
            cta={{ href: "/projects", label: "Все проекты" }}
          >
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} priority={i === 0} />
            ))}
          </Carousel>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <Reveal className="center mx-auto" style={{ maxWidth: "60ch", marginBottom: 56 }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Услуги</span>
            <h2>Полный цикл под одной крышей</h2>
            <p className="muted">От концепции и рабочих чертежей до подбора материалов и контроля стройки.</p>
          </Reveal>
          <div className="grid cols-3">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 80}>
                <Link href={`/services#${s.slug}`} className="card" style={{ display: "block", height: "100%" }}>
                  <SmartImage src={s.img} alt={s.title} ratio="16/10" sizes="(max-width: 880px) 100vw, 33vw" />
                  <div className="card__body">
                    <h3 className="card__title">{s.title}</h3>
                    <p className="muted">{s.short}</p>
                    <span className="tag">{s.price}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS CAROUSEL */}
      <section className="section bg-ink">
        <div className="container">
          <Carousel eyebrow="Отзывы" title="Что говорят клиенты" cta={{ href: "/reviews", label: "Все отзывы" }} slideWidth="min(520px, 86vw)">
            {reviews.map((r, i) => (
              <blockquote key={i} className="card" style={{ height: "100%", padding: "clamp(24px,3vw,38px)" }}>
                <div className="flex" style={{ color: "var(--clay)", gap: 4, marginBottom: 16 }}>
                  {Array.from({ length: r.rating }).map((_, j) => <Icon key={j} name="star" width={18} height={18} />)}
                </div>
                <p style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", lineHeight: 1.45, color: "var(--ink)" }}>«{r.text}»</p>
                <footer className="mt-2">
                  <strong>{r.name}</strong>
                  <div className="muted" style={{ fontSize: "0.85rem" }}>{r.project}</div>
                </footer>
              </blockquote>
            ))}
          </Carousel>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container center" style={{ maxWidth: "52ch", marginInline: "auto" }}>
          <Reveal>
            <span className="eyebrow" style={{ justifyContent: "center" }}>С чего начать</span>
            <h2>Расскажите о вашем проекте</h2>
            <p className="muted">Первая консультация бесплатна. Обсудим задачу, покажем релевантный опыт и предложим формат работы.</p>
            <div className="flex gap-2 wrap mt-3" style={{ justifyContent: "center" }}>
              <FeedbackButton className="btn btn--clay">Оставить заявку</FeedbackButton>
              <a href={`tel:${studio.phoneHref}`} className="btn btn--ghost"><Icon name="phone" width={16} height={16} /> {studio.phone}</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
