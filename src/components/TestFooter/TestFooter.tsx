import { memo, type FC } from "react";
import { useNavigate } from "react-router-dom";
import { HomeIcon, StopIcon } from "../../icons";
import type { ITestFooterProps } from "./TestFooter.types";
import { buttonStyle, cancelIconStyle, footerStyle, iconStyle } from "./TestFooter.styles";

export const TestFooter: FC<ITestFooterProps> = memo(
  ({ onHome, onCancel, onAction, actionLabel, actionDisabled }) => {
    const navigate = useNavigate();

    return (
      <div css={footerStyle}>
        {onCancel ? (
          <div css={cancelIconStyle} onClick={onCancel}>
            <StopIcon />
          </div>
        ) : (
          <div css={iconStyle} onClick={onHome ?? (() => navigate("/"))}>
            <HomeIcon height="max(8dvh, 64px)" width="max(8dvh, 64px)" />
          </div>
        )}
        <button css={buttonStyle} onClick={onAction} disabled={actionDisabled}>
          {actionLabel}
        </button>
      </div>
    );
  },
);
