import type { IKanjiGroups, IKanjiItem } from "./kanji";
import { fisherYatesShuffle } from "./shuffle";

export class KanjiSignGetter {
  private signs: IKanjiItem[] = [];
  private current = -1;
  private size = 0;

  constructor(init: IKanjiGroups, groups: Record<string, boolean>) {
    this.current = -1;

    (Object.keys(init) as (keyof IKanjiGroups)[]).forEach((key) => {
      if (groups[key]) {
        this.signs.push(...init[key]);
      }
    });

    this.signs = fisherYatesShuffle(this.signs);
    this.size = this.signs.length;
  }

  public next(): IKanjiItem | null {
    if (this.current < this.size - 1) {
      this.current++;
      return this.signs[this.current];
    }

    if (this.current === this.size - 1) {
      this.current++;
    }

    return null;
  }

  public prev(): IKanjiItem {
    if (this.current > 0) {
      this.current--;
      return this.signs[this.current];
    }

    return this.signs[0];
  }
}
