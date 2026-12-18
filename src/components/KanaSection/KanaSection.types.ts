import type { IKanaGroups } from "../../utils/const";

export interface IKanaSectionProps {
  title: string;
  items: IKanaGroups["basic"];
  columns?: number;
}
