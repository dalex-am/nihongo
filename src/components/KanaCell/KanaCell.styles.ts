import type { CSSObject } from "@emotion/react";

export const cellStyle: CSSObject = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "12px 6px 10px",
  border: "1px solid #e5e7eb",
  borderRadius: 10,
  background: "#fff",
  transition: "transform 0.12s ease, box-shadow 0.12s ease, border-color 0.12s ease",
  cursor: "default",
  "&:hover": {
    borderColor: "#93c5fd",
    boxShadow: "0 4px 12px rgba(59, 130, 246, 0.12)",
    background: "#d1e7ff",
  },
};

export const charStyle: CSSObject = {
  fontSize: "min(8dvw, 76px)",
  lineHeight: 1.1,
  fontWeight: 500,
  color: "#111827",
};

export const enStyle: CSSObject = {
  fontSize: "min(3dvw, 22px)",
  lineHeight: 1.1,
  color: "#9ca3af",
  fontStyle: "italic",
};
