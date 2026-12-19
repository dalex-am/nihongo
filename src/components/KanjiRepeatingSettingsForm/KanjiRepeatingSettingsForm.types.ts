import type { IKanjiGroups } from "../../utils/kanji";

export type TKanjiSettings = {
  mode: "auto" | "click";
  interval: number;
  groups: Record<keyof IKanjiGroups, boolean>;
};

export interface IKanjiRepeatingSettingsFormProps {
  onSubmit: (settings: TKanjiSettings) => void;
}

export const kanjiInitialSettings: TKanjiSettings = {
  mode: "auto",
  interval: 1500,
  groups: {
    numbers: true,
    time: true,
    people: true,
    nature: true,
    directions: true,
    places: true,
    actions: true,
    adjectives: true,
  },
};
