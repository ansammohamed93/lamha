import { Link } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import { SERIES_PHOTO } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/sections.css";

export default function Work() {
  const { t } = useLang();
  const w = t.work;
  const p = t.workPage;
  usePageTitle(`${p.title} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={t.nav.work} title={p.title} intro={p.intro} />

      <section className="section">
        <div className="container">
          <ul className="work__grid">
            {w.items.map((item, index) => (
              <Reveal as="li" className="work__card" key={item.slug} delay={index * 50}>
                <Link to={`/work/${item.slug}`}>
                  <span className="work__card-shot photo">
                    <img src={SERIES_PHOTO[item.slug]} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="work__card-body">
                    <h2>{item.name}</h2>
                    <p>{item.line}</p>
                    <em>{item.photos}</em>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
