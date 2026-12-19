import React from "react";
import type { IKanjiSectionProps } from "./KanjiSection.types";
import { getGridStyle, sectionStyle, sectionTitleStyle } from "./KanjiSection.styles";
import { KanjiCell } from "../KanjiCell/KanjiCell";

export const KanjiSection: React.FC<IKanjiSectionProps> = ({ title, items, columns }) => (
  <section css={sectionStyle}>
    <h2 css={sectionTitleStyle}>{title}</h2>
    <div css={getGridStyle(columns)}>
      {items.map((item) => (
        <KanjiCell key={item.char} item={item} />
      ))}
    </div>
  </section>
);
