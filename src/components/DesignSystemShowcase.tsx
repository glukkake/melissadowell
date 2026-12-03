import styles from "./DesignSystemShowcase.module.css";

/* ------------------------------------------------------------------ *
 * A curated "exhibit" of the Songtrust design system, rebuilt from the
 * component spec as live markup using the system's real tokens. It
 * renders on its own light canvas because the Songtrust system is a
 * light-theme system — showing it on white is the authentic view, and
 * keeps its colors intact whatever theme the portfolio is in.
 *
 * All hex values were sampled from the delivered spec; the contrast
 * ratios are computed here (WCAG 2.1 relative luminance) so the numbers
 * can never drift from the colors they describe.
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
  const hi = Math.max(a, b);
  const lo = Math.min(a, b);
  return (hi + 0.05) / (lo + 0.05);
}
function aaBadge(ratio: number) {
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Large";
  return "—";
}

type Variant = { name: string; bg: string; fg: string };
type ColorGroup = { label: string; variants: Variant[] };

const COLOR_GROUPS: ColorGroup[] = [
  {
    label: "Primary",
    variants: [
      { name: "Main", bg: "#000000", fg: "#FFFFFF" },
      { name: "Light", bg: "#A4A4A4", fg: "#000000" },
      { name: "Dark", bg: "#000000", fg: "#FFFFFF" },
    ],
  },
  {
    label: "Secondary",
    variants: [
      { name: "Main", bg: "#FFD71B", fg: "#000000" },
      { name: "Light", bg: "#FFEA8D", fg: "#000000" },
      { name: "Dark", bg: "#A98F13", fg: "#FFFFFF" },
    ],
  },
  {
    label: "Error",
    variants: [
      { name: "Main", bg: "#F33125", fg: "#000000" },
      { name: "Light", bg: "#F8837D", fg: "#000000" },
      { name: "Dark", bg: "#BA3310", fg: "#FFFFFF" },
    ],
  },
  {
    label: "Warning",
    variants: [
      { name: "Main", bg: "#FFAD01", fg: "#000000" },
      { name: "Light", bg: "#FFCD99", fg: "#000000" },
      { name: "Dark", bg: "#E76D12", fg: "#FFFFFF" },
    ],
  },
  {
    label: "Info",
    variants: [
      { name: "Main", bg: "#51BCD6", fg: "#000000" },
      { name: "Light", bg: "#BAE3EF", fg: "#000000" },
      { name: "Dark", bg: "#669791", fg: "#FFFFFF" },
    ],
  },
  {
    label: "Success",
    variants: [
      { name: "Main", bg: "#7EC731", fg: "#000000" },
      { name: "Light", bg: "#B1DD84", fg: "#000000" },
      { name: "Dark", bg: "#488751", fg: "#FFFFFF" },
    ],
  },
];

const NEUTRALS: { name: string; hex: string; border?: boolean }[] = [
  { name: "Background", hex: "#FFFFFF", border: true },
  { name: "Text Primary", hex: "#000000" },
  { name: "Text Secondary", hex: "#4D4D4D" },
  { name: "Divider", hex: "#7D7D7D" },
];

const TYPE_SCALE: { sample: string; role: string; cls: string }[] = [
  { sample: "Heading 1", role: "Display · Bold", cls: styles.t1 },
  { sample: "Heading 2", role: "Section · Bold", cls: styles.t2 },
  { sample: "Heading 3", role: "Subsection · Bold", cls: styles.t3 },
  { sample: "Heading 4", role: "Card title · Regular", cls: styles.t4 },
  { sample: "Subtitle", role: "Lead · Semibold", cls: styles.tsub },
  { sample: "Body copy for paragraphs and help text.", role: "Body · Regular", cls: styles.tbody },
  { sample: "OVERLINE / LABEL", role: "Overline · Caps", cls: styles.tover },
];

const STATUS_CHIPS: { label: string; bg: string; fg: string }[] = [
  { label: "Approved", bg: "#B1DD84", fg: "#1F3D22" },
  { label: "Processing", bg: "#FFCD99", fg: "#7A3A06" },
  { label: "Sent & Pending", bg: "#BAE3EF", fg: "#1D4A58" },
  { label: "Error", bg: "#F8837D", fg: "#6B1407" },
];

const CALLOUTS: { kind: string; bg: string }[] = [
  { kind: "Primary", bg: "#FFD71B" },
  { kind: "Secondary", bg: "#9FD6E8" },
  { kind: "Tertiary", bg: "#6FB92E" },
];

export function DesignSystemShowcase() {
  return (
    <section className={styles.frame} aria-labelledby="ds-heading">
      <div className={styles.panel}>
        <header className={styles.head}>
          <p className={styles.kicker}>Design system · exhibit</p>
          <h2 id="ds-heading" className={styles.title}>
            A look inside the system
          </h2>
          <p className={styles.lead}>
            A curated slice of the library the React migration built against,
            rebuilt here from the component spec with its real tokens. Every
            colour ships with a locked foreground: black on the Main and Light
            steps, white on Dark, so contrast is a property of the token, not a
            decision left to each screen.
          </p>
        </header>

        {/* ---- Colour & contrast ---- */}
        <h3 className={styles.sub}>Colour &amp; contrast</h3>
        <p className={styles.note}>
          Each swatch lists its WCAG contrast ratio against its locked
          foreground. AA needs 4.5:1 for body text, 3:1 for large text.
        </p>
        <div className={styles.colorGroups}>
          {COLOR_GROUPS.map((group) => (
            <div key={group.label} className={styles.group}>
              <p className={styles.groupName}>{group.label}</p>
              <ul className={styles.ramp} role="list">
                {group.variants.map((v) => {
                  const ratio = contrastRatio(v.fg, v.bg);
                  return (
                    <li
                      key={v.name}
                      className={styles.swatch}
                      style={{ background: v.bg, color: v.fg }}
                    >
                      <span className={styles.swVariant}>{v.name}</span>
                      <span className={styles.swSample} aria-hidden="true">
                        Aa
                      </span>
                      <span className={styles.swMeta}>
                        <span className={styles.swHex}>{v.bg}</span>
                        <span className={styles.swRatio}>
                          {ratio.toFixed(1)}:1 · {aaBadge(ratio)}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className={styles.groupName}>Foundations</p>
        <ul className={styles.neutralRow} role="list">
          {NEUTRALS.map((n) => (
            <li key={n.name} className={styles.neutral}>
              <span
                className={`${styles.chip} ${n.border ? styles.chipBorder : ""}`}
                style={{ background: n.hex }}
                aria-hidden="true"
              />
              <span className={styles.neutralName}>{n.name}</span>
              <span className={styles.neutralHex}>{n.hex}</span>
            </li>
          ))}
        </ul>

        {/* ---- Type scale ---- */}
        <h3 className={styles.sub}>Type scale</h3>
        <ul className={styles.typeScale} role="list">
          {TYPE_SCALE.map((t) => (
            <li key={t.role} className={styles.typeRow}>
              <span className={t.cls}>{t.sample}</span>
              <span className={styles.typeRole}>{t.role}</span>
            </li>
          ))}
        </ul>

        {/* ---- Components ---- */}
        <h3 className={styles.sub}>Components</h3>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Buttons</p>
          <div className={styles.row}>
            <span className={`${styles.btn} ${styles.btnPrimary}`}>PRIMARY</span>
            <span className={`${styles.btn} ${styles.btnSecondary}`}>SECONDARY</span>
            <span className={styles.btnText}>Text button</span>
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Status chips</p>
          <div className={styles.row}>
            {STATUS_CHIPS.map((c) => (
              <span
                key={c.label}
                className={styles.statusChip}
                style={{ background: c.bg, color: c.fg }}
              >
                <span className={styles.dot} style={{ background: c.fg }} aria-hidden="true" />
                {c.label}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Form field states</p>
          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Default</span>
              <span className={styles.input}>
                <span className={styles.placeholder}>Text</span>
              </span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Focused</span>
              <span className={`${styles.input} ${styles.inputFocus}`}>Text</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Invalid</span>
              <span className={`${styles.input} ${styles.inputError}`}>
                Text
                <span className={styles.errMark} aria-hidden="true">
                  !
                </span>
              </span>
              <span className={styles.errMsg}>Error message</span>
            </div>
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Side callouts</p>
          <div className={styles.calloutRow}>
            {CALLOUTS.map((c) => (
              <div key={c.kind} className={styles.callout} style={{ background: c.bg }}>
                <p className={styles.calloutTitle}>{c.kind} callout</p>
                <div className={styles.calloutBody}>
                  Supporting copy sits in a white well so body text keeps a
                  constant background and contrast.
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>System messaging</p>
          <div className={styles.banner}>
            <span>This is an urgent message that needs the user&apos;s attention</span>
            <span className={styles.bannerBtn}>TAKE ACTION</span>
          </div>
          <div className={styles.successMsg}>This is an example of a success message.</div>
        </div>
      </div>
      <p className={styles.frameNote}>
        The Songtrust system is light-theme by design, so the exhibit is shown on
        its native white canvas.
      </p>
    </section>
  );
}
