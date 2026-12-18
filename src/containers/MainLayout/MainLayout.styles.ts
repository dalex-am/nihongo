import type { CSSObject } from "@emotion/react";
import { MOBILE_BREAKPOINT } from "../../utils/const";

export const mainLayoutStyle: CSSObject = {
  width: "90%",
  maxWidth: `${MOBILE_BREAKPOINT}px`,
  margin: "0 auto",
  padding: "16px 0",
  height: "100%",
};
