import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import "../styles/sections.css";

export default function Studio() {
  const { t } = useLang();
  const page = t.studioPage;
  usePageTitle(`${page.title} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={t.nav.studio} title={page.title} intro={page.intro} />

      <section className="section">
        <div className="container">
          <ul className="studio__facts">
            {page.facts.map((fact, index) => (
              <Reveal as="li" key={fact} delay={index * 50}>
                {fact}
              </Reveal>
            ))}
          </ul>

          <div className="studio__page-shots">
            <Reveal className="photo">
              <img src={SCENES.studio} alt="" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="photo" delay={80}>
              <img src={SCENES.camera} alt="" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="photo" delay={140}>
              <img src={SCENES.dark} alt="" loading="lazy" decoding="async" />
            </Reveal>
          </div>

          <a className="btn btn--rose" href={site.book} target="_blank" rel="noreferrer">
            {page.cta}
          </a>
        </div>
      </section>
    </>
  );
}
