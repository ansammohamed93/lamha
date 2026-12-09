import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Frame() {
  const { id } = useParams();
  const { t, setPageTitle } = useLang();
  const index = t.roll.findIndex((f) => f.id === id);
  const frame = t.roll[index];
  const nextFrame = t.roll[(index + 1) % t.roll.length];

  useEffect(() => {
    if (frame) setPageTitle(frame.title + " | " + t.common.brand);
    return () => setPageTitle(null);
  }, [frame, setPageTitle, t.common.brand]);

  if (!frame) return <Navigate to="/work" replace />;

  return (
    <section className="sheet">
      <div className="container">
        <p className="eyebrow">
          <Link to="/work">{t.work.back}</Link>
        </p>
        <h1 className="pagehead__title">{frame.title}</h1>

        <div className="bigFrame">
          <p className="bigFrame__title">{frame.title}</p>
          <p className="bigFrame__caption">{frame.caption}</p>
          <p className="bigFrame__meta">
            {frame.couple} · {frame.date}
          </p>
        </div>

        <div className="pager">
          <span>
            {t.home.counter} {frame.no} {t.home.of} {String(t.roll.length).padStart(2, "0")}
          </span>
          <Link to={"/work/" + nextFrame.id}>{t.work.next}</Link>
        </div>
      </div>
    </section>
  );
}
