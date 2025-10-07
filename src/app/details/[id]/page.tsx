import { HN_API } from "@/lib/config";
import StoryDetails from "./StoryDetails";

export default async function StoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const story = await fetch(`${HN_API.item}/${id}.json`).then((r) => r.json());
  const author = await fetch(`${HN_API.user}/${story.by}.json`).then((r) =>
    r.json()
  );
  const imageUrl = `${HN_API.staticImage}/${story.id}/600/300`;

  return <StoryDetails story={story} imageUrl={imageUrl} author={author} />;
}
