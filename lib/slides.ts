import { ComponentType } from "react";

export interface SlideProps {
  onAdvance: () => void;
  onReset?: () => void;
}

export interface SlideEntry {
  id: string;
  chapter: 1 | 2 | 3 | 4;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: ComponentType<any>;
}
