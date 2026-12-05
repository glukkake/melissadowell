import { Fragment } from "react";
import styles from "./DesignSystemShowcase.module.css";
import t from "./TurngateDesignSystem.module.css";

/* ------------------------------------------------------------------ *
 * Turngate's component library, rebuilt as a live exhibit. It reuses
 * the shared exhibit chrome (DesignSystemShowcase.module.css) so the
 * three design-system case studies (Songtrust, Armadillo, Turngate)
 * read as one treatment, with Turngate's own blue, light-theme tokens,
 * Roboto type stack, and the pieces that make the product itself.
 *
 * Components are matched to the real Figma library's tokens: primary
 * #1C49EA at radius 4, Roboto SemiBold 14 / letter-spacing 1 buttons,
 * soft 100-level tag fills with 600-level text, outline boolean chips,
 * bordered inputs that shift to blue on focus and red on error. Hex
 * values are the system's real tokens; contrast ratios are computed
 * here (WCAG 2.1 relative luminance) so they can't drift.
 *
 * Icons are inlined Font Awesome paths (the system's own icon set),
 * so they ship as part of the page with no extra request.
 * ------------------------------------------------------------------ */

function channel(c: number) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}
function luminance(hex: string) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
function contrastRatio(fg: string, bg: string) {
  const a = luminance(fg);
  const b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
function bestText(bg: string) {
  const rb = contrastRatio("#000000", bg);
  const rw = contrastRatio("#FFFFFF", bg);
  return rb >= rw ? { fg: "#000000", ratio: rb } : { fg: "#FFFFFF", ratio: rw };
}
function aaBadge(ratio: number) {
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Large";
  return "—";
}

/* ---- Inlined Font Awesome icon paths (viewBox 0 0 640 640) ---- */
const ICON = {
  floppy:
    "M160 96C124.7 96 96 124.7 96 160L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 237.3C544 220.3 537.3 204 525.3 192L448 114.7C436 102.7 419.7 96 402.7 96L160 96zM192 192C192 174.3 206.3 160 224 160L384 160C401.7 160 416 174.3 416 192L416 256C416 273.7 401.7 288 384 288L224 288C206.3 288 192 273.7 192 256L192 192zM320 352C355.3 352 384 380.7 384 416C384 451.3 355.3 480 320 480C284.7 480 256 451.3 256 416C256 380.7 284.7 352 320 352z",
  search:
    "M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z",
  eye: "M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z",
  caret:
    "M300.3 440.8C312.9 451 331.4 450.3 343.1 438.6L471.1 310.6C480.3 301.4 483 287.7 478 275.7C473 263.7 461.4 256 448.5 256L192.5 256C179.6 256 167.9 263.8 162.9 275.8C157.9 287.8 160.7 301.5 169.9 310.6L297.9 438.6L300.3 440.8z",
  xmark:
    "M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z",
  circleExclaim:
    "M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM320 384C302.3 384 288 398.3 288 416C288 433.7 302.3 448 320 448C337.7 448 352 433.7 352 416C352 398.3 337.7 384 320 384zM320 192C301.8 192 287.3 207.5 288.6 225.7L296 329.7C296.9 342.3 307.4 352 319.9 352C332.5 352 342.9 342.3 343.8 329.7L351.2 225.7C352.5 207.5 338.1 192 319.8 192z",
} as const;

function Icon({ path, size = 15 }: { path: string; size?: number }) {
  return (
    <svg
      className={t.icon}
      width={size}
      height={size}
      viewBox="0 0 640 640"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

type Token = { name: string; hex: string; token?: string };

// The real palette, straight from the system's Colors page (name · scale token ·
// hex). Grouped the way the page groups them: the load-bearing brand colours,
// the supplemental set that carries text, links, and surfaces, and the system
// colours for valid/error states. Black is intentionally omitted — the system
// uses Text (Slate 900) for type and dark areas instead.
const MAIN: Token[] = [
  { name: "Primary", hex: "#1C49EA", token: "Blue 500" },
  { name: "Secondary", hex: "#FF820F", token: "Orange 500" },
  { name: "White", hex: "#FFFFFF" },
];

const SUPPLEMENTAL: Token[] = [
  { name: "Text", hex: "#222E46", token: "Slate 900" },
  { name: "Background", hex: "#F3F2F2", token: "Neutral 200" },
  { name: "Link", hex: "#6467AF", token: "Iris 500" },
  { name: "Inactive", hex: "#7786A5", token: "Slate 600" },
  { name: "Primary highlight", hex: "#D2DBFB", token: "Blue 050" },
  { name: "Secondary highlight", hex: "#FFE6CF", token: "Orange 100" },
];

const SYSTEM: Token[] = [
  { name: "Valid", hex: "#72CF63", token: "Lime 400" },
  { name: "Valid text", hex: "#335B2D" },
  { name: "Error", hex: "#F54F1B" },
];

function Swatches({ items, cols = 4 }: { items: Token[]; cols?: number }) {
  return (
    <ul
      className={`${t.paletteGrid}${cols === 3 ? ` ${t.cols3}` : ""}`}
      role="list"
    >
      {items.map((tok) => {
        const { fg, ratio } = bestText(tok.hex);
        return (
          <li
            key={tok.hex}
            className={styles.swatch}
            style={{ background: tok.hex, color: fg }}
          >
            <span className={styles.swVariant}>{tok.name}</span>
            {tok.token && <span className={t.swToken}>{tok.token}</span>}
            <span className={styles.swSample} aria-hidden="true">
              Aa
            </span>
            <span className={styles.swMeta}>
              <span className={styles.swHex}>{tok.hex}</span>
              <span className={styles.swRatio}>
                {ratio.toFixed(1)}:1 · {aaBadge(ratio)}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

// The real dot ramp, read from the Heat Dots component's SVGs: a grey "none"
// dot (#DCDCDC), then the three Dot colours (slate, royal, navy) as the dot
// grows from 5px to the full 23px inside its 24px cell. Size and colour climb
// together — the two-channel read the product was built around.
const HEAT_STEPS: { label: string; hex: string; size: number }[] = [
  { label: "None", hex: "#DCDCDC", size: 5 },
  { label: "1", hex: "#445386", size: 9 },
  { label: "2", hex: "#445386", size: 13 },
  { label: "3", hex: "#3C5AEB", size: 17 },
  { label: "4", hex: "#3C5AEB", size: 20 },
  { label: "5", hex: "#081385", size: 23 },
];

// Pulled from the Typography page: the system pairs Roboto Flex (display, H1,
// H3) with Roboto (H2, body, caption) — not one face throughout.
const TYPE_SCALE: { sample: string; meta: string; cls: string }[] = [
  { sample: "Display", meta: "Roboto Flex · Black · 96", cls: t.h0 },
  { sample: "Heading 1", meta: "Roboto Flex · Bold · 64", cls: t.h1 },
  { sample: "Heading 2", meta: "Roboto · SemiBold · 48", cls: t.h2 },
  { sample: "Heading 3", meta: "Roboto Flex · Regular · 32", cls: t.h3 },
  {
    sample: "Body copy for logs, detail panels, and help text.",
    meta: "Roboto · Regular · 16",
    cls: t.tbody,
  },
  {
    sample: "Caption for charts and dense tables",
    meta: "Roboto · Medium Italic · 16",
    cls: t.tcap,
  },
];

type Tag = { label: string; bg: string; fg: string };

const SEVERITY: Tag[] = [
  { label: "None", bg: "#ECECEC", fg: "#4D4D4D" },
  { label: "Low", bg: "#E8EDFD", fg: "#003FC0" },
  { label: "Med", bg: "#FBF3D1", fg: "#B0890B" },
  { label: "High", bg: "#FCE9D7", fg: "#AA611E" },
  { label: "Severe", bg: "#FBE1D6", fg: "#DC3602" },
];

// Source tags follow the system's data-visualization colour order (blue, yellow,
// red, teal, green, purple…): 100-level fill, 600/700-level text, no icons.
const SRC_GOOGLE: Tag = { label: "Google Workspace", bg: "#E8EDFD", fg: "#003FC0" };
const SRC_OKTA: Tag = { label: "Okta", bg: "#FBF3D1", fg: "#B0890B" };
const SRC_AWS: Tag = { label: "AWS", bg: "#FCE9D7", fg: "#AA611E" };
const SRC_GITHUB: Tag = { label: "GitHub", bg: "#DCF2E1", fg: "#007A1D" };
const SRC_DROPBOX: Tag = { label: "Dropbox", bg: "#D9EDEF", fg: "#0D5B62" };
const SRC_BOX: Tag = { label: "Box", bg: "#ECE4FB", fg: "#6733D3" };

const SOURCE_TAGS: Tag[] = [
  SRC_GOOGLE,
  SRC_OKTA,
  SRC_AWS,
  SRC_GITHUB,
  SRC_DROPBOX,
  SRC_BOX,
];

type Row = {
  actor: string;
  source: Tag;
  action: string;
  severity: Tag;
  time: string;
};

const ROWS: Row[] = [
  {
    actor: "svc-ci-runner",
    source: SRC_AWS,
    action: "AssumeRole · prod",
    severity: SEVERITY[4],
    time: "14:02:05",
  },
  {
    actor: "a.okafor",
    source: SRC_OKTA,
    action: "MFA reset",
    severity: SEVERITY[3],
    time: "13:58:41",
  },
  {
    actor: "j.chen",
    source: SRC_GITHUB,
    action: "Repo made public",
    severity: SEVERITY[2],
    time: "13:51:12",
  },
  {
    actor: "m.realname",
    source: SRC_GOOGLE,
    action: "Drive shared externally",
    severity: SEVERITY[1],
    time: "13:47:30",
  },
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

/* A query-builder boolean chip: outline pill, a with/not operator segment, the
   value, and a filled circular remove. Colour carries the state (blue active,
   green changed). */
function QChip({
  op,
  label,
  color,
}: {
  op: "with" | "not";
  label: string;
  color: string;
}) {
  return (
    <span className={t.qchip} style={{ color }}>
      <span className={t.qchipOp}>
        {op}
        <Icon path={ICON.caret} size={9} />
      </span>
      <span className={t.qchipLabel}>{label}</span>
      <span className={t.qchipRemove}>
        <Icon path={ICON.xmark} size={9} />
      </span>
    </span>
  );
}

export function TurngateDesignSystem() {
  return (
    <section className={`${styles.frame} ${t.panel}`} aria-labelledby="tgds-heading">
      <div className={`${styles.panel} ${t.panel}`}>
        <header className={styles.head}>
          <p className={styles.kicker}>Component library · exhibit</p>
          <h2 id="tgds-heading" className={styles.title}>
            A look inside the system
          </h2>
          <p className={styles.lead}>
            A 189-component React library, built from scratch on a Material UI
            base so engineering had something to build against while I designed
            the custom parts. The whole system points at one job: making a dozen
            inconsistent audit sources legible. Its centre of gravity is the heat
            map, and the data-visualization language that makes thousands of
            events readable at a glance.
          </p>
        </header>

        {/* ---- Colour & contrast ---- */}
        <h3 className={styles.sub}>Colour &amp; contrast</h3>
        <p className={styles.note}>
          Each swatch lists its WCAG contrast ratio against its text colour. AA
          needs 4.5:1 for body text, 3:1 for large text.
        </p>
        <p className={styles.groupName}>Main</p>
        <Swatches items={MAIN} cols={3} />
        <p className={`${styles.groupName} ${t.groupGap}`}>Supplemental</p>
        <Swatches items={SUPPLEMENTAL} cols={3} />
        <p className={`${styles.groupName} ${t.groupGap}`}>System</p>
        <Swatches items={SYSTEM} cols={3} />

        {/* ---- Type scale ---- */}
        <h3 className={styles.sub}>Type scale</h3>
        <ul className={styles.typeScale} role="list">
          {TYPE_SCALE.map((ts) => (
            <li key={ts.meta} className={styles.typeRow}>
              <span className={ts.cls}>{ts.sample}</span>
              <span className={styles.typeRole}>{ts.meta}</span>
            </li>
          ))}
        </ul>

        {/* ---- Components ---- */}
        <h3 className={styles.sub}>Components</h3>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Buttons</p>
          <div className={t.btnRow}>
            <span className={`${t.btn} ${t.btnPrimary}`}>
              <Icon path={ICON.search} />
              Run query
            </span>
            <span className={`${t.btn} ${t.btnSecondary}`}>
              <Icon path={ICON.floppy} />
              Save view
            </span>
            <span className={t.btnText}>Clear selections</span>
            <span className={t.split}>
              <span className={t.splitMain}>
                <Icon path={ICON.floppy} />
                Save new
              </span>
              <span className={t.splitCaret}>
                <Icon path={ICON.caret} size={12} />
              </span>
            </span>
            <span className={t.statusTrigger}>
              <Icon path={ICON.eye} />
              Needs review
              <span className={t.caretGap}>
                <Icon path={ICON.caret} size={12} />
              </span>
            </span>
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Severity tags</p>
          <div className={t.tagRow}>
            {SEVERITY.map((s) => (
              <span
                key={s.label}
                className={t.tag}
                style={{ background: s.bg, color: s.fg }}
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Source tags</p>
          <div className={t.tagRow}>
            {SOURCE_TAGS.map((s) => (
              <span
                key={s.label}
                className={t.tag}
                style={{ background: s.bg, color: s.fg }}
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Query-builder chips</p>
          <div className={t.chipRow}>
            <QChip op="with" label="Okta" color="#1C49EA" />
            <QChip op="not" label="10.0.0.1" color="#1C49EA" />
            <QChip op="with" label="AWS" color="#007A1D" />
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Form inputs</p>
          <div className={t.fieldRow}>
            <div className={t.field}>
              <span className={t.fieldLabel}>Actor</span>
              <span className={t.input}>
                <span className={t.inputPlaceholder}>Search actors…</span>
                <span className={t.inputSearchIcon}>
                  <Icon path={ICON.search} size={14} />
                </span>
              </span>
            </div>
            <div className={t.field}>
              <span className={t.fieldLabel}>Actor · focused</span>
              <span className={`${t.input} ${t.inputFocus}`}>a.okafor</span>
            </div>
            <div className={t.field}>
              <span className={t.fieldLabel}>IP address</span>
              <span className={`${t.input} ${t.inputError}`}>
                10.0.0.
                <span className={t.inputSearchIcon}>
                  <Icon path={ICON.circleExclaim} size={14} />
                </span>
              </span>
              <span className={t.errMsg}>Enter a complete IPv4 address.</span>
            </div>
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Investigation table</p>
          <div className={t.tableWrap}>
            <table className={t.table}>
              <thead>
                <tr>
                  <th aria-label="Select" />
                  <th>Actor</th>
                  <th>Data source</th>
                  <th>Action</th>
                  <th>Severity</th>
                  <th>Time (UTC)</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.actor}>
                    <td>
                      <span className={t.checkbox} aria-hidden="true" />
                    </td>
                    <td className={t.cellActor}>{r.actor}</td>
                    <td>
                      <span
                        className={t.tag}
                        style={{ background: r.source.bg, color: r.source.fg }}
                      >
                        {r.source.label}
                      </span>
                    </td>
                    <td>{r.action}</td>
                    <td>
                      <span
                        className={t.tag}
                        style={{
                          background: r.severity.bg,
                          color: r.severity.fg,
                        }}
                      >
                        {r.severity.label}
                      </span>
                    </td>
                    <td className={t.cellTime}>{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ---- Live heat map ---- */}
        <div className={styles.compBlock}>
          <p className={styles.compLabel}>The heat map</p>
          <p className={t.scaleNote}>
            The product&rsquo;s signature. A dot encodes volume on two channels
            at once, size and colour, so one dot reads against the next even for
            users with colour-vision deficiency. The range stays deliberately
            narrow: enough steps to tell a low dot from one about to jump a size,
            not so many that two steps become indistinguishable.
          </p>
          <ul className={t.heatScale} role="list">
            {HEAT_STEPS.map((s) => (
              <li key={s.label} className={t.heatStep}>
                <span
                  className={t.heatDot}
                  style={{ width: s.size, height: s.size, background: s.hex }}
                  aria-hidden="true"
                />
                <span className={t.heatMeta}>
                  <span className={t.heatLabel}>{s.label}</span>
                  <span className={t.heatHex}>{s.hex}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className={t.heatmap}>
            <div
              className={t.heatGrid}
              style={{
                gridTemplateColumns: `auto repeat(${HEAT_MATRIX[0].length}, 24px)`,
              }}
              role="img"
              aria-label="Investigation heat map: five actors across fourteen time buckets, with a service CI runner escalating to the highest level at the end of the window."
            >
              {HEAT_ACTORS.map((actor, ri) => (
                <Fragment key={actor}>
                  <div className={t.heatRowLabel}>{actor}</div>
                  {HEAT_MATRIX[ri].map((v, ci) => {
                    const d = heatValue(v);
                    return (
                      <div key={`${actor}-${ci}`} className={t.heatCell}>
                        <span
                          className={t.heatCellDot}
                          style={{
                            width: d.size,
                            height: d.size,
                            background: d.hex,
                          }}
                        />
                      </div>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>
          <p className={t.heatCaption}>
            The same encoding at work: thousands of audit events compressed into
            one screen, scannable by actor and time. Here the CI runner climbs to
            the top of the scale at the end of the window, the shape an
            escalation makes before anyone has read a single log line.
          </p>
        </div>
      </div>
      <p className={styles.frameNote}>
        Turngate&rsquo;s system is light-theme by design, so the exhibit is shown
        on its native white canvas.
      </p>
    </section>
  );
}
