import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

export default function Beats() {
  const { t } = useLang();
  const b = t.beats;

  return (
    <section className="beats">
      <div className="container">
        <Reveal className="beats__head">
          <p className="eyebrow">{b.eyebrow}</p>
          <h2 className="beats__title">{b.title}</h2>
        </Reveal>

        <ol className="beats__list">
          {b.items.map((item, index) => (
            <Reveal as="li" className="beats__item" key={item.title} delay={index * 60}>
              <span className="beats__num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="beats__name">{item.title}</h3>
              <p className="beats__line">{item.line}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
