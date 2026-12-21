import { FaCheck, FaCrown, FaLock } from "react-icons/fa";

const comparisonRows = [
  { label: "AI actions per day", free: "5", premium: "10" },
  { label: "Detailed notes library", free: false, premium: true },
  { label: "AI resume analysis", free: true, premium: true },
  { label: "Written and voice interviews", free: true, premium: true },
  { label: "Interview feedback and history", free: true, premium: true },
  { label: "Study planner and notes", free: true, premium: true },
];

function PlanValue({ value, highlighted = false }) {
  if (typeof value === "string") {
    return (
      <span className={`font-extrabold ${highlighted ? "text-[#1558C9] dark:text-[#D4FF24]" : "text-slate-700 dark:text-slate-200"}`}>
        {value}
      </span>
    );
  }

  if (!value) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500" aria-label="Not included">
        <FaLock className="text-[10px]" />
      </span>
    );
  }

  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
      <FaCheck className="text-xs" />
    </span>
  );
}

function Premium() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-linear-to-br from-[#E7F0FF] via-[#F1EDFF] to-[#DDF1FF] px-4 pb-16 pt-10 text-slate-900 dark:from-[#030407] dark:via-[#07132B] dark:to-[#102B5B] dark:text-white sm:px-6 sm:pt-14">
      <div className="mx-auto max-w-6xl">
        <section className="relative overflow-hidden rounded-3xl border border-[#1558C9]/20 bg-white/75 px-5 py-10 text-center shadow-xl shadow-blue-900/10 backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/70 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#1558C9]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1558C9]/20 bg-[#EAF2FF] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1558C9] dark:border-[#D4FF24]/30 dark:bg-[#D4FF24]/10 dark:text-[#D4FF24]">
              <FaCrown /> PrepWise Premium
            </span>
            <h1 className="mt-5 text-3xl font-black tracking-tight text-[#0B1E4B] dark:text-white sm:text-5xl">
              Make more room to practise.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Get twice the daily AI allowance and unlock the detailed notes library for your preparation.
            </p>
          </div>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Free</p>
                <h2 className="mt-2 text-2xl font-black text-[#0B1E4B] dark:text-white">Keep building your skills</h2>
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">Included</div>
            </div>
            <p className="mt-5 text-4xl font-black text-slate-800 dark:text-white">₹0</p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-300">AI actions per day</span>
                <PlanValue value="5" />
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200"><PlanValue value /> Core PrepWise tools</li>
              <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200"><PlanValue value /> Saved history and feedback</li>
              <li className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400"><PlanValue value={false} /> Detailed notes library</li>
            </ul>
          </article>

          <article className="relative rounded-3xl border-2 border-[#1558C9] bg-linear-to-br from-[#EFF5FF] via-white to-[#E7E6FF] p-6 shadow-xl shadow-blue-900/15 dark:from-[#102958] dark:via-slate-900 dark:to-[#171343] sm:p-8">
            <span className="absolute right-5 top-5 rounded-full bg-[#D4FF24] px-3 py-1 text-xs font-black uppercase tracking-wide text-[#0B1E4B]">50% off</span>
            <div className="pr-20">
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#1558C9] dark:text-[#D4FF24]"><FaCrown /> Premium</p>
              <h2 className="mt-2 text-2xl font-black text-[#0B1E4B] dark:text-white">Practise with more freedom</h2>
            </div>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-4xl font-black text-[#0B1E4B] dark:text-white">₹499</span>
              <span className="text-lg font-bold text-slate-400 line-through">₹999</span>
            </div>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Displayed offer price</p>
            <ul className="mt-5 space-y-4">
              <li className="flex items-center justify-between gap-3 border-b border-[#1558C9]/10 pb-3 text-sm dark:border-white/10">
                <span className="text-slate-700 dark:text-slate-200">AI actions per day</span>
                <PlanValue value="10 per day" highlighted />
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200"><PlanValue value /> Core PrepWise tools</li>
              <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200"><PlanValue value /> Saved history and feedback</li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-800 dark:text-slate-100"><PlanValue value /> Detailed notes library</li>
            </ul>
            <button
              type="button"
              disabled
              className="mt-7 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#1558C9] px-5 py-3.5 font-extrabold text-white opacity-75 dark:bg-[#D4FF24] dark:text-[#0B1E4B]"
            >
              <FaLock className="text-sm" /> Checkout coming soon
            </button>
            <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">Payment setup is not connected yet.</p>
          </article>
        </section>

        <section className="mt-10 overflow-hidden rounded-3xl border border-[#1558C9]/15 bg-white shadow-lg shadow-blue-900/5 dark:border-slate-700 dark:bg-slate-900">
          <div className="border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:px-8">
            <h2 className="text-xl font-black text-[#0B1E4B] dark:text-white sm:text-2xl">Compare plans</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">The current Premium difference is a higher daily AI limit.</p>
          </div>
          <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(5.5rem,0.7fr)_minmax(6rem,0.8fr)] gap-3 bg-slate-50 px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:bg-slate-950/60 dark:text-slate-400 sm:px-8">
            <span>Included features</span><span className="text-center">Free</span><span className="text-center text-[#1558C9] dark:text-[#D4FF24]">Premium</span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {comparisonRows.map((row) => (
              <div key={row.label} className="grid grid-cols-[minmax(0,1.5fr)_minmax(5.5rem,0.7fr)_minmax(6rem,0.8fr)] items-center gap-3 px-5 py-4 sm:px-8">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{row.label}</span>
                <span className="text-center"><PlanValue value={row.free} /></span>
                <span className="flex justify-center"><PlanValue value={row.premium} highlighted /></span>
              </div>
            ))}
          </div>
          <p className="border-t border-slate-100 px-5 py-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:px-8">
            Daily counts apply to resume analysis, interview generation, and interview evaluation.
          </p>
        </section>
      </div>
    </main>
  );
}

export default Premium;
