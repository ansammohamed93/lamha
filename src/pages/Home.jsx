import { useState } from "react";
import { Link } from "react-router-dom";
import Viewfinder from "../components/Viewfinder.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/home.css";
import LightHero from "../hero/LightHero.jsx";
import { site } from "../hero/lamha.js";
import { useTheme } from "../hooks/useTheme.jsx";
import "../hero/lamha.css";

export default function Home() {
  const { t, dir } = useLang();
  const { isDark } = useTheme();
  const h = t.home;
  const pk = t.packages;
  const sv = t.services;
  const roll = t.roll;
  const [active, setActive] = useState(0);
  const frame = roll[active];

  const next = () => setActive((i) => (i + 1) % roll.length);

  return (
    <>
    <LightHero site={site} dark={isDark} rtl={dir === "rtl"}>
        <p className="hero__eyebrow">{h.eyebrow}</p>
        <h1 className="hero__title">{h.title}<em>{h.accent}</em></h1>
        <p className="hero__text">{h.text}</p>
        <div className="hero__actions">
          <Link className="btn btn--solid" to="/packages">
            {h.primary}
          </Link>
          <a className="link" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">
            {h.secondary}
          </a>
        </div>
    </LightHero>
    <section className="container">
        <Viewfinder key={frame.id} frame={frame} total={roll.length} hud={h.hud} labels={h} onShutter={next} />

        <div className="roll" role="tablist" aria-label={h.rollLabel}>
          {roll.map((f, i) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={i === active ? "roll__btn roll__btn--on" : "roll__btn"}
              onClick={() => setActive(i)}
            >
              {f.no}
            </button>
          ))}
        </div>

    </section>

    <section className="statement">
      <div className="container">
        <p className="statement__line">{pk.text}</p>
      </div>
    </section>

    <section className="covers">
      <div className="container">
        <p className="eyebrow">{sv.eyebrow}</p>
        <dl className="covers__list">
          {sv.items.map((s) => (
            <div className="covers__item" key={s.title}>
              <dt>{s.title}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
    </>
  );
}
