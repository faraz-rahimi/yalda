export default function Loading() {
  return (
    <main dir="rtl" className="min-h-screen animate-pulse bg-[#101329] px-5">
      <header className="mx-auto flex max-w-7xl justify-between py-6">
        <div className="h-7 w-20 rounded-lg bg-white/10" />
        <div className="h-9 w-28 rounded-full bg-white/10" />
      </header>

      <section className="mx-auto flex min-h-110 max-w-5xl flex-col items-center justify-center">
        <div className="h-8 w-36 rounded-full bg-white/10" />
        <div className="mt-8 h-28 w-64 rounded-2xl bg-white/10" />
        <div className="mt-6 h-4 w-72 rounded-lg bg-white/10" />
        <div className="mt-8 h-14 w-52 rounded-2xl bg-red-500/20" />
      </section>

      <section className="mx-auto max-w-4xl">
        <div className="mx-auto h-10 w-40 rounded-xl bg-white/10" />
        <div className="mt-8 rounded-3xl border border-white/5 bg-white/5 p-8">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-white/10" />
          <div className="mx-auto mt-5 h-5 w-48 rounded-lg bg-white/10" />
          <div className="mx-auto mt-4 h-12 w-40 rounded-xl bg-red-500/20" />
        </div>
      </section>
    </main>
  );
}
