"use client";

import Image from "next/image";
import BackButton from "@/Components/common/BackButton";
import styles from "./page.module.scss";
import { formatDate } from "@/utils/format-date";
import { IAuthor, IStory } from "@/types/stories";

interface Props {
  story: IStory;
  imageUrl: string;
  author: IAuthor;
}

export default function StoryDetails({ story, imageUrl, author }: Props) {
  return (
    <div className={styles.wrapper}>
      <BackButton url="/" />
      <div className={styles.container}>
        <div className={styles.cardContent}>
          <div className={styles.details}>
            <span className={styles.title}>{story.title}</span>
            <div>
              <p className={styles.date}> {formatDate(story.time)}</p>
              <p> Score: {story.score}</p>
              <p> ↑ ↓ {author.karma}</p>
              <p className={styles.author}> {story.by}</p>

              {story.url && (
                <a href={story.url} target="_blank" rel="noopener noreferrer">
                  Original Story Link
                </a>
              )}
            </div>
          </div>
        </div>

        <div className={styles.imageContainer}>
          <Image
            src={imageUrl}
            alt={story.title}
            priority
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.cardImage}
          />
        </div>
      </div>
    </div>
  );
}
