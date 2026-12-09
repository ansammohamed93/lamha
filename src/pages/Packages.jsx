import Price from "../components/Price.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Packages() {
  const { t } = useLang();
  const p = t.packages;
  return (
    <section className="sheet">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="pagehead__title">{p.title}</h1>
          <p className="pagehead__text">{p.text}</p>
        </header>

        <div className="packages">
          {p.items.map((item) => (
            <article key={item.id} className={item.popular ? "pack pack--popular" : "pack"}>
              {item.popular ? <p className="pack__flag">{p.popular}</p> : null}
              <h2 className="pack__name">{item.name}</h2>
              <p className="pack__price">
                <Price value={item.price} currency={t.common.currency} />
              </p>
              <p className="pack__period">{item.period}</p>
              <p className="pack__text">{item.text}</p>
              <ul className="pack__features">
                {item.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a className="btn btn--solid" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">
                {p.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
