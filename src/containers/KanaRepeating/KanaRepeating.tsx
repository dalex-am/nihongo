import { memo, useCallback, useState, type FC } from "react";
import type { IKanaRepeatingProps } from "./KanaRepeating.types";
import { type IKanaChar } from "../../utils/const";
import { hiraganaGroups } from "../../utils/hiragana";
import { katakanaGroups } from "../../utils/katakana";
import { SignGetter } from "../../utils/signGetter";
import {
  repeatingInitialSettings,
  RepeatingLayout,
  RepeatingSettingsForm,
  TestFooter,
  type TRepeatingSettings,
} from "../../components";
import { signSubtitleStyle } from "./KanaRepeating.styles";
import { useRepeatingNavigation, useRepeatingTimer } from "../../utils/hooks";

const KanaRepeatingComponent: FC<IKanaRepeatingProps> = ({ kana, onCancel, onStart }) => {
  const [settings, setSettings] = useState<TRepeatingSettings>(repeatingInitialSettings);
  const [showSettings, setShowSettings] = useState(true);
  const [signGetter, setSignGetter] = useState<SignGetter | undefined>();
  const [currentSign, setCurrentSign] = useState<IKanaChar | null>();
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

  const { prev: prevHandler, handleButtonClick } = useRepeatingNavigation<IKanaChar>({
    signGetter,
    showAnswer: showCurrentAnswer,
    setShowAnswer: setShowCurrentAnswer,
    setCurrentSign,
    mode: settings.mode,
    togglePause,
  });

  const handleRepeatingFormSubmit = useCallback(
    (next: TRepeatingSettings) => {
      setSettings(next);
      setShowSettings(false);
      onStart();

      const getter = new SignGetter(
        kana === "hiragana" ? hiraganaGroups : katakanaGroups,
        next.withBasic,
        next.withDakuten,
        next.withYoon,
      );
      setSignGetter(getter);
      setCurrentSign(getter.next());

      if (next.mode === "auto") {
        resetTimer();
        setIsPaused(false);
      }
    },
    [kana, onStart, resetTimer],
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
      settingsForm={<RepeatingSettingsForm onSubmit={handleRepeatingFormSubmit} />}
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
      <div css={signSubtitleStyle}>{showCurrentAnswer ? currentSign?.en : " "}</div>
    </RepeatingLayout>
  );
};

export const KanaRepeating = memo(KanaRepeatingComponent);
