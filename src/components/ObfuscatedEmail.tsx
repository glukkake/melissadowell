"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Props = {
  /** local part, e.g. "hello" — kept separate so the full address is never a
   *  single literal in the shipped HTML/JS (light anti-scraping measure). */
  user: string;
  /** domain part, e.g. "example.com" */
  domain: string;
  className?: string;
  /** When set, each character is wrapped in a span with this class and a
   *  `--i` index custom property, so the address can be animated letter by
   *  letter (see Footer.module.css). */
  charClassName?: string;
  /** Class for the trailing ↗ affordance. */
  arrowClassName?: string;
};

// The address is only assembled into a real mailto: after the component mounts
// in the browser. The server-rendered fallback shows a human-readable, non-linked
// hint that naive email harvesters won't parse as an address.
export function ObfuscatedEmail({
  user,
  domain,
  className,
  charClassName,
  arrowClassName,
}: Props) {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    setAddress(`${user}@${domain}`);
  }, [user, domain]);

  if (!address) {
    return (
      <span className={className}>
        {user}&nbsp;[at]&nbsp;{domain}
      </span>
    );
  }

  return (
    <a className={className} href={`mailto:${address}`}>
      {charClassName
        ? [...address].map((ch, i) => (
            <span
              key={i}
              className={charClassName}
              style={{ "--i": i } as CSSProperties}
            >
              {ch}
            </span>
          ))
        : address}
      <span aria-hidden="true" className={arrowClassName}>
        {" "}
        ↗
      </span>
    </a>
  );
}
