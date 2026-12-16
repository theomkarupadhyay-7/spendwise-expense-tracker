import "./text-rotate.css";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

function splitIntoCharacters(text) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", {
      granularity: "grapheme",
    });

    return Array.from(
      segmenter.segment(text),
      ({ segment }) => segment
    );
  }

  return Array.from(text);
}

/**
 * TextRotate
 *
 * Props:
 * - texts: Array of phrases to rotate through
 * - rotationInterval: Time between phrases in milliseconds
 * - splitBy: "characters", "words", "lines", or a separator
 * - auto: Whether phrases rotate automatically
 * - staggerDuration: Delay between character animations
 * - staggerFrom: Animation direction
 * - mainClassName: Class for the outer element
 * - splitLevelClassName: Class for each word
 * - elementLevelClassName: Class for each animated character
 */
const TextRotate = forwardRef(function TextRotate(
  {
    texts = [],
    rotationInterval = 2000,
    initial = { y: "100%", opacity: 0 },
    animate = { y: 0, opacity: 1 },
    exit = { y: "-120%", opacity: 0 },
    animatePresenceMode = "wait",
    animatePresenceInitial = false,
    staggerDuration = 0,
    staggerFrom = "first",
    transition = {
      type: "spring",
      damping: 25,
      stiffness: 300,
    },
    loop = true,
    auto = true,
    splitBy = "characters",
    onNext,
    mainClassName,
    splitLevelClassName,
    elementLevelClassName,
    ...props
  },
  ref
) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const safeTexts = texts.length > 0 ? texts : [""];

  const currentIndex = Math.min(
    currentTextIndex,
    safeTexts.length - 1
  );

  const currentText = safeTexts[currentIndex];

  const elements = useMemo(() => {
    if (splitBy === "characters") {
      const words = currentText.split(" ");

      return words.map((word, index) => ({
        characters: splitIntoCharacters(word),
        needsSpace: index !== words.length - 1,
      }));
    }

    const parts =
      splitBy === "words"
        ? currentText.split(" ")
        : splitBy === "lines"
          ? currentText.split("\n")
          : currentText.split(splitBy);

    return parts.map((part, index) => ({
      characters: [part],
      needsSpace: index !== parts.length - 1,
    }));
  }, [currentText, splitBy]);

  const handleIndexChange = useCallback(
    (newIndex) => {
      setCurrentTextIndex(newIndex);
      onNext?.(newIndex);
    },
    [onNext]
  );

  const next = useCallback(() => {
    const nextIndex =
      currentIndex === safeTexts.length - 1
        ? loop
          ? 0
          : currentIndex
        : currentIndex + 1;

    if (nextIndex !== currentIndex) {
      handleIndexChange(nextIndex);
    }
  }, [currentIndex, safeTexts.length, loop, handleIndexChange]);

  const previous = useCallback(() => {
    const previousIndex =
      currentIndex === 0
        ? loop
          ? safeTexts.length - 1
          : currentIndex
        : currentIndex - 1;

    if (previousIndex !== currentIndex) {
      handleIndexChange(previousIndex);
    }
  }, [currentIndex, safeTexts.length, loop, handleIndexChange]);

  const jumpTo = useCallback(
    (index) => {
      const validIndex = Math.max(
        0,
        Math.min(index, safeTexts.length - 1)
      );

      if (validIndex !== currentIndex) {
        handleIndexChange(validIndex);
      }
    },
    [safeTexts.length, currentIndex, handleIndexChange]
  );

  const reset = useCallback(() => {
    if (currentIndex !== 0) {
      handleIndexChange(0);
    }
  }, [currentIndex, handleIndexChange]);

  useImperativeHandle(
    ref,
    () => ({
      next,
      previous,
      jumpTo,
      reset,
    }),
    [next, previous, jumpTo, reset]
  );

  const getStaggerDelay = useCallback(
    (index, total) => {
      if (staggerFrom === "first") {
        return index * staggerDuration;
      }

      if (staggerFrom === "last") {
        return (total - 1 - index) * staggerDuration;
      }

      if (staggerFrom === "center") {
        const center = Math.floor(total / 2);
        return Math.abs(center - index) * staggerDuration;
      }

      if (staggerFrom === "random") {
        const randomIndex = Math.floor(Math.random() * total);
        return Math.abs(randomIndex - index) * staggerDuration;
      }

      if (typeof staggerFrom === "number") {
        return Math.abs(staggerFrom - index) * staggerDuration;
      }

      return 0;
    },
    [staggerFrom, staggerDuration]
  );

  useEffect(() => {
    if (!auto || prefersReducedMotion || safeTexts.length <= 1) {
      return;
    }

    const intervalId = setInterval(next, rotationInterval);

    return () => clearInterval(intervalId);
  }, [
    auto,
    prefersReducedMotion,
    next,
    rotationInterval,
    safeTexts.length,
  ]);

  const totalCharacters = elements.reduce(
    (sum, word) => sum + word.characters.length,
    0
  );

  return (
    <motion.span
      className={cx("text-rotate", mainClassName)}
      layout
      transition={transition}
      {...props}
    >
      <span className="text-rotate__sr-only">
        {currentText}
      </span>

      <AnimatePresence
        mode={animatePresenceMode}
        initial={animatePresenceInitial}
      >
        <motion.span
          key={currentIndex}
          className={cx(
            "text-rotate__content",
            splitBy === "lines" && "text-rotate__content--lines"
          )}
          layout
          aria-hidden="true"
        >
          {elements.map((word, wordIndex) => {
            const previousCharacters = elements
              .slice(0, wordIndex)
              .reduce(
                (sum, item) => sum + item.characters.length,
                0
              );

            return (
              <span
                key={wordIndex}
                className={cx(
                  "text-rotate__word",
                  splitLevelClassName
                )}
              >
                {word.characters.map((character, charIndex) => (
                  <motion.span
                    key={charIndex}
                    initial={prefersReducedMotion ? false : initial}
                    animate={animate}
                    exit={prefersReducedMotion ? undefined : exit}
                    transition={{
                      ...transition,
                      delay: prefersReducedMotion
                        ? 0
                        : getStaggerDelay(
                            previousCharacters + charIndex,
                            totalCharacters
                          ),
                    }}
                    className={cx(
                      "text-rotate__character",
                      elementLevelClassName
                    )}
                  >
                    {character}
                  </motion.span>
                ))}

                {word.needsSpace && (
                  <span className="text-rotate__space"> </span>
                )}
              </span>
            );
          })}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
});

TextRotate.displayName = "TextRotate";

export { TextRotate };
