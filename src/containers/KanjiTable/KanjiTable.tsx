import { memo, useCallback, useState, type FC } from "react";
import { KanjiSection, TestFooter } from "../../components";
import { KANJI_TITLES, kanjiN5Groups, type IKanjiGroups } from "../../utils/kanji";
import {
  repeatingWrapperStyle,
  sectionsWrapperStyle,
  titleStyle,
  wrapperStyle,
} from "./KanjiTable.styles";
import { KanjiRepeating } from "../KanjiRepeating/KanjiRepeating";

export const KanjiTable: FC = memo(() => {
  const [dialogIsActive, setDialogActive] = useState(false);
  const [testIsActive, setTestActive] = useState(false);

  const handleCloseDialog = useCallback(() => {
    setDialogActive(false);
    setTestActive(false);
  }, []);

  const handleStartTest = useCallback(() => {
    setTestActive(true);
  }, []);

  const startTestHandler = useCallback(() => {
    setDialogActive(true);
  }, []);

  return (
    <div css={wrapperStyle}>
      {!testIsActive && (
        <div css={sectionsWrapperStyle}>
          <h1 css={titleStyle}>{"Кандзи (漢字 · かんじ)"}</h1>
          {(Object.keys(kanjiN5Groups) as (keyof IKanjiGroups)[]).map((key) => (
            <KanjiSection
              key={key}
              title={KANJI_TITLES[key]}
              items={kanjiN5Groups[key]}
              columns={4}
            />
          ))}
        </div>
      )}
      {!dialogIsActive && !testIsActive && (
        <TestFooter onAction={startTestHandler} actionLabel="Тестирование" />
      )}
      {dialogIsActive && (
        <div css={repeatingWrapperStyle}>
          <KanjiRepeating onCancel={handleCloseDialog} onStart={handleStartTest} />
        </div>
      )}
    </div>
  );
});
