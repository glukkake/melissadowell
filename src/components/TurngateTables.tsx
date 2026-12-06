"use client";

import { useEffect, useState } from "react";
import s from "./TurngateTables.module.css";

/* ------------------------------------------------------------------ *
 * The four table types, as a visual comparison for the Turngate case
 * study. Each card pairs a representative mini-rendering with its
 * purpose and the rules that set it apart. The renderings are built to
 * the real component library: the data table carries the real control
 * bar (Search / Filters / Adjust view / Row Height / Download / Reset
 * Layout, icons + underlined labels on a #F3F2F2 pill) with a working
 * density toggle; the interactive table has two-line detections, source
 * and severity tags, a status toggle, and a working actions menu. The
 * event-type cells show +/-/i affordances on hover as interaction hints
 * (they do nothing). Turngate's system is light-theme, so the cards stay
 * on a white canvas regardless of page theme. All sample data is
 * fabricated; icons are Font Awesome paths inlined (no icon CDN).
 * ------------------------------------------------------------------ */

/* ---- Inlined icons (FA solid, viewBox 0 0 640 640) ---- */
const ICON = {
  search:
    "M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z",
  filter:
    "M96 128C83.1 128 71.4 135.8 66.4 147.8C61.4 159.8 64.2 173.5 73.4 182.6L256 365.3L256 480C256 488.5 259.4 496.6 265.4 502.6L329.4 566.6C338.6 575.8 352.3 578.5 364.3 573.5C376.3 568.5 384 556.9 384 544L384 365.3L566.6 182.7C575.8 173.5 578.5 159.8 573.5 147.8C568.5 135.8 556.9 128 544 128L96 128z",
  rows:
    "M96 160C96 124.7 124.7 96 160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160zM224 160L224 288L480 288L480 160L224 160zM480 352L224 352L224 480L480 480L480 352z",
  sliders:
    "M96 128C78.3 128 64 142.3 64 160C64 177.7 78.3 192 96 192L182.7 192C195 220.3 223.2 240 256 240C288.8 240 317 220.3 329.3 192L544 192C561.7 192 576 177.7 576 160C576 142.3 561.7 128 544 128L329.3 128C317 99.7 288.8 80 256 80C223.2 80 195 99.7 182.7 128L96 128zM96 288C78.3 288 64 302.3 64 320C64 337.7 78.3 352 96 352L342.7 352C355 380.3 383.2 400 416 400C448.8 400 477 380.3 489.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L489.3 288C477 259.7 448.8 240 416 240C383.2 240 355 259.7 342.7 288L96 288zM96 448C78.3 448 64 462.3 64 480C64 497.7 78.3 512 96 512L150.7 512C163 540.3 191.2 560 224 560C256.8 560 285 540.3 297.3 512L544 512C561.7 512 576 497.7 576 480C576 462.3 561.7 448 544 448L297.3 448C285 419.7 256.8 400 224 400C191.2 400 163 419.7 150.7 448L96 448z",
  download:
    "M352 96C352 78.3 337.7 64 320 64C302.3 64 288 78.3 288 96L288 306.7L246.6 265.3C234.1 252.8 213.8 252.8 201.3 265.3C188.8 277.8 188.8 298.1 201.3 310.6L297.3 406.6C309.8 419.1 330.1 419.1 342.6 406.6L438.6 310.6C451.1 298.1 451.1 277.8 438.6 265.3C426.1 252.8 405.8 252.8 393.3 265.3L352 306.7L352 96zM160 384C124.7 384 96 412.7 96 448L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 448C544 412.7 515.3 384 480 384L433.1 384L376.5 440.6C345.3 471.8 294.6 471.8 263.4 440.6L206.9 384L160 384zM464 440C477.3 440 488 450.7 488 464C488 477.3 477.3 488 464 488C450.7 488 440 477.3 440 464C440 450.7 450.7 440 464 440z",
  caretUp:
    "M300.3 199.2C312.9 188.9 331.4 189.7 343.1 201.4L471.1 329.4C480.3 338.6 483 352.3 478 364.3C473 376.3 461.4 384 448.5 384L192.5 384C179.6 384 167.9 376.2 162.9 364.2C157.9 352.2 160.7 338.5 169.9 329.4L297.9 201.4L300.3 199.2z",
  caretDown:
    "M300.3 440.8C312.9 451 331.4 450.3 343.1 438.6L471.1 310.6C480.3 301.4 483 287.7 478 275.7C473 263.7 461.4 256 448.5 256L192.5 256C179.6 256 167.9 263.8 162.9 275.8C157.9 287.8 160.7 301.5 169.9 310.6L297.9 438.6L300.3 440.8z",
  rotateLeft:
    "M320 128C263.2 128 212.1 152.7 176.9 192L224 192C241.7 192 256 206.3 256 224C256 241.7 241.7 256 224 256L96 256C78.3 256 64 241.7 64 224L64 96C64 78.3 78.3 64 96 64C113.7 64 128 78.3 128 96L128 150.7C174.9 97.6 243.5 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C233 576 156.1 532.6 109.9 466.3C99.8 451.8 103.3 431.9 117.8 421.7C132.3 411.5 152.2 415.1 162.4 429.6C197.2 479.4 254.8 511.9 320 511.9C426 511.9 512 425.9 512 319.9C512 213.9 426 128 320 128z",
  kebab:
    "M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z",
  envelope:
    "M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z",
  plus:
    "M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z",
  minus:
    "M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z",
  info:
    "M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM288 224C288 206.3 302.3 192 320 192C337.7 192 352 206.3 352 224C352 241.7 337.7 256 320 256C302.3 256 288 241.7 288 224zM280 288L328 288C341.3 288 352 298.7 352 312L352 400L360 400C373.3 400 384 410.7 384 424C384 437.3 373.3 448 360 448L280 448C266.7 448 256 437.3 256 424C256 410.7 266.7 400 280 400L304 400L304 336L280 336C266.7 336 256 325.3 256 312C256 298.7 266.7 288 280 288z",
  eye:
    "M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z",
  edit:
    "M535.6 85.7C513.7 63.8 478.3 63.8 456.4 85.7L432 110.1L529.9 208L554.3 183.6C576.2 161.7 576.2 126.3 554.3 104.4L535.6 85.7zM236.4 305.7C230.3 311.8 225.6 319.3 222.9 327.6L193.3 416.4C190.4 425 192.7 434.5 199.1 441C205.5 447.5 215 449.7 223.7 446.8L312.5 417.2C320.7 414.5 328.2 409.8 334.4 403.7L496 241.9L398.1 144L236.4 305.7zM160 128C107 128 64 171 64 224L64 480C64 533 107 576 160 576L416 576C469 576 512 533 512 480L512 384C512 366.3 497.7 352 480 352C462.3 352 448 366.3 448 384L448 480C448 497.7 433.7 512 416 512L160 512C142.3 512 128 497.7 128 480L128 224C128 206.3 142.3 192 160 192L256 192C273.7 192 288 177.7 288 160C288 142.3 273.7 128 256 128L160 128z",
  copy:
    "M288 64C252.7 64 224 92.7 224 128L224 384C224 419.3 252.7 448 288 448L480 448C515.3 448 544 419.3 544 384L544 183.4C544 166 536.9 149.3 524.3 137.2L466.6 81.8C454.7 70.4 438.8 64 422.3 64L288 64zM160 192C124.7 192 96 220.7 96 256L96 512C96 547.3 124.7 576 160 576L352 576C387.3 576 416 547.3 416 512L416 496L352 496L352 512L160 512L160 256L176 256L176 192L160 192z",
  clipboard:
    "M448 96L439.4 96C428.4 76.9 407.7 64 384 64L256 64C232.3 64 211.6 76.9 200.6 96L192 96C156.7 96 128 124.7 128 160L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 160C512 124.7 483.3 96 448 96zM264 176C250.7 176 240 165.3 240 152C240 138.7 250.7 128 264 128L376 128C389.3 128 400 138.7 400 152C400 165.3 389.3 176 376 176L264 176z",
} as const;

function Icon({
  d,
  size = 16,
  className,
}: {
  d: string;
  size?: number;
  className?: string;
}) {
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

/* ---- Source brand marks, inlined (no icon CDN). GitHub / Google / Okta are
   the single-path Simple Icons marks (24x24); AWS is the Font Awesome brand
   logotype (640x512). Each is drawn in a contrast-safe brand colour that reads
   on white, the zebra grey, and the orange pinned row alike. ---- */
const BRAND: Record<string, { d: string; vb: string; color: string }> = {
  AWS: {
    vb: "0 0 640 512",
    color: "#232F3E",
    d: "M180.41 203.01c-.72 22.65 10.6 32.68 10.88 39.05a8.164 8.164 0 0 1-4.1 6.27l-12.8 8.96a10.66 10.66 0 0 1-5.63 1.92c-.43-.02-8.19 1.83-20.48-25.61a78.608 78.608 0 0 1-62.61 29.45c-16.28.89-60.4-9.24-58.13-56.21-1.59-38.28 34.06-62.06 70.93-60.05 7.1.02 21.6.37 46.99 6.27v-15.62c2.69-26.46-14.7-46.99-44.81-43.91-2.4.01-19.4-.5-45.84 10.11-7.36 3.38-8.3 2.82-10.75 2.82-7.41 0-4.36-21.48-2.94-24.2 5.21-6.4 35.86-18.35 65.94-18.18a76.857 76.857 0 0 1 55.69 17.28 70.285 70.285 0 0 1 17.67 52.36l-.01 69.29zM93.99 235.4c32.43-.47 46.16-19.97 49.29-30.47 2.46-10.05 2.05-16.41 2.05-27.4-9.67-2.32-23.59-4.85-39.56-4.87-15.15-1.14-42.82 5.63-41.74 32.26-1.24 16.79 11.12 31.4 29.96 30.48zm170.92 23.05c-7.86.72-11.52-4.86-12.68-10.37l-49.8-164.65c-.97-2.78-1.61-5.65-1.92-8.58a4.61 4.61 0 0 1 3.86-5.25c.24-.04-2.13 0 22.25 0 8.78-.88 11.64 6.03 12.55 10.37l35.72 140.83 33.16-140.83c.53-3.22 2.94-11.07 12.8-10.24h17.16c2.17-.18 11.11-.5 12.68 10.37l33.42 142.63L420.98 80.1c.48-2.18 2.72-11.37 12.68-10.37h19.72c.85-.13 6.15-.81 5.25 8.58-.43 1.85 3.41-10.66-52.75 169.9-1.15 5.51-4.82 11.09-12.68 10.37h-18.69c-10.94 1.15-12.51-9.66-12.68-10.75L328.67 110.7l-32.78 136.99c-.16 1.09-1.73 11.9-12.68 10.75h-18.3zm273.48 5.63c-5.88.01-33.92-.3-57.36-12.29a12.802 12.802 0 0 1-7.81-11.91v-10.75c0-8.45 6.2-6.9 8.83-5.89 10.04 4.06 16.48 7.14 28.81 9.6 36.65 7.53 52.77-2.3 56.72-4.48 13.15-7.81 14.19-25.68 5.25-34.95-10.48-8.79-15.48-9.12-53.13-21-4.64-1.29-43.7-13.61-43.79-52.36-.61-28.24 25.05-56.18 69.52-55.95 12.67-.01 46.43 4.13 55.57 15.62 1.35 2.09 2.02 4.55 1.92 7.04v10.11c0 4.44-1.62 6.66-4.87 6.66-7.71-.86-21.39-11.17-49.16-10.75-6.89-.36-39.89.91-38.41 24.97-.43 18.96 26.61 26.07 29.7 26.89 36.46 10.97 48.65 12.79 63.12 29.58 17.14 22.25 7.9 48.3 4.35 55.44-19.08 37.49-68.42 34.44-69.26 34.42zm40.2 104.86c-70.03 51.72-171.69 79.25-258.49 79.25A469.127 469.127 0 0 1 2.83 327.46c-6.53-5.89-.77-13.96 7.17-9.47a637.37 637.37 0 0 0 316.88 84.12 630.22 630.22 0 0 0 241.59-49.55c11.78-5 21.77 7.8 10.12 16.38zm29.19-33.29c-8.96-11.52-59.28-5.38-81.81-2.69-6.79.77-7.94-5.12-1.79-9.47 40.07-28.17 105.88-20.1 113.44-10.63 7.55 9.47-2.05 75.41-39.56 106.91-5.76 4.87-11.27 2.3-8.71-4.1 8.44-21.25 27.39-68.49 18.43-80.02z",
  },
  Okta: {
    vb: "0 0 24 24",
    color: "#007DC1",
    d: "M12 0C5.389 0 0 5.35 0 12s5.35 12 12 12 12-5.35 12-12S18.611 0 12 0zm0 18c-3.325 0-6-2.675-6-6s2.675-6 6-6 6 2.675 6 6-2.675 6-6 6z",
  },
  GitHub: {
    vb: "0 0 24 24",
    color: "#181717",
    d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  "Google Workspace": {
    vb: "0 0 24 24",
    color: "#4285F4",
    d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
  },
};

function BrandMark({ source }: { source: string }) {
  const b = BRAND[source];
  if (!b) return null;
  return (
    <span className={s.srcIcon}>
      <svg viewBox={b.vb} height={14} fill={b.color} aria-hidden="true" focusable="false">
        <path d={b.d} />
      </svg>
    </span>
  );
}

/* Controller line-icons, exact SVGs exported from the real Table Menu
   (Search / Filter / Rows), each at its native viewBox. #222E46 fill. */
function CtrlSearch() {
  return (
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.11762 1.42557C13.1427 1.42574 16.3959 4.71373 16.3959 8.75662C16.3958 10.2342 15.9584 11.6094 15.2104 12.7615L18.4936 16.0447C19.07 16.6214 19.0702 17.557 18.4936 18.1336C17.917 18.7098 16.9823 18.7098 16.4057 18.1336L13.1381 14.866C11.9867 15.6363 10.6053 16.0866 9.11762 16.0867C5.09253 16.0867 1.83955 12.7994 1.8393 8.75662C1.83935 4.71363 5.09241 1.42557 9.11762 1.42557ZM9.11762 2.90213C5.91903 2.90213 3.31592 5.51806 3.31586 8.75662C3.31611 11.995 5.91915 14.6101 9.11762 14.6101C12.3159 14.61 14.9191 11.9949 14.9194 8.75662C14.9193 5.51816 12.3161 2.9023 9.11762 2.90213Z"
        fill="currentColor"
      />
    </svg>
  );
}
function CtrlFilter() {
  return (
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M11.2975 13.297C10.6569 14.1778 9.34352 14.1778 8.70291 13.297L1.81749 3.82951C1.43194 3.29937 1.81063 2.55569 2.46615 2.55569L17.5343 2.55569C18.1898 2.55569 18.5685 3.29937 18.183 3.82951L11.2975 13.297Z"
        fill="currentColor"
      />
      <path
        d="M12.2775 10.449C12.2775 10.282 12.1422 10.1467 11.9752 10.1467H8.02527C7.8583 10.1467 7.72294 10.282 7.72294 10.449V16.6942C7.72294 16.8145 7.79425 16.9233 7.90453 16.9714L11.8544 18.692C12.0541 18.779 12.2775 18.6326 12.2775 18.4148V10.449Z"
        fill="currentColor"
      />
    </svg>
  );
}
// The Row Height glyph reflects the current density: tighter rows read as more,
// thinner bars (small → 4), taller rows as fewer, thicker bars (large → 2).
function CtrlRows({ density }: { density: "small" | "medium" | "large" }) {
  const n = density === "small" ? 4 : density === "large" ? 2 : 3;
  const top = 2;
  const span = 16; // 2 → 18
  const barH = n === 2 ? 6 : n === 3 ? 3.5 : 2.5;
  const gap = (span - n * barH) / (n - 1);
  return (
    <svg width={24} height={20} viewBox="0 0 24 20" fill="none" aria-hidden="true" focusable="false">
      {Array.from({ length: n }, (_, i) => (
        <rect
          key={i}
          x={2}
          y={top + i * (barH + gap)}
          width={20}
          height={barH}
          rx={1}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

/* ---- Tag palettes (real library tokens) ---- */
type TagStyle = { bg: string; fg: string };
const SEV: Record<string, TagStyle> = {
  critical: { bg: "#FBE1D6", fg: "#DC3602" },
  high: { bg: "#FCE9D7", fg: "#AA611E" },
  med: { bg: "#FBF3D1", fg: "#B0890B" },
  low: { bg: "#E8EDFD", fg: "#003FC0" },
};
const SRC: Record<string, TagStyle> = {
  blue: { bg: "#E8EDFD", fg: "#1C49EA" },
  purple: { bg: "#E7E7F4", fg: "#4A4C8C" },
};

function Tag({ style, children }: { style: TagStyle; children: React.ReactNode }) {
  return (
    <span className={s.tag} style={{ background: style.bg, color: style.fg }}>
      {children}
    </span>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`${s.toggle}${on ? ` ${s.toggleOn}` : ""}`}
      role="img"
      aria-label={on ? "On" : "Off"}
    >
      <span className={s.knob} />
    </span>
  );
}

/* ---- 01 Widget: read-only, now with a two-line date/timestamp column ---- */
function WidgetMini() {
  const rows = [
    { src: "Okta", events: "1,204", seen: "2m ago", date: "12/05/2026", time: "14:02:18 UTC" },
    { src: "Google Workspace", events: "980", seen: "5m ago", date: "12/05/2026", time: "13:59:04 UTC" },
    { src: "AWS", events: "412", seen: "11m ago", date: "12/05/2026", time: "13:53:41 UTC" },
    { src: "GitHub", events: "86", seen: "22m ago", date: "12/05/2026", time: "13:42:10 UTC" },
  ];
  return (
    <div className={s.frameSm}>
      <table className={`${s.mt} ${s.mtWidget}`}>
        <thead>
          <tr>
            <th>Source</th>
            <th>Events</th>
            <th>Last seen</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.src}>
              <td>{r.src}</td>
              <td>{r.events}</td>
              <td>{r.seen}</td>
              <td>
                <span className={s.stack}>
                  <span className={s.stackTop}>{r.date}</span>
                  <span className={s.stackSub}>{r.time}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---- 02 Data: real controller + interactive density, flag location,
   first action column, event-type hover hints ---- */
// Real density ladder: Small 24px/10px · Medium 32px/12px (default) · Large 56px/14px
const DENSITIES = ["small", "medium", "large"] as const;
type Density = (typeof DENSITIES)[number];

function CtrlItem({
  icon,
  label,
  as = "span",
  onClick,
  title,
}: {
  icon: React.ReactNode;
  label: string;
  as?: "span" | "button";
  onClick?: () => void;
  title?: string;
}) {
  const inner = (
    <>
      <span className={s.ctrlIcon}>{icon}</span>
      <span className={s.ctrlLabel}>{label}</span>
    </>
  );
  if (as === "button") {
    return (
      <button type="button" className={s.ctrlItem} onClick={onClick} title={title}>
        {inner}
      </button>
    );
  }
  return <span className={s.ctrlItem}>{inner}</span>;
}

function DataMini() {
  const [density, setDensity] = useState<Density>("medium");
  const cycle = () =>
    setDensity((d) => DENSITIES[(DENSITIES.indexOf(d) + 1) % DENSITIES.length]);

  const rows = [
    {
      actor: "George Washington",
      source: "AWS",
      event: "sts.assume_role",
      sev: "critical" as const,
      sevLabel: "Critical",
      flag: "🇺🇸",
      loc: "Virginia",
      pinned: true,
    },
    {
      actor: "John Adams",
      source: "Okta",
      event: "user.mfa.factor.reset",
      sev: "high" as const,
      sevLabel: "High",
      flag: "🇩🇪",
      loc: "Frankfurt",
    },
    {
      actor: "Thomas Jefferson",
      source: "GitHub",
      event: "repo.change_visibility",
      sev: "med" as const,
      sevLabel: "Med",
      flag: "🇸🇬",
      loc: "Singapore",
    },
    {
      actor: "James Madison",
      source: "Google Workspace",
      event: "drive.access.external_share",
      sev: "low" as const,
      sevLabel: "Low",
      flag: "🇬🇧",
      loc: "London",
    },
  ];

  return (
    <div>
      <div className={s.controllerWrap}>
        <div className={s.controller}>
          <CtrlItem icon={<CtrlSearch />} label="Search" />
          <CtrlItem icon={<CtrlFilter />} label="Filters" />
          <CtrlItem
            icon={
              <span className={s.ctrlStack}>
                <Icon d={ICON.sliders} size={16} />
                <Icon d={ICON.caretUp} size={13} className={s.ctrlCaret} />
              </span>
            }
            label="Adjust view"
          />
          <CtrlItem
            icon={<CtrlRows density={density} />}
            label="Row Height"
            as="button"
            onClick={cycle}
            title="Cycle row density (small / medium / large)"
          />
          <CtrlItem
            icon={
              <span className={s.ctrlStack}>
                <Icon d={ICON.download} size={16} />
                <Icon d={ICON.caretDown} size={13} className={s.ctrlCaret} />
              </span>
            }
            label="Download"
          />
          <CtrlItem icon={<Icon d={ICON.rotateLeft} size={16} />} label="Reset Layout" />
        </div>
      </div>

      <div className={`${s.frameSm} ${s.scrollX}`}>
        <table className={`${s.mt} ${s.mtData} ${s[density]}`}>
          <thead>
            <tr>
              <th className={s.actionsHead}>Logs</th>
              <th>Actor</th>
              <th>Source</th>
              <th>Event type</th>
              <th>Severity</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.actor} className={r.pinned ? s.pinned : undefined}>
                <td className={s.rowActions}>
                  <Icon d={ICON.eye} size={14} className={s.rowActionIcon} />
                  <Icon d={ICON.clipboard} size={14} className={s.rowActionIcon} />
                </td>
                <td className={s.strong}>{r.actor}</td>
                <td>
                  <span className={s.srcCell}>
                    <BrandMark source={r.source} />
                    {r.source}
                  </span>
                </td>
                <td>
                  <span className={s.eventCell}>
                    <span className={s.eventType}>{r.event}</span>
                    <span className={s.eventHints} aria-hidden="true">
                      <Icon d={ICON.plus} size={11} />
                      <Icon d={ICON.minus} size={11} />
                      <Icon d={ICON.info} size={11} />
                    </span>
                  </span>
                </td>
                <td>
                  <Tag style={SEV[r.sev]}>{r.sevLabel}</Tag>
                </td>
                <td>
                  <span className={s.loc}>
                    <span className={s.flag}>{r.flag}</span>
                    {r.loc}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={s.pager}>
        <span className={s.pagerGhost}>‹</span>
        <span className={s.pageOn}>1</span>
        <span>2</span>
        <span>3</span>
        <span className={s.pagerGhost}>…</span>
        <span>›</span>
      </div>
    </div>
  );
}

/* ---- 03 Interactive: two-line detections, tags, status toggle, menu ---- */
type DetRow = {
  name: string;
  desc: string;
  src: string;
  srcColor: keyof typeof SRC;
  sev: keyof typeof SEV;
  sevLabel: string;
  active: boolean;
};

function InteractiveMini() {
  // Menus are closed by default; a click anywhere outside a menu dismisses it.
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onDown = (e: Event) => {
      const t = e.target as HTMLElement;
      if (!t.closest(`.${s.kebabWrap}`)) setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);
  const rows: DetRow[] = [
    {
      name: "MFA Disabled for Admin Account",
      desc: "Alerts when MFA is disabled for admin accounts",
      src: "AWS Threat Detection",
      srcColor: "blue",
      sev: "critical",
      sevLabel: "Critical",
      active: true,
    },
    {
      name: "Anomalous File Access Burst",
      desc: "Sudden spike in file access across repositories",
      src: "Insider Threat Intelligence",
      srcColor: "purple",
      sev: "low",
      sevLabel: "Low",
      active: true,
    },
    {
      name: "Unauthorized IAM Policy Change",
      desc: "Detects unauthorized IAM policy modifications",
      src: "AWS Threat Detection",
      srcColor: "blue",
      sev: "med",
      sevLabel: "Med",
      active: false,
    },
  ];
  return (
    <div className={`${s.frameSm} ${s.scrollX}`}>
      <table className={`${s.mt} ${s.mtInteractive}`}>
        <thead>
          <tr>
            <th>Detection</th>
            <th>Source</th>
            <th>Severity</th>
            <th>Status</th>
            <th className={s.actionsHead}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.name}>
              <td>
                <span className={s.stack}>
                  <span className={s.detName}>{r.name}</span>
                  <span className={s.detDesc}>{r.desc}</span>
                </span>
              </td>
              <td>
                <Tag style={SRC[r.srcColor]}>{r.src}</Tag>
              </td>
              <td>
                <Tag style={SEV[r.sev]}>{r.sevLabel}</Tag>
              </td>
              <td>
                <span className={s.statusCell}>
                  <Toggle on={r.active} />
                  <span className={r.active ? s.statusOn : s.statusOff}>
                    {r.active ? "Active" : "Inactive"}
                  </span>
                </span>
              </td>
              <td className={s.actionCell}>
                <div className={s.kebabWrap}>
                  <button
                    type="button"
                    className={s.kebabBtn}
                    aria-label="Row actions"
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    <Icon d={ICON.kebab} size={16} />
                  </button>
                  {open === i && (
                    <div
                      className={`${s.menu}${i === rows.length - 1 ? ` ${s.menuUp}` : ""}`}
                      role="menu"
                    >
                      <button type="button" className={s.menuItem} role="menuitem" onClick={() => setOpen(null)}>
                        <Icon d={ICON.edit} size={13} />
                        Edit
                      </button>
                      <button type="button" className={s.menuItem} role="menuitem" onClick={() => setOpen(null)}>
                        <Icon d={ICON.copy} size={13} />
                        Duplicate
                      </button>
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---- 04 List: link-styled rows ---- */
function ListMini() {
  const items = [
    { label: "Prod AssumeRole spikes", meta: "12 results" },
    { label: "External Drive shares", meta: "8 results" },
    { label: "MFA resets this week", meta: "5 results" },
    { label: "New public repositories", meta: "3 results" },
  ];
  return (
    <div className={s.frameSm}>
      <ul className={s.list}>
        {items.map((it) => (
          <li key={it.label} className={s.listRow}>
            <span className={s.listLabel}>{it.label}</span>
            <span className={s.listMeta}>{it.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---- Cards ---- */
type TableType = {
  n: string;
  key: string;
  title: string;
  purpose: string;
  rules: string[];
  used: string;
  Mini: () => React.JSX.Element;
};

const TYPES: TableType[] = [
  {
    n: "01",
    key: "widget",
    title: "Widget table",
    purpose: "A few rows on a dashboard, read-only.",
    rules: [
      "Medium 32px rows",
      "Hover to sort, nothing else",
      "Fits on screen, never scrolls, no pagination",
    ],
    used: "Trends, alert details, AI analytics",
    Mini: WidgetMini,
  },
  {
    n: "02",
    key: "data",
    title: "Data table",
    purpose: "Large grids you investigate, filter, and page through.",
    rules: [
      "User-adjustable row density",
      "Always-on controller, pagination with an overflow warning",
      "Zebra striping; pinned rows flagged in orange",
    ],
    used: "The heat map",
    Mini: DataMini,
  },
  {
    n: "03",
    key: "interactive",
    title: "Interactive table",
    purpose: "Moderate grids you edit in place.",
    rules: [
      "Fixed tall rows for toggles, tags, and controls",
      "In-line editing and a per-row actions menu",
      "No show/hide or column pinning",
    ],
    used: "Detections, alerts, user management",
    Mini: InteractiveMini,
  },
  {
    n: "04",
    key: "list",
    title: "List table",
    purpose: "Lists and grids of links dressed as a table.",
    rules: [
      "Not a real table: link-styled rows",
      "Hover backgrounds, no zebra, bottom borders",
      "No controls, vertical scroll only",
    ],
    used: "Query Builder, saved queries",
    Mini: ListMini,
  },
];

export function TurngateTables() {
  return (
    <section className={s.wrap} aria-label="The four table types">
      {TYPES.map(({ n, key, title, purpose, rules, used, Mini }) => (
        <article key={key} className={s.card}>
          <div className={s.sample}>
            <Mini />
          </div>
          <div className={s.spec}>
            <div className={s.specLead}>
              <p className={s.kicker}>
                <span className={s.num}>{n}</span> {title}
              </p>
              <p className={s.purpose}>{purpose}</p>
              <p className={s.used}>
                <span className={s.usedLabel}>Used in</span> {used}
              </p>
            </div>
            <ul className={s.rules}>
              {rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
