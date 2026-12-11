import PageHead from "../components/PageHead.jsx";
import Reveal from "../motion/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import "../styles/sections.css";

export default function Contact() {
  const { t, isAr } = useLang();
  const page = t.contactPage;
  const hours = isAr ? site.hoursAr : site.hoursEn;
  usePageTitle(`${page.title} — ${t.common.name}`);

  return (
    <>
      <PageHead eyebrow={t.nav.contact} title={page.title} intro={page.intro} />

      <section className="section">
        <div className="container contact-page">
          <Reveal className="contact-page__body">
            <p className="contact-page__address">{isAr ? site.addressAr : site.addressEn}</p>
            <ul className="contact-page__hours">
              {hours.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <a className="btn btn--rose" href={site.book} target="_blank" rel="noreferrer">
              {page.cta}
            </a>
            <Contacts className="contact-page__contacts" />
          </Reveal>

          <Reveal className="contact-page__map" delay={80}>
            <a href={site.map} target="_blank" rel="noreferrer" className="contact-page__map-link">
              <span className="contact-page__pin" aria-hidden="true">
                <i />
              </span>
              <span>{t.contact.map}</span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
