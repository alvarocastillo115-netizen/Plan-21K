import { RACES } from "../config.js";
import { daysBetween, fromParts, fmtDate } from "../lib/dates.js";

export default function Header({ now }) {
  return (
    <header className="header">
      <div>
        <div className="eyebrow">ALVARO · ENERO-FEBRERO 2027</div>
        <h1 className="title">TRAIL + ASFALTO 21K</h1>
        <div className="subtitle">7 semanas · corre mar, mié, jue y sáb · upper lun, vie y dom</div>
      </div>
      <div className="countdowns">
        {RACES.map((r) => {
          const d = daysBetween(now, fromParts(r.date));
          return (
            <div key={r.id} className={`countdown ${r.id === "trail" ? "b" : ""}`}>
              <div className="num">{d > 0 ? d : d === 0 ? "HOY" : "✓"}</div>
              <div className="lab">
                {r.short}
                <br />
                {fmtDate(fromParts(r.date)).toUpperCase()}
              </div>
            </div>
          );
        })}
      </div>
    </header>
  );
}
