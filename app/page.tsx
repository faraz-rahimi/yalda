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
  Gift,
  Download,
  Users,
  Send,
  UserRound,
  MessageCircle,
  Smile,
  Check,
  Sun,
} from "lucide-react";
import gsap from "gsap";
import { getRandomFaal } from "./_lib/FalPicker";

type Faal = ReturnType<typeof getRandomFaal>;
type Category = "romantic" | "friendly" | "family" | "formal" | "fun";

type CardFields = {
  recipient: string;
  opening: string;
  sentence: string;
  wish: string;
  memory: string;
  sender: string;
};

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

const categories: {
  id: Category;
  title: string;
  description: string;
  icon: typeof Heart;
  color: string;
  greeting: string;
  defaultOpening: string;
  defaultSentence: string;
  defaultWish: string;
  defaultMemory: string;
  closing: string;
}[] = [
  {
    id: "romantic",
    title: "عاشقانه",
    description: "برای کسی که دوستش داری",
    icon: Heart,
    color: "#FB7185",
    greeting: "یلدای عاشقانه",
    defaultOpening: "امشب که بلندترین شب ساله، دلم می‌خواد بهت بگم...",
    defaultSentence: "بودنت قشنگ‌ترین اتفاق زندگی منه.",
    defaultWish:
      "امیدوارم همیشه لبخند روی لبات باشه و کنار هم کلی خاطره بسازیم.",
    defaultMemory: "هیچ‌وقت لحظه‌های قشنگی که کنار تو داشتم رو فراموش نمی‌کنم.",
    closing: "با تمام عشق، یلدات مبارک ❤️",
  },
  {
    id: "friendly",
    title: "دوستانه",
    description: "برای رفیق‌های صمیمی",
    icon: Users,
    color: "#60A5FA",
    greeting: "یلدای رفاقتی",
    defaultOpening: "رفیق جان، توی این شب طولانی...",
    defaultSentence: "خواستم بگم داشتن رفیقی مثل تو واقعاً نعمته!",
    defaultWish: "امیدوارم همیشه دلت شاد و جیبت پرپول باشه!",
    defaultMemory: "خاطره‌های خنده‌دارمون همیشه یکی از بهترین بخش‌های زندگیمن.",
    closing: "رفیقتم، همیشه! یلدات مبارک 🍉",
  },
  {
    id: "family",
    title: "خانوادگی",
    description: "برای عزیزان خانواده",
    icon: Heart,
    color: "#FBBF24",
    greeting: "یلدای خانوادگی",
    defaultOpening: "عزیز دلم، در این شب زیبا...",
    defaultSentence: "می‌خوام بدونی که چقدر بودنت برام ارزشمنده.",
    defaultWish: "آرزو می‌کنم همیشه سلامت، خوشحال و خندون باشی.",
    defaultMemory: "دورهمی‌ها و لحظه‌های کنار تو همیشه برای من عزیزن.",
    closing: "از ته دل دوستت دارم. یلدات مبارک ❤️",
  },
  {
    id: "formal",
    title: "رسمی",
    description: "برای همکار و آشنایان",
    icon: Send,
    color: "#A78BFA",
    greeting: "تبریک شب یلدا",
    defaultOpening: "فرارسیدن شب یلدا را به شما تبریک عرض می‌کنم.",
    defaultSentence:
      "امیدوارم این شب زیبا آغازگر روزهایی سرشار از موفقیت باشد.",
    defaultWish: "برای شما و خانواده محترمتان سلامتی، آرامش و شادی آرزو دارم.",
    defaultMemory: "از همراهی و محبت شما صمیمانه سپاسگزارم.",
    closing: "با آرزوی بهترین‌ها، شب یلدایتان مبارک.",
  },
  {
    id: "fun",
    title: "بامزه",
    description: "برای آدم‌های پایه و شوخ",
    icon: Smile,
    color: "#34D399",
    greeting: "یلدات مبارک!",
    defaultOpening: "هی تو! آره خودت، هندونه‌خور حرفه‌ای!",
    defaultSentence: "امیدوارم امشب انقدر بخندی که فکت درد بگیره!",
    defaultWish:
      "آرزوم اینه که جیبت مثل انار پرپول و دلت مثل هندونه شیرین باشه!",
    defaultMemory: "هنوزم یاد اون سوتی خفن می‌افتم، خنده‌م می‌گیره!",
    closing: "حالا برو هندونه‌تو بخور! یلدات مبارک 😂",
  },
];

const initialFields: CardFields = {
  recipient: "",
  opening: "",
  sentence: "",
  wish: "",
  memory: "",
  sender: "",
};

function Watermelon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path
        d="M7 17C17 8 47 8 57 17L32 54L7 17Z"
        fill="var(--green)"
        stroke="var(--green-light)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 19C21 12 43 12 52 19L32 48L12 19Z" fill="var(--primary)" />
      <path
        d="M17 21L21 23M27 19L28 23M38 19L37 23M47 22L43 25"
        stroke="var(--red-deep)"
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
        fill="var(--green)"
        stroke="var(--green-light)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 13C18 13 9 23 10 37C11 51 20 59 32 59C44 59 53 51 54 37C55 23 46 13 32 13Z"
        fill="var(--primary-dark)"
        stroke="var(--primary-light)"
        strokeWidth="2"
      />
      <path
        d="M23 27C25 22 29 20 33 21"
        stroke="var(--red-pale)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="23" cy="39" r="2" fill="var(--red-light)" />
      <circle cx="34" cy="34" r="2" fill="var(--red-light)" />
      <circle cx="41" cy="43" r="2" fill="var(--red-light)" />
      <circle cx="30" cy="48" r="2" fill="var(--red-light)" />
    </svg>
  );
}

function DecorationIcon({ type, size }: { type: string; size: number }) {
  if (type === "watermelon") return <Watermelon size={size} />;
  if (type === "pomegranate") return <Pomegranate size={size} />;

  if (type === "moon") {
    return (
      <Moon
        size={size}
        fill="var(--gold)"
        stroke="var(--gold-light)"
        strokeWidth={1.5}
      />
    );
  }

  return (
    <Star
      size={size}
      fill="var(--gold)"
      stroke="var(--gold-light)"
      strokeWidth={1.5}
    />
  );
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  if (!text.trim()) return y;

  const words = text.trim().split(/\s+/);
  let line = "";
  let currentY = y;

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;

    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }

  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }

  return currentY;
}

export default function Home() {
  const [faal, setFaal] = useState<Faal | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [category, setCategory] = useState<Category>("romantic");
  const [fields, setFields] = useState<CardFields>(initialFields);
  const [downloaded, setDownloaded] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const hangingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const targetX = useRef(0);
  const targetY = useRef(0);

  const selectedCategory = categories.find((item) => item.id === category)!;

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

  function updateField(key: keyof CardFields, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
    setDownloaded(false);
  }

  function changeCategory(nextCategory: Category) {
    setCategory(nextCategory);
    setFields(initialFields);
    setDownloaded(false);
  }

  function downloadCard() {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const themeRoot =
      document.querySelector<HTMLElement>("[data-theme]") ??
      document.documentElement;

    const themeColor = (name: string) =>
      getComputedStyle(themeRoot).getPropertyValue(name).trim();

    canvas.width = 1200;
    canvas.height = 1500;

    const width = canvas.width;
    const height = canvas.height;
    const selected = selectedCategory;
    const accent = selected.color;

    const background = ctx.createLinearGradient(0, 0, width, height);
    background.addColorStop(0, themeColor("--surface-gradient-start"));
    background.addColorStop(1, themeColor("--background"));

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(
      width / 2,
      300,
      30,
      width / 2,
      300,
      650,
    );

    glow.addColorStop(0, `${accent}30`);
    glow.addColorStop(1, "transparent");

    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = `${accent}90`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(45, 45, width - 90, height - 90, 45);
    ctx.stroke();

    ctx.strokeStyle = `${accent}40`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(65, 65, width - 130, height - 130, 35);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.direction = "rtl";

    ctx.font = "bold 42px Tahoma, sans-serif";
    ctx.fillStyle = accent;
    ctx.fillText("✦  شب یلدا  ✦", width / 2, 165);

    ctx.font = "bold 72px Tahoma, sans-serif";
    ctx.fillStyle = themeColor("--foreground");
    ctx.fillText(selected.greeting, width / 2, 285);

    ctx.font = "bold 38px Tahoma, sans-serif";
    ctx.fillStyle = themeColor("--pink-light");

    ctx.fillText(
      fields.recipient.trim()
        ? `برای ${fields.recipient.trim()}`
        : "یک تبریک ویژه برای تو",
      width / 2,
      365,
    );

    ctx.strokeStyle = `${accent}80`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(200, 420);
    ctx.lineTo(1000, 420);
    ctx.stroke();

    let y = 510;
    const maxWidth = 850;
    const lineHeight = 65;

    ctx.font = "34px Tahoma, sans-serif";
    ctx.fillStyle = themeColor("--text");

    const paragraphs = [
      fields.opening || selected.defaultOpening,
      fields.sentence || selected.defaultSentence,
      fields.wish || selected.defaultWish,
      fields.memory || selected.defaultMemory,
    ];

    for (const paragraph of paragraphs) {
      y = drawWrappedText(ctx, paragraph, width / 2, y, maxWidth, lineHeight);
      y += 42;
    }

    ctx.font = "bold 34px Tahoma, sans-serif";
    ctx.fillStyle = accent;

    ctx.fillText(
      fields.sender.trim()
        ? `با مهر، ${fields.sender.trim()}`
        : "با مهر و آرزوی بهترین‌ها",
      width / 2,
      Math.min(y + 35, 1270),
    );

    ctx.font = "28px Tahoma, sans-serif";
    ctx.fillStyle = themeColor("--text-secondary");
    ctx.fillText("یلدایت مبارک", width / 2, 1370);

    const link = document.createElement("a");
    link.download = "yalda-greeting-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

    setDownloaded(true);
  }

  const inputClass =
    "w-full min-w-0 border-0 border-b border-border-strong bg-transparent px-1 pb-2 pt-3 text-sm text-foreground outline-none transition placeholder:text-text-faint focus:border-primary";

  const formFields: {
    key: keyof CardFields;
    label: string;
    placeholder: string;
    icon: typeof UserRound;
    optional?: boolean;
  }[] = [
    {
      key: "recipient",
      label: "اسم مخاطب",
      placeholder: "مثلاً سارا، رفیق خوبم...",
      icon: UserRound,
    },
    {
      key: "opening",
      label: "شروع پیام",
      placeholder: selectedCategory.defaultOpening,
      icon: MessageCircle,
    },
    {
      key: "sentence",
      label: "حرفی که می‌خواهی به او بزنی",
      placeholder: selectedCategory.defaultSentence,
      icon: Heart,
    },
    {
      key: "wish",
      label: "آرزویی که برایش داری",
      placeholder: selectedCategory.defaultWish,
      icon: Sparkles,
    },
    {
      key: "memory",
      label: "یک خاطره یا ویژگی خاص",
      placeholder: selectedCategory.defaultMemory,
      icon: Star,
      optional: true,
    },
    {
      key: "sender",
      label: "اسم فرستنده",
      placeholder: "از طرف...",
      icon: Send,
    },
  ];

  return (
    <main
      dir="rtl"
      data-theme={theme}
      className="relative isolate min-h-screen overflow-hidden bg-background text-foreground"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, var(--surface-glow) 0%, var(--background-deep) 42%, var(--background) 80%)",
        }}
      />

      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-4/5 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Star
          className="absolute left-[12%] top-[35%] text-gold/50"
          size={15}
        />
        <Star
          className="absolute right-[13%] top-[48%] text-pink/40"
          size={20}
        />
        <Sparkles
          className="absolute left-[45%] top-[20%] text-info/40"
          size={20}
        />
        <Moon
          className="absolute right-[8%] top-[75%] text-gold-light/30"
          size={25}
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-52 overflow-hidden sm:h-64">
        {decorations.map((item, index) => (
          <div
            key={index}
            ref={(element) => {
              hangingRefs.current[index] = element;
            }}
            className="absolute top-0 flex flex-col items-center will-change-transform"
            style={{ left: item.left, transformOrigin: "top center" }}
          >
            <div className="h-2 w-2 rounded-full bg-primary-soft shadow-[0_0_12px_var(--primary-soft)]" />

            <div
              className="w-px bg-gradient-to-b from-primary-light/80 via-pink/50 to-transparent"
              style={{ height: item.height }}
            />

            <div className="-mt-px h-2 w-2 rounded-full bg-primary-soft" />

            <div className="-mt-1 flex items-center justify-center rounded-full border border-border bg-surface-secondary/80 p-2 shadow-xl backdrop-blur-md">
              <DecorationIcon type={item.type} size={item.size} />
            </div>
          </div>
        ))}
      </div>

      <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-10">
        <a href="/" className="text-xl font-black tracking-tight">
          Yalda<span className="text-primary">.</span>
        </a>

        <nav className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setTheme((current) => (current === "dark" ? "light" : "dark"))
            }
            aria-label={
              theme === "dark" ? "فعال کردن تم روشن" : "فعال کردن تم تیره"
            }
            title={theme === "dark" ? "تم روشن" : "تم تیره"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-overlay/5 text-foreground transition hover:border-primary/50 hover:text-primary"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href="#card-maker"
            className="flex items-center gap-2 rounded-full border border-border bg-overlay/5 px-4 py-2 text-sm text-foreground/80 transition hover:border-primary/50 hover:bg-primary/10"
          >
            <Gift size={16} className="text-primary-soft" />
            کارت تبریک
          </a>
        </nav>
      </header>

      <section className="relative z-10 mx-auto flex min-h-110 max-w-5xl flex-col items-center justify-center px-5 pb-12 pt-16 text-center sm:min-h-125">
        <div className="mb-6 flex items-center gap-3 rounded-full border border-primary-soft/20 bg-primary/10 px-5 py-2 text-sm font-medium text-primary-light">
          <Moon size={17} />
          بلندترین شب سال
          <Star size={15} />
        </div>

        <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-7xl md:text-8xl">
          شب <span className="text-primary">یلدا</span>
          <br />
          <span className="text-foreground">مبارک!</span>
        </h1>

        <p className="mt-6 max-w-lg text-sm leading-8 text-text-secondary sm:text-base">
          طولانی‌ترین شب سال، پر از خاطره‌های شیرین، قصه‌های قدیمی و آرزوهای
          قشنگ.
        </p>

        <a
          href="#faal"
          className="group mt-8 flex items-center gap-3 rounded-2xl bg-primary px-7 py-4 font-bold text-foreground shadow-lg shadow-red-500/20 transition hover:-translate-y-1 hover:bg-primary-hover active:scale-95"
        >
          <WandSparkles size={20} />
          شروع ماجراجویی یلدایی
          <ArrowDown
            size={18}
            className="transition-transform group-hover:translate-y-1"
          />
        </a>

        <div className="mt-12 flex items-center gap-3 text-xs text-text-faint">
          <span className="h-px w-8 bg-border-strong" />
          یک شب به‌یادماندنی
          <span className="h-px w-8 bg-border-strong" />
        </div>
      </section>

      {/* Fortune */}
      <section
        id="faal"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-10 px-5 pb-20 pt-12 sm:px-8"
      >
        <div className="mb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-primary-soft">
            <BookOpen size={19} />
            <span className="text-sm font-semibold">سنت زیبای شب یلدا</span>
          </div>

          <h2 className="text-3xl font-black sm:text-4xl">
            فال <span className="text-primary">حافظ</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-text-muted">
            نیت کن، دلت را به حافظ بسپار و فالت را بگیر.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-[28px] border border-border bg-surface/80 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-9">
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative flex flex-col items-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-soft/20 bg-primary/10 text-primary-soft">
                <BookOpen size={27} />
              </div>

              <h3 className="text-xl font-black text-foreground sm:text-2xl">
                {faal ? "فال امشب شما" : "آماده‌ای فالت را بگیری؟"}
              </h3>

              <p className="mt-3 text-sm text-text-muted">
                {faal
                  ? "فال شما ذخیره شده است و می‌توانید دوباره آن را بخوانید."
                  : "چند لحظه چشم‌هایت را ببند و نیت کن."}
              </p>

              <button
                onClick={handleGetFaal}
                className="group mt-7 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-primary to-primary-dark px-8 py-4 font-bold text-foreground shadow-lg shadow-red-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-red-500/30 active:scale-95"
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

            {loaded && faal && (
              <div className="relative mt-10">
                <div className="mb-7 flex items-center justify-center gap-3">
                  <div className="h-px flex-1 bg-overlay/10" />
                  <Sparkles size={17} className="text-primary-soft" />
                  <span className="text-sm font-bold text-primary-light">
                    نتیجه فال شما
                  </span>
                  <Sparkles size={17} className="text-primary-soft" />
                  <div className="h-px flex-1 bg-overlay/10" />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="relative flex min-h-[340px] flex-col overflow-hidden rounded-3xl border border-primary-soft/15 bg-surface-secondary p-5 sm:p-7">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-soft">
                        <BookOpen size={20} />
                      </div>

                      <div>
                        <h3 className="font-bold text-foreground">غزل حافظ</h3>
                        <p className="mt-1 text-xs text-text-faint">
                          شعر فال شما
                        </p>
                      </div>
                    </div>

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
                        className="h-full max-h-72.5 overflow-y-auto whitespace-pre-line px-2 py-5 text-center text-base leading-10 text-text sm:text-lg"
                        style={{
                          scrollbarWidth: "none",
                          msOverflowStyle: "none",
                        }}
                      >
                        {faal.poem}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-3 border-t border-border pt-4 text-primary-soft">
                      <Heart size={16} fill="currentColor" />
                      <span className="text-xs">با عشق از دیوان حافظ</span>
                      <Heart size={16} fill="currentColor" />
                    </div>
                  </div>

                  <div className="relative flex min-h-85 flex-col overflow-hidden rounded-3xl border border-info/10 bg-gradient-to-br from-[var(--surface-gradient-mid)] to-[var(--surface-tertiary)] p-5 sm:p-7">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-info/10 text-info">
                        <Sparkles size={20} />
                      </div>

                      <div>
                        <h3 className="font-bold text-foreground">تعبیر فال</h3>
                        <p className="mt-1 text-xs text-text-faint">
                          پیامی برای امشب شما
                        </p>
                      </div>
                    </div>

                    <div className="flex-1 rounded-2xl border border-border-subtle bg-shadow/10 p-5">
                      <p className="text-justify text-sm leading-9 text-text-secondary sm:text-base">
                        {faal.interpretation}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-xs text-info/70">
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

      {/* Greeting card maker */}
      <section
        id="card-maker"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-5 pb-24 pt-12 sm:px-8"
      >
        <div className="mb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-primary-soft">
            <Gift size={19} />
            <span className="text-sm font-semibold">
              یک تبریک مخصوص آدم‌های خاص زندگی‌ات
            </span>
          </div>

          <h2 className="text-3xl font-black sm:text-4xl">
            کارت تبریک <span className="text-primary">یلدا</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-text-muted">
            نوع رابطه‌ات را انتخاب کن، جاهای خالی را پر کن و یک کارت یلدایی
            مخصوص بساز.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Form */}
          <div className="rounded-[28px] border border-border bg-surface/80 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary-soft">
                <WandSparkles size={21} />
              </div>

              <div>
                <h3 className="font-black text-foreground">شخصی‌سازی پیام</h3>
                <p className="mt-1 text-xs text-text-faint">
                  فقط قسمت‌های خالی را کامل کن.
                </p>
              </div>
            </div>

            <p className="mb-3 text-sm font-bold text-text-secondary">
              این کارت برای کیه؟
            </p>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {categories.map((item) => {
                const Icon = item.icon;
                const active = category === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => changeCategory(item.id)}
                    className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-3 text-center transition ${
                      active
                        ? "border-primary/50 bg-primary/10 text-foreground"
                        : "border-border-subtle bg-overlay/3 text-text-muted hover:border-border-strong hover:bg-overlay/5"
                    }`}
                  >
                    <Icon
                      size={20}
                      style={{ color: active ? item.color : undefined }}
                    />
                    <span className="text-xs font-bold">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="my-6 h-px bg-overlay/10" />

            <div className="space-y-5">
              {formFields.map((item) => {
                const Icon = item.icon;

                return (
                  <label key={item.key} className="block">
                    <span className="mb-1 flex items-center gap-2 text-xs font-semibold text-text-secondary">
                      <Icon size={15} className="text-primary-soft" />
                      {item.label}

                      {item.optional && (
                        <span className="font-normal text-text-faint">
                          (اختیاری)
                        </span>
                      )}
                    </span>

                    <input
                      type="text"
                      value={fields[item.key]}
                      onChange={(event) =>
                        updateField(item.key, event.target.value)
                      }
                      placeholder={item.placeholder}
                      className={inputClass}
                    />
                  </label>
                );
              })}
            </div>

            <p className="mt-5 text-xs leading-6 text-text-faint">
              اگر قسمتی را خالی بگذاری، متن پیشنهادی همان دسته‌بندی در کارت
              نمایش داده می‌شود.
            </p>

            <button
              type="button"
              onClick={downloadCard}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-primary to-primary-dark px-6 py-4 font-bold text-foreground shadow-lg shadow-red-500/20 transition hover:-translate-y-1 hover:shadow-red-500/30 active:scale-[0.98]"
            >
              <Download size={20} />
              دانلود کارت با کیفیت PNG
            </button>

            {downloaded && (
              <p className="mt-3 flex items-center justify-center gap-2 text-xs text-success">
                <Check size={15} />
                کارتت آماده شد!
              </p>
            )}
          </div>

          {/* Live preview */}
          <div className="lg:sticky lg:top-6">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-sm font-bold text-text-secondary">
                پیش‌نمایش کارت
              </span>

              <span className="rounded-full border border-border bg-overlay/5 px-3 py-1 text-[11px] text-text-muted">
                نمایش زنده
              </span>
            </div>

            <div
              ref={cardRef}
              className="relative overflow-hidden rounded-[28px] border border-border p-5 shadow-2xl shadow-black/30 sm:p-8"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, var(--surface-preview-glow) 0%, var(--surface-preview-mid) 48%, var(--surface-deep) 100%)",
              }}
            >
              <div
                className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full blur-3xl"
                style={{ backgroundColor: `${selectedCategory.color}18` }}
              />

              <div
                className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 rounded-full blur-3xl"
                style={{ backgroundColor: `${selectedCategory.color}15` }}
              />

              <div
                className="pointer-events-none absolute inset-3 rounded-[22px] border"
                style={{ borderColor: `${selectedCategory.color}40` }}
              />

              <div
                className="pointer-events-none absolute inset-5 rounded-[17px] border"
                style={{ borderColor: `${selectedCategory.color}18` }}
              />

              <div className="relative z-10 flex min-h-122.5 flex-col items-center px-3 py-8 text-center sm:min-h-137.5 sm:px-8">
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border"
                  style={{
                    color: selectedCategory.color,
                    borderColor: `${selectedCategory.color}40`,
                    backgroundColor: `${selectedCategory.color}12`,
                  }}
                >
                  <Gift size={27} />
                </div>

                <span
                  className="text-xs font-semibold tracking-widest"
                  style={{ color: selectedCategory.color }}
                >
                  ✦ {selectedCategory.greeting} ✦
                </span>

                <h3 className="mt-4 text-3xl font-black leading-relaxed text-foreground sm:text-4xl">
                  یلدات مبارک!
                </h3>

                <div className="my-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-border-strong" />
                  <Watermelon size={34} />
                  <span className="h-px w-10 bg-border-strong" />
                </div>

                <p className="mb-5 text-sm text-text-secondary">
                  {fields.recipient.trim()
                    ? `برای ${fields.recipient}`
                    : "برای یک آدم دوست‌داشتنی"}
                </p>

                <div className="w-full max-w-lg space-y-4 text-sm leading-8 text-text sm:text-base">
                  <p>
                    {fields.opening.trim() || selectedCategory.defaultOpening}
                  </p>
                  <p>
                    {fields.sentence.trim() || selectedCategory.defaultSentence}
                  </p>
                  <p>{fields.wish.trim() || selectedCategory.defaultWish}</p>
                  <p>
                    {fields.memory.trim() || selectedCategory.defaultMemory}
                  </p>
                </div>

                <div className="mt-auto w-full pt-8">
                  <div className="mx-auto mb-5 h-px w-2/3 bg-border" />

                  <p
                    className="text-sm font-bold"
                    style={{ color: selectedCategory.color }}
                  >
                    {fields.sender.trim()
                      ? `با مهر، ${fields.sender}`
                      : "با مهر و آرزوی بهترین‌ها"}
                  </p>

                  <div className="mt-5 flex items-center justify-center gap-3 text-xs text-text-faint">
                    <Star size={13} className="text-gold" />
                    <span>شبی پر از عشق و لبخند</span>
                    <Star size={13} className="text-gold" />
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-xs leading-6 text-text-faint">
              با تغییر متن‌ها، پیش‌نمایش کارت به‌صورت خودکار به‌روز می‌شود.
            </p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border-subtle px-5 py-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-2 text-primary-soft">
          <Moon size={18} />
          <span className="font-black">Yalda.</span>
        </div>

        <p className="text-xs text-text-faint">
          شبی پر از عشق، امید و خاطره‌های شیرین
        </p>
      </footer>
    </main>
  );
}
