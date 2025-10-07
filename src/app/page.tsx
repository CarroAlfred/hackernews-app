import { Suspense } from "react";
import HackerNewsClient from "./HackerNewsClient";

import { HN_API } from "@/lib/config";
import ErrorBoundary from "@/Components/ErrorBoundary";

async function getStories() {
  const res = await fetch(HN_API.topStories);
  const ids = await res.json();
  const selected = ids.sort(() => 0.5 - Math.random()).slice(0, 10);

  const stories = await Promise.all(
    selected.map(async (id: number) => {
      const story = await fetch(`${HN_API.item}/${id}.json`).then((r) =>
        r.json()
      );
      const author = await fetch(`${HN_API.user}/${story.by}.json`).then((r) =>
        r.json()
      );
      return { ...story, karma: author.karma };
    })
  );

  return stories;
}
export default async function Home() {
  const stories = await getStories();

  return (
    <main>
      <ErrorBoundary>
        <Suspense fallback={<p>Loading stories...</p>}>
          <HackerNewsClient stories={stories} />
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}
