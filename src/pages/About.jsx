import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section className="sheet">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{a.eyebrow}</p>
          <h1 className="pagehead__title">{a.title}</h1>
          <p className="pagehead__text">{a.text1}</p>
          <p className="pagehead__text">{a.text2}</p>
        </header>

        <dl className="facts">
          {a.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <ol className="list">
          {a.features.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>

        <blockquote className="quoteBlock">
          <p>{a.quote}</p>
          <cite>{a.quoteBy}</cite>
        </blockquote>
      </div>
    </section>
  );
}
