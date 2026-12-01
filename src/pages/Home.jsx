import React, { useState, useRef } from 'react';
import Campus3dCard from '../components/Campus3dCard';
import {
  ArrowRight, Search, GraduationCap, Wallet, CheckCircle2, BedDouble,
  FileText, PhoneCall, Scale, Building2, MapPin, HelpCircle,
  Award, ShieldCheck, Flame, Compass, ChevronRight
} from 'lucide-react';

const CAMPUS_HIGHLIGHTS = [
  {
    id: 'chancellery',
    title: 'Academic Block & Chancellery',
    location: 'Block 30 · Admissions Division',
    desc: 'Central counselling, document verification, and international admissions paperwork hub.',
    image: '/images/lpu-academic-block.jpg',
  },
  {
    id: 'library',
    title: 'Central Library',
    location: 'Central Campus · 9 Storeys',
    desc: 'Over 1.5 million physical and digital titles, automated circulation, and silent research cubicles.',
    image: '/images/lpu-central-library.jpg',
  },
  {
    id: 'unimall',
    title: 'Uni-Mall & Lifestyle Complex',
    location: 'Residential Sector',
    desc: 'Six floors of departmental stores, food courts, brand outlets, and banking services.',
    image: '/images/lpu-unimall.jpg',
  },
];

const TASKS = [
  {
    title: 'Fees & Scholarships',
    desc: 'Per-semester tuition for each programme, plus LPUNEST scholarship slabs up to 50%.',
    icon: Wallet,
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-500/30',
    action: (go) => () => go('fees'),
    cta: 'Explore Fee Structure',
  },
  {
    title: 'Eligibility Checker',
    desc: 'Enter your qualification and aggregate percentage to see your eligible degrees.',
    icon: CheckCircle2,
    color: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-500/30',
    action: (go) => () => go('eligibility'),
    cta: 'Check Instant Eligibility',
  },
  {
    title: 'Hostel & Living Tariffs',
    desc: '1- to 4-seater AC & air-cooled options, mess meal plans, and campus amenities.',
    icon: BedDouble,
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-500/30',
    action: (go) => () => go('hostel'),
    cta: 'View Living Tariffs',
  },
  {
    title: 'Checklists & Deadlines',
    desc: 'Document verification checklists, reporting dates, and LPUNEST registration phases.',
    icon: FileText,
    color: 'text-cyan-600 dark:text-cyan-400',
    bg: 'bg-cyan-50 dark:bg-cyan-950/40 border-cyan-200 dark:border-cyan-500/30',
    action: (go) => () => go('admissions'),
    cta: 'Read Checklist',
  },
];

const STATS = [
  { label: 'Accredited Programmes', value: '44+', icon: GraduationCap },
  { label: 'Campus Infrastructure', value: '600+ Acres', icon: Building2 },
  { label: 'NAAC Accreditation', value: 'A++ Grade', icon: Award },
  { label: 'Highest Package', value: '₹3 Crore', icon: Flame },
];

export default function Home({ go, ask, onOpenCompare }) {
  const [quickQuery, setQuickQuery] = useState('');
  const [searchHint, setSearchHint] = useState(false);
  const inputRef = useRef(null);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (!quickQuery.trim()) {
      setSearchHint(true);
      inputRef.current?.focus();
      return;
    }
    setSearchHint(false);
    ask(quickQuery);
  };

  return (
    <div className="bg-[#FAF9F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors pb-16">

      {/* ── Elevated Modern Hero ── */}
      <section className="relative bg-white dark:bg-[#070B14] text-slate-900 dark:text-white pt-8 sm:pt-12 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-slate-200/90 dark:border-slate-800/80 transition-colors">
        {/* Signature Effect #2: Architectural dot-grid & subtle warm editorial wash */}
        <div className="absolute inset-0 bg-dot-grid opacity-70 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-orange-50/30 dark:from-[#070B14] dark:via-[#070B14]/90 dark:to-[#070B14]/75 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Column: Metadata + Heading + Search Bar */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-500/40 text-orange-700 dark:text-orange-400 font-bold">
                  <ShieldCheck size={13} />
                  <span>2026–27 Verified Data</span>
                </span>
                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="inline-flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-300 hover:text-orange-700 dark:hover:text-orange-400 transition-colors cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <span>Block 30 Admissions Desk</span>
                  <ChevronRight size={13} />
                </button>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white leading-tight">
                Instant answers on admissions, <span className="text-orange-700 dark:text-orange-400">fees &amp; hostel life.</span>
              </h1>

              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 max-w-lg leading-relaxed font-sans">
                Search 44 accredited degrees, LPUNEST scholarship slabs, verified accommodation tariffs, and admission requirements.
              </p>

              {/* Compact Rounded Search Bar */}
              <form onSubmit={handleHeroSearch} className="mt-5 max-w-xl">
                <div className={`relative flex items-center bg-slate-50 dark:bg-[#0B101D]/90 border rounded-full pl-4 pr-1.5 py-1 shadow-sm dark:shadow-xl focus-within:border-orange-600 focus-within:ring-2 focus-within:ring-orange-500/20 transition-all ${
                  searchHint ? 'border-orange-600 ring-2 ring-orange-500/25' : 'border-slate-200 dark:border-slate-700/80'
                }`}>
                  <Search size={16} className="text-slate-500 dark:text-slate-400 mr-2 shrink-0" />
                  <input
                    ref={inputRef}
                    id="home-question"
                    type="text"
                    value={quickQuery}
                    onChange={(e) => {
                      setQuickQuery(e.target.value);
                      if (searchHint) setSearchHint(false);
                    }}
                    placeholder="Ask fees or hostel..."
                    aria-label="Ask a question about admissions or fees"
                    className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 outline-none font-sans"
                  />
                  <button
                    type="submit"
                    className="px-3.5 sm:px-4 py-2 rounded-full bg-orange-700 hover:bg-orange-800 text-white text-xs font-bold shrink-0 shadow-sm transition-all active:scale-95 cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <span>Ask Helpdesk</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
                {searchHint ? (
                  <p className="mt-1.5 text-xs font-medium text-orange-700 dark:text-orange-400 pl-2">
                    Enter a question or pick one of the popular topics below.
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 pl-2">
                    No login needed for Fee &amp; Eligibility calculators · Email OTP required for AI chat
                  </p>
                )}
              </form>

              {/* Quick Suggestion Chips */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Popular:</span>
                {[
                  'B.Tech CSE fees',
                  'LPUNEST scholarship slabs',
                  'Hostel AC room charges',
                  'MBA eligibility',
                ].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => ask(tag)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-900/80 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/70 text-slate-700 dark:text-slate-300 hover:text-orange-700 dark:hover:text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Clean Campus Showcase */}
            <div className="lg:col-span-5">
              <Campus3dCard onExplore={() => go('contact')} />
            </div>
          </div>

          {/* Bottom Hero Editorial Stat Strip (Oversized Tabular Figures) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 dark:divide-slate-800/80 mt-8 pt-7 border-t border-slate-200/80 dark:border-slate-800/80">
            {STATS.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="px-2 sm:px-5 py-2.5 sm:py-1 first:pl-0 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-orange-50 dark:bg-orange-950/50 border border-orange-200/70 dark:border-orange-800/50 text-orange-700 dark:text-orange-400 flex items-center justify-center shrink-0">
                  <Icon size={17} />
                </div>
                <div>
                  <span className="block text-lg sm:text-xl font-extrabold font-display tabular-nums text-slate-900 dark:text-white leading-tight">{value}</span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Common Enquiries: Asymmetric Bento Grid ── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-2">
            <div>
              <span className="text-xs font-extrabold text-orange-700 dark:text-orange-400 uppercase tracking-wider block mb-1">
                Core Tools
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display">
                Frequently Requested Information
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Direct access to LPU fee tables, eligibility rules, and hostel tariffs.
              </p>
            </div>

            <button
              type="button"
              onClick={() => (onOpenCompare ? onOpenCompare() : go('programs'))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-orange-500/60 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/40 text-xs font-bold transition-all shadow-2xs shrink-0 self-start sm:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <Scale size={13} />
              <span>Compare Degrees Matrix</span>
            </button>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr">
            {TASKS.map((task, idx) => {
              const Icon = task.icon;
              const isFeatured = idx === 0;
              const isWide = idx === 1;
              return (
                <button
                  key={task.title}
                  type="button"
                  onClick={task.action(go)}
                  className={`group relative flex flex-col text-left p-6 rounded-2xl cursor-pointer border transition-all duration-300
                    bg-white dark:bg-[#0D131F] border-slate-200/90 dark:border-slate-800/90
                    hover:-translate-y-1 hover:border-orange-500/60
                    hover:shadow-[0_12px_30px_-12px_rgba(194,65,12,0.18)] shadow-2xs
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                      isFeatured ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2 justify-between bg-gradient-to-br from-white via-white to-orange-50/40 dark:from-[#0D131F] dark:via-[#0D131F] dark:to-orange-950/15' :
                      isWide ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${task.bg}`}>
                        <Icon size={19} className={task.color} />
                      </div>
                      {isFeatured && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-100/80 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60">
                          Most Used Calculator
                        </span>
                      )}
                    </div>

                    <h3 className={`font-bold text-slate-900 dark:text-white group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors ${
                      isFeatured ? 'text-lg sm:text-xl' : 'text-base'
                    }`}>
                      {task.title}
                    </h3>

                    <p className={`mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed ${isFeatured ? 'max-w-md' : ''}`}>
                      {task.desc}
                    </p>

                    {isFeatured && (
                      <div className="mt-5 grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                        <div>
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">B.Tech CSE Base</span>
                          <span className="text-sm font-extrabold font-display tabular-nums text-slate-900 dark:text-white">₹1,60,000 / sem</span>
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">LPUNEST Waiver</span>
                          <span className="text-sm font-extrabold font-display tabular-nums text-emerald-700 dark:text-emerald-400">Up to 50% off</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3.5 w-full border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-orange-700 dark:text-orange-400 group-hover:translate-x-1 transition-transform">
                    <span>{task.cta}</span>
                    <ArrowRight size={14} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Campus Landmarks: Asymmetric Editorial Feature + Paired Stack ── */}
      <section className="py-12 sm:py-16 bg-white dark:bg-[#080D1A] border-y border-slate-200/80 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold text-orange-700 dark:text-orange-400 uppercase tracking-wider block mb-1">
                Campus Venues
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display">
                Key Landmark Hubs
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Primary campus venues for admissions, academic research, and residential life.
              </p>
            </div>

            <button
              type="button"
              onClick={() => go('contact')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-orange-500 text-xs font-bold transition-all shadow-2xs shrink-0 self-start sm:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <Building2 size={13} className="text-orange-600 dark:text-orange-400" />
              <span>Campus Office Helplines</span>
            </button>
          </div>

          <div className="mt-7 grid gap-5 lg:grid-cols-12">
            {/* Lead Editorial Landmark Card */}
            {CAMPUS_HIGHLIGHTS[0] && (
              <article className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800/90 bg-[#FAF9F6] dark:bg-[#0D131F] shadow-2xs flex flex-col">
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
                  <img
                    src={CAMPUS_HIGHLIGHTS[0].image}
                    alt={CAMPUS_HIGHLIGHTS[0].title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-orange-300 text-xs font-bold border border-white/10">
                    <MapPin size={12} className="text-orange-300 shrink-0" />
                    <span>{CAMPUS_HIGHLIGHTS[0].location}</span>
                  </div>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display">
                    {CAMPUS_HIGHLIGHTS[0].title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                    {CAMPUS_HIGHLIGHTS[0].desc}
                  </p>
                </div>
              </article>
            )}

            {/* Stacked Paired Landmarks */}
            <div className="lg:col-span-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {CAMPUS_HIGHLIGHTS.slice(1).map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800/90 bg-[#FAF9F6] dark:bg-[#0D131F] shadow-2xs flex flex-col sm:flex-row lg:flex-row"
                >
                  <div className="relative h-36 sm:h-auto sm:w-44 shrink-0 overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col justify-center">
                    <div className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-700 dark:text-orange-400 mb-1">
                      <MapPin size={11} className="shrink-0" />
                      <span>{item.location}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white font-display">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Closing Call-To-Action Banner ── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#0D131F] border border-slate-200/90 dark:border-slate-800 shadow-sm dark:shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="max-w-xl">
              <span className="text-xs font-bold text-orange-700 dark:text-orange-400 uppercase tracking-wider block mb-1">
                Direct Admissions Support
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display">
                Still looking for specific details?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                Call the admissions desk on toll-free <strong className="text-slate-900 dark:text-white">1800 102 4431</strong>, or ask the AI student helpdesk in real time.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => go('chat')}
                className="px-4 py-2.5 rounded-xl bg-orange-700 hover:bg-orange-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <GraduationCap size={15} />
                <span>Ask AI Assistant</span>
              </button>

              <button
                type="button"
                onClick={() => go('contact')}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 border border-slate-200 dark:border-white/20 text-slate-800 dark:text-white text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <PhoneCall size={14} />
                <span>Admissions Contacts</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
