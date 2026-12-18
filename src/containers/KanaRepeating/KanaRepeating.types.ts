import type { TKanaType } from "../KanaTable/KanaTable.types";

export interface IKanaRepeatingProps {
  kana: TKanaType;
  onCancel: () => void;
  onStart: () => void;
}
