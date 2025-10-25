"use client";
import React, { useEffect, useState } from "react";
import Typewriter from "../components/Typewriter";
import { useRouter } from "next/navigation";

const allowedNames = [
  "divya",
  "divyani",
  "jyothi",
  "kothi",
  "jagadala jyothi divyani",
];

const IntroPage = () => {
  const [showInput, setShowInput] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [typewriterDone, setTypewriterDone] = useState(false);
  const router = useRouter();

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (allowedNames.includes(name.trim().toLowerCase())) {
      router.push("/drag-game");
      setError(false);
      setShake(false);
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleTypewriterFinish = () => {
    setTypewriterDone(true);
  };

  useEffect(() => {
    if (typewriterDone) {
      setShowInput(true);
      setTimeout(() => setFadeIn(true), 100);
    }
  }, [typewriterDone]);

  return (
    <div
      className={`flex h-[100svh] items-center justify-center bg-black font-sans transition-colors duration-500 ${
        shake ? "animate-shake bg-red-700" : ""
      }`}
    >
      {!showInput ? (
        <h1 className="text-4xl md:text-6xl font-bold text-center text-white">
          <Typewriter
            texts={["Hey", "Neeku konni cheppali", "But before that"]}
            typingSpeed={60}
            deletingSpeed={30}
            pauseBetween={1500}
            loop={false}
            cursor={true}
            onFinished={handleTypewriterFinish}
          />
        </h1>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={`transition-opacity duration-1000 ${
            fadeIn ? "opacity-100" : "opacity-0"
          } flex flex-col gap-6`}
        >
          <div className="flex flex-col gap-2 max-w-md w-full">
            <p className="text-white text-3xl md:text-4xl font-semibold">
              What's your name?
            </p>

            <div className="flex items-center border-b-2 border-white">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type here..."
                className="flex-1 bg-transparent text-white text-2xl md:text-3xl font-medium placeholder-gray-400 focus:outline-none py-2"
                autoFocus
              />
              <button
                type="submit"
                className="text-white text-3xl ml-4 hover:text-green-400 transition"
              >
                ➔
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-lg mt-2 text-left">
              Try again, maybe with your nickname?
            </p>
          )}
        </form>
      )}

      <style jsx>{`
        @keyframes shake {
          0% {
            transform: translateX(0px);
          }
          25% {
            transform: translateX(-10px);
          }
          50% {
            transform: translateX(10px);
          }
          75% {
            transform: translateX(-10px);
          }
          100% {
            transform: translateX(0px);
          }
        }
        .animate-shake {
          animation: shake 0.5s;
        }
      `}</style>
    </div>
  );
};

export default IntroPage;
