import { memo, useCallback, useState, type FC } from "react";
import type { IKanjiRepeatingProps } from "./KanjiRepeating.types";
import { kanjiN5Groups, type IKanjiItem } from "../../utils/kanji";
import { KanjiSignGetter } from "../../utils/kanjiSignGetter";
import {
  kanjiInitialSettings,
  type TKanjiSettings,
} from "../../components/KanjiRepeatingSettingsForm/KanjiRepeatingSettingsForm.types";
import { KanjiRepeatingSettingsForm } from "../../components/KanjiRepeatingSettingsForm/KanjiRepeatingSettingsForm";
import {
  readingLabelStyle,
  readingLineStyle,
  readingsWrapperStyle,
  signSubtitleStyle,
} from "./KanjiRepeating.styles";
import { RepeatingLayout, TestFooter } from "../../components";
import { useRepeatingNavigation, useRepeatingTimer } from "../../utils/hooks";

const KanjiRepeatingComponent: FC<IKanjiRepeatingProps> = ({ onCancel, onStart }) => {
  const [settings, setSettings] = useState<TKanjiSettings>(kanjiInitialSettings);
  const [showSettings, setShowSettings] = useState(true);
  const [signGetter, setSignGetter] = useState<KanjiSignGetter>();
  const [currentSign, setCurrentSign] = useState<IKanjiItem | null>();
  const [showCurrentAnswer, setShowCurrentAnswer] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [open, setOpen] = useState(true);

  const handleTick = useCallback(() => {
    setShowCurrentAnswer((prev) => {
      if (!prev) {
        return true;
      }
      setCurrentSign(signGetter?.next());
      return false;
    });
  }, [signGetter]);

  const { resetTimer } = useRepeatingTimer({
    interval: settings.interval,
    enabled: !showSettings && settings.mode === "auto" && !!signGetter,
    paused: isPaused,
    tickKey: showCurrentAnswer,
    onTick: handleTick,
  });

  const togglePause = useCallback(() => {
    setIsPaused((p) => !p);
  }, []);

  const { prev: prevHandler, handleButtonClick } = useRepeatingNavigation<IKanjiItem>({
    signGetter,
    showAnswer: showCurrentAnswer,
    setShowAnswer: setShowCurrentAnswer,
    setCurrentSign,
    mode: settings.mode,
    togglePause,
  });

  const handleRepeatingFormSubmit = useCallback(
    (next: TKanjiSettings) => {
      setSettings(next);
      setShowSettings(false);
      onStart();

      const getter = new KanjiSignGetter(kanjiN5Groups, next.groups);
      setSignGetter(getter);
      setCurrentSign(getter.next());

      if (next.mode === "auto") {
        resetTimer();
        setIsPaused(false);
      }
    },
    [onStart, resetTimer],
  );

  const handleCancel = useCallback(() => {
    setOpen(false);
    setTimeout(onCancel, 100);
  }, [onCancel]);

  return (
    <RepeatingLayout
      showSettings={showSettings}
      open={open}
      onCancel={handleCancel}
      onPrev={prevHandler}
      settingsForm={<KanjiRepeatingSettingsForm onSubmit={handleRepeatingFormSubmit} />}
      footer={
        <TestFooter
          onCancel={handleCancel}
          onAction={handleButtonClick}
          actionLabel={settings.mode === "click" ? "Далее" : isPaused ? "Запуск" : "Пауза"}
          isEnd={currentSign === null}
        />
      }
    >
      {currentSign?.char}
      <div css={signSubtitleStyle}>{showCurrentAnswer ? currentSign?.ru : " "}</div>
      {currentSign && (
        <div css={readingsWrapperStyle}>
          <div css={readingLineStyle}>
            {showCurrentAnswer ? (
              <>
                <span css={readingLabelStyle}>on:</span>
                {currentSign.on.join(" · ") || "—"}
              </>
            ) : (
              " "
            )}
          </div>
          <div css={readingLineStyle}>
            {showCurrentAnswer ? (
              <>
                <span css={readingLabelStyle}>kun:</span>
                {currentSign.kun.join(" · ") || "—"}
              </>
            ) : (
              " "
            )}
          </div>
        </div>
      )}
    </RepeatingLayout>
  );
};

export const KanjiRepeating = memo(KanjiRepeatingComponent);
