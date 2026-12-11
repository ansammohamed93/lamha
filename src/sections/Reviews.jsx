import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

export default function Reviews() {
  const { t } = useLang();
  const r = t.reviews;

  return (
    <section className="reviews">
      <Parallax className="reviews__veil photo" shift={60}>
        <img src={SCENES.veil} alt="" loading="lazy" decoding="async" />
      </Parallax>

      <div className="container reviews__inner">
        <Reveal className="reviews__head">
          <p className="eyebrow">{r.eyebrow}</p>
          <h2 className="reviews__title">{r.title}</h2>
        </Reveal>

        <ul className="reviews__list">
          {r.items.map((item, index) => (
            <Reveal as="li" className="reviews__item" key={item.name} delay={index * 70}>
              <p className="reviews__text">{item.text}</p>
              <p className="reviews__who">
                <span>{item.name}</span>
                <em>{item.role}</em>
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
