import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { SERIES_PHOTO } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

export default function WorkIndex() {
  const { t } = useLang();
  const w = t.work;

  return (
    <section className="work">
      <div className="container">
        <Reveal className="work__head">
          <p className="eyebrow">{w.eyebrow}</p>
          <h2 className="work__title">{w.title}</h2>
          <p className="work__note">{w.note}</p>
        </Reveal>

        <ul className="work__list">
          {w.items.map((item, index) => (
            <Reveal as="li" className="work__row" key={item.slug} delay={index * 40}>
              <Link to={`/work/${item.slug}`} className="work__link">
                <span className="work__shot photo">
                  <img src={SERIES_PHOTO[item.slug]} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="work__body">
                  <span className="work__num">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="work__name">{item.name}</h3>
                  <span className="work__line">{item.line}</span>
                  <span className="work__meta">{item.photos}</span>
                </span>
                <span className="work__arrow" aria-hidden="true">
                  <i />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
