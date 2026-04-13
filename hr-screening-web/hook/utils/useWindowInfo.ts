"use client";

import { throttle } from "lodash";
import { useCallback, useEffect, useMemo, useState } from "react";

export enum WindowOrientation {
  Landscape = "landscape",
  Portrait = "portrait",
}

export interface WindowInfo {
  orientation: WindowOrientation;
  windowWidth: number;
  windowHeight: number;
}

function useWindowInfo() {
  const [windowInfo, setWindowInfo] = useState<WindowInfo>();

  const handleCheckingWindowInfo = useCallback(() => {
    const innerWidth = window.innerWidth;
    const innerHeight = window.innerHeight;
    const orientation =
      innerWidth >= innerHeight
        ? WindowOrientation.Landscape
        : WindowOrientation.Portrait;
    setWindowInfo({
      windowWidth: innerWidth,
      windowHeight: innerHeight,
      orientation,
    });
  }, []);

  const throttledHandler = useMemo(
    () => throttle(handleCheckingWindowInfo, 16),
    [handleCheckingWindowInfo],
  );

  useEffect(() => {
    window.addEventListener("resize", throttledHandler);
    window.addEventListener("orientationchange", throttledHandler);

    return () => {
      window.removeEventListener("resize", throttledHandler);
      window.removeEventListener("orientationchange", throttledHandler);
    };
  }, [throttledHandler]);

  return windowInfo;
}

export default useWindowInfo;
