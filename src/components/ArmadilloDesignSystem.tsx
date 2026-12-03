import styles from "./DesignSystemShowcase.module.css";
import a from "./ArmadilloDesignSystem.module.css";

/* ------------------------------------------------------------------ *
 * Armadillo's living styleguide, rebuilt as a live exhibit. It reuses
 * the Songtrust exhibit's chrome (DesignSystemShowcase.module.css) so
 * the two case studies read as the same treatment, with Armadillo's own
 * tokens, type scale, and components.
 *
 * Hex values are the styleguide's real tokens; contrast ratios are
 * computed here (WCAG 2.1 relative luminance) so they can't drift.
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
/** The accessible text colour (whichever of black/white scores higher). */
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

type Token = { name: string; hex: string };

const BRAND: Token[] = [
  { name: "Pencil blue", hex: "#00BBE6" },
  { name: "Dark blue", hex: "#0080A3" },
  { name: "Peach", hex: "#F9968C" },
  { name: "Light peach", hex: "#FFD7CF" },
];

const NEUTRALS: Token[] = [
  { name: "Light gray", hex: "#E3E3E3" },
  { name: "Medium gray", hex: "#9E9E9E" },
  { name: "Dark gray", hex: "#595959" },
  { name: "Black", hex: "#000000" },
];

function Swatches({ items }: { items: Token[] }) {
  return (
    <ul className={a.paletteGrid} role="list">
      {items.map((t) => {
        const { fg, ratio } = bestText(t.hex);
        return (
          <li
            key={t.hex}
            className={styles.swatch}
            style={{ background: t.hex, color: fg }}
          >
            <span className={styles.swVariant}>{t.name}</span>
            <span className={styles.swSample} aria-hidden="true">
              Aa
            </span>
            <span className={styles.swMeta}>
              <span className={styles.swHex}>{t.hex}</span>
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

const TYPE_SCALE: { sample: string; meta: string; cls: string }[] = [
  { sample: "Heading 1", meta: "Outfit · 64 · Regular", cls: a.h1 },
  { sample: "Heading 2", meta: "Outfit · 56 · Semibold", cls: a.h2 },
  { sample: "Heading 3", meta: "Outfit · 48 · Regular", cls: a.h3 },
  { sample: "Heading 4", meta: "Outfit · 36 · Semibold", cls: a.h4 },
  { sample: "Heading 5", meta: "Outfit · 24 · Light", cls: a.h5 },
  {
    sample: "Body copy for paragraphs and help text.",
    meta: "Lato · 16 · Regular",
    cls: a.body,
  },
  { sample: "CAPTION / LABEL", meta: "Lato · 14 · Bold", cls: a.caption },
];

const BUTTONS: { bg: string; fg: string; label: string }[] = [
  { bg: "#00BBE6", fg: "#000000", label: "Primary" },
  { bg: "#F9968C", fg: "#000000", label: "Secondary" },
  { bg: "#9E9E9E", fg: "#000000", label: "Tertiary" },
];

export function ArmadilloDesignSystem() {
  return (
    <section className={styles.frame} aria-labelledby="ads-heading">
      <div className={styles.panel}>
        <header className={styles.head}>
          <p className={styles.kicker}>Living styleguide · exhibit</p>
          <h2 id="ads-heading" className={styles.title}>
            A look inside the system
          </h2>
          <p className={styles.lead}>
            Grown from the founder&apos;s logo into a coded, living styleguide.
            Every colour ships with an AA-compliant text pairing, the scale runs
            on two typefaces (Outfit for display, Lato for text), and the
            components carry the accessibility rules in: inputs never render
            below 16px, so mobile browsers don&apos;t zoom on focus.
          </p>
        </header>

        {/* ---- Colour & contrast ---- */}
        <h3 className={styles.sub}>Colour &amp; contrast</h3>
        <p className={styles.note}>
          Each swatch lists its WCAG contrast ratio against its text colour. AA
          needs 4.5:1 for body text, 3:1 for large text.
        </p>
        <p className={styles.groupName}>Brand</p>
        <Swatches items={BRAND} />
        <p className={`${styles.groupName} ${a.groupGap}`}>Neutrals</p>
        <Swatches items={NEUTRALS} />

        {/* ---- Type scale ---- */}
        <h3 className={styles.sub}>Type scale</h3>
        <ul className={styles.typeScale} role="list">
          {TYPE_SCALE.map((t) => (
            <li key={t.meta} className={styles.typeRow}>
              <span className={t.cls}>{t.sample}</span>
              <span className={styles.typeRole}>{t.meta}</span>
            </li>
          ))}
        </ul>

        {/* ---- Components ---- */}
        <h3 className={styles.sub}>Components</h3>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Buttons</p>
          <div className={styles.row}>
            {BUTTONS.map((b) => (
              <span
                key={b.label}
                className={styles.btn}
                style={{ background: b.bg, color: b.fg }}
              >
                {b.label}
              </span>
            ))}
            <span className={a.link}>Text button</span>
          </div>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Form inputs</p>
          <div className={a.fieldRow}>
            <div className={a.field}>
              <span className={a.fieldLabel}>Email</span>
              <span className={a.input}>
                <span className={a.placeholder}>Type your email…</span>
              </span>
            </div>
            <div className={a.field}>
              <span className={a.fieldLabel}>Email · focused</span>
              <span className={`${a.input} ${a.inputFocus}`}>
                <span className={a.placeholder}>Type your email…</span>
              </span>
            </div>
            <div className={a.field}>
              <span className={a.fieldLabel}>Disabled</span>
              <span className={`${a.input} ${a.inputDisabled}`}>
                Example placeholder
              </span>
            </div>
          </div>
          <p className={a.note}>
            Inputs render at 16px minimum, so mobile browsers don&apos;t zoom in
            on focus.
          </p>
        </div>

        <div className={styles.compBlock}>
          <p className={styles.compLabel}>Links</p>
          <div className={a.linkRow}>
            <span className={a.link}>Default link</span>
            <span className={a.linkHover}>Hover / active</span>
          </div>
        </div>
      </div>
      <p className={styles.frameNote}>
        Armadillo&apos;s system is light-theme by design, so the exhibit is shown
        on its native white canvas.
      </p>
    </section>
  );
}
