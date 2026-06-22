import PageHead from "@/components/PageHead";
import ContactForm from "@/components/ContactForm";
import { Icon } from "@/components/icons";
import { studio, socials } from "@/lib/data";

export const metadata = {
  title: "Контакты",
  description: `Связаться с архитектурным бюро «КОНТУР». ${studio.address}. ${studio.phone}.`,
};

export default function ContactsPage() {
  const cards = [
    { icon: "phone", label: "Телефон", value: studio.phone, href: `tel:${studio.phoneHref}` },
    { icon: "mail", label: "Почта", value: studio.email, href: `mailto:${studio.email}` },
    { icon: "pin", label: "Адрес", value: studio.address },
    { icon: "clock", label: "Часы работы", value: studio.hours },
  ];
  return (
    <>
      <PageHead
        eyebrow="Контакты"
        crumb="Контакты"
        title="Давайте знакомиться"
        lead="Позвоните, напишите или заполните форму — ответим в течение рабочего дня. Первая консультация бесплатна."
      />

      <section className="section--tight">
        <div className="container grid cols-4">
          {cards.map((c) => {
            const inner = (
              <>
                <span style={{ color: "var(--clay)" }}><Icon name={c.icon} width={24} height={24} /></span>
                <div className="card__meta mt-2" style={{ marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontFamily: "var(--serif)", fontSize: "1.15rem" }}>{c.value}</div>
              </>
            );
            return (
              <div key={c.label} className="card" style={{ padding: "clamp(20px,2.5vw,32px)" }}>
                {c.href ? <a href={c.href}>{inner}</a> : inner}
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="container hero__grid" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Напишите нам</span>
            <h2>Форма обратной связи</h2>
            <p className="muted" style={{ marginBottom: 28 }}>Опишите задачу — и мы вернёмся с предложением о следующем шаге.</p>
            <ContactForm />
          </div>

          <div>
            {/* lightweight map placeholder (no heavy embed -> fast load) */}
            <div className="simg is-loaded" style={{ aspectRatio: "4/3", border: "1px solid var(--line)" }}>
              <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", background:
                "repeating-linear-gradient(45deg, var(--bone-2) 0 18px, var(--paper) 18px 36px)" }}>
                <div className="card" style={{ padding: 20, textAlign: "center" }}>
                  <span style={{ color: "var(--clay)" }}><Icon name="pin" width={28} height={28} /></span>
                  <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", marginTop: 8 }}>{studio.address}</div>
                </div>
              </div>
            </div>
            <h4 style={{ marginTop: 28, fontFamily: "var(--sans)", fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--ink-2)" }}>Мы в соцсетях</h4>
            <div className="flex gap-2 wrap">
              {socials.map((s) => (
                <a key={s.label} className="tag flex gap-2 items-center" href={s.href} target="_blank" rel="noopener noreferrer" style={{ padding: "0.5em 1em" }}>
                  <Icon name={s.icon} width={16} height={16} /> {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
