import type { IKanjiItem } from "../../utils/kanji";

export interface IKanjiSectionProps {
  title: string;
  items: IKanjiItem[];
  columns: number;
}
