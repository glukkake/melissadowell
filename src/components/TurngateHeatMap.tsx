import { Fragment } from "react";
import s from "./TurngateHeatMap.module.css";

/* ------------------------------------------------------------------ *
 * The heat map, as the case study's focal exhibit. This is the piece
 * pulled out of the design-system showcase: the original concept for
 * reading logs. A dot encodes volume on two channels at once (size and
 * colour), so one dot reads against the next even for users with
 * colour-vision deficiency, and thousands of audit events compress into
 * one screen that stays scannable by actor and time.
 *
 * Light-theme by design, so colours are set explicitly rather than
 * inherited from the page theme. All sample data is fabricated.
 * ------------------------------------------------------------------ */

// The real dot ramp, read from the Heat Dots component's SVGs: a grey
// "none" dot (#DCDCDC), then the three Dot colours (slate, royal, navy)
// as the dot grows from 5px to the full 23px inside its 24px cell. Size
// and colour climb together — the two-channel read the product is built on.
const HEAT_STEPS: { label: string; hex: string; size: number }[] = [
  { label: "None", hex: "#DCDCDC", size: 5 },
  { label: "1", hex: "#445386", size: 9 },
  { label: "2", hex: "#445386", size: 13 },
  { label: "3", hex: "#3C5AEB", size: 17 },
  { label: "4", hex: "#3C5AEB", size: 20 },
  { label: "5", hex: "#081385", size: 23 },
];

const HEAT_ACTORS = [
  "svc-ci-runner",
  "a.okafor",
  "Terraform Cloud",
  "j.chen",
  "m.realname",
];

const HEAT_MATRIX: number[][] = [
  [0, 1, 0, 2, 1, 0, 1, 3, 2, 4, 3, 5, 4, 5],
  [1, 0, 1, 0, 2, 1, 0, 1, 0, 1, 2, 1, 0, 1],
  [0, 0, 2, 1, 0, 3, 1, 0, 2, 1, 0, 1, 2, 0],
  [1, 1, 0, 1, 0, 0, 2, 0, 1, 0, 1, 0, 0, 1],
  [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0],
];

function heatValue(v: number) {
  const step = HEAT_STEPS[v] ?? HEAT_STEPS[0];
  return { size: step.size, hex: step.hex };
}

export function TurngateHeatMap() {
  return (
    <figure className={s.wrap}>
      {/* The scale: dot size and colour climbing together */}
      <ul className={s.scale} role="list" aria-label="Heat map intensity scale">
        {HEAT_STEPS.map((step) => (
          <li key={step.label} className={s.step}>
            <span
              className={s.dot}
              style={{ width: step.size, height: step.size, background: step.hex }}
              aria-hidden="true"
            />
            <span className={s.stepMeta}>
              <span className={s.stepLabel}>{step.label}</span>
              <span className={s.stepHex}>{step.hex}</span>
            </span>
          </li>
        ))}
      </ul>

      {/* The live grid: actors down, a time series across */}
      <div className={s.board}>
        <div
          className={s.grid}
          style={{
            gridTemplateColumns: `auto repeat(${HEAT_MATRIX[0].length}, 24px)`,
          }}
          role="img"
          aria-label="Investigation heat map: five actors across fourteen time buckets, with a service CI runner escalating to the highest level at the end of the window."
        >
          {HEAT_ACTORS.map((actor, ri) => (
            <Fragment key={actor}>
              <div className={s.rowLabel}>{actor}</div>
              {HEAT_MATRIX[ri].map((v, ci) => {
                const d = heatValue(v);
                return (
                  <div key={`${actor}-${ci}`} className={s.cell}>
                    <span
                      className={s.cellDot}
                      style={{ width: d.size, height: d.size, background: d.hex }}
                    />
                  </div>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>

      <figcaption className={s.caption}>
        The same encoding at work: thousands of audit events compressed into one
        screen, scannable by actor and time. Here the CI runner climbs to the top
        of the scale at the end of the window, the shape an escalation makes
        before anyone has read a single log line.
      </figcaption>
    </figure>
  );
}
