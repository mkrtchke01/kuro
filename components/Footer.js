import Link from "next/link";
import { studio, nav, socials } from "@/lib/data";
import { Icon } from "./icons";
import FeedbackButton from "./FeedbackButton";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          {/* brand + standard contact buttons */}
          <div className="footer__brand">
            <div className="brand" style={{ marginBottom: 16 }}>
              <span className="brand__mark">{studio.name}</span>
              <span className="brand__sub">{studio.tagline}</span>
            </div>
            <p>Проектируем здания и интерьеры, которые честны к месту, материалу и человеку. {studio.city}, с {studio.founded} года.</p>

            {/* Standard contact buttons */}
            <div className="contact-row">
              <a className="contact-btn" href={`tel:${studio.phoneHref}`}>
                <Icon name="phone" /> {studio.phone}
              </a>
              <a className="contact-btn" href={`mailto:${studio.email}`}>
                <Icon name="mail" /> {studio.email}
              </a>
            </div>
            <div className="contact-row">
              {socials.map((s) => (
                <a key={s.label} className="contact-btn" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon name={s.icon} /> {s.label}
                </a>
              ))}
            </div>

            {/* Single feedback button */}
            <div className="mt-3">
              <FeedbackButton className="btn btn--clay">Оставить заявку</FeedbackButton>
            </div>
          </div>

          {/* sitemap */}
          <div>
            <h4>Навигация</h4>
            <ul className="footer-links">
              {nav.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* contacts block */}
          <div>
            <h4>Контакты</h4>
            <ul className="footer-links">
              <li><span className="flex gap-2 items-center"><Icon name="pin" width={16} height={16} /> {studio.address}</span></li>
              <li><span className="flex gap-2 items-center"><Icon name="clock" width={16} height={16} /> {studio.hours}</span></li>
              <li><a href={`tel:${studio.phoneHref}`}><span className="flex gap-2 items-center"><Icon name="phone" width={16} height={16} /> {studio.phone}</span></a></li>
              <li><a href={`mailto:${studio.email}`}><span className="flex gap-2 items-center"><Icon name="mail" width={16} height={16} /> {studio.email}</span></a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Архитектурное бюро «{studio.name}». Все права защищены.</span>
          <span>Демонстрационный проект · дизайн и разработка</span>
        </div>
      </div>
    </footer>
  );
}
