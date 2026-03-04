"use client";

import { useEffect, useState } from "react";

/**
 * 미디어 쿼리를 구독하는 훅
 * @example
 * const isMobile = useMediaQuery("(max-width: 768px)");
 */
export function useMediaQuery(query: string): boolean {
  const [value, setValue] = useState<boolean>(false);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);

    const handleChange = (e: MediaQueryListEvent) => {
      setValue(e.matches);
    };

    // 초기값 설정
    setValue(mediaQueryList.matches);

    // 리스너 추가 (구형 API 호환성)
    if (mediaQueryList.addListener) {
      mediaQueryList.addListener(handleChange);
    } else {
      mediaQueryList.addEventListener("change", handleChange);
    }

    // 클린업
    return () => {
      if (mediaQueryList.removeListener) {
        mediaQueryList.removeListener(handleChange);
      } else {
        mediaQueryList.removeEventListener("change", handleChange);
      }
    };
  }, [query]);

  return value;
}
