import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Services() {
  const { t } = useLang();
  const s = t.services;
  const p = t.process;
  return (
    <section className="sheet">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{s.eyebrow}</p>
          <h1 className="pagehead__title">{s.title}</h1>
          <p className="pagehead__text">{s.text}</p>
        </header>

        <ol className="list">
          {s.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>

        <h2 className="section__title">{p.title}</h2>
        <ol className="steps">
          {p.steps.map((step) => (
            <li key={step.title}>
              <span className="steps__meta">{step.meta}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="ctaRow">
          <Link className="btn btn--solid" to="/packages">
            {t.home.primary}
          </Link>
        </div>
      </div>
    </section>
  );
}
