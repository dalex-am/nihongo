import { memo, type FC } from "react";
import { ArrowLeft } from "../../icons";
import type { IRepeatingLayoutProps } from "./RepeatingLayout.types";
import {
  getDialogStyle,
  getMaskStyle,
  mainContentWrapperStyle,
  prevZoneStyle,
  signContainerStyle,
} from "./RepeatingLayout.styles";

const RepeatingLayoutComponent: FC<IRepeatingLayoutProps> = (props) => {
  const { showSettings, open, onCancel, onPrev, footer, settingsForm, children } = props;
  return (
    <>
      <div css={mainContentWrapperStyle}>
        {!showSettings && (
          <div css={signContainerStyle}>
            <div css={prevZoneStyle} onClick={onPrev}>
              <ArrowLeft />
            </div>
            {children}
            {footer}
          </div>
        )}
        {showSettings && <div onClick={onCancel} css={getMaskStyle(open)} />}
      </div>
      {showSettings && <div css={getDialogStyle(open)}>{settingsForm}</div>}
    </>
  );
};

export const RepeatingLayout = memo(RepeatingLayoutComponent);
