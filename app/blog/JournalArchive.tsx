"use client";

import { useState } from "react";
import { ArticleCard, type ArticleCardProps } from "../../src/features/editorial/ArticleCard";
import styles from "./journal.module.css";

const filters: { id: string; label: string; categories: ArticleCardProps["category"][] }[] = [
  { id: "all-topics", label: "All topics", categories: [] },
  { id: "data-entry", label: "Career Development", categories: ["Data entry"] },
  { id: "comparisons", label: "Keyboard Technology", categories: ["Comparisons"] },
  { id: "fun", label: "Entertainment", categories: ["Fun"] },
  { id: "guides", label: "Typing Technique", categories: ["Guides"] },
  { id: "language-stories", label: "Living Languages", categories: ["Language revival", "Language practice"] },
];

export function JournalArchive({ articles }: { articles: ArticleCardProps[] }) {
  const [active, setActive] = useState(filters[0].label);
  const categories = filters.find(filter => filter.label === active)!.categories;
  const visible = categories.length ? articles.filter(article => categories.includes(article.category)) : articles;

  return <>
    <fieldset className={styles.filters} aria-label="Article topics">
      <legend>Filter by topic</legend>
      {filters.map(({ id, label }) => (
        <label key={id} id={id}>
          <input type="radio" name="journal-topic" value={label} checked={active === label}
            onChange={() => setActive(label)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
    <p className={styles.count} role="status">{visible.length} {visible.length === 1 ? "article" : "articles"}</p>
    <div className="article-card-grid">
      {visible.map(article => <ArticleCard key={article.href} {...article} heading="h3" />)}
    </div>
  </>;
}
