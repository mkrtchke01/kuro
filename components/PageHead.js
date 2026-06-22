import Link from "next/link";

export default function PageHead({ eyebrow, title, lead, crumb }) {
  return (
    <section className="page-head">
      <div className="container">
        <nav className="breadcrumb">
          <Link href="/">Главная</Link>
          {crumb && <> — <span>{crumb}</span></>}
        </nav>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.2rem)" }}>{title}</h1>
        {lead && <p className="lead mt-2" style={{ maxWidth: "62ch" }}>{lead}</p>}
      </div>
    </section>
  );
}
