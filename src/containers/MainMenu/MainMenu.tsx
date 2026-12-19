import type { FC } from "react";
import type { IMainMenuProps } from "./MainMenu.types";
import { Link } from "react-router-dom";
import { linkContentStyle, linkStyle, wrapperStyle } from "./MainMenu.styles";

const menuItems = [
  { name: "ひらがな", route: "hiragana" },
  { name: "カタカナ", route: "katakana" },
  { name: "漢字", route: "kanji" },
];

export const MainMenu: FC<IMainMenuProps> = () => {
  return (
    <div css={wrapperStyle}>
      {menuItems.map((item) => (
        <Link to={item.route} key={item.name} css={linkStyle}>
          <div css={linkContentStyle}>{item.name}</div>
        </Link>
      ))}
    </div>
  );
};
