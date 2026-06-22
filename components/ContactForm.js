"use client";
import { useState } from "react";
import { Icon } from "./icons";

// Inline contact form for the Contacts page (demo: no backend wired).
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="modal__success" style={{ padding: 0, textAlign: "left" }}>
        <div className="check" style={{ marginInline: 0 }}><Icon name="check" width={30} height={30} /></div>
        <h3>Заявка отправлена</h3>
        <p className="muted">Спасибо за обращение — мы свяжемся с вами в течение рабочего дня.</p>
        <button className="btn btn--ghost" onClick={() => setSent(false)}>Отправить ещё одну</button>
      </div>
    );
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="grid cols-2">
        <div className="field"><label htmlFor="c-name">Имя</label><input id="c-name" required placeholder="Ваше имя" /></div>
        <div className="field"><label htmlFor="c-phone">Телефон</label><input id="c-phone" type="tel" required placeholder="+7 (___) ___-__-__" /></div>
      </div>
      <div className="field"><label htmlFor="c-email">E-mail</label><input id="c-email" type="email" placeholder="you@example.com" /></div>
      <div className="field"><label htmlFor="c-msg">Сообщение</label><textarea id="c-msg" placeholder="Расскажите о задаче, участке и желаемых сроках" /></div>
      <button type="submit" className="btn btn--clay" style={{ width: "100%" }}>Отправить</button>
      <p className="muted" style={{ fontSize: "0.78rem", marginTop: 12, marginBottom: 0 }}>
        Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
      </p>
    </form>
  );
}
