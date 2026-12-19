import type { CSSObject } from "@emotion/react";
import { ellipsisStyle } from "../../utils/const";

export const wrapperStyle: CSSObject = { position: "relative", height: "100%" };

export const repeatingWrapperStyle: CSSObject = {
  position: "absolute",
  width: "100%",
  height: "100%",
};

export const sectionsWrapperStyle: CSSObject = { paddingBottom: "74px" };

export const titleStyle: CSSObject = {
  ...ellipsisStyle,
  fontSize: 28,
  fontWeight: 700,
  margin: "0 0 24px",
  position: "fixed",
  top: "0px",
  height: "54px",
  lineHeight: "54px",
  background: "#2a2a2a",
  width: "90%",
  maxWidth: "768px",
  color: "#eee",
};
