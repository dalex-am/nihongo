import type { CSSObject } from "@emotion/react";
import { getFixedStyle } from "../../utils/const";
import { getButtonStyle } from "../RepeatingSettingsForm/RepeatingSettingsForm.styles";

export const footerStyle: CSSObject = {
  ...getFixedStyle(8),
  display: "flex",
  gap: "8px",
};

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

export const cancelIconStyle: CSSObject = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "12px",
  color: "#ff3131",
  borderRadius: "4px",
  cursor: "pointer",
  height: "max(8dvh, 64px)",
  width: "max(8dvh, 64px)",
  flexShrink: 0,
  background: "#d9d9d9",
  borderColor: "#ff3131",
  transitionProperty: "width, color, background-color, border-color",
  transitionDuration: "150ms",
  ":hover": {
    background: "#c9c9c9",
    borderColor: "#ee5e5e",
  },
  ":active": {
    background: "#878787",
    borderColor: "#c72b2b",
  },
};

export const cancelIconEndStyle: CSSObject = {
  ...cancelIconStyle,
  background: "#ff3131",
  borderColor: "#ff3131",
  ":hover": {
    background: "#ee5e5e",
    borderColor: "#ee5e5e",
  },
  ":active": {
    background: "#c72b2b",
    borderColor: "#c72b2b",
  },
  color: "#fff",
  fontSize: "max(3dvh, 24px)",
  width: "100%",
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
