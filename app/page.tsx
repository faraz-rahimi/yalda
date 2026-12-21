"use client";

import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  RotateCw,
  Heart,
  Moon,
  Star,
  ArrowDown,
  BookOpen,
  WandSparkles,
} from "lucide-react";
import gsap from "gsap";
import { getRandomFaal } from "./_lib/FalPicker";

type Faal = ReturnType<typeof getRandomFaal>;

const STORAGE_KEY = "yalda-saved-faal";

const decorations = [
  { type: "watermelon", left: "7%", height: 125, size: 43, angle: 9, delay: 0 },
  { type: "star", left: "24%", height: 85, size: 27, angle: 7, delay: 0.5 },
  {
    type: "pomegranate",
    left: "43%",
    height: 110,
    size: 43,
    angle: 8,
    delay: 1,
  },
  { type: "moon", left: "68%", height: 95, size: 34, angle: 7, delay: 0.3 },
  {
    type: "watermelon",
    left: "89%",
    height: 135,
    size: 43,
    angle: 9,
    delay: 0.8,
  },
];

function Watermelon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path
        d="M7 17C17 8 47 8 57 17L32 54L7 17Z"
        fill="#16A34A"
        stroke="#86EFAC"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 19C21 12 43 12 52 19L32 48L12 19Z" fill="#F04455" />
      <path
        d="M17 21L21 23M27 19L28 23M38 19L37 23M47 22L43 25"
        stroke="#7F1D1D"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Pomegranate({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path
        d="M23 15L19 5L28 10L32 3L37 10L46 5L42 16"
        fill="#16A34A"
        stroke="#86EFAC"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 13C18 13 9 23 10 37C11 51 20 59 32 59C44 59 53 51 54 37C55 23 46 13 32 13Z"
        fill="#DC263D"
        stroke="#FDA4AF"
        strokeWidth="2"
      />
      <path
        d="M23 27C25 22 29 20 33 21"
        stroke="#FECACA"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="23" cy="39" r="2" fill="#FCA5A5" />
      <circle cx="34" cy="34" r="2" fill="#FCA5A5" />
      <circle cx="41" cy="43" r="2" fill="#FCA5A5" />
      <circle cx="30" cy="48" r="2" fill="#FCA5A5" />
    </svg>
  );
}

function DecorationIcon({ type, size }: { type: string; size: number }) {
  if (type === "watermelon") return <Watermelon size={size} />;
  if (type === "pomegranate") return <Pomegranate size={size} />;

  if (type === "moon") {
    return (
      <Moon size={size} fill="#FBBF24" stroke="#FDE68A" strokeWidth={1.5} />
    );
  }

  return <Star size={size} fill="#FBBF24" stroke="#FDE68A" strokeWidth={1.5} />;
}

export default function Home() {
  const [faal, setFaal] = useState<Faal | null>(null);
  const [loaded, setLoaded] = useState(false);

  const hangingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const targetX = useRef(0);
  const targetY = useRef(0);

  // Restore saved fortune
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (
          typeof parsed.poem === "string" &&
          typeof parsed.interpretation === "string"
        ) {
          setFaal(parsed as Faal);
        }
      }
    } catch (error) {
      console.error("Could not restore saved fortune:", error);
    }

    setLoaded(true);
  }, []);

  // Hanging decorations and mouse interaction
  useEffect(() => {
    const elements = hangingRefs.current.filter(
      (element): element is HTMLDivElement => element !== null,
    );

    const animations = elements.map((element, index) => {
      const item = decorations[index];

      return gsap.to(element, {
        rotation: item.angle,
        duration: 3 + item.delay,
        delay: item.delay,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "top center",
      });
    });

    const handleMouseMove = (event: MouseEvent) => {
      targetX.current = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY.current = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleMouseLeave = () => {
      targetX.current = 0;
      targetY.current = 0;
    };

    const update = () => {
      mouseX.current += (targetX.current - mouseX.current) * 0.04;
      mouseY.current += (targetY.current - mouseY.current) * 0.04;

      elements.forEach((element, index) => {
        const direction = index % 2 === 0 ? 1 : -1;

        gsap.set(element, {
          x: mouseX.current * 8 * direction,
          rotationY: mouseX.current * 7 * direction,
          rotationX: mouseY.current * -4,
        });
      });
    };

    gsap.ticker.add(update);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      animations.forEach((animation) => animation.kill());
      gsap.ticker.remove(update);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  function handleGetFaal() {
    try {
      const newFaal = getRandomFaal();

      setFaal(newFaal);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFaal));
    } catch (error) {
      console.error("Faal error:", error);
    }
  }

  return (
    <main
      dir="rtl"
      className="relative isolate min-h-screen overflow-hidden bg-[#101329] text-white"
    >
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #27264d 0%, #141831 42%, #101329 80%)",
        }}
      />

      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-4/5 -translate-x-1/2 rounded-full bg-red-500/10 blur-[120px]" />

      {/* Decorative stars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Star
          className="absolute left-[12%] top-[35%] text-yellow-300/50"
          size={15}
        />
        <Star
          className="absolute right-[13%] top-[48%] text-pink-300/40"
          size={20}
        />
        <Sparkles
          className="absolute left-[45%] top-[20%] text-blue-300/40"
          size={20}
        />
        <Moon
          className="absolute right-[8%] top-[75%] text-yellow-200/30"
          size={25}
        />
      </div>

      {/* Hanging decorations */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-52 overflow-hidden sm:h-64">
        {decorations.map((item, index) => (
          <div
            key={index}
            ref={(element) => {
              hangingRefs.current[index] = element;
            }}
            className="absolute top-0 flex flex-col items-center will-change-transform"
            style={{
              left: item.left,
              transformOrigin: "top center",
            }}
          >
            <div className="h-2 w-2 rounded-full bg-red-300 shadow-[0_0_12px_#f87171]" />

            <div
              className="w-px bg-gradient-to-b from-red-200/80 via-pink-300/50 to-transparent"
              style={{ height: item.height }}
            />

            <div className="-mt-px h-2 w-2 rounded-full bg-red-300" />

            <div className="-mt-1 flex items-center justify-center rounded-full border border-white/10 bg-[#242440]/80 p-2 shadow-xl backdrop-blur-md">
              <DecorationIcon type={item.type} size={item.size} />
            </div>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-10">
        <a href="/" className="text-xl font-black tracking-tight">
          Yalda<span className="text-red-400">.</span>
        </a>

        <a
          href="#faal"
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:border-red-400/50 hover:bg-red-500/10"
        >
          <Sparkles size={16} className="text-red-300" />
          فال حافظ
        </a>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex min-h-110 max-w-5xl flex-col items-center justify-center px-5 pb-12 pt-16 text-center sm:min-h-125">
        <div className="mb-6 flex items-center gap-3 rounded-full border border-red-300/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-200">
          <Moon size={17} />
          بلندترین شب سال
          <Star size={15} />
        </div>

        <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-7xl md:text-8xl">
          شب <span className="text-red-400">یلدا</span>
          <br />
          <span className="text-white">مبارک!</span>
        </h1>

        <p className="mt-6 max-w-lg text-sm leading-8 text-slate-300 sm:text-base">
          طولانی‌ترین شب سال، پر از خاطره‌های شیرین، قصه‌های قدیمی و آرزوهای
          قشنگ.
        </p>

        <a
          href="#faal"
          className="group mt-8 flex items-center gap-3 rounded-2xl bg-red-500 px-7 py-4 font-bold text-white shadow-lg shadow-red-500/20 transition hover:-translate-y-1 hover:bg-red-400 active:scale-95"
        >
          <WandSparkles size={20} />
          شروع ماجراجویی یلدایی
          <ArrowDown
            size={18}
            className="transition-transform group-hover:translate-y-1"
          />
        </a>

        <div className="mt-12 flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px w-8 bg-white/20" />
          یک شب به‌یادماندنی
          <span className="h-px w-8 bg-white/20" />
        </div>
      </section>

      {/* Fortune */}
      <section
        id="faal"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-10 px-5 pb-24 pt-12 sm:px-8"
      >
        <div className="mb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-red-300">
            <BookOpen size={19} />
            <span className="text-sm font-semibold">سنت زیبای شب یلدا</span>
          </div>

          <h2 className="text-3xl font-black sm:text-4xl">
            فال <span className="text-red-400">حافظ</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-400">
            نیت کن، دلت را به حافظ بسپار و فالت را بگیر.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#1B1D38]/80 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-9">
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-red-500/10 blur-3xl" />

            <div className="relative flex flex-col items-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-300/20 bg-red-500/10 text-red-300">
                <BookOpen size={27} />
              </div>

              <h3 className="text-xl font-black text-white sm:text-2xl">
                {faal ? "فال امشب شما" : "آماده‌ای فالت را بگیری؟"}
              </h3>

              <p className="mt-3 text-sm text-slate-400">
                {faal
                  ? "فال شما ذخیره شده است و می‌توانید دوباره آن را بخوانید."
                  : "چند لحظه چشم‌هایت را ببند و نیت کن."}
              </p>

              <button
                onClick={handleGetFaal}
                className="group mt-7 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-red-500 to-rose-700 px-8 py-4 font-bold text-white shadow-lg shadow-red-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-red-500/30 active:scale-95"
              >
                {faal ? (
                  <RotateCw
                    size={20}
                    className="transition-transform group-hover:rotate-180"
                  />
                ) : (
                  <Sparkles size={20} />
                )}

                {faal ? "گرفتن فال جدید" : "فالم را بگیر"}
              </button>
            </div>

            {/* Fortune result */}
            {loaded && faal && (
              <div className="relative mt-10">
                <div className="mb-7 flex items-center justify-center gap-3">
                  <div className="h-px flex-1 bg-white/10" />
                  <Sparkles size={17} className="text-red-300" />
                  <span className="text-sm font-bold text-red-200">
                    نتیجه فال شما
                  </span>
                  <Sparkles size={17} className="text-red-300" />
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {/* Poem card */}
                  <div className="relative flex min-h-[340px] flex-col overflow-hidden rounded-3xl border border-red-300/15 bg-[#242440] p-5 sm:p-7">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-300">
                        <BookOpen size={20} />
                      </div>

                      <div>
                        <h3 className="font-bold text-white">غزل حافظ</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          شعر فال شما
                        </p>
                      </div>
                    </div>

                    {/* Fade edges + scroll */}
                    <div
                      className="relative flex-1 overflow-hidden"
                      style={{
                        maskImage:
                          "linear-gradient(to bottom, transparent 0%, black 13%, black 87%, transparent 100%)",
                        WebkitMaskImage:
                          "linear-gradient(to bottom, transparent 0%, black 13%, black 87%, transparent 100%)",
                      }}
                    >
                      <p
                        className="h-full max-h-72.5 overflow-y-auto whitespace-pre-line px-2 py-5 text-center text-base leading-10 text-slate-100 sm:text-lg"
                        style={{
                          scrollbarWidth: "none",
                          msOverflowStyle: "none",
                        }}
                      >
                        {faal.poem}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-3 border-t border-white/10 pt-4 text-red-300">
                      <Heart size={16} fill="currentColor" />
                      <span className="text-xs">با عشق از دیوان حافظ</span>
                      <Heart size={16} fill="currentColor" />
                    </div>
                  </div>

                  {/* Interpretation card */}
                  <div className="relative flex min-h-85 flex-col overflow-hidden rounded-3xl border border-blue-300/10 bg-gradient-to-br from-[#252846] to-[#1D203B] p-5 sm:p-7">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                        <Sparkles size={20} />
                      </div>

                      <div>
                        <h3 className="font-bold text-white">تعبیر فال</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          پیامی برای امشب شما
                        </p>
                      </div>
                    </div>

                    <div className="flex-1 rounded-2xl border border-white/5 bg-black/10 p-5">
                      <p className="text-justify text-sm leading-9 text-slate-200 sm:text-base">
                        {faal.interpretation}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-xs text-blue-200/70">
                      <Moon size={15} />
                      <span>امیدواریم فالت پر از اتفاق‌های خوب باشد.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 px-5 py-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-2 text-red-300">
          <Moon size={18} />
          <span className="font-black">Yalda.</span>
        </div>

        <p className="text-xs text-slate-500">
          شبی پر از عشق، امید و خاطره‌های شیرین
        </p>
      </footer>
    </main>
  );
}
