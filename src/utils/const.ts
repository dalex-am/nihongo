import { keyframes, type CSSObject } from "@emotion/react";

export const MOBILE_BREAKPOINT = 768; // px

export interface IKanaChar {
  char: string; // японский символ
  ru: string; // русское чтение
  en: string; // английское чтение (ромадзи)
}

export interface IKanaGroups {
  basic: (IKanaChar | null)[];
  dakutenHandakuten: IKanaChar[];
  yoon: IKanaChar[];
}

export const getFixedStyle = (margin = 0, animation = true): CSSObject => ({
  position: "fixed",
  bottom: 8,
  width: `calc(90% - ${margin * 2}px)`,
  maxWidth: `calc(768px - ${margin * 2}px)`,
  margin: `${margin}px`,
  animation: animation
    ? `${keyframes({ from: { transform: "translateY(50px)", opacity: 0 }, to: { transform: "translateY(0)", opacity: 1 } })} 100ms ease-out forwards`
    : undefined,
});

export const ellipsisStyle: CSSObject = {
  textOverflow: "ellipsis",
  overflow: "hidden",
  whiteSpace: "nowrap",
};
