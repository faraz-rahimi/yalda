import { Gift, Moon, Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#101329] px-5 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#27264d_0%,#141831_42%,#101329_80%)]" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center rounded-[28px] border border-white/10 bg-[#1B1D38]/80 p-8 text-center shadow-2xl backdrop-blur-xl">
        <div className="mb-6 flex h-16 w-16 animate-pulse items-center justify-center rounded-2xl border border-red-300/20 bg-red-500/10 text-red-300">
          <Gift size={30} />
        </div>

        <h2 className="text-2xl font-black">
          شب <span className="text-red-400">یلدا</span>
        </h2>

        <p className="mt-3 text-sm text-slate-400">
          داریم حال‌وهوای یلدا رو آماده می‌کنیم...
        </p>

        <div className="mt-7 flex items-center gap-3 text-red-300">
          <Moon size={18} className="animate-pulse" />
          <Sparkles size={18} className="animate-pulse" />
          <Moon size={18} className="animate-pulse" />
        </div>

        <div className="mt-7 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-l from-red-500 to-rose-300" />
        </div>
      </div>
    </main>
  );
}
