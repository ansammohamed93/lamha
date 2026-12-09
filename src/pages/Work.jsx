import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Work() {
  const { t } = useLang();
  const w = t.work;
  return (
    <section className="sheet">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{w.eyebrow}</p>
          <h1 className="pagehead__title">{w.title}</h1>
          <p className="pagehead__text">{w.text}</p>
        </header>

        <div className="frames">
          {t.roll.map((f) => (
            <Link key={f.id} to={"/work/" + f.id} className="frameCard">
              <div className="frameCard__stage">
                <span className="frameCard__corner frameCard__corner--tl" aria-hidden="true" />
                <span className="frameCard__corner frameCard__corner--br" aria-hidden="true" />
                <span className="frameCard__ghost" aria-hidden="true">
                  {f.no}
                </span>
                <div className="frameCard__plate">
                  <p className="frameCard__no">
                    {t.home.counter} {f.no}
                  </p>
                  <p className="frameCard__title">{f.title}</p>
                  <span className="frameCard__rule" aria-hidden="true" />
                </div>
              </div>
              <p className="frameCard__meta">
                <span>{f.couple}</span>
                <span>{f.date}</span>
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
