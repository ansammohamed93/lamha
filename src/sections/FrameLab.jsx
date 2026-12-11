import ScrollStage from "../motion/ScrollStage.jsx";
import { FRAME_PHOTO } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

// الكادر: صورة واحدة، وإطارها بيتحول من 4:5 لبورتريه، لمربع، لسينمائي.
// الكادر بيكبر مع السكرول، والاسم اللي تحت بيتغيّر معاه.
export default function FrameLab() {
  const { t } = useLang();
  const f = t.frame;

  return (
    <ScrollStage className="framelab" height={280} label={f.title}>
      <div className="framelab__inner container">
        <div className="framelab__head">
          <p className="eyebrow">{f.eyebrow}</p>
          <h2 className="framelab__title">{f.title}</h2>
          <p className="framelab__hint">{f.hint}</p>
        </div>

        <div className="framelab__stage">
          <figure className="framelab__frame">
            <img src={FRAME_PHOTO} alt="" loading="lazy" decoding="async" />
          </figure>
        </div>

        <ol className="framelab__names">
          {f.names.map((name, index) => (
            <li key={name} style={{ "--i": index }}>
              <span className="framelab__ratio">{f.ratios[index]}</span>
              <span className="framelab__name">{name}</span>
            </li>
          ))}
        </ol>

        <p className="framelab__line">{f.line}</p>
      </div>
    </ScrollStage>
  );
}
