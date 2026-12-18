import { memo, type FC } from "react";
import type { IKanaSectionProps } from "./KanaSection.types";
import { getGridStyle, sectionStyle, sectionTitleStyle } from "./KanaSection.styles";
import { KanaCell } from "../KanaCell/KanaCell";

export const KanaSection: FC<IKanaSectionProps> = memo(({ title, items, columns = 5 }) => (
  <section css={sectionStyle}>
    <h2 css={sectionTitleStyle}>{title}</h2>
    <div css={getGridStyle(columns)}>
      {items.map((item, i) => (item ? <KanaCell key={item.char} item={item} /> : <div key={i} />))}
    </div>
  </section>
));
