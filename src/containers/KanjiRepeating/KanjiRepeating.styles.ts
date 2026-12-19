import type { CSSObject } from "@emotion/react";

export const signSubtitleStyle: CSSObject = {
  fontSize: "min(6dvw, 32px)",
  lineHeight: "min(6dvw, 32px)",
  color: "#eee",
  textAlign: "center",
  marginTop: "8px",
  whiteSpace: "break-spaces",
};

export const readingsWrapperStyle: CSSObject = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "2px",
  marginTop: "4px",
  maxWidth: "90%",
  textAlign: "center",
};

export const readingLineStyle: CSSObject = {
  fontSize: "min(3.2dvw, 16px)",
  lineHeight: "min(3.2dvw, 16px)",
  minHeight: "min(3.2dvw, 16px)",
  color: "#c9c9c9",
  wordBreak: "break-word",
  whiteSpace: "break-spaces",
  overflowWrap: "anywhere",
};

export const readingLabelStyle: CSSObject = {
  color: "#9ca3af",
  marginRight: "4px",
};
