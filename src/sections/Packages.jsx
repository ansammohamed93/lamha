import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

export default function Packages() {
  const { t } = useLang();
  const p = t.packages;

  return (
    <section className="packs">
      <div className="container">
        <Reveal className="packs__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2 className="packs__title">{p.title}</h2>
          <p className="packs__note">{p.note}</p>
        </Reveal>

        <ul className="packs__list">
          {p.items.map((item, index) => (
            <Reveal as="li" className="packs__card" key={item.name} delay={index * 60}>
              <h3 className="packs__name">{item.name}</h3>
              <p className="packs__price">
                <span>{item.price}</span>
                <em>{item.unit}</em>
              </p>
              <p className="packs__line">{item.line}</p>
            </Reveal>
          ))}
        </ul>

        <Link className="morelink" to="/packages">
          {p.cta}
          <i />
        </Link>
      </div>
    </section>
  );
}
