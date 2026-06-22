import Link from "next/link";
import PageHead from "@/components/PageHead";
import SmartImage from "@/components/SmartImage";
import Reveal from "@/components/Reveal";
import { journal } from "@/lib/data";

export const metadata = {
  title: "Журнал",
  description: "Статьи бюро «КОНТУР» об архитектуре, материалах, процессе и трендах.",
};

export default function JournalPage() {
  const [lead, ...rest] = journal;
  return (
    <>
      <PageHead
        eyebrow="Журнал"
        crumb="Журнал"
        title="Мысли об архитектуре"
        lead="Пишем о том, как рождаются проекты, как читать чертежи и какие материалы определяют облик ближайших лет."
      />

      {/* featured */}
      <section className="section--tight">
        <div className="container">
          <Reveal>
            <Link href={`/journal#${lead.slug}`} className="card" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", overflow: "hidden" }}>
              <SmartImage src={lead.img} alt={lead.title} ratio="16/10" priority sizes="(max-width:880px) 100vw, 55vw" />
              <div className="card__body" style={{ alignSelf: "center", padding: "clamp(24px,4vw,48px)" }}>
                <div className="card__meta"><span>{lead.category}</span><span>{lead.date}</span></div>
                <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)" }}>{lead.title}</h2>
                <p className="muted mb-0">{lead.excerpt}</p>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section--tight">
        <div className="container grid cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 70}>
              <Link href={`/journal#${post.slug}`} id={post.slug} className="card" style={{ display: "block", height: "100%", scrollMarginTop: 100 }}>
                <SmartImage src={post.img} alt={post.title} ratio="16/10" sizes="(max-width:880px) 100vw, 33vw" />
                <div className="card__body">
                  <div className="card__meta"><span>{post.category}</span><span>{post.date}</span></div>
                  <h3 className="card__title">{post.title}</h3>
                  <p className="muted mb-0" style={{ fontSize: "0.92rem" }}>{post.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
