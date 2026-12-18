import { keyframes, type CSSObject } from "@emotion/react";
import { getFixedStyle } from "../../utils/const";
import { getButtonStyle } from "../../components/RepeatingSettingsForm/RepeatingSettingsForm.styles";

export const mainContentWrapperStyle = { height: "100%", color: "#eee" };

export const signContainerStyle: CSSObject = {
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "min(40dvw, 35dvh)",
  lineHeight: "min(40dvw, 35dvh)",
  flexDirection: "column",
  cursor: "pointer",
};

export const signSubtitleStyle = {
  fontSize: "min(20dvw, 15dvh)",
  lineHeight: "min(20dvw, 15dvh)",
  whiteSpace: "break-spaces",
};

export const abortButtonStyle: CSSObject = {
  ...getButtonStyle(false),
  ...getFixedStyle(8),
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
};

export const getMaskStyle = (open: boolean): CSSObject => ({
  width: "100%",
  height: "100%",
  background: "rgba(255, 255, 255, 0.5)",
  backdropFilter: "blur(3px)",
  position: "fixed",
  top: 0,
  left: 0,
  animation: open
    ? `${keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })} 100ms ease-out forwards`
    : `${keyframes({ from: { opacity: 1 }, to: { opacity: 0 } })} 100ms ease-in forwards`,
});

export const getDialogStyle = (open: boolean): CSSObject => ({
  ...getFixedStyle(8, false),
  background: "white",
  border: "1px solid #b8b0b0",
  borderRadius: 8,
  color: "black",
  animation: open
    ? `${keyframes({ from: { transform: "translateY(50px)", opacity: 0 }, to: { transform: "translateY(0)", opacity: 1 } })} 100ms ease-out forwards`
    : `${keyframes({ from: { transform: "translateY(0)", opacity: 1 }, to: { transform: "translateY(50px)", opacity: 0 } })} 100ms ease-in forwards`,
});
