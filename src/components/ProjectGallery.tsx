import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/projects";
import styles from "./ProjectGallery.module.css";

// Static by design — the only load motion on the site is the hero.
export function ProjectGallery() {
  return (
    <ul className={styles.grid}>
      {projects.map((project) => (
        <li key={project.slug} className={styles.item}>
          <Link
            href={`/projects/${project.slug}`}
            className={styles.card}
            aria-label={`${project.name} — ${project.company} case study`}
          >
            {project.thumb && (
              <span className={styles.thumb}>
                <Image
                  src={project.thumb}
                  alt=""
                  fill
                  className={styles.img}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  style={
                    project.thumbPos
                      ? { objectPosition: project.thumbPos }
                      : undefined
                  }
                />
              </span>
            )}
            <div className={styles.body}>
              <div className={styles.cardTop}>
                <span className={styles.company}>{project.company}</span>
                <span className={styles.years}>{project.years}</span>
              </div>
              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.summary}>{project.summary}</p>
              <div className={styles.meta}>
                <span className={styles.role}>{project.role}</span>
                <span className={styles.cta} aria-hidden="true">
                  View case study →
                </span>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
