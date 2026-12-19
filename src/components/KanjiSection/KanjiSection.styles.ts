import type { CSSObject } from "@emotion/react";

export const sectionStyle: CSSObject = {
  marginBottom: 40,
  ":first-of-type": {
    marginTop: "52px",
  },
};

export const sectionTitleStyle: CSSObject = {
  fontSize: 18,
  fontWeight: 600,
  margin: "0 0 12px",
  paddingBottom: 6,
  borderBottom: "2px solid #e5e7eb",
  color: "#eee",
};

export const getGridStyle = (columns: number): CSSObject => ({
  display: "grid",
  gridTemplateColumns: `repeat(${columns}, minmax(40px, 1fr))`,
  gap: 10,
});
