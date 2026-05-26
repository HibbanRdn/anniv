import type { CSSProperties } from "react";

export type MemoryLayout = "landscape" | "portrait" | "photobooth";

export type Memory = {
  id: string;
  title: string;
  image: string;
  type: MemoryLayout;
  objectFit: CSSProperties["objectFit"];
  objectPosition: CSSProperties["objectPosition"];
  shortCaption: string;
  story: string;
  dateLabel?: string;
  location?: string;
};
