import Reveal from "../motion/Reveal.jsx";
import { SHEET } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

// شريط صور بيتسحب بالعرض. مفيش طلب خارجي، كلها ملفات في الريبو.
export default function Sheet() {
  const { t } = useLang();
  const s = t.sheet;

  return (
    <section className="sheet">
      <div className="container sheet__head">
        <Reveal>
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="sheet__title">{s.title}</h2>
        </Reveal>
      </div>

      <div className="sheet__rail" role="list">
        {SHEET.map((src, index) => (
          <figure className="sheet__item photo" key={src} role="listitem">
            <img src={src} alt="" loading="lazy" decoding="async" />
            <figcaption className="sheet__cap">{String(index + 1).padStart(2, "0")}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
