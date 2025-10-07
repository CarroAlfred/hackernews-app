"use client";
import { useCallback, useState } from "react";
import Image from "next/image";
import styles from "./HackerNewsClient.module.scss";
import Link from "next/link";
import { IStory } from "@/types/stories";

import { HN_API } from "@/lib/config";
import { formatDate } from "@/utils/format-date";

export default function HackerNewsClient({ stories }: { stories: IStory[] }) {
  const [sortedStories, setSortedStories] = useState(
    () => [...stories].sort((a, b) => a.score - b.score) // default ascending
  );

  const [sortField, setSortField] = useState<"score" | "karma">("score");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const handleSort = useCallback(
    (field: "score" | "karma") => {
      // if same field, toggle asc/desc
      const newOrder =
        field === sortField && sortOrder === "asc" ? "desc" : "asc";

      setSortField(field);
      setSortOrder(newOrder);

      const sorted = [...sortedStories].sort((a, b) => {
        const diff = field === "score" ? a.score - b.score : a.karma - b.karma;
        return newOrder === "asc" ? diff : -diff;
      });

      setSortedStories(sorted);
    },
    [sortField, sortOrder, sortedStories]
  );

  return (
    <div className={styles.container}>
      <div className={styles.sortButtons}>
        <button
          onClick={() => handleSort("score")}
          className={sortField === "score" ? styles.active : ""}
        >
          Sort by Score{" "}
          {sortField === "score" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
        </button>
        <button
          onClick={() => handleSort("karma")}
          className={sortField === "karma" ? styles.active : ""}
        >
          Sort by Karma{" "}
          {sortField === "karma" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
        </button>
      </div>

      <div className={styles.grid}>
        {sortedStories.map((story) => {
          const imageUrl = `${HN_API.staticImage}/${story.id}/400/200`;

          return (
            <div key={story.id} className={styles.card}>
              <div className={styles.cardImageWrapper}>
                <Image
                  src={imageUrl}
                  alt={story.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className={styles.cardImage}
                />
              </div>

              <div className={styles.cardContent}>
                <Link href={`/details/${story.id}`} className={styles.cardTitle}>
                  {story.title}
                </Link>
                <span className={styles.score}>{story.score}</span>
                <div className={styles.info}>
                  <span className={styles.karma}>↑ ↓ {story.karma}</span>
                  <p>{formatDate(story.time)}</p>
                </div>
                <p className={styles.author}>{story.by}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
