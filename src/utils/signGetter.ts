import type { IKanaChar, IKanaGroups } from "./const";

function fisherYatesShuffle<T>(array: T[]): T[] {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export class SignGetter {
  private signs: IKanaChar[] = [];
  private current = -1;
  private size = 0;

  constructor(init: IKanaGroups, withBasic: boolean, whitDakuten: boolean, withYoon: boolean) {
    this.current = -1;

    if (withBasic) {
      this.signs.push(...init.basic.filter<IKanaChar>((item) => !!item));
    }

    if (whitDakuten) {
      this.signs.push(...init.dakutenHandakuten);
    }

    if (withYoon) {
      this.signs.push(...init.yoon);
    }

    this.signs = fisherYatesShuffle(this.signs);
    this.size = this.signs.length;
  }

  public next(): IKanaChar | null {
    if (this.current < this.size) {
      this.current++;
      return this.signs[this.current];
    }

    return null;
  }

  public prev(): IKanaChar {
    if (this.current > 0) {
      this.current--;
      return this.signs[this.current];
    }

    return this.signs[0];
  }
}
