import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/sections.css";

// تقويم 2027: الشهور الستة الأولى، والأيام المفتوحة معلّمة.
// الأيام محسوبة من رقم الشهر عشان تفضل ثابتة، ومفيش أي طلب خارجي.
const DAYS = [30, 31, 31, 30, 31, 31];
const openFor = (month) => {
  const days = DAYS[month];
  return Array.from({ length: days }, (_, index) => index + 1).filter(
    (day) => (day * 7 + month * 5) % 11 < 4
  );
};

// أقرب ميعاد مفتوح: أول يوم مفتوح في أول شهر. التقويم لـ 2027، فمفيش
// "النهاردة" جواه، وبنعلّم أقرب ميعاد بدل ما نخترع يوم.
const NEXT = { month: 0, day: openFor(0)[0] };

export default function Dates() {
  const { t } = useLang();
  const d = t.dates;

  return (
    <section className="dates">
      <div className="container">
        <Reveal className="dates__head">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2 className="dates__title">{d.title}</h2>
          <p className="dates__note">{d.note}</p>
        </Reveal>

        <ul className="dates__grid">
          {d.months.map((name, month) => (
            <Reveal as="li" className="dates__month" key={name} delay={month * 40}>
              <h3 className="dates__month-name">{name}</h3>
              <ul className="dates__days">
                {Array.from({ length: DAYS[month] }, (_, index) => {
                  const day = index + 1;
                  const open = openFor(month).includes(day);
                  return (
                    <li
                      className={
                        (open ? "is-open" : "") +
                        (month === NEXT.month && day === NEXT.day ? " is-next" : "")
                      }
                      key={day}
                    >
                      {day}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
