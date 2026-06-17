"use client";

import { useState } from "react";

export default function Home() {
  const [isOn, setIsOn] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  return (
    <main
      className={`h-screen transition-all duration-500 flex flex-col items-center justify-center ${
        isOn ? "bg-white text-black" : "bg-black text-white"
      }`}
    >
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-2">
          Torch Premium™
        </h1>

        <p className="opacity-70 mb-8">
          Enterprise Lighting Platform
        </p>

        {!isOn ? (
          <button
            onClick={() => setIsOn(true)}
            className="bg-yellow-500 text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
          >
            TURN ON
          </button>
        ) : (
          <>
            <div className="mb-6">
              <p>Brightness Score: 99.8%</p>
              <p>Photon Engine: Running</p>
              <p>Cloud Luminosity: Active</p>
            </div>

            <button
              onClick={() => setShowPaywall(true)}
              className="bg-red-500 text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
            >
              TURN OFF
            </button>
          </>
        )}

        <p className="mt-10 text-sm opacity-50">
          Trusted by 0 Fortune 500 Companies
        </p>
      </div>

      {showPaywall && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-white text-black rounded-3xl p-8 w-[350px] shadow-2xl">
            <h2 className="text-2xl font-bold mb-3">
              Torch Shutdown License
            </h2>

            <p className="text-gray-600 mb-5">
              Turning off your flashlight requires an active enterprise
              shutdown license.
            </p>

            <div className="text-4xl font-bold mb-6">
              Rp 2.000
            </div>

            <button className="w-full bg-black text-white py-3 rounded-xl font-bold">
              Pay with QRIS
            </button>

            <button
              onClick={() => setShowPaywall(false)}
              className="w-full mt-3 border py-3 rounded-xl"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}
    </main>
  );
}