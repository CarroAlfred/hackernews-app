import { render, screen, fireEvent } from "@testing-library/react";
import HackerNewsClient from "./HackerNewsClient";
import React from "react";
import { IStory } from "@/types/stories";

// Mock next/image to a simple <img>
jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} />
  ),
}));

// Sample stories
const mockStories: IStory[] = [
  {
    id: 1,
    type: "story",
    title: "First Story",
    score: 10,
    karma: 50,
    by: "author1",
    time: 1696500000,
  },
  {
    id: 2,
    type: "story",
    title: "Second Story",
    score: 5,
    karma: 100,
    by: "author2",
    time: 1696600000,
  },
];

describe("HackerNewsClient", () => {
  it("renders all story cards", () => {
    render(<HackerNewsClient stories={mockStories} />);

    expect(screen.getByText(/First Story/)).toBeInTheDocument();
    expect(screen.getByText(/Second Story/)).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(2);
    expect(screen.getByText(/author1/)).toBeInTheDocument();
    expect(screen.getByText(/↑ ↓ 50/)).toBeInTheDocument();
  });

  it("sorts stories by score and karma", () => {
    render(<HackerNewsClient stories={mockStories} />);

    // Initial default sort by score ascending
    const titles = screen.getAllByRole("link").map((el) => el.textContent);
    expect(titles).toEqual(["Second Story", "First Story"]);

    // Click "Sort by Score" again → toggles descending
    fireEvent.click(screen.getByText(/Sort by Score/));
    const titlesDesc = screen.getAllByRole("link").map((el) => el.textContent);
    expect(titlesDesc).toEqual(["First Story", "Second Story"]);

    // Sort by Karma ascending
    fireEvent.click(screen.getByText(/Sort by Karma/));
    const karmaAsc = screen.getAllByRole("link").map((el) => el.textContent);
    expect(karmaAsc).toEqual(["First Story", "Second Story"]);

    // Sort by Karma descending
    fireEvent.click(screen.getByText(/Sort by Karma/));
    const karmaDesc = screen.getAllByRole("link").map((el) => el.textContent);
    expect(karmaDesc).toEqual(["Second Story", "First Story"]);
  });
});
