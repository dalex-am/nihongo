import type { CSSObject } from "@emotion/react";
import {
  formWrapperStyle,
  getButtonStyle,
  getFormInputsWrapperStyle,
  sectionWrapperStyle,
  labelWithMarginStyle,
} from "../RepeatingSettingsForm/RepeatingSettingsForm.styles";

export {
  formWrapperStyle,
  getButtonStyle,
  getFormInputsWrapperStyle,
  sectionWrapperStyle,
  labelWithMarginStyle,
};

export const modeItemsWrapperStyle: CSSObject = {
  display: "flex",
  gap: "12px",
};

export const groupsGridStyle: CSSObject = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(138px, 1fr))",
  gap: "8px",
  width: "100%",
};

export const getGroupItemStyle = (isActive: boolean): CSSObject => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "8px 10px",
  minHeight: "44px",
  borderRadius: "4px",
  border: `1px solid ${isActive ? "#267deb" : "#bbb"}`,
  background: isActive ? "#267deb" : "white",
  color: isActive ? "#ddd" : "#333",
  fontSize: "15px",
  lineHeight: "1.2",
  cursor: "pointer",
  overflowWrap: "anywhere",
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
