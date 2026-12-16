
import { useEffect, useRef } from "react";

export function useMousePositionRef() {
  const positionRef = useRef({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const updatePosition = (event) => {
      const point = event.touches?.[0] || event;
      positionRef.current = {
        x: point.clientX,
        y: point.clientY,
      };
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("touchmove", updatePosition, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("touchmove", updatePosition);
    };
  }, []);

  return positionRef;
}
