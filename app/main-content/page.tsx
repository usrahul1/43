"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const sections = [
  {
    title: "Saradakeee adhi,chilluuuuu",
    text: "Chala rojulu ayyindi ala etakarinchi so ala saradagaa.🫣",
  },
  {
    title: "Neekoti cheppana??",
    text: "Ippati varaku chala mandini chusa, chala manditho matlada kuda. Kani evvaru nuv chesinantha impact cheyle na meedha. Right from start asala neetho matladadame, it was very weird and almost like heavenly.",
  },
  {
    title: "Yes, na tappe adhi.",
    text: "Ofcourse na tappe adhi, neetho ala pravartinchadam. I regret talking like that. Chala time ayyindi kuda, maybe we can move on from that, you must have changed and I have changed too.",
  },
  {
    title: "Finally.....",
    text: "After all this time, inni rojulu taruvatha, do you think we can start again?? Without mistakes, just iddaram, sharing smiles, memories and stories.",
  },
];

export default function MainContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const isScrolling = useRef(false);
  const scrollDelta = useRef(0);
  const hasStartedAudio = useRef(false);

  const scrollToIndex = (index: number) => {
    const container = containerRef.current;
    if (!container) return;

    if (index < sections.length) {
      // Scroll horizontally
      container.scrollTo({
        left: index * container.clientWidth,
        top: 0,
        behavior: "smooth",
      });
    } else {
      // Scroll vertically to final section
      container.scrollTo({
        left: 0,
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  // Desktop wheel scroll
  const handleWheel = (e: WheelEvent) => {
    e.preventDefault();
    if (isScrolling.current) return;

    scrollDelta.current += e.deltaY;
    const threshold = 50;

    if (scrollDelta.current > threshold) {
      scrollDelta.current = 0;
      if (currentIndex < sections.length) setCurrentIndex((prev) => prev + 1);
      isScrolling.current = true;
      setTimeout(() => (isScrolling.current = false), 600);
    } else if (scrollDelta.current < -threshold) {
      scrollDelta.current = 0;
      setCurrentIndex((prev) => Math.max(prev - 1, 0));
      isScrolling.current = true;
      setTimeout(() => (isScrolling.current = false), 600);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener("wheel", handleWheel, { passive: false });

    const handleFirstInteraction = () => {
      if (!hasStartedAudio.current && audioRef.current) {
        audioRef.current.muted = false;
        audioRef.current
          .play()
          .then(() => {
            hasStartedAudio.current = true;
            toast.success("Music started! 🎵");
          })
          .catch(() => console.log("Autoplay blocked"));
      }
    };

    window.addEventListener("click", handleFirstInteraction, { once: true });
    window.addEventListener("touchstart", handleFirstInteraction, {
      once: true,
    });

    return () => {
      container.removeEventListener("wheel", handleWheel);
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  useEffect(() => {
    scrollToIndex(currentIndex);
  }, [currentIndex]);

  return (
    <>
      <Toaster position="top-center" />
      <div
        ref={containerRef}
        className="w-screen h-screen overflow-y-auto overflow-x-hidden bg-black text-white relative"
      >
        {/* Background audio */}
        <audio ref={audioRef} loop muted>
          <source src="/music/song.mp3" type="audio/mpeg" />
        </audio>

        {/* Horizontal sections */}
        <div className="flex flex-nowrap w-full h-screen">
          {sections.map((section, index) => (
            <section
              key={index}
              className="flex-shrink-0 w-screen h-screen flex flex-col justify-center items-center text-center p-10 font-sans font-bold bg-black text-white"
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-4xl md:text-6xl mb-8 font-bold"
              >
                {section.title.includes("chilluuuuu") ? (
                  <>
                    Saradakeee adhi,{" "}
                    <span className="border-b-2 border-white pb-1 mt-2 inline-block">
                      chilluuuuu
                    </span>
                  </>
                ) : section.title.includes("na tappe adhi") ? (
                  <>
                    Yes,{" "}
                    <span className="border-b-2 border-white pb-1 mt-2 inline-block">
                      na tappe adhi
                    </span>
                    .
                  </>
                ) : (
                  section.title
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.9 }}
                className="max-w-3xl text-xl md:text-2xl font-medium leading-relaxed text-white"
              >
                {section.text}
              </motion.p>

              {/* Previous/Left Button */}
              {currentIndex > 0 && (
                <button
                  onClick={() =>
                    setCurrentIndex((prev) => Math.max(prev - 1, 0))
                  }
                  className="fixed bottom-8 left-1/4 transform -translate-x-1/2 bg-white text-black p-3 rounded-full shadow-lg animate-bounce md:hidden z-50"
                >
                  ⬅️
                </button>
              )}

              {/* Next/Right or Down Button */}
              {currentIndex < sections.length - 1 ? (
                <button
                  onClick={() =>
                    setCurrentIndex((prev) =>
                      Math.min(prev + 1, sections.length - 1)
                    )
                  }
                  className="fixed bottom-8 right-1/4 transform translate-x-1/2 bg-white text-black p-3 rounded-full shadow-lg animate-bounce md:hidden z-50"
                >
                  ➡️
                </button>
              ) : (
                <button
                  onClick={() => {
                    const container = containerRef.current;
                    if (container) {
                      container.scrollTo({
                        left: 0,
                        top: container.scrollHeight,
                        behavior: "smooth",
                      });
                    }
                  }}
                  className="fixed bottom-8 right-1/4 transform translate-x-1/2 bg-white text-black p-3 rounded-full shadow-lg animate-bounce md:hidden z-50"
                >
                  ⬇️
                </button>
              )}
            </section>
          ))}
        </div>

        {/* Final vertical section */}
        <section className="min-h-screen flex flex-col items-center justify-center bg-black text-white font-sans text-center p-10">
          <div className="space-y-6">
            <p className="text-2xl md:text-3xl font-medium">
              Will be waiting for your call, neeku nacchuddi chestavu ani
              ankuntuu
            </p>
            <p className="text-xl md:text-2xl font-light">~ Rakul</p>
            <a
              href="tel:+916303883383"
              className="inline-block mt-8 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300"
            >
              📞 Matladtava?
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
