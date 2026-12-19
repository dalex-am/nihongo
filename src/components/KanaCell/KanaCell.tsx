import type { FC } from "react";
import type { IKanaCellProps } from "./KanaCell.types";
import { cellStyle, charStyle, enStyle } from "./KanaCell.styles";

export const KanaCell: FC<IKanaCellProps> = ({ item }) => {
  return (
    <div css={cellStyle}>
      <span css={charStyle}>{item.char}</span>
      <span css={enStyle}>{item.en}</span>
    </div>
  );
};
