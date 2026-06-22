"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { studio } from "@/lib/data";

export default function FeedbackModal({ open, onClose }) {
  const [sent, setSent] = useState(false);
  const firstField = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstField.current?.focus(), 350);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  }, [open, onClose]);

  // reset success state shortly after closing
  useEffect(() => {
    if (!open && sent) {
      const t = setTimeout(() => setSent(false), 400);
      return () => clearTimeout(t);
    }
  }, [open, sent]);

  const submit = (e) => {
    e.preventDefault();
    // Demo: no backend. In production this POSTs to an API route / CRM / Telegram bot.
    setSent(true);
  };

  return (
    <div className={`modal-overlay ${open ? "open" : ""}`} onMouseDown={(e) => e.target === e.currentTarget && onClose()} aria-hidden={!open}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Форма обратной связи">
        <button className="modal__close" onClick={onClose} aria-label="Закрыть">
          <Icon name="close" width={18} height={18} />
        </button>

        {!sent ? (
          <>
            <span className="eyebrow">Обратная связь</span>
            <h3 style={{ fontSize: "1.8rem" }}>Обсудим ваш проект</h3>
            <p className="muted" style={{ marginBottom: 24 }}>
              Оставьте контакты — архитектор свяжется с вами в течение рабочего дня. Консультация бесплатна.
            </p>
            <form onSubmit={submit}>
              <div className="field">
                <label htmlFor="fb-name">Имя</label>
                <input ref={firstField} id="fb-name" name="name" required placeholder="Как к вам обращаться" />
              </div>
              <div className="grid cols-2">
                <div className="field">
                  <label htmlFor="fb-phone">Телефон</label>
                  <input id="fb-phone" name="phone" type="tel" required placeholder="+7 (___) ___-__-__" />
                </div>
                <div className="field">
                  <label htmlFor="fb-type">Услуга</label>
                  <select id="fb-type" name="type" defaultValue="">
                    <option value="" disabled>Выберите</option>
                    <option>Архитектурный проект</option>
                    <option>Дизайн интерьера</option>
                    <option>Ландшафт</option>
                    <option>Авторский надзор</option>
                    <option>Консультация</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="fb-msg">Комментарий</label>
                <textarea id="fb-msg" name="message" placeholder="Несколько слов о задаче, участке и сроках" />
              </div>
              <button type="submit" className="btn btn--clay" style={{ width: "100%" }}>
                Отправить заявку
              </button>
              <p className="muted" style={{ fontSize: "0.78rem", marginTop: 14, marginBottom: 0 }}>
                Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
              </p>
            </form>
          </>
        ) : (
          <div className="modal__success">
            <div className="check"><Icon name="check" width={30} height={30} /></div>
            <h3 style={{ fontSize: "1.6rem" }}>Заявка отправлена</h3>
            <p className="muted">Спасибо! Мы свяжемся с вами в ближайшее время. <br />Срочный вопрос — звоните: {studio.phone}</p>
            <button className="btn btn--ghost mt-2" onClick={onClose}>Закрыть</button>
          </div>
        )}
      </div>
    </div>
  );
}
