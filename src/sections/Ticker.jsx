import Marquee from "../motion/Marquee.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

export default function Ticker() {
  const { t } = useLang();
  return (
    <section className="ticker" aria-hidden="true">
      <Marquee items={t.ticker} speed={44} />
    </section>
  );
}
