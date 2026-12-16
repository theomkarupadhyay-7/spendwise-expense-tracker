import "./parallax-floating.css";
import {
  createContext,
  useContext,
  useRef,
} from "react";

import {
  motion,
  useAnimationFrame,
  useReducedMotion,
} from "motion/react";

import { useMousePositionRef } from "../../hooks/use-mouse-position-ref";

const ParallaxContext = createContext(null);

function Floating({
  children,
  sensitivity = 1,
  className = "",
}) {
  const containerRef = useRef(null);
  const mousePosition = useMousePositionRef();
  const prefersReducedMotion = useReducedMotion();

  const context = {
    containerRef,
    mousePosition,
    sensitivity,
    prefersReducedMotion,
  };

  return (
    <ParallaxContext.Provider value={context}>
      <div
        ref={containerRef}
        className={`parallax-floating ${className}`}
      >
        {children}
      </div>
    </ParallaxContext.Provider>
  );
}

function FloatingElement({
  children,
  depth = 10,
  className = "",
  style = {},
}) {
  const elementRef = useRef(null);
  const context = useContext(ParallaxContext);

  useAnimationFrame(() => {
    if (!context || context.prefersReducedMotion) return;

    const element = elementRef.current;
    const container = context.containerRef.current;

    if (!element || !container) return;

    const rect = container.getBoundingClientRect();
    const mouse = context.mousePosition.current;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const moveX =
      ((mouse.x - centerX) / rect.width) *
      depth *
      context.sensitivity;

    const moveY =
      ((mouse.y - centerY) / rect.height) *
      depth *
      context.sensitivity;

    element.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
  });

  return (
    <motion.div
      ref={elementRef}
      className={`floating-element ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export { Floating, FloatingElement };
