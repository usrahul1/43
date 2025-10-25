"use client";
import React from "react";

export default function FinalMessage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white font-sans text-center">
      <div className="space-y-6">
        <p className="text-2xl md:text-3xl font-medium">
          "Will be waiting for your call, neeku nacchuddi chestavu ani ankuntuu"
        </p>
        <p className="text-xl md:text-2xl font-light">~ "Rakul"</p>
        <a
          href="tel:+916303883383"
          className="inline-block mt-8 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300"
        >
          📞 Call Now
        </a>
      </div>
    </div>
  );
}
