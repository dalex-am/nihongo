import type { CSSObject } from "@emotion/react";

export const formWrapperStyle: CSSObject = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  padding: "8px",
  userSelect: "none",
};

export const getFormInputsWrapperStyle = (landscape: boolean): CSSObject => ({
  display: "flex",
  flexDirection: landscape ? "row" : "column",
  gap: landscape ? "8px" : 0,
});

export const sectionWrapperStyle: CSSObject = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

export const menuItemsWrapperStyle: CSSObject = { display: "flex", gap: "8px" };

export const labelWithMarginStyle: CSSObject = { marginTop: "12px" };

export const getSettingItemStyle = (isActive: boolean): CSSObject => ({
  background: isActive ? "#267deb" : "white",
  border: `1px solid ${isActive ? "#267deb" : "#bbb"}`,
  borderRadius: "4px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexGrow: 1,
  flexBasis: 0,
  cursor: "pointer",
  height: "max(8dvh, 64px)",
  fontSize: "max(3dvh, 24px)",
  color: isActive ? "#ddd" : "#333",
  transition: "150ms",
  userSelect: "none",
  "@media (hover: hover) and (pointer: fine)": {
    ":hover": isActive
      ? undefined
      : {
          background: "#b1ccf0",
          borderColor: "#b1ccf0",
        },
  },
});

export const getButtonStyle = (isDisabled: boolean): CSSObject => ({
  width: "100%",
  height: "max(8dvh, 64px)",
  background: isDisabled ? "#b3b3b3" : "#348834",
  border: `1px solid ${isDisabled ? "#b3b3b3" : "#348834"}`,
  borderRadius: "4px",
  cursor: isDisabled ? "not-allowed" : "pointer",
  color: isDisabled ? "#333333" : "#e2e2e2",
  fontSize: "max(3dvh, 24px)",
  marginTop: "12px",
  transition: "150ms",

  ":hover": {
    background: isDisabled ? undefined : "#48a248",
    borderColor: isDisabled ? undefined : "#48a248",
  },

  ":active": {
    background: isDisabled ? undefined : "#286e28",
    borderColor: isDisabled ? undefined : "#286e28",
  },
});
