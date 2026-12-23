import type { IKanaChar, IKanaGroups } from "./const";
import { fisherYatesShuffle } from "./shuffle";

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
    if (this.current < this.size - 1) {
      this.current++;
      return this.signs[this.current];
    }

    if (this.current === this.size - 1) {
      this.current++;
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
