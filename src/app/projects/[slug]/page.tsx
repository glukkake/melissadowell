import { CaseStudyNav } from "@/components/CaseStudyNav";
import { BackLink } from "@/components/BackLink";
import { OneTechStory } from "@/components/OneTechStory";
import { Prose } from "@/components/Prose";
import { Highlights, type Highlight } from "@/components/Highlights";
import { DesignSystemShowcase } from "@/components/DesignSystemShowcase";
import { ArmadilloDesignSystem } from "@/components/ArmadilloDesignSystem";
import { TurngateDesignSystem } from "@/components/TurngateDesignSystem";
import { TurngateHeatMap } from "@/components/TurngateHeatMap";
import { TurngateTables } from "@/components/TurngateTables";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { allProjects, projects } from "@/lib/projects";
import { renderMarkdownFile, contentPath } from "@/lib/markdown";
import styles from "./page.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.company}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const doc = await renderMarkdownFile(contentPath("projects", `${slug}.md`));
  const live = typeof doc?.data.live === "string" ? doc.data.live : undefined;
  const repo = typeof doc?.data.repo === "string" ? doc.data.repo : undefined;
  // A case study can override the repo link's label (default "View the repo"),
  // e.g. to point at a GitHub profile rather than a single repository.
  const repoLabel =
    typeof doc?.data.repoLabel === "string" ? doc.data.repoLabel : "View the repo";
  const status = typeof doc?.data.status === "string" ? doc.data.status : undefined;
  // Optional external-link chips from frontmatter: links: [{ label, url }]
  const links = (Array.isArray(doc?.data.links) ? doc.data.links : []).filter(
    (l): l is { label: string; url: string } =>
      !!l &&
      typeof l === "object" &&
      typeof (l as { label?: unknown }).label === "string" &&
      typeof (l as { url?: unknown }).url === "string"
  );
  // Optional at-a-glance summary boxes: highlights: [{ title, body }]
  const highlightsTitle =
    typeof doc?.data.highlightsTitle === "string"
      ? doc.data.highlightsTitle
      : undefined;
  const highlights = (
    Array.isArray(doc?.data.highlights) ? doc.data.highlights : []
  ).filter(
    (h): h is Highlight =>
      !!h &&
      typeof h === "object" &&
      typeof (h as { title?: unknown }).title === "string" &&
      typeof (h as { body?: unknown }).body === "string"
  );
  // A case study can embed live React components mid-body by placing HTML-comment
  // markers in its Markdown. <!--design-system--> drops in the design-system
  // exhibit (the `designSystem` frontmatter value picks which one); <!--tables-->
  // drops in Turngate's four-table comparison. We split the rendered HTML on any
  // known marker and interleave the components between the prose segments.
  const dsName =
    typeof doc?.data.designSystem === "string" ? doc.data.designSystem : null;
  const Exhibit =
    dsName === "armadillo"
      ? ArmadilloDesignSystem
      : dsName === "turngate"
        ? TurngateDesignSystem
        : DesignSystemShowcase;
  const EMBEDS: Record<string, React.ReactNode> = {
    "design-system": <Exhibit />,
    heatmap: dsName === "turngate" ? <TurngateHeatMap /> : null,
    tables: dsName === "turngate" ? <TurngateTables /> : null,
  };
  // split() with a capturing group keeps the marker keys, so segments alternate
  // prose / key / prose / key / prose …
  const segments = doc
    ? doc.html.split(/<!--(design-system|heatmap|tables)-->/)
    : [];
  // Opt a case study into a full-width body (text + images fill the article
  // width, matching the header and exhibit) instead of the reading column.
  const fullWidth = doc?.data.fullWidth === true;

  const inMain = projects.some((p) => p.slug === slug);
  const back = inMain
    ? { href: "/#work", label: "All work" }
    : { href: "/#other-works", label: "Other works" };

  // ONE Tech / MicroAI gets a bespoke communication-design layout instead of
  // the shared Markdown template.
  if (slug === "onetech") {
    return (
      <article className={styles.wrap}>
        <BackLink href={back.href} label={back.label} />
        <OneTechStory />
        <CaseStudyNav slug={slug} place="bottom" />
      </article>
    );
  }

  return (
    <article
      className={`${styles.wrap}${fullWidth ? ` ${styles.fullWidthBody}` : ""}`}
    >
      <BackLink href={back.href} label={back.label} />

      <header className={styles.header}>
        <p className={styles.meta}>
          {project.company} · {project.role} · {project.years}
        </p>
        <h1 className={styles.title}>{project.name}</h1>
        <p className={styles.summary}>{project.summary}</p>
        {(live || repo || links.length > 0) && (
          <p className={styles.liveRow}>
            {live && (
              <a
                className={styles.live}
                href={live}
                target="_blank"
                rel="noopener noreferrer"
              >
                View live site ↗
              </a>
            )}
            {repo && (
              <a
                className={styles.live}
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                {repoLabel} ↗
              </a>
            )}
            {links.map((l) => (
              <a
                key={l.url}
                className={styles.live}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label} ↗
              </a>
            ))}
            {status && <span className={styles.status}>{status}</span>}
          </p>
        )}
      </header>

      {highlights.length > 0 && (
        <Highlights title={highlightsTitle} items={highlights} />
      )}

      {doc ? (
        segments.length > 1 ? (
          <>
            {segments.map((seg, i) =>
              i % 2 === 0 ? (
                <Prose key={i} html={seg} />
              ) : (
                <Fragment key={i}>{EMBEDS[seg] ?? null}</Fragment>
              )
            )}
          </>
        ) : (
          <Prose html={doc.html} />
        )
      ) : (
        <div className={styles.body}>
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading">Overview</h2>
            <p className={styles.placeholder}>
              Draft — add this case study by creating{" "}
              <code>content/projects/{slug}.md</code>.
            </p>
          </section>
        </div>
      )}

      <CaseStudyNav slug={slug} place="bottom" />
    </article>
  );
}
