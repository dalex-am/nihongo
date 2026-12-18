import type { FC } from "react";
import { mainLayoutStyle } from "./MainLayout.styles";
import type { IMainLayoutProps } from "./MainLayout.types";

export const MainLayout: FC<IMainLayoutProps> = ({ children }) => {
  return <div css={mainLayoutStyle}>{children}</div>;
};
