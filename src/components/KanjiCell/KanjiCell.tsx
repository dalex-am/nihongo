import type { FC } from "react";
import type { IKanjiCellProps } from "./KanjiCell.types";
import { kunStyle, onStyle, readingLabelStyle, ruStyle } from "./KanjiCell.styles";
import { cellStyle, charStyle } from "../KanaCell/KanaCell.styles";

export const KanjiCell: FC<IKanjiCellProps> = ({ item }) => (
  <div css={cellStyle}>
    <span css={charStyle}>{item.char}</span>
    <span css={ruStyle}>{item.ru}</span>
    {item.on.length > 0 ? (
      <span css={onStyle}>
        <span css={readingLabelStyle}>on:</span>
        {item.on.join(" · ")}
      </span>
    ) : (
      "\u00A0"
    )}
    {item.kun.length > 0 ? (
      <span css={kunStyle}>
        <span css={readingLabelStyle}>kun:</span>
        {item.kun.join(" · ")}
      </span>
    ) : (
      "\u00A0"
    )}
  </div>
);
