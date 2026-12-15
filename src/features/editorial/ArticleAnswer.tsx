import type { ReactNode } from "react";
import styles from "./journalArticle.module.css";

export function ArticleAnswer({ question, children }: { question: string; children: ReactNode }) {
  return <section className={styles.answer} aria-labelledby="article-answer">
    <h2 id="article-answer">{question}</h2>
    <p>{children}</p>
  </section>;
}
