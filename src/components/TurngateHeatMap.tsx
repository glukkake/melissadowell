"use client";

import { Fragment, useEffect, useRef, useState } from "react";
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
 *     breakdown by event type (the tooltip from the component library);
 *   - Expand opens the drawer: a simplified sample of the individual
 *     events that make up that dot;
 *   - expand a data source to break its volume out by event type.
 *
 * Light-theme by design, so colours are set explicitly rather than
 * inherited from the page theme. All sample data is fabricated: generic
 * SaaS source names, placeholder usernames, and documentation-range IPs
 * (RFC 5737). Icons are Font Awesome paths inlined (no icon CDN).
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
  { label: "George Washington", seed: 11, shape: { base: 0, amp: 150, peak: 15, spread: 4 } },
  { label: "John Adams", seed: 23, shape: { base: 0, amp: 820, peak: 22, spread: 1.7 } },
];
const SOURCE = {
  label: "Google Workspace",
  seed: 31,
  shape: { base: 22, amp: 1080, peak: 14, spread: 5 },
};
// Documentation-range IPs (RFC 5737). One at home, one abroad; the foreign
// one carries the late spike that tracks a.okafor's.
const LOCATIONS = [
  {
    label: "198.51.100.23",
    seed: 47,
    flag: "us" as const,
    country: "United States",
    trusted: true,
    shape: { base: 0, amp: 52, peak: 15, spread: 5 },
  },
  {
    label: "203.0.113.47",
    seed: 53,
    flag: "de" as const,
    country: "Germany",
    trusted: false,
    shape: { base: 0, amp: 78, peak: 22, spread: 2 },
  },
];

// Precompute once at module load — deterministic, so SSR and client agree.
const idTotals = IDENTITIES.map((id) => COLS.map((h) => shapeTotal(id.shape, id.seed, h)));
const srcTotals = COLS.map((h) => shapeTotal(SOURCE.shape, SOURCE.seed, h));
const srcBreaks = srcTotals.map((t) => breakdown(t, SRC_W));
const readTotals = srcBreaks.map((b) => b.read);
const modifyTotals = srcBreaks.map((b) => b.modify);
const locTotals = LOCATIONS.map((loc) => COLS.map((h) => shapeTotal(loc.shape, loc.seed, h)));

/* ---- Drawer: a simplified sample of the individual events behind a dot,
   deterministic so it never shifts between renders. The real drawer paged
   the full log; here we show a representative handful, mixed in the same
   proportion as the dot's event-type breakdown. ---- */
type EventType = "Read" | "Modify" | "Admin" | "Junk" | "Noise";

// The real Google Workspace event names from the library, grouped under the
// tooltip's higher-level categories so the drawer and the tooltip agree.
const CATEGORY_EVENTS: Record<EventType, string[]> = {
  Read: ["drive.access.view", "drive.access.login", "drive.access.download"],
  Modify: ["drive.access.create_file", "drive.access.accept_invite", "drive.access.reject_share"],
  Admin: ["token.authorize", "token.revoke"],
  Junk: ["DEVICE_SYNC_EVENT"],
  Noise: ["drive.metadata.sync", "drive.presence.ping", "drive.session.keepalive"],
};
const IDENTITY_POOL = ["George Washington", "John Adams"];
const IP_POOL = ["198.51.100.23", "203.0.113.47", "192.0.2.15", "198.51.100.8"];
const DATE_NUM = "12/05/2026";

type LogEvent = { date: string; clock: string; type: string; identity: string; ip: string };

const pad = (n: number) => String(n).padStart(2, "0");

// Split `slots` sample rows across types in proportion to the breakdown
// (largest-remainder), so the sample mirrors the real mix.
function allocate(parts: [EventType, number][], slots: number): [EventType, number][] {
  const sum = parts.reduce((a, [, n]) => a + n, 0) || 1;
  const rows = parts.map(([t, n]) => {
    const exact = (n / sum) * slots;
    return { t, c: Math.floor(exact), frac: exact - Math.floor(exact) };
  });
  let rem = slots - rows.reduce((a, b) => a + b.c, 0);
  rows.sort((a, b) => b.frac - a.frac);
  for (let i = 0; i < rows.length && rem > 0; i++, rem--) rows[i].c++;
  return rows.filter((r) => r.c > 0).map((r) => [r.t, r.c] as [EventType, number]);
}

function makeEvents(
  hour: number,
  total: number,
  bd: Breakdown | null,
  onlyType: EventType | null,
  fixedActor: string | null,
  fixedIp: string | null
): LogEvent[] {
  const show = Math.min(12, total);
  if (show <= 0) return [];
  const alloc: [EventType, number][] = onlyType
    ? [[onlyType, show]]
    : allocate(
        [
          ["Read", bd?.read ?? 0],
          ["Modify", bd?.modify ?? 0],
          ["Admin", bd?.admin ?? 0],
          ["Junk", bd?.junk ?? 0],
          ["Noise", bd?.noise ?? 0],
        ],
        show
      );
  const out: { sec: number; type: string; identity: string; ip: string }[] = [];
  let idx = 0;
  for (const [cat, count] of alloc) {
    for (let k = 0; k < count; k++) {
      const seed = hour * 131 + idx * 7 + 3;
      const sec = Math.floor(hash(seed, 1.7) * 3600);
      const names = CATEGORY_EVENTS[cat];
      const type = names[Math.floor(hash(seed, 2.3) * names.length)];
      const identity = fixedActor ?? IDENTITY_POOL[Math.floor(hash(seed, 4.1) * IDENTITY_POOL.length)];
      const ip = fixedIp ?? IP_POOL[Math.floor(hash(seed, 6.7) * IP_POOL.length)];
      out.push({ sec, type, identity, ip });
      idx++;
    }
  }
  out.sort((a, b) => a.sec - b.sec);
  return out.map((e) => ({
    date: DATE_NUM,
    clock: `${pad(hour)}:${pad(Math.floor(e.sec / 60))}:${pad(e.sec % 60)} UTC`,
    type: e.type,
    identity: e.identity,
    ip: e.ip,
  }));
}

type DrawerData = {
  label: string;
  win: string;
  total: number;
  events: LogEvent[];
  top: number; // overlay only the board region, not the whole card
  height: number;
};

/* ---- Inlined icons (FA solid, viewBox 0 0 640 640) ---- */
const CARET_DOWN =
  "M300.3 440.8C312.9 451 331.4 450.3 343.1 438.6L471.1 310.6C480.3 301.4 483 287.7 478 275.7C473 263.7 461.4 256 448.5 256L192.5 256C179.6 256 167.9 263.8 162.9 275.8C157.9 287.8 160.7 301.5 169.9 310.6L297.9 438.6L300.3 440.8z";
const SHIELD_CHECK =
  "M320.1 64C324.7 64 329.3 65 333.4 66.9L521.8 146.8C543.8 156.1 560.2 177.8 560.1 204C559.6 303.2 518.8 484.7 346.4 567.2C329.7 575.2 310.3 575.2 293.7 567.2C121.3 484.7 80.6 303.3 80.1 204C80 177.8 96.4 156.1 118.4 146.8L306.7 66.9C310.8 65 315.4 64 320.1 64zM411 228.6C400.3 220.8 385.3 223.2 377.5 233.9L291.9 351.6L265.4 324.2C256.2 314.7 241 314.4 231.5 323.6C222 332.8 221.7 348 230.9 357.5L277.3 405.5C282.2 410.6 289.1 413.3 296.2 412.8C303.3 412.3 309.8 408.7 314 403L416.3 262.1C424.1 251.4 421.7 236.4 411 228.6z";
const TRIANGLE_WARN =
  "M320 64C334.7 64 348.2 72.1 355.2 85L571.2 485C577.9 497.4 577.6 512.4 570.4 524.5C563.2 536.6 550.1 544 536 544L104 544C89.9 544 76.8 536.6 69.6 524.5C62.4 512.4 62.1 497.4 68.8 485L284.8 85C291.8 72.1 305.3 64 320 64zM320 416C302.3 416 288 430.3 288 448C288 465.7 302.3 480 320 480C337.7 480 352 465.7 352 448C352 430.3 337.7 416 320 416zM320 224C301.8 224 287.3 239.5 288.6 257.7L296 361.7C296.9 374.2 307.4 384 319.9 384C332.5 384 342.9 374.3 343.8 361.7L351.2 257.7C352.5 239.5 338.1 224 319.8 224z";
const XMARK =
  "M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z";
const EYE =
  "M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z";
const CLIPBOARD =
  "M448 96L439.4 96C428.4 76.9 407.7 64 384 64L256 64C232.3 64 211.6 76.9 200.6 96L192 96C156.7 96 128 124.7 128 160L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 160C512 124.7 483.3 96 448 96zM264 176C250.7 176 240 165.3 240 152C240 138.7 250.7 128 264 128L376 128C389.3 128 400 138.7 400 152C400 165.3 389.3 176 376 176L264 176z";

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

// Small, self-drawn flags (no emoji: they fall back to letters on Windows).
function Flag({ code }: { code: "us" | "de" }) {
  if (code === "de") {
    return (
      <svg className={s.flag} width={17} height={12} viewBox="0 0 18 12" aria-hidden="true">
        <rect width="18" height="4" fill="#000000" />
        <rect y="4" width="18" height="4" fill="#DD0000" />
        <rect y="8" width="18" height="4" fill="#FFCE00" />
      </svg>
    );
  }
  return (
    <svg className={s.flag} width={17} height={12} viewBox="0 0 18 12" aria-hidden="true">
      <rect width="18" height="12" fill="#B22234" />
      <rect y="1.714" width="18" height="1.714" fill="#ffffff" />
      <rect y="5.143" width="18" height="1.714" fill="#ffffff" />
      <rect y="8.571" width="18" height="1.714" fill="#ffffff" />
      <rect width="7.3" height="6.857" fill="#3c3b6e" />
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
  // carried through to the drawer when Expand is clicked
  hour: number;
  total: number;
  dlabel: string;
  onlyType: EventType | null;
  fixedActor: string | null;
  fixedIp: string | null;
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
      flag?: "us" | "de"; // location: country flag
      country?: string;
      trusted?: boolean; // location: trusted (green) vs untrusted (warning)
      toggle?: boolean; // source: expand/collapse
      indent?: boolean; // event: nested under its source
    };

export function TurngateHeatMap() {
  const [open, setOpen] = useState(true); // the data source starts expanded
  const [tip, setTip] = useState<TipData | null>(null);
  const [drawer, setDrawer] = useState<DrawerData | null>(null);
  const wrapRef = useRef<HTMLElement | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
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

  function openDrawer() {
    if (!tip) return;
    const b = boardRef.current;
    setDrawer({
      label: tip.dlabel,
      win: `${hourWindow(tip.hour)} · ${DATE}`,
      total: tip.total,
      events: makeEvents(tip.hour, tip.total, tip.bd, tip.onlyType, tip.fixedActor, tip.fixedIp),
      top: b?.offsetTop ?? 0,
      height: b?.offsetHeight ?? 0,
    });
    setTip(null);
  }

  // Close the drawer on Escape, and move focus to its close button on open.
  useEffect(() => {
    if (!drawer) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawer(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawer]);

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
    const isEvent = !row.weights; // nested event-type rows carry a single type
    setTip({
      x: cx,
      y: flip ? r.bottom - wr.top : yTop,
      tailX: origX - (cx - half),
      flip,
      header: `Total events: ${fmt(total)}`,
      time: `${hourWindow(ci)} · ${DATE}`,
      bd: row.weights ? breakdown(total, row.weights) : null,
      context: isEvent ? row.context : null,
      hour: ci,
      total,
      dlabel: isEvent ? row.context ?? row.label : row.label,
      onlyType: isEvent ? (row.label as EventType) : null,
      fixedActor: row.kind === "actor" ? row.label : null,
      fixedIp: row.kind === "location" ? row.label : null,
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
  LOCATIONS.forEach((loc, i) =>
    rows.push({
      kind: "location",
      label: loc.label,
      totals: locTotals[i],
      weights: LOC_W,
      context: null,
      flag: loc.flag,
      country: loc.country,
      trusted: loc.trusted,
    })
  );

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
      <div className={s.board} ref={boardRef}>
        <div
          className={s.grid}
          style={{ gridTemplateColumns: `var(--label-w) repeat(${HOURS}, var(--cell))` }}
          role="img"
          aria-label="Heat map of event volume by hour, in UTC, across two identities, the Google Workspace data source broken out by event type, and two source IP addresses, a trusted one in the United States and an untrusted one in Germany. Most rows stay low through the day; late in the window the identity John Adams and the untrusted German IP both climb to the top of the scale."
        >
          {rows.map((row, ri) => {
            if (row.kind === "section") {
              return (
                <div
                  key={`s-${row.label}`}
                  className={s.section}
                  style={{ gridColumn: "1 / -1" }}
                >
                  {row.label}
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
                  <span>{row.label}</span>
                  <Glyph
                    d={CARET_DOWN}
                    size={11}
                    className={`${s.chev} ${open ? s.chevOpen : ""}`}
                  />
                </button>
              ) : row.kind === "location" && row.flag ? (
                <span className={s.loc}>
                  <span>{row.label}</span>
                  <span className={s.flagWrap} title={row.country}>
                    <Flag code={row.flag} />
                  </span>
                  {row.trusted ? (
                    <span className={s.badgeWrap} title="Trusted">
                      <Glyph d={SHIELD_CHECK} size={13} className={s.trusted} />
                    </span>
                  ) : (
                    <span className={s.badgeWrap} title="Untrusted">
                      <Glyph d={TRIANGLE_WARN} size={13} className={s.untrusted} />
                    </span>
                  )}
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
          onMouseLeave={closeSoon}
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
            onClick={openDrawer}
            title="Open the individual events behind this dot"
          >
            Expand
          </button>
        </div>
      )}

      {drawer && (
        <>
          <div
            className={s.scrim}
            style={{ top: drawer.top, height: drawer.height }}
            onClick={() => setDrawer(null)}
            aria-hidden="true"
          />
          <aside
            className={s.drawer}
            style={{ top: drawer.top, height: drawer.height }}
            role="dialog"
            aria-modal="true"
            aria-label={`Events for ${drawer.label}, ${drawer.win}`}
          >
            <header className={s.drawerHead}>
              <div className={s.drawerHeadText}>
                <p className={s.drawerTitle}>{drawer.label}</p>
                <p className={s.drawerSub}>
                  {drawer.win} · {fmt(drawer.total)} events
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className={s.drawerClose}
                onClick={() => setDrawer(null)}
                aria-label="Close events drawer"
              >
                <Glyph d={XMARK} size={14} />
              </button>
            </header>
            {drawer.events.length > 0 ? (
              <div className={s.drawerScroll}>
                <table className={s.evTable}>
                  <thead>
                    <tr>
                      <th className={s.evLogsHead}>Raw Log</th>
                      <th>Time</th>
                      <th>Event Type</th>
                      <th>Identity</th>
                      <th>IP Address</th>
                    </tr>
                  </thead>
                  <tbody>
                    {drawer.events.map((e, i) => (
                      <tr key={i}>
                        <td className={s.evLogs}>
                          <Glyph d={EYE} size={14} className={s.evLogIcon} />
                          <Glyph d={CLIPBOARD} size={14} className={s.evLogIcon} />
                        </td>
                        <td>
                          <span className={s.evTime}>
                            <span className={s.evDate}>{e.date}</span>
                            <span className={s.evClock}>{e.clock}</span>
                          </span>
                        </td>
                        <td className={s.evType}>{e.type}</td>
                        <td className={s.evId}>{e.identity}</td>
                        <td className={s.evIp}>{e.ip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className={s.drawerEmpty}>No events in this hour.</p>
            )}
            {drawer.total > drawer.events.length && (
              <p className={s.drawerFoot}>
                Showing {drawer.events.length} of {fmt(drawer.total)}
              </p>
            )}
          </aside>
        </>
      )}

      <figcaption className={s.caption}>
        A day of audit events, by the hour. Hover any dot for its count and a breakdown by
        event type, or open the drawer to read the individual events behind it; expand a
        data source to split its volume out by event. The identity{" "}
        <strong>John Adams</strong> stays quiet until late, then climbs to the top of the
        scale at the same hour an untrusted IP in Germany lights up, the shape an
        escalation makes before anyone has read a single log line.
      </figcaption>
    </figure>
  );
}
