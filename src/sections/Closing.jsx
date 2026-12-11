import Reveal from "../motion/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import "../styles/sections.css";

export default function Closing() {
  const { t } = useLang();
  const c = t.closing;

  return (
    <section className="closing">
      <div className="closing__shot photo">
        <img src={SCENES.closing} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="container closing__inner">
        <Reveal>
          <p className="closing__line">{c.line}</p>
          <a className="btn btn--rose closing__cta" href={site.book} target="_blank" rel="noreferrer">
            {c.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
