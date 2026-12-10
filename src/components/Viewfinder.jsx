export default function Viewfinder({ frame, total, hud, labels, onShutter }) {
  return (
    <div className="finder">
      <div className="finder__hud">
        <span className="finder__rec" aria-hidden="true" />
        <span>
          {labels.counter} {frame.no} {labels.of} {String(total).padStart(2, "0")}
        </span>
        <span className="finder__hudData">{hud.join(" · ")}</span>
      </div>

      <div className="finder__stage">
        <span className="finder__corner finder__corner--tl" aria-hidden="true" />
        <span className="finder__corner finder__corner--tr" aria-hidden="true" />
        <span className="finder__corner finder__corner--bl" aria-hidden="true" />
        <span className="finder__corner finder__corner--br" aria-hidden="true" />
        <span className="finder__ghost" aria-hidden="true">
          {frame.no}
        </span>
        <div className="finder__caption">
          <p className="finder__title">{frame.title}</p>
          <p className="finder__captionText">{frame.caption}</p>
          <p className="finder__meta">
            {frame.couple} · {frame.date}
          </p>
        </div>
      </div>

      <div className="finder__foot">
        <button type="button" className="shutter" onClick={onShutter} aria-label={labels.shutter}>
          <span className="shutter__dot" aria-hidden="true" />
        </button>
        <span className="finder__hint">{labels.rollHint}</span>
      </div>
    </div>
  );
}
