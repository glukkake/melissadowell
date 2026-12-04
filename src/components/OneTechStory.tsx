import Image from "next/image";
import styles from "./OneTechStory.module.css";

// Bespoke layout for the ONE Tech / MicroAI page. Unlike the other case studies
// (which render from Markdown through the shared [slug] template), this one is a
// communication-design showcase told in rough chronological order: a consumer
// IoT app, field tooling, the self-learning security app, and finally the plant
// floor where all of it converged. Kept a server component; the only
// interactivity is the native click-to-play video (no autoplay, per the
// no-motion-on-load rule).

const BASE = "/projects/onetech";

const TABLETS = [
  {
    src: "econtract-dashboard.png",
    alt: "The field app home: large tiles for new opportunity, opportunities, new contract, contracts and customer search.",
  },
  {
    src: "econtract-offline.png",
    alt: "A Create New Contract form with an Offline, last-synced banner across the top and a structured left-hand step nav.",
  },
  {
    src: "econtract-attachments.png",
    alt: "An attachments step showing scanned paper feedback sheets attached to each lot in the digital contract.",
  },
];

const IOT = [
  {
    src: "iot-monitoring-dashboard.png",
    alt: "A dark IoT monitoring dashboard: a fleet-health summary band, a severity-ranked alert feed, a top-alerted-devices list, a world map of device locations, and alert-history and network-traffic charts.",
  },
  {
    src: "iot-monitoring-threatlog.png",
    alt: "The threat-log view of the same console: the summary band over a device alert feed, a behavior-snapshot heatmap, and per-stream time-series charts.",
  },
];

const MOBILE = [
  {
    src: "security-ring-idle.png",
    alt: "Mobile security app, Settings tab: a dark idle ring reading Press to Train AI, status AI Not Trained.",
  },
  {
    src: "security-ring-training.png",
    alt: "The same ring mid-training with a red progress arc, status AI in Training.",
  },
  {
    src: "security-ring-active-v7.png",
    alt: "The ring glowing green, status AI is Active, now monitoring the device.",
  },
  {
    src: "security-detections-v7.png",
    alt: "The Report tab: a 90% security score gauge above a list of flagged issues, each tagged as network, device or application level.",
  },
];

export function OneTechStory() {
  return (
    <div className={styles.story}>
      {/* §0 — Opening (text-only). */}
      <header className={styles.hero}>
        <p className={styles.eyebrow}>
          UX Designer · ONE Tech (now MicroAI) · 2018&ndash;2021
        </p>
        <h1 className={`${styles.title} anaglyph`}>
          Making machine data readable.
        </h1>
        <p className={styles.lede}>
          I was the sole UX designer at ONE Tech, and I was there for the whole
          arc: monitoring dashboards for whole fleets of connected devices, a
          contract tool built for the field, an edge AI that taught itself, and
          finally a plant floor where all of it came together. The products
          changed completely. The job underneath never did: take noisy,
          unfamiliar data off a thousand kinds of device and make it readable at
          a glance. Here is roughly the order it happened in.
        </p>
      </header>

      {/* At-a-glance summary in this page's sharp-edged anaglyph language:
          a panel with a cyan accent bar over a row of fully bordered boxes. */}
      <section className={styles.glance} aria-labelledby="glance-heading">
        <h2 id="glance-heading" className={styles.glanceHeading}>
          At a glance
        </h2>
        <ul className={styles.glanceGrid} role="list">
          <li className={styles.glanceCard}>
            <h3 className={styles.glanceCardTitle}>Sole UX designer</h3>
            <p className={styles.glanceCardBody}>
              Owned UX end to end at ONE Tech (now MicroAI), <strong>2018 to
              2021</strong>, across every product here.
            </p>
          </li>
          <li className={styles.glanceCard}>
            <h3 className={styles.glanceCardTitle}>One job, many machines</h3>
            <p className={styles.glanceCardBody}>
              Took noisy data off <strong>a thousand kinds of device</strong>{" "}
              and made it readable at a glance, from fleet dashboards to an
              on-device AI.
            </p>
          </li>
          <li className={styles.glanceCard}>
            <h3 className={styles.glanceCardTitle}>Built for the field</h3>
            <p className={styles.glanceCardBody}>
              Rebuilt a paper contract process into a tablet tool that{" "}
              <strong>keeps working with no signal</strong> for a major
              agriculture client.
            </p>
          </li>
          <li className={styles.glanceCard}>
            <h3 className={styles.glanceCardTitle}>Shipped and still shown</h3>
            <p className={styles.glanceCardBody}>
              Plant-floor monitoring that <strong>shipped in MicroAI</strong>{" "}
              and still appears in the company&rsquo;s product demo.
            </p>
          </li>
        </ul>
      </section>

      {/* §01 — Traditional IoT monitoring */}
      <section className={styles.section} aria-labelledby="s1">
        <p className={styles.kicker}>01</p>
        <h2 id="s1" className={styles.heading}>
          Traditional IoT monitoring
        </h2>
        <div className={styles.copy}>
          <p>
            It started with the conventional view: a monitoring console for a
            whole fleet of connected devices at once. The design problem was
            variety. A robot arm, a Raspberry Pi, and a plain network sensor had
            nothing in common except that they all reported to the same screen,
            in their own units and at their own pace.
          </p>
          <p>
            So the work was to make a thousand kinds of device read the same at a
            glance: a summary band for the health of the whole fleet, an alert
            feed ranked by severity so a chatty sensor could not bury the one
            that mattered, a map for where things were, and a health score on
            each device to drill into. Familiar parts, arranged so a glance is
            enough. Everything after this started here and got stranger.
          </p>
        </div>

        <figure className={styles.figure}>
          <div className={`${styles.showcase} ${styles.showcaseWide}`}>
            {IOT.map((s) => (
              <span
                key={s.src}
                className={styles.frame}
                style={{ aspectRatio: "1440 / 1024" }}
              >
                <Image
                  src={`${BASE}/${s.src}`}
                  alt={s.alt}
                  fill
                  className={styles.img}
                  sizes="(min-width: 760px) 520px, 100vw"
                />
              </span>
            ))}
          </div>
          <figcaption className={styles.caption}>
            Two views of one console: a fleet dashboard and a threat log. The
            same summary band carries across both, so the headline numbers stay
            put while the detail underneath changes.
          </figcaption>
        </figure>
      </section>

      {/* §02 — Tools for the field */}
      <section className={styles.section} aria-labelledby="s2">
        <p className={styles.kicker}>02</p>
        <h2 id="s2" className={styles.heading}>
          Tools for the field
        </h2>
        <div className={styles.copy}>
          <p>
            Not all of it lived on a screen in an office. For a major Australian
            agriculture client, I turned a pen-and-paper contract process into a
            tablet app built to keep working out in the field, where there is
            often no signal.
          </p>
        </div>

        <figure className={styles.figure}>
          <div className={`${styles.showcase} ${styles.showcaseTablets}`}>
            {TABLETS.map((t) => (
              <span
                key={t.src}
                className={styles.frame}
                style={{ aspectRatio: "768 / 1024" }}
              >
                <Image
                  src={`${BASE}/${t.src}`}
                  alt={t.alt}
                  fill
                  className={styles.img}
                  sizes="(min-width: 760px) 300px, 45vw"
                />
              </span>
            ))}
          </div>
          <figcaption className={styles.caption}>
            A field tool, not an office one: a clear home for the few things an
            agent actually does on site, a contract flow that keeps working with
            no connection (the banner up top is the whole point, last synced and
            still going), and paper feedback sheets absorbed straight into the
            digital contract so the physical process and the app stay in step.
          </figcaption>
        </figure>
      </section>

      {/* §03 — The security app */}
      <section className={styles.section} aria-labelledby="s3">
        <p className={styles.kicker}>03</p>
        <h2 id="s3" className={styles.heading}>
          Teaching a device to watch itself
        </h2>
        <div className={styles.copy}>
          <p>
            The pivot was MicroAI: an edge AI small enough to run directly on a
            device&rsquo;s own microcontroller. Instead of integrating with every
            piece of hardware one at a time, a customer puts the model on their
            device and it learns what normal looks like, then flags what
            isn&rsquo;t. The first place we proved it was a security app.
          </p>
          <p>
            My job was to make that legible to someone who would never see the
            model or the math. The answer was one control that changed state as
            the AI did its work.
          </p>
        </div>

        <figure className={styles.figure}>
          <div className={styles.showcase}>
            {MOBILE.map((p) => (
              <span
                key={p.src}
                className={styles.frame}
                style={{ aspectRatio: "1440 / 2350" }}
              >
                <Image
                  src={`${BASE}/${p.src}`}
                  alt={p.alt}
                  fill
                  className={styles.img}
                  sizes="(min-width: 760px) 190px, 45vw"
                />
              </span>
            ))}
          </div>
          <figcaption className={styles.caption}>
            One control and one report. The settings ring trains a baseline model
            of the device, then switches to watching it, with color carrying the
            status before you read a word: idle, training, live. The report tab
            scores what it caught and lists each issue by where it happened:
            network, device, or application. The point was never to show off the
            model. It was to let a person act on it in seconds.
          </figcaption>
        </figure>

        <div className={styles.copy}>
          <p>Once the model is live, it reacts in real time.</p>
        </div>

        <figure className={styles.figure}>
          <video
            className={styles.video}
            poster={`${BASE}/security-dashboard-attack-poster.jpg`}
            preload="none"
            playsInline
            controls
          >
            <source
              src={`${BASE}/security-dashboard-attack.webm`}
              type="video/webm"
            />
            <source
              src={`${BASE}/security-dashboard-attack.mp4`}
              type="video/mp4"
            />
          </video>
          <figcaption className={styles.caption}>
            Edge AI reacting in real time: when the device reads out of range, the
            on-device model drops the health score, shortens the predicted time to
            maintenance, and raises an alert.
          </figcaption>
        </figure>
      </section>

      {/* §04 — Pulling it all together: the factory floor */}
      <section className={styles.section} aria-labelledby="s4">
        <p className={styles.kicker}>04</p>
        <h2 id="s4" className={styles.heading}>
          Pulling it all together: the factory floor
        </h2>
        <div className={styles.copy}>
          <p>
            Everything above pointed at one place: the plant floor. The security
            app had already proved the core idea, that a device could learn its
            own normal behavior with no rules written by hand. MicroAI carried
            that onto industrial hardware. First a single robot arm running
            several different parts, each with its own baseline and its own idea
            of trouble. Then a whole floor of machines, every one carrying sensors
            and its own on-device model.
          </p>
          <p>
            This dashboard is how a supervisor holds all of it at once. I designed
            it on Plasma&rsquo;s C2M platform, composing from a constrained widget
            library and specifying custom visualizations where the standard set
            could not carry the data.
          </p>
        </div>

        <figure className={styles.figure}>
          <span className={styles.frame} style={{ aspectRatio: "2880 / 2532" }}>
            <Image
              src={`${BASE}/plant-floor-dashboard.png`}
              alt="A plant-floor station dashboard: KPI tiles, a live CAD station layout with a selected robot arm, a line-cycle timeline, an asset health table, and alarm and notification tables."
              fill
              className={styles.img}
              sizes="(min-width: 1120px) 1040px, 100vw"
            />
          </span>
          <figcaption className={styles.caption}>
            A live plant-floor station view. Every asset on the line, each
            one&rsquo;s cycle time against plan, its health, and the alarms
            stacking up, all on a single screen a floor supervisor can scan in the
            middle of a shift. Dense on purpose, and still calm enough to read
            fast.
          </figcaption>
        </figure>

        <aside className={styles.endCap}>
          <div className={styles.endCapText}>
            <p className={styles.endCapKicker}>See it running</p>
            <p className={styles.endCapBody}>
              My dashboard and monitoring work shipped in the MicroAI product and
              still turns up in the company&rsquo;s own product tutorial. The
              dashboards I designed appear around the 9:20 mark.
            </p>
          </div>
          <a
            className={styles.cta}
            href="https://www.youtube.com/watch?v=Mb70OkJlSVY"
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch the MicroAI demo ↗
          </a>
        </aside>
      </section>
    </div>
  );
}
