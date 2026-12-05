"use client";

import { Fragment, useRef, useState } from "react";
import s from "./TurngateHeatMap.module.css";

/* ------------------------------------------------------------------ *
 * The heat map, as the case study's focal exhibit and a small working
 * prototype of the real interactions. A dot encodes event volume on two
 * channels at once (size and colour), so one dot reads against the next
 * even for users with colour-vision deficiency, and a day of audit
 * events compresses into one screen that stays scannable by actor,
 * data source, and hour.
 *
 * Interactions, matched to the real product:
 *   - hover any dot for its event count, the UTC hour it covers, and a
 *     breakdown by event type (the tooltip from the component library,
 *     with an Expand affordance that stood in for opening the event
 *     drawer — inert here, as it was the entry point to a view beyond
 *     this exhibit);
 *   - expand a data source to break its volume out by event type.
 *
 * Light-theme by design, so colours are set explicitly rather than
 * inherited from the page theme. All sample data is fabricated: generic
 * SaaS source names, placeholder usernames, and a documentation-range
 * IP (198.51.100.0/24, RFC 5737). Icons are Font Awesome paths inlined
 * (no icon CDN).
 * ------------------------------------------------------------------ */

const DATE = "Dec 5, 2026";
const HOURS = 24;
const COLS = Array.from({ length: HOURS }, (_, h) => h);

function hourWindow(h: number) {
  const a = String(h).padStart(2, "0");
  const b = String((h + 1) % 24).padStart(2, "0");
  return `${a}:00–${b}:00 UTC`;
}

const fmt = (n: number) => n.toLocaleString("en-US");

/* ---- The dot ramp, read from the Heat Dots component's SVGs: a grey
   "none" dot, then the three Dot colours (slate, royal, navy) as the dot
   grows from 5px to the full 23px inside its 24px cell. ---- */
const STEP: { hex: string; size: number }[] = [
  { hex: "#DCDCDC", size: 5 }, // 0 · none
  { hex: "#445386", size: 9 }, // 1
  { hex: "#445386", size: 13 }, // 2
  { hex: "#3C5AEB", size: 17 }, // 3
  { hex: "#3C5AEB", size: 20 }, // 4
  { hex: "#081385", size: 23 }, // 5
];
const SCALE_LABELS = ["None", "1", "2", "3", "4", "5"];

function levelOf(total: number) {
  if (total <= 0) return 0;
  if (total < 10) return 1;
  if (total < 50) return 2;
  if (total < 200) return 3;
  if (total < 600) return 4;
  return 5;
}

/* ---- Fabricated-but-shaped activity. A smooth hourly curve per row
   (a baseline plus a Gaussian hump at its busy hour) with a little
   deterministic wobble so it reads as real traffic, not a formula. ---- */
type Shape = { base: number; amp: number; peak: number; spread: number };
type Weights = { read: number; modify: number; admin: number; junk: number };
type Breakdown = { read: number; modify: number; admin: number; junk: number; noise: number };

function hash(a: number, b: number) {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function shapeTotal(shape: Shape, seed: number, h: number) {
  const g = Math.exp(-((h - shape.peak) ** 2) / (2 * shape.spread ** 2));
  const wob = 0.82 + 0.36 * hash(seed, h);
  return Math.max(0, Math.round((shape.base + shape.amp * g) * wob));
}

function breakdown(total: number, w: Weights): Breakdown {
  const read = Math.round(total * w.read);
  const modify = Math.round(total * w.modify);
  const admin = Math.round(total * w.admin);
  const junk = Math.round(total * w.junk);
  const noise = Math.max(0, total - read - modify - admin - junk);
  return { read, modify, admin, junk, noise };
}

// Event-type mix: noise dominates audit volume, as it does in the real
// thing, but the source keeps enough Read/Modify to be worth drilling into.
const HUMAN_W: Weights = { read: 0.3, modify: 0.12, admin: 0.05, junk: 0.08 };
const SRC_W: Weights = { read: 0.22, modify: 0.14, admin: 0.04, junk: 0.1 };
const LOC_W: Weights = { read: 0.15, modify: 0.05, admin: 0.02, junk: 0.08 };

const IDENTITIES = [
  { label: "m.realname", seed: 11, shape: { base: 0, amp: 150, peak: 15, spread: 4 } },
  { label: "a.okafor", seed: 23, shape: { base: 0, amp: 820, peak: 22, spread: 1.7 } },
];
const SOURCE = {
  label: "Google Workspace",
  seed: 31,
  shape: { base: 22, amp: 1080, peak: 14, spread: 5 },
};
const LOCATION = {
  label: "198.51.100.23",
  seed: 47,
  shape: { base: 0, amp: 72, peak: 22, spread: 2.2 },
};

// Precompute once at module load — deterministic, so SSR and client agree.
const idTotals = IDENTITIES.map((id) => COLS.map((h) => shapeTotal(id.shape, id.seed, h)));
const srcTotals = COLS.map((h) => shapeTotal(SOURCE.shape, SOURCE.seed, h));
const srcBreaks = srcTotals.map((t) => breakdown(t, SRC_W));
const readTotals = srcBreaks.map((b) => b.read);
const modifyTotals = srcBreaks.map((b) => b.modify);
const locTotals = COLS.map((h) => shapeTotal(LOCATION.shape, LOCATION.seed, h));

/* ---- Inlined icons (FA solid, viewBox 0 0 640 640) ---- */
const EYE =
  "M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z";
const CLIPBOARD =
  "M448 96L439.4 96C428.4 76.9 407.7 64 384 64L256 64C232.3 64 211.6 76.9 200.6 96L192 96C156.7 96 128 124.7 128 160L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 160C512 124.7 483.3 96 448 96zM264 176C250.7 176 240 165.3 240 152C240 138.7 250.7 128 264 128L376 128C389.3 128 400 138.7 400 152C400 165.3 389.3 176 376 176L264 176z";
const CARET_DOWN =
  "M300.3 440.8C312.9 451 331.4 450.3 343.1 438.6L471.1 310.6C480.3 301.4 483 287.7 478 275.7C473 263.7 461.4 256 448.5 256L192.5 256C179.6 256 167.9 263.8 162.9 275.8C157.9 287.8 160.7 301.5 169.9 310.6L297.9 438.6L300.3 440.8z";

function Glyph({ d, size = 13, className }: { d: string; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 640 640"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" d={d} />
    </svg>
  );
}

type TipData = {
  x: number;
  y: number;
  tailX: number;
  flip: boolean;
  header: string;
  time: string;
  bd: Breakdown | null;
  context: string | null;
};

// A render row: either a group heading or a data row with a dot series.
type RowMeta =
  | { kind: "section"; label: string }
  | {
      kind: "actor" | "source" | "event" | "location";
      label: string;
      totals: number[];
      weights: Weights | null; // full breakdown tooltip when set
      context: string | null; // simpler tooltip line otherwise
      icons?: boolean; // location: Logs icons
      toggle?: boolean; // source: expand/collapse
      indent?: boolean; // event: nested under its source
    };

export function TurngateHeatMap() {
  const [open, setOpen] = useState(true); // the data source starts expanded
  const [tip, setTip] = useState<TipData | null>(null);
  const wrapRef = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setTip(null), 120);
  };

  function openTip(
    el: HTMLElement,
    row: Extract<RowMeta, { kind: "actor" | "source" | "event" | "location" }>,
    ci: number,
    total: number
  ) {
    const wrap = wrapRef.current;
    if (!wrap) return;
    cancelClose();
    const wr = wrap.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const origX = r.left - wr.left + r.width / 2;
    const half = 95; // half the tooltip width
    const cx = Math.min(Math.max(origX, half + 8), wr.width - half - 8);
    const yTop = r.top - wr.top;
    const flip = yTop < 250; // near the top (over the scale): drop the card below
    setTip({
      x: cx,
      y: flip ? r.bottom - wr.top : yTop,
      tailX: origX - (cx - half),
      flip,
      header: `Total events: ${fmt(total)}`,
      time: `${hourWindow(ci)} · ${DATE}`,
      bd: row.weights ? breakdown(total, row.weights) : null,
      context: row.weights ? null : row.context,
    });
  }

  // Build the ordered rows; the nested event types appear only when open.
  const rows: RowMeta[] = [{ kind: "section", label: "Identities" }];
  IDENTITIES.forEach((id, i) =>
    rows.push({
      kind: "actor",
      label: id.label,
      totals: idTotals[i],
      weights: HUMAN_W,
      context: null,
    })
  );
  rows.push({ kind: "section", label: "Data sources" });
  rows.push({
    kind: "source",
    label: SOURCE.label,
    totals: srcTotals,
    weights: SRC_W,
    context: null,
    toggle: true,
  });
  if (open) {
    rows.push({
      kind: "event",
      label: "Read",
      totals: readTotals,
      weights: null,
      context: `${SOURCE.label} · Read`,
      indent: true,
    });
    rows.push({
      kind: "event",
      label: "Modify",
      totals: modifyTotals,
      weights: null,
      context: `${SOURCE.label} · Modify`,
      indent: true,
    });
  }
  rows.push({ kind: "section", label: "Locations" });
  rows.push({
    kind: "location",
    label: LOCATION.label,
    totals: locTotals,
    weights: LOC_W,
    context: null,
    icons: true,
  });

  return (
    <figure className={s.wrap} ref={wrapRef}>
      {/* The scale: dot size and colour climbing together */}
      <ul className={s.scale} role="list" aria-label="Heat map intensity scale">
        {STEP.map((step, i) => (
          <li key={i} className={s.step}>
            <span
              className={s.dot}
              style={{ width: step.size, height: step.size, background: step.hex }}
              aria-hidden="true"
            />
            <span className={s.stepMeta}>
              <span className={s.stepLabel}>{SCALE_LABELS[i]}</span>
              <span className={s.stepHex}>{step.hex}</span>
            </span>
          </li>
        ))}
      </ul>

      {/* The live grid: actors down, an hourly time series across */}
      <div className={s.board}>
        <div
          className={s.grid}
          style={{ gridTemplateColumns: `var(--label-w) repeat(${HOURS}, var(--cell))` }}
          role="img"
          aria-label="Heat map of event volume by hour, in UTC, across two identities, the Google Workspace data source broken out by event type, and a source IP address. Most rows stay low through the day; late in the window the identity a.okafor and the IP 198.51.100.23 both climb to the top of the scale."
        >
          {/* column header: the hour ticks */}
          <div className={`${s.rowLabel} ${s.cornerLabel}`} aria-hidden="true" />
          {COLS.map((h) => (
            <div key={`h-${h}`} className={s.hourTick} aria-hidden="true">
              {h % 3 === 0 ? String(h).padStart(2, "0") : ""}
            </div>
          ))}

          {rows.map((row, ri) => {
            if (row.kind === "section") {
              return (
                <div
                  key={`s-${row.label}`}
                  className={s.section}
                  style={{ gridColumn: "1 / -1" }}
                >
                  <span className={s.sectionLabel}>{row.label}</span>
                </div>
              );
            }
            const labelInner =
              row.kind === "source" ? (
                <button
                  type="button"
                  className={s.srcToggle}
                  aria-expanded={open}
                  onClick={() => setOpen((o) => !o)}
                >
                  <Glyph
                    d={CARET_DOWN}
                    size={11}
                    className={`${s.chev} ${open ? s.chevOpen : ""}`}
                  />
                  <span>{row.label}</span>
                </button>
              ) : row.kind === "location" && row.icons ? (
                <span className={s.loc}>
                  <Glyph d={EYE} className={s.locIcon} />
                  <Glyph d={CLIPBOARD} className={s.locIcon} />
                  <span>{row.label}</span>
                </span>
              ) : (
                <span className={row.indent ? s.eventLabel : undefined}>{row.label}</span>
              );

            return (
              <Fragment key={`r-${ri}-${row.label}`}>
                <div className={`${s.rowLabel} ${row.indent ? s.rowLabelNested : ""}`}>
                  {labelInner}
                </div>
                {row.totals.map((total, ci) => {
                  const lvl = levelOf(total);
                  const st = STEP[lvl];
                  return (
                    <div
                      key={ci}
                      className={s.cell}
                      onMouseEnter={(e) => openTip(e.currentTarget, row, ci, total)}
                      onMouseLeave={closeSoon}
                    >
                      <span
                        className={s.cellDot}
                        style={{ width: st.size, height: st.size, background: st.hex }}
                      />
                    </div>
                  );
                })}
              </Fragment>
            );
          })}
        </div>
      </div>

      {tip && (
        <div
          className={`${s.tip} ${tip.flip ? s.tipBelow : ""}`}
          style={
            {
              left: tip.x,
              top: tip.y,
              "--tail-x": `${tip.tailX}px`,
            } as React.CSSProperties
          }
          onMouseEnter={cancelClose}
          onMouseLeave={() => setTip(null)}
          role="presentation"
          aria-hidden="true"
        >
          <p className={s.tipHead}>{tip.header}</p>
          <p className={s.tipTime}>{tip.time}</p>
          {tip.bd ? (
            <ul className={s.tipList}>
              <li>Read: {fmt(tip.bd.read)}</li>
              <li>Modify: {fmt(tip.bd.modify)}</li>
              <li>Admin: {fmt(tip.bd.admin)}</li>
              <li>Junk: {fmt(tip.bd.junk)}</li>
              <li>Noise: {fmt(tip.bd.noise)}</li>
            </ul>
          ) : (
            <p className={s.tipContext}>{tip.context}</p>
          )}
          <button
            type="button"
            className={s.tipExpand}
            tabIndex={-1}
            aria-hidden="true"
            title="Opened the event drawer in the product; not wired up in this prototype"
          >
            Expand
          </button>
        </div>
      )}

      <figcaption className={s.caption}>
        A day of audit events, by the hour. Hover any dot for its count, the UTC hour it
        covers, and a breakdown by event type; expand a data source to split its volume
        out by event. The identity <strong>a.okafor</strong> stays quiet until late, then
        climbs to the top of the scale at the same hour an unfamiliar IP lights up, the
        shape an escalation makes before anyone has read a single log line.
      </figcaption>
    </figure>
  );
}
