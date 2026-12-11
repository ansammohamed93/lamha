import { Link, useParams } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import { SERIES_GALLERY } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/sections.css";

export default function Series() {
  const { slug } = useParams();
  const { t } = useLang();
  const items = t.work.items;
  const index = Math.max(0, items.findIndex((item) => item.slug === slug));
  const item = items[index];
  const next = items[(index + 1) % items.length];
  const gallery = SERIES_GALLERY[item.slug] || [];
  usePageTitle(`${item.name} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={t.nav.work} title={item.name} intro={item.line} />

      <section className="section">
        <div className="container">
          <ul className="gallery">
            {gallery.map((src, i) => (
              <Reveal as="li" className={`gallery__item gallery__item--${i % 3}`} key={`${src}-${i}`} delay={i * 40}>
                <span className="photo">
                  <img src={src} alt="" loading="lazy" decoding="async" />
                </span>
              </Reveal>
            ))}
          </ul>

          <div className="series__foot">
            <p className="series__count">{item.photos}</p>
            <a className="btn btn--rose" href={site.book} target="_blank" rel="noreferrer">
              {t.common.book}
            </a>
            <Contacts className="series__contacts" />
          </div>

          <Link className="morelink series__next" to={`/work/${next.slug}`}>
            {next.name}
            <i />
          </Link>
        </div>
      </section>
    </>
  );
}
