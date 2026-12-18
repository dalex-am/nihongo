import type { CSSObject } from "@emotion/react";
import { ellipsisStyle, getFixedStyle } from "../../utils/const";
import { getButtonStyle } from "../../components/RepeatingSettingsForm/RepeatingSettingsForm.styles";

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

export const footerStyle: CSSObject = { ...getFixedStyle(8), display: "flex", gap: "8px" };

export const iconStyle: CSSObject = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "12px",
  background: "#d9d9d9",
  color: "#303030",
  borderRadius: "4px",
  cursor: "pointer",

  ":hover": {
    background: "#e2e2e2",
    borderColor: "#eee",
  },
};

export const buttonStyle: CSSObject = {
  ...getButtonStyle(false),
  height: "max(8dvh, 64px)",
  fontSize: "max(3dvh, 24px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  userSelect: "none",
};
