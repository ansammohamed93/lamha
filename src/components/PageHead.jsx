import Reveal from "../motion/Reveal.jsx";
import "../styles/pages.css";

// رأس الصفحة الداخلية: سطر صغير، عنوان، وسطرين تعريف.
export default function PageHead({ eyebrow, title, intro, children }) {
  return (
    <header className="pagehead">
      <div className="container">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="pagehead__title">{title}</h1>
          {intro ? <p className="pagehead__intro">{intro}</p> : null}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
