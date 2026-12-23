import { useCallback, useEffect } from "react";

export interface IRepeatingSignGetter<T> {
  next(): T | null;
  prev(): T;
}

export interface IUseRepeatingNavigationParams<T> {
  signGetter?: IRepeatingSignGetter<T>;
  showAnswer: boolean;
  setShowAnswer: (value: boolean) => void;
  setCurrentSign: (value: T | null) => void;
  mode: "auto" | "click";
  togglePause: () => void;
}

export const useRepeatingNavigation = <T>({
  signGetter,
  showAnswer,
  setShowAnswer,
  setCurrentSign,
  mode,
  togglePause,
}: IUseRepeatingNavigationParams<T>) => {
  const prev = useCallback(() => {
    if (!signGetter) {
      return;
    }
    setShowAnswer(false);
    setCurrentSign(signGetter.prev());
  }, [signGetter, setShowAnswer, setCurrentSign]);

  const next = useCallback(() => {
    if (!signGetter) {
      return;
    }
    if (!showAnswer) {
      setShowAnswer(true);
    } else {
      setShowAnswer(false);
      setCurrentSign(signGetter.next());
    }
  }, [signGetter, showAnswer, setShowAnswer, setCurrentSign]);

  const handleArrowKeyPress = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        prev();
      }

      if (event.key === "ArrowRight" && mode === "click") {
        next();
      }

      if (event.key === " " && mode === "auto") {
        togglePause();
      }
    },
    [prev, next, togglePause, mode],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleArrowKeyPress);

    return () => {
      window.removeEventListener("keydown", handleArrowKeyPress);
    };
  }, [handleArrowKeyPress]);

  const handleButtonClick = useCallback(() => {
    if (mode === "click") {
      next();
    } else {
      togglePause();
    }
  }, [mode, next, togglePause]);

  return { prev, handleButtonClick };
};
