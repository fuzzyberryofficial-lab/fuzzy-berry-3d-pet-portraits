import Link from "@/components/site/LocalLink";
import siteStyles from "../site/site.module.css";
import styles from "./Ratgeber.module.css";
import RatgeberShell from "./RatgeberShell";
import type { RatgeberArticle } from "@/lib/ratgeber";

type Photo = RatgeberArticle["photos"][number];

function Figure({ p, priority }: { p: Photo; priority?: boolean }) {
  return (
    <figure className={styles.figure}>
      <img src={encodeURI(p.src)} alt={p.alt} loading={priority ? "eager" : "lazy"} />
      {p.caption && <figcaption>{p.caption}</figcaption>}
    </figure>
  );
}

export default function RatgeberArticlePage({ article }: { article: RatgeberArticle }) {
  const [first, ...rest] = article.photos;
  return (
    <RatgeberShell>
      <article className={styles.article}>
        <Link href="/de/ratgeber" className={styles.back}>
          ← Ratgeber
        </Link>
        <h1 data-nofit>{article.title}</h1>
        {article.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {first && <Figure p={first} priority />}
        {article.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.text}</p>
          </section>
        ))}
        {rest.length > 0 && (
          <div className={styles.grid}>
            {rest.map((p) => (
              <Figure key={p.src} p={p} />
            ))}
          </div>
        )}
        {article.outro?.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className={styles.links}>
          {article.links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${siteStyles.btn} ${i === 0 ? siteStyles.btnPrimary : siteStyles.btnOutline}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </article>
    </RatgeberShell>
  );
}
