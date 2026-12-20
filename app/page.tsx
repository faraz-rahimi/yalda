"use client";

import Image from "next/image";
import { useState } from "react";
import { Sparkles, RotateCw, Heart } from "lucide-react";

import HeroImage from "./_Assets/Hero.png";
import { getRandomFaal } from "./_lib/FalPicker";

type Faal = ReturnType<typeof getRandomFaal>;

export default function Home() {
  const [faal, setFaal] = useState<Faal | null>(null);

  function handleGetFaal() {
    setFaal(getRandomFaal());
  }

  return (
    <main
      dir="rtl"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-stone-950"
    >
      {/* Background Image */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={HeroImage}
          alt="شب یلدا"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Background Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-black/40" />

      {/* Page Content */}
      <div className="relative z-20 flex min-h-svh flex-col">
        {/* Header */}
        <header className="flex justify-center px-4 pt-10 sm:pt-14">
          <h1 className="text-center text-4xl font-black text-amber-200 drop-shadow-lg sm:text-5xl md:text-6xl">
            یلدا مبارک باد
          </h1>
        </header>

        {/* Main Section */}
        <section className="flex flex-1 items-center justify-center px-5 py-12 md:justify-end md:px-16 lg:px-24">
          <div className="flex w-full max-w-xl flex-col items-center gap-7 md:items-end">
            {/* Button */}
            <button
              onClick={handleGetFaal}
              className="flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl border border-amber-300 bg-amber-800 px-8 py-4 text-xl font-bold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-amber-700 hover:shadow-amber-500/20 active:scale-95 sm:w-auto"
            >
              {faal ? <RotateCw size={23} /> : <Sparkles size={23} />}

              {faal ? "فال بعدی" : "فالتو بگیر"}
            </button>

            {/* Faal Card */}
            {faal && (
              <article
                className="w-full justify-center rounded-3xl border-2 border-amber-300/70 bg-stone-950/90 p-5 shadow-2xl backdrop-blur-xl sm:p-8"
                aria-live="polite"
              >
                <div className="mb-6 flex items-center justify-center gap-3 border-b border-amber-300/30 pb-5">
                  <Sparkles className="text-amber-300" size={22} />

                  <h2 className="text-xl font-bold text-amber-200 sm:text-2xl">
                    فال حافظ شما
                  </h2>

                  <Sparkles className="text-amber-300" size={22} />
                </div>

                {/* Poem */}
                <div className="max-h-96 overflow-y-auto">
                  <p className="whitespace-pre-line text-center text-base leading-9 text-stone-100 sm:text-lg sm:leading-10">
                    {faal.poem}
                  </p>
                </div>

                {/* Divider */}
                <div className="my-7 flex items-center gap-3">
                  <div className="h-px flex-1 bg-amber-300/40" />
                  <Heart size={20} className="fill-amber-400 text-amber-400" />
                  <div className="h-px flex-1 bg-amber-300/40" />
                </div>

                {/* Interpretation */}
                <h3 className="mb-3 text-lg font-bold text-amber-200">
                  تعبیر فال
                </h3>

                <p className="text-justify text-sm leading-8 text-stone-200 sm:text-base sm:leading-9">
                  {faal.interpretation}
                </p>
              </article>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
