import { useEffect, useMemo, useState } from "react";

export enum WindowOrientation {
  Landscape = "landscape",
  Portrait = "portrait",
}

type WindowInfo = {
  width: number;
  height: number;
  orientation: WindowOrientation;
};

const getWindowInfo = (): WindowInfo => {
  const width = window.innerWidth;
  const height = window.innerHeight;

  return {
    width,
    height,
    orientation:
      width >= height
        ? WindowOrientation.Landscape
        : WindowOrientation.Portrait,
  };
};

export const useWindowInfo = (): WindowInfo => {
  const [info, setInfo] = useState<WindowInfo>(() => {
    // SSR safe
    if (typeof window === "undefined") {
      return {
        width: 0,
        height: 0,
        orientation: WindowOrientation.Landscape,
      };
    }
    return getWindowInfo();
  });

  const handler = useMemo(() => {
    let ticking = false;

    return () => {
      // rAF throttle (better than lodash throttle)
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setInfo(getWindowInfo());
          ticking = false;
        });
        ticking = true;
      }
    };
  }, []);

  useEffect(() => {
    window.addEventListener("resize", handler);

    return () => {
      window.removeEventListener("resize", handler);
    };
  }, [handler]);

  return info;
};
