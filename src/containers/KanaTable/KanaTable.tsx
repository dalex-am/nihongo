import { memo, useCallback, useState, type FC } from "react";
import { type IKanaGroups } from "../../utils/const";
import { hiraganaGroups } from "../../utils/hiragana";
import { katakanaGroups } from "../../utils/katakana";
import type { IKanaTableProps, TKanaType } from "./KanaTable.types";
import {
  buttonStyle,
  footerStyle,
  iconStyle,
  repeatingWrapperStyle,
  sectionsWrapperStyle,
  titleStyle,
  wrapperStyle,
} from "./KanaTable.styles";
import { KanaRepeating, KanaSection } from "../../components";
import { useNavigate } from "react-router-dom";
import { HomeIcon } from "../../icons/HomeIcon";

const DATA: Record<TKanaType, IKanaGroups> = {
  hiragana: hiraganaGroups,
  katakana: katakanaGroups,
};

export const KanaTable: FC<IKanaTableProps> = memo(({ kana }) => {
  const [dialogIsActive, setDialogActive] = useState(false);
  const [testIsActive, setTestActive] = useState(false);
  const navigate = useNavigate();

  const data = DATA[kana];
  const label = kana === "hiragana" ? "Хирагана (ひらがな)" : "Катакана (カタカナ)";

  const startTestHandler = () => {
    setDialogActive(true);
  };

  const handleCloseDialog = useCallback(() => {
    setDialogActive(false);
    setTestActive(false);
  }, []);

  const handleStartTest = useCallback(() => {
    setTestActive(true);
  }, []);

  return (
    <div css={wrapperStyle}>
      {!testIsActive && (
        <div css={sectionsWrapperStyle}>
          <h1 css={titleStyle}>{label}</h1>
          <KanaSection title="Простая кана" items={data.basic} />
          <KanaSection title="Дакутэн + Хандакутэн" items={data.dakutenHandakuten} />
          <KanaSection title="Ёоны" items={data.yoon} columns={3} />
        </div>
      )}
      {!dialogIsActive && !testIsActive && (
        <div css={footerStyle}>
          <div
            css={iconStyle}
            onClick={() => {
              navigate("/");
            }}
          >
            <HomeIcon height="max(8dvh, 64px)" width="max(8dvh, 64px)" />
          </div>
          <div css={buttonStyle} onClick={startTestHandler}>
            Тестирование
          </div>
        </div>
      )}
      {dialogIsActive && (
        <div css={repeatingWrapperStyle}>
          <KanaRepeating kana={kana} onCancel={handleCloseDialog} onStart={handleStartTest} />
        </div>
      )}
    </div>
  );
});
