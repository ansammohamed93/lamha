import Reveal from "../motion/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import "../styles/sections.css";

export default function Contact() {
  const { t, isAr } = useLang();
  const c = t.contact;
  const hours = isAr ? site.hoursAr : site.hoursEn;

  return (
    <section className="contact-strip">
      <div className="container contact-strip__inner">
        <Reveal className="contact-strip__body">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 className="contact-strip__title">{c.title}</h2>
          <p className="contact-strip__line">{c.line}</p>
          <p className="contact-strip__address">{isAr ? site.addressAr : site.addressEn}</p>
          <ul className="contact-strip__hours">
            {hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <a className="btn btn--rose" href={site.book} target="_blank" rel="noreferrer">
            {c.cta}
          </a>
          <Contacts className="contact-strip__contacts" />
        </Reveal>

        <Reveal className="contact-strip__map" delay={80}>
          <a href={site.map} target="_blank" rel="noreferrer" className="contact-strip__map-link">
            <span className="contact-strip__pin" aria-hidden="true">
              <i />
            </span>
            <span className="contact-strip__map-label">{c.map}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
