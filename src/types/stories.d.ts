export interface IStory {
  id: number;
  by: string;
  title: string;
  url?: string;
  score: number;
  time: number;
  descendants?: number;
  type: "story" | "comment";
  text?: string;
  karma: number;
}


export interface IAuthor {
  karma: number
}