import { useCallback, useEffect, useRef } from "react";

export interface IUseRepeatingTimerParams {
  interval: number;
  enabled: boolean;
  paused: boolean;
  /** Любое значение, при изменении которого таймер перезапускается (например, showCurrentAnswer) */
  tickKey?: unknown;
  onTick: () => void;
}

export const useRepeatingTimer = ({
  interval,
  enabled,
  paused,
  tickKey,
  onTick,
}: IUseRepeatingTimerParams) => {
  const remainingRef = useRef(interval);
  const stepStartedAtRef = useRef(0);
  const onTickRef = useRef(onTick);

  useEffect(() => {
    onTickRef.current = onTick;
  }, [onTick]);

  const resetTimer = useCallback(() => {
    remainingRef.current = interval;
    stepStartedAtRef.current = Date.now();
  }, [interval]);

  useEffect(() => {
    if (!enabled || paused) {
      return;
    }

    const delay = remainingRef.current;
    stepStartedAtRef.current = Date.now();
    let completed = false;

    const id = setTimeout(() => {
      completed = true;
      remainingRef.current = interval;
      onTickRef.current();
    }, delay);

    return () => {
      clearTimeout(id);
      if (!completed) {
        const spent = Date.now() - stepStartedAtRef.current;
        remainingRef.current = Math.max(0, delay - spent);
      }
    };
  }, [enabled, paused, interval, tickKey]);

  return { resetTimer };
};
