"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { otherWorks } from "@/lib/projects";
import styles from "./OtherWorks.module.css";

// A single-row strip of earlier + personal projects on a white tray, with
// flanking arrows and pagination dots. Several cards are visible at once, so the
// dots track how far along the scroll you are (progress) rather than mapping to
// one card each — that way the indicator moves evenly from first to last instead
// of jumping over the final cards, which can never sit at the left edge. Card
// links stay keyboard-focusable (focus scrolls them into view); arrows and dot
// clicks loop past the ends.
export function OtherWorks() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const n = otherWorks.length;

  // Active dot = scroll progress (0…1) mapped across the n dots.
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setActive(max <= 0 ? 0 : Math.round((track.scrollLeft / max) * (n - 1)));
  }, [n]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const ticking = useRef(false);
  const onScroll = () => {
    if (ticking.current) return;
    ticking.current = true;
    requestAnimationFrame(() => {
      ticking.current = false;
      measure();
    });
  };

  // Scroll so dot `i` becomes active: to its share of the scrollable width.
  const scrollToDot = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;
    const clamped = Math.min(Math.max(i, 0), n - 1);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: (clamped / (n - 1 || 1)) * max,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const go = (dir: 1 | -1) => {
    let i = active + dir;
    if (i < 0) i = n - 1; // loop to end
    if (i > n - 1) i = 0; // loop to start
    scrollToDot(i);
  };

  return (
    <div className={styles.outer}>
      <div className={styles.wrap}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(-1)}
          aria-label="Scroll to previous works"
        >
          ←
        </button>

        <ul className={styles.track} ref={trackRef} onScroll={onScroll}>
          {otherWorks.map((p) => (
            <li key={p.slug} className={styles.item}>
              <Link
                href={`/projects/${p.slug}`}
                className={styles.card}
                aria-label={`${p.name} — ${p.company} case study`}
              >
                <span className={styles.thumb}>
                  {p.thumb && (
                    <Image
                      src={p.thumb}
                      alt=""
                      fill
                      className={styles.img}
                      style={
                        p.thumbPos ? { objectPosition: p.thumbPos } : undefined
                      }
                      sizes="(max-width: 560px) 220px, 260px"
                    />
                  )}
                </span>
                <span className={styles.body}>
                  <span className={styles.name}>{p.name}</span>
                  <span className={styles.metaLine}>
                    {p.role} · {p.years}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(1)}
          aria-label="Scroll to more works"
        >
          →
        </button>
      </div>

      <div className={styles.dots}>
        {otherWorks.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
            aria-label={`Go to ${p.name}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => scrollToDot(i)}
          />
        ))}
      </div>
    </div>
  );
}
