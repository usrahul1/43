"use client";
import React, { useEffect, useState } from "react";

type TypewriterProps = {
  texts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseBetween?: number;
  loop?: boolean;
  cursor?: boolean;
  onFinished?: () => void;
};

const Typewriter: React.FC<TypewriterProps> = React.memo(
  ({
    texts,
    typingSpeed = 60,
    deletingSpeed = 30,
    pauseBetween = 1500,
    loop = false,
    cursor = true,
    onFinished,
  }) => {
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [index, setIndex] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
      if (!texts || texts.length === 0) return;
      if (finished) return;

      const currentText = texts[index] || "";
      let timer: NodeJS.Timeout;

      if (!isDeleting && text.length < currentText.length) {
        timer = setTimeout(() => {
          setText((prev) => prev + currentText.charAt(prev.length));
        }, typingSpeed);
      } else if (isDeleting && text.length > 0) {
        timer = setTimeout(() => {
          setText((prev) => prev.slice(0, -1));
        }, deletingSpeed);
      } else {
        // Finished typing or deleting
        if (!isDeleting && text.length === currentText.length) {
          timer = setTimeout(() => setIsDeleting(true), pauseBetween);
        } else if (isDeleting && text.length === 0) {
          setIsDeleting(false);
          setIndex((prev) => {
            const nextIndex = prev + 1;
            if (nextIndex >= texts.length) {
              if (loop) return 0;
              setFinished(true);
              // ✅ Defer onFinished to next tick
              if (onFinished) setTimeout(() => onFinished(), 0);
              return prev;
            }
            return nextIndex;
          });
        }
      }

      return () => clearTimeout(timer);
    }, [
      text,
      isDeleting,
      index,
      texts,
      typingSpeed,
      deletingSpeed,
      pauseBetween,
      loop,
      finished,
      onFinished,
    ]);

    return (
      <span className="relative">
        {text}
        {cursor && !finished && (
          <span
            className="ml-1 animate-blink"
            style={{ display: "inline-block" }}
            aria-hidden="true"
          >
            |
          </span>
        )}
        <style jsx>{`
          .animate-blink {
            animation: blink 1s step-start infinite;
          }
          @keyframes blink {
            50% {
              opacity: 0;
            }
          }
        `}</style>
      </span>
    );
  }
);

export default Typewriter;
