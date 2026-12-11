import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

export default function Studio() {
  const { t } = useLang();
  const s = t.studio;

  return (
    <section className="studio">
      <div className="container studio__inner">
        <div className="studio__shots">
          <Reveal className="studio__shot studio__shot--a photo">
            <img src={SCENES.studio} alt="" loading="lazy" decoding="async" />
          </Reveal>
          <Reveal className="studio__shot studio__shot--b photo" delay={90}>
            <img src={SCENES.camera} alt="" loading="lazy" decoding="async" />
          </Reveal>
        </div>

        <Reveal className="studio__body" delay={60}>
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="studio__title">{s.title}</h2>
          <p className="studio__line">{s.line}</p>
          <Link className="morelink" to="/studio">
            {s.more}
            <i />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
