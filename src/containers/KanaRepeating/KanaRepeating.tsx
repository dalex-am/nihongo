import { memo, useCallback, useEffect, useRef, useState, type FC } from "react";
import type { IKanaRepeatingProps } from "./KanaRepeating.types";
import { type IKanaChar } from "../../utils/const";
import { hiraganaGroups } from "../../utils/hiragana";
import { katakanaGroups } from "../../utils/katakana";
import { SignGetter } from "../../utils/signGetter";
import {
  repeatingInitialSettings,
  RepeatingSettingsForm,
  type TRepeatingSettings,
} from "../../components";
import {
  buttonStyle,
  footerStyle,
  getDialogStyle,
  getMaskStyle,
  iconStyle,
  mainContentWrapperStyle,
  prevZoneStyle,
  signContainerStyle,
  signSubtitleStyle,
} from "./KanaRepeating.styles";
import { ArrowLeft, StopIcon } from "../../icons";

const KanaRepeatingComponent: FC<IKanaRepeatingProps> = ({ kana, onCancel, onStart }) => {
  const [settings, setSettings] = useState<TRepeatingSettings>(repeatingInitialSettings);
  const [showSettings, setShowSettings] = useState(true);
  const [signGetter, setSignGetter] = useState<SignGetter | undefined>();
  const [currentSign, setCurrentSign] = useState<IKanaChar | null>();
  const [showCurrentAnswer, setShowCurrentAnswer] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [open, setOpen] = useState(true);

  const remainingRef = useRef(settings.interval);
  const stepStartedAtRef = useRef(0);

  useEffect(() => {
    if (showSettings || isPaused || settings.mode !== "auto") {
      return;
    }
    if (!signGetter) {
      return;
    }

    const delay = remainingRef.current;
    stepStartedAtRef.current = Date.now();
    let completed = false;

    const id = setTimeout(() => {
      completed = true;
      remainingRef.current = settings.interval;

      setShowCurrentAnswer((prev) => {
        if (!prev) {
          return true;
        }
        setCurrentSign(signGetter.next());
        return false;
      });
    }, delay);

    return () => {
      clearTimeout(id);
      if (!completed) {
        const spent = Date.now() - stepStartedAtRef.current;
        remainingRef.current = Math.max(0, delay - spent);
      }
    };
  }, [showCurrentAnswer, showSettings, isPaused, signGetter, settings]);

  const prevHandler = () => {
    if (!signGetter) {
      return;
    }

    if (showCurrentAnswer) {
      setShowCurrentAnswer(false);
      setCurrentSign(signGetter.prev());
    } else {
      setCurrentSign(signGetter.prev());
    }
  };

  const nextHandler = () => {
    if (!signGetter) {
      return;
    }

    if (!showCurrentAnswer) {
      setShowCurrentAnswer(true);
    } else {
      setShowCurrentAnswer(false);
      setCurrentSign(signGetter.next());
    }
  };

  const resetTimer = useCallback(() => {
    remainingRef.current = settings.interval;
    stepStartedAtRef.current = Date.now();
  }, [settings.interval]);

  const handleRepeatingFormSubmit = useCallback(
    (settings: TRepeatingSettings) => {
      setSettings(settings);
      setShowSettings(false);
      onStart();

      const getter = new SignGetter(
        kana === "hiragana" ? hiraganaGroups : katakanaGroups,
        settings.withBasic,
        settings.withDakuten,
        settings.withYoon,
      );
      setSignGetter(getter);
      setCurrentSign(getter.next());

      if (settings.mode === "auto") {
        resetTimer();
        setIsPaused(false);
      }
    },
    [kana, onStart, resetTimer],
  );

  const handleContentClick = () => {
    if (settings.mode === "click") {
      nextHandler();
    } else {
      // auto-режим: клик переключает паузу
      setIsPaused((p) => !p);
    }
  };

  const handleCancel = useCallback(() => {
    setOpen(false);

    setTimeout(onCancel, 100);
  }, [onCancel]);

  const footer = (
    <div css={footerStyle}>
      <div css={iconStyle} onClick={handleCancel}>
        <StopIcon />
      </div>
      <button css={buttonStyle} onClick={handleContentClick}>
        {settings.mode === "click" ? "Далее" : isPaused ? "Запуск" : "Пауза"}
      </button>
    </div>
  );

  return (
    <>
      <div css={mainContentWrapperStyle}>
        {!showSettings && (
          <div css={signContainerStyle}>
            <div css={prevZoneStyle} onClick={prevHandler}>
              <ArrowLeft />
            </div>
            {currentSign?.char}
            <div css={signSubtitleStyle}>{showCurrentAnswer ? currentSign?.en : " "}</div>
            {footer}
          </div>
        )}
        {showSettings && <div onClick={handleCancel} css={getMaskStyle(open)} />}
      </div>
      {showSettings && (
        <div css={getDialogStyle(open)}>
          <RepeatingSettingsForm onSubmit={handleRepeatingFormSubmit} />
        </div>
      )}
    </>
  );
};

export const KanaRepeating = memo(KanaRepeatingComponent);
