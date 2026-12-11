import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import "../styles/sections.css";

export default function Packages() {
  const { t } = useLang();
  const p = t.packages;
  const page = t.packagesPage;
  usePageTitle(`${page.title} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={t.nav.packages} title={page.title} intro={page.intro} />

      <section className="section">
        <div className="container">
          <ul className="packs__list packs__list--page">
            {p.items.map((item, index) => (
              <Reveal as="li" className="packs__card" key={item.name} delay={index * 60}>
                <h2 className="packs__name">{item.name}</h2>
                <p className="packs__price">
                  <span>{item.price}</span>
                  <em>{item.unit}</em>
                </p>
                <p className="packs__line">{item.line}</p>
              </Reveal>
            ))}
          </ul>

          <div className="packs__cols">
            <Reveal className="packs__col">
              <h3>{page.included.title}</h3>
              <ul>
                {page.included.items.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="packs__col" delay={60}>
              <h3>{page.extras.title}</h3>
              <ul>
                {page.extras.items.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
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
