import { render, screen } from "@testing-library/react";
import StoryDetails from "./StoryDetails";
import { IStory } from "@/types/stories";

const mockStory: IStory = {
  id: 1,
  by: "mock-author",
  time: 13,
  type: "story",
  karma: 12,
  title: "Test Story",
  score: 42,
};
const mockAuthor = { id: "author123", karma: 19 };
const mockImage = "https://example.com/image.jpg";

describe("StoryDetails", () => {
  it("renders story details correctly", () => {
    render(
      <StoryDetails
        story={mockStory}
        author={mockAuthor}
        imageUrl={mockImage}
      />
    );

    expect(screen.getByText(/Test Story/)).toBeInTheDocument();
    expect(screen.getByText(/Score: 42/)).toBeInTheDocument();
  });
});
