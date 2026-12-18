import type { CSSObject } from "@emotion/react";

export const wrapperStyle: CSSObject = { display: "flex", flexDirection: "column", gap: 16 };

export const linkStyle: CSSObject = { textDecoration: "none" };

export const linkContentStyle: CSSObject = {
  width: "100%",
  borderRadius: "8px",
  height: "20dvh",
  fontSize: "min(18dvw, 14dvh)",
  border: "1px solid #e5e7eb",
  color: "#111827",
  background: "#fff",
  padding: "8px 16px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};
