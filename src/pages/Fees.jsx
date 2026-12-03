import { useState, useMemo } from 'react'
import {
  CreditCard,
  GraduationCap,
  Search,
  Filter,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Percent,
  ShieldCheck,
  Calculator,
  BedDouble,
  UtensilsCrossed,
  Award,
  SlidersHorizontal,
  IndianRupee,
  MessageCircle
} from 'lucide-react'
import { programs, fees } from '../data/mockData'
import { HOSTEL_RATES, MESS_RATES } from '../data/feeConstants'

export default function Fees({ go, ask }) {
  const [activeTab, setActiveTab] = useState('program-fees') // 'program-fees' | 'estimator' | 'hostel'
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDiscipline, setSelectedDiscipline] = useState('All')

  // Degree Estimator State
  const [calcProgramId, setCalcProgramId] = useState('btech-cse')
  const [scholarshipTier, setScholarshipTier] = useState('cat1') // 'none' | 'cat1' | 'cat2' | 'cat3' | 'custom'
  const [customScholarshipPercent, setCustomScholarshipPercent] = useState(30)
  const [customInputMode, setCustomInputMode] = useState('percent') // 'percent' | 'net_fee'
  const [directNetTuition, setDirectNetTuition] = useState('')
  const [concessionType, setConcessionType] = useState('none') // 'none' | 'teacher' | 'defense'

  const getDegreeBadge = (program) => {
    const name = (program?.name || '').toLowerCase()
    if (name.includes('b.tech')) return { label: 'B.TECH', badgeClass: 'bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-sm shadow-blue-500/25', borderClass: 'border-blue-300/80 dark:border-blue-800/70 hover:border-blue-500 dark:hover:border-blue-500' }
    if (name.includes('m.tech')) return { label: 'M.TECH', badgeClass: 'bg-gradient-to-r from-indigo-600 to-purple-500 text-white shadow-sm shadow-indigo-500/25', borderClass: 'border-indigo-300/80 dark:border-indigo-800/70 hover:border-indigo-500 dark:hover:border-indigo-500' }
    if (name.includes('mba')) return { label: 'MBA', badgeClass: 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm shadow-emerald-500/25', borderClass: 'border-emerald-300/80 dark:border-emerald-800/70 hover:border-emerald-500 dark:hover:border-emerald-500' }
    if (name.includes('bba')) return { label: 'BBA', badgeClass: 'bg-gradient-to-r from-teal-600 to-cyan-500 text-white shadow-sm shadow-teal-500/25', borderClass: 'border-teal-300/80 dark:border-teal-800/70 hover:border-teal-500 dark:hover:border-teal-500' }
    if (name.includes('bca')) return { label: 'BCA', badgeClass: 'bg-gradient-to-r from-sky-600 to-blue-500 text-white shadow-sm shadow-sky-500/25', borderClass: 'border-sky-300/80 dark:border-sky-800/70 hover:border-sky-500 dark:hover:border-sky-500' }
    if (name.includes('mca')) return { label: 'MCA', badgeClass: 'bg-gradient-to-r from-violet-600 to-indigo-500 text-white shadow-sm shadow-violet-500/25', borderClass: 'border-violet-300/80 dark:border-violet-800/70 hover:border-violet-500 dark:hover:border-violet-500' }
    if (name.includes('b.com')) return { label: 'B.COM', badgeClass: 'bg-gradient-to-r from-amber-600 to-orange-500 text-white shadow-sm shadow-amber-500/25', borderClass: 'border-amber-300/80 dark:border-amber-800/70 hover:border-amber-500 dark:hover:border-amber-500' }
    if (name.includes('ll.b') || name.includes('law')) return { label: 'LAW', badgeClass: 'bg-gradient-to-r from-rose-600 to-pink-500 text-white shadow-sm shadow-rose-500/25', borderClass: 'border-rose-300/80 dark:border-rose-800/70 hover:border-rose-500 dark:hover:border-rose-500' }
    if (name.includes('pharm')) return { label: 'PHARMACY', badgeClass: 'bg-gradient-to-r from-cyan-600 to-teal-500 text-white shadow-sm shadow-cyan-500/25', borderClass: 'border-cyan-300/80 dark:border-cyan-800/70 hover:border-cyan-500 dark:hover:border-cyan-500' }
    if (name.includes('b.sc') || name.includes('m.sc')) return { label: name.includes('m.sc') ? 'M.SC' : 'B.SC', badgeClass: 'bg-gradient-to-r from-cyan-600 to-blue-500 text-white shadow-sm shadow-cyan-500/25', borderClass: 'border-cyan-300/80 dark:border-cyan-800/70 hover:border-cyan-500 dark:hover:border-cyan-500' }
    if (name.includes('b.des') || name.includes('design')) return { label: 'B.DES', badgeClass: 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-sm shadow-purple-500/25', borderClass: 'border-purple-300/80 dark:border-purple-800/70 hover:border-purple-500 dark:hover:border-purple-500' }
    return { label: (program?.tags?.[0] || 'DEGREE').toUpperCase(), badgeClass: 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-sm shadow-orange-500/25', borderClass: 'border-orange-300/80 dark:border-orange-800/70 hover:border-orange-500 dark:hover:border-orange-500' }
  }

  // Residential & Mess State (full annual 10-month session rates synced with Hostel.jsx)
  const [includeHostel, setIncludeHostel] = useState(false)
  const [estimatorRoomCategory, setEstimatorRoomCategory] = useState('Standard AC')
  const [selectedHostelRoom, setSelectedHostelRoom] = useState('ac-2')
  const [selectedMessPlan, setSelectedMessPlan] = useState('std-veg')
  const [hostelCategoryFilter, setHostelCategoryFilter] = useState('All')

  const getProgramTuition = (programId) => {
    const feeObj = fees[programId]
    if (feeObj?.tuition) {
      const match = feeObj.tuition.match(/₹([\d,]+)/)
      if (match) {
        return parseInt(match[1].replace(/,/g, ''), 10)
      }
    }
    return 120000
  }

  const getDurationYears = (durationStr) => {
    if (!durationStr) return 4
    const match = durationStr.match(/(\d+)\s*Year/)
    return match ? parseInt(match[1], 10) : 4
  }

  const disciplines = useMemo(() => {
    const list = new Set(programs.map(p => p.tags?.[0] || 'General'))
    return ['All', ...Array.from(list)]
  }, [])

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return programs.filter(p => {
      const tagStr = (p.tags || []).join(' ')
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        tagStr.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
      const matchDiscipline = selectedDiscipline === 'All' || p.tags?.[0] === selectedDiscipline
      return matchSearch && matchDiscipline
    })
  }, [searchQuery, selectedDiscipline])

  const hostelRooms = useMemo(() => {
    return Object.entries(HOSTEL_RATES)
      .filter(([id]) => id !== 'none')
      .map(([id, info]) => ({ id, ...info }))
  }, [])

  const estimatorCategoryRooms = useMemo(() => {
    return hostelRooms.filter(r => r.tag === estimatorRoomCategory)
  }, [hostelRooms, estimatorRoomCategory])

  const filteredHostelRooms = useMemo(() => {
    if (hostelCategoryFilter === 'All') return hostelRooms
    return hostelRooms.filter(r => r.tag === hostelCategoryFilter)
  }, [hostelRooms, hostelCategoryFilter])

  const messPlans = useMemo(() => {
    return Object.entries(MESS_RATES).map(([id, info]) => ({ id, ...info }))
  }, [])

  const activeCalcProgram = useMemo(() => {
    return programs.find(p => p.id === calcProgramId) || programs[0]
  }, [calcProgramId])

  const handleProgramChange = (nextId) => {
    setCalcProgramId(nextId)
    if (scholarshipTier === 'custom' && customInputMode === 'net_fee') {
      const nextBase = getProgramTuition(nextId)
      const clampedPct = Math.min(100, Math.max(0, Number(customScholarshipPercent) || 0))
      setDirectNetTuition(String(Math.round(nextBase * (1 - clampedPct / 100))))
    }
  }

  const handleCustomPercentChange = (rawVal) => {
    const num = rawVal === '' ? 0 : Math.min(100, Math.max(0, Number(rawVal)))
    setScholarshipTier('custom')
    setCustomInputMode('percent')
    setCustomScholarshipPercent(Number.isFinite(num) ? num : 0)
    const base = getProgramTuition(activeCalcProgram.id)
    setDirectNetTuition(String(Math.round(base * (1 - (Number.isFinite(num) ? num : 0) / 100))))
  }

  const handleDirectNetTuitionChange = (rawVal) => {
    const cleaned = rawVal.replace(/[^\d]/g, '')
    setScholarshipTier('custom')
    setCustomInputMode('net_fee')
    setDirectNetTuition(cleaned)

    const base = getProgramTuition(activeCalcProgram.id)
    if (cleaned === '') {
      setCustomScholarshipPercent(0)
      return
    }
    const enteredNet = parseInt(cleaned, 10)
    if (!Number.isFinite(enteredNet) || base <= 0) return
    const clampedNet = Math.min(base, Math.max(0, enteredNet))
    const derivedPct = ((base - clampedNet) / base) * 100
    setCustomScholarshipPercent(Math.round(derivedPct * 100) / 100)
  }

  const calculations = useMemo(() => {
    const baseTuition = getProgramTuition(activeCalcProgram.id)
    const durationYears = getDurationYears(activeCalcProgram.duration)
    const totalSemesters = durationYears * 2

    let scholarshipPercent = 0
    if (scholarshipTier === 'cat1') scholarshipPercent = 30
    else if (scholarshipTier === 'cat2') scholarshipPercent = 20
    else if (scholarshipTier === 'cat3') scholarshipPercent = 10
    else if (scholarshipTier === 'custom') {
      scholarshipPercent = Math.min(100, Math.max(0, Number(customScholarshipPercent) || 0))
    }

    let scholarshipDiscountPerSem = 0
    let afterScholarshipPerSem = baseTuition
    if (
      scholarshipTier === 'custom' &&
      customInputMode === 'net_fee' &&
      directNetTuition !== ''
    ) {
      const parsedNet = Math.min(baseTuition, Math.max(0, parseInt(directNetTuition, 10) || 0))
      afterScholarshipPerSem = parsedNet
      scholarshipDiscountPerSem = baseTuition - parsedNet
    } else {
      scholarshipDiscountPerSem = Math.round((baseTuition * scholarshipPercent) / 100)
      afterScholarshipPerSem = Math.max(0, baseTuition - scholarshipDiscountPerSem)
    }

    // Special Concession: 20% additional on the already-scholarshipped amount (Teacher or Defense only)
    const hasSpecialConcession = concessionType === 'teacher' || concessionType === 'defense'
    const concessionPercent = hasSpecialConcession ? 20 : 0
    const concessionDiscountPerSem = hasSpecialConcession ? Math.round(afterScholarshipPerSem * 0.20) : 0
    const netTuitionPerSem = Math.max(0, afterScholarshipPerSem - concessionDiscountPerSem)
    const tuitionDiscountPerSem = baseTuition - netTuitionPerSem
    const effectivePercent = baseTuition > 0
      ? Math.round(((tuitionDiscountPerSem / baseTuition) * 100) * 100) / 100
      : 0

    // Hostel & Mess are full annual (10-month session) fees — NO per-semester fee
    const roomInfo = HOSTEL_RATES[selectedHostelRoom] || HOSTEL_RATES['ac-2']
    const messInfo = MESS_RATES[selectedMessPlan] || MESS_RATES['std-veg']
    const hostelAnnual = includeHostel ? roomInfo.cost : 0
    const messAnnual = includeHostel ? messInfo.cost : 0

    const examFeePerSem = 4500
    const oneTimeRegistrationFee = 15000
    const refundableSecurityDeposit = 10000

    const academicPerSemester = netTuitionPerSem + examFeePerSem
    const annualAcademicTotal = academicPerSemester * 2
    const annualResidentialTotal = hostelAnnual + messAnnual
    const annualTotal = annualAcademicTotal + annualResidentialTotal
    const grandDegreeTotal =
      (academicPerSemester * totalSemesters) +
      (annualResidentialTotal * durationYears) +
      oneTimeRegistrationFee +
      refundableSecurityDeposit
    const totalSavings = tuitionDiscountPerSem * totalSemesters

    return {
      baseTuition,
      durationYears,
      totalSemesters,
      scholarshipPercent,
      scholarshipDiscountPerSem,
      concessionPercent,
      concessionDiscountPerSem,
      effectivePercent,
      tuitionDiscountPerSem,
      netTuitionPerSem,
      roomInfo,
      messInfo,
      hostelAnnual,
      messAnnual,
      annualResidentialTotal,
      examFeePerSem,
      oneTimeRegistrationFee,
      refundableSecurityDeposit,
      academicPerSemester,
      annualAcademicTotal,
      annualTotal,
      grandDegreeTotal,
      totalSavings
    }
  }, [
    activeCalcProgram,
    scholarshipTier,
    customScholarshipPercent,
    customInputMode,
    directNetTuition,
    concessionType,
    includeHostel,
    selectedHostelRoom,
    selectedMessPlan
  ])

  const openBudgetInChat = () => {
    const residentialSummary = includeHostel
      ? ` with ${calculations.roomInfo.name} (₹${calculations.hostelAnnual.toLocaleString('en-IN')}/yr) and ${calculations.messInfo.name.split('(')[0].trim()} (₹${calculations.messAnnual.toLocaleString('en-IN')}/yr)`
      : ' as a Day Scholar'
    const prompt = `Explain the fee breakdown, scholarship renewal CGPA rules, and payment schedule for ${activeCalcProgram.name} with ${calculations.effectivePercent}% waiver (net tuition ₹${calculations.netTuitionPerSem.toLocaleString('en-IN')}/sem)${residentialSummary}.`
    if (ask) {
      ask(prompt)
    } else if (go) {
      go('chat')
    }
  }

  return (
    <div className="bg-[#F8FAFC] dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Hero / Header Card aligned with Hostel & Programs */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200/80 dark:border-orange-800/60 text-orange-700 dark:text-orange-400 font-bold text-[11px] tracking-wider uppercase">
                <Award className="w-3.5 h-3.5" />
                Verified 2026–27 Financial Guide
              </div>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Academic Tuition, Scholarships &amp; Living Fees
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Compare semester tuition across all programmes, simulate your exact degree budget with custom scholarship percentages or net offer fees, and review full annual hostel &amp; mess session tariffs.
              </p>
            </div>

            {/* Pill Navigation Tabs + Direct Chat CTA */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700">
                {[
                  { id: 'program-fees', label: 'Tuition Directory', icon: CreditCard },
                  { id: 'estimator', label: 'Degree Estimator', icon: Calculator },
                  { id: 'hostel', label: 'Hostel & Mess', icon: BedDouble },
                ].map(tab => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                        isActive
                          ? 'bg-orange-600 text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <button
                onClick={openBudgetInChat}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-orange-600 dark:bg-slate-800 dark:hover:bg-orange-600 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Ask AI About Fees &amp; Scholarships
              </button>
            </div>
          </div>
        </section>

        {/* =========================================================================
            TAB 1: TUITION DIRECTORY
           ========================================================================= */}
        {activeTab === 'program-fees' && (
          <div className="space-y-5">
            {/* Search & Wrapping Discipline Filter Bar (no horizontal scrollbar) */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative w-full md:w-96">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search program (e.g. CSE, MBA, BCA)..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600 text-slate-800 dark:text-slate-100 placeholder-slate-400 transition-all"
                  />
                </div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                  Showing {filteredPrograms.length} of {programs.length} programmes
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
                  <Filter className="w-3.5 h-3.5" /> Discipline:
                </span>
                {disciplines.map(d => (
                  <button
                    key={d}
                    onClick={() => setSelectedDiscipline(d)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      selectedDiscipline === d
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Program Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPrograms.map(p => {
                const semFee = getProgramTuition(p.id)
                const duration = getDurationYears(p.duration)
                const annualFee = semFee * 2
                const cat1Waiver = Math.round(semFee * 0.7)
                const theme = getDegreeBadge(p)

                return (
                  <div
                    key={p.id}
                    className={`group bg-white dark:bg-slate-900 rounded-3xl border-2 ${theme.borderClass} p-6 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between gap-5`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide px-3.5 py-1.5 rounded-full ${theme.badgeClass}`}>
                          <GraduationCap className="w-3.5 h-3.5" />
                          {theme.label}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 tabular-nums">
                          {duration} Yrs · {duration * 2} Sems
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors leading-snug">
                        {p.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                        {p.description || `Comprehensive ${duration}-year curriculum with hands-on labs and placement preparation.`}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Base / Sem
                          </span>
                          <span className="text-base font-extrabold text-slate-900 dark:text-white tabular-nums">
                            ₹{semFee.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Annual Base
                          </span>
                          <span className="text-base font-extrabold text-slate-900 dark:text-white tabular-nums">
                            ₹{annualFee.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300 font-semibold">
                        <span className="flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          Cat-1 Merit (30% off)
                        </span>
                        <span className="font-extrabold tabular-nums">₹{cat1Waiver.toLocaleString('en-IN')}/sem</span>
                      </div>

                      <button
                        onClick={() => {
                          handleProgramChange(p.id)
                          setActiveTab('estimator')
                        }}
                        className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-orange-600 dark:bg-slate-800 dark:hover:bg-orange-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        Calculate in Estimator <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {filteredPrograms.length === 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  No programs matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedDiscipline('All')
                  }}
                  className="mt-3 text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 2: INTERACTIVE DEGREE ESTIMATOR
           ========================================================================= */}
        {activeTab === 'estimator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* Left Column: Configurator (7 cols) */}
            <div className="lg:col-span-7 space-y-5">

              {/* Step 1: Program Selection */}
              <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    Step 1: Select Academic Program
                  </h3>
                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    {calculations.durationYears} Years ({calculations.totalSemesters} Sems)
                  </span>
                </div>
                <select
                  value={calcProgramId}
                  onChange={e => handleProgramChange(e.target.value)}
                  className="w-full px-4 py-3 text-sm font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600 text-slate-900 dark:text-slate-100"
                >
                  {programs.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} — ₹{getProgramTuition(p.id).toLocaleString('en-IN')}/sem ({p.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* Step 2: Merit Scholarships, Custom % & Direct Net Fee */}
              <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Award className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    Step 2: Scholarship &amp; Custom Fee Calculator
                  </h3>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/50 tabular-nums">
                    Active Waiver: {calculations.effectivePercent}%
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {[
                    { id: 'cat1', label: 'Cat-1 (30%)', sub: '95%+ / Top rank' },
                    { id: 'cat2', label: 'Cat-2 (20%)', sub: '90–94.9%' },
                    { id: 'cat3', label: 'Cat-3 (10%)', sub: '80–89.9%' },
                    { id: 'none', label: 'No Waiver', sub: 'Base Tuition' },
                    { id: 'custom', label: 'Custom', sub: '% or Net Fee' },
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setScholarshipTier(opt.id)
                        if (opt.id === 'custom' && directNetTuition === '') {
                          const base = getProgramTuition(activeCalcProgram.id)
                          const pct = Math.min(100, Math.max(0, Number(customScholarshipPercent) || 0))
                          setDirectNetTuition(String(Math.round(base * (1 - pct / 100))))
                        }
                      }}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        scholarshipTier === opt.id
                          ? 'border-orange-600 bg-orange-50/70 dark:bg-orange-950/30 text-orange-900 dark:text-orange-200 ring-1 ring-orange-600'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{opt.sub}</div>
                    </button>
                  ))}
                </div>

                {/* Interactive Dual-Sync Custom Calculator */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                      Custom Percentage or Net Tuition Lookup
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[15, 25, 40, 50].map(preset => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleCustomPercentChange(preset)}
                          className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-orange-500 hover:text-orange-600 cursor-pointer transition-colors"
                        >
                          {preset}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                        Custom Scholarship (%)
                      </label>
                      <div className="relative">
                        <Percent className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.5"
                          value={scholarshipTier === 'custom' ? customScholarshipPercent : calculations.scholarshipPercent}
                          onChange={e => handleCustomPercentChange(e.target.value)}
                          placeholder="e.g. 35"
                          className="w-full pl-9 pr-3 py-2 text-sm font-semibold tabular-nums bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600"
                        />
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={scholarshipTier === 'custom' ? customScholarshipPercent : calculations.scholarshipPercent}
                        onChange={e => handleCustomPercentChange(e.target.value)}
                        className="w-full mt-2 accent-orange-600 cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                        Or Enter Fee After Scholarship (₹ / sem)
                      </label>
                      <div className="relative">
                        <IndianRupee className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          inputMode="numeric"
                          value={
                            scholarshipTier === 'custom' && customInputMode === 'net_fee'
                              ? directNetTuition
                              : String(calculations.netTuitionPerSem)
                          }
                          onChange={e => handleDirectNetTuitionChange(e.target.value)}
                          placeholder={`Max ₹${calculations.baseTuition.toLocaleString('en-IN')}`}
                          className="w-full pl-9 pr-3 py-2 text-sm font-semibold tabular-nums bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600"
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                        Auto-detects <strong className="text-emerald-700 dark:text-emerald-400">{calculations.scholarshipPercent}%</strong> waiver (saves ₹{(calculations.baseTuition - calculations.netTuitionPerSem).toLocaleString('en-IN')}/sem)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Special Concessions: Teacher & Defense ONLY (20% additional on already-scholarshipped amount) */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-2">
                    Special Concessions (20% additional on scholarshipped amount):
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'none', label: 'None (0%)' },
                      { id: 'teacher', label: 'Teacher / Faculty Ward (20%)' },
                      { id: 'defense', label: 'Defense Personnel (20%)' },
                    ].map(c => (
                      <button
                        key={c.id}
                        onClick={() => setConcessionType(c.id)}
                        className={`px-3 py-2 text-xs rounded-lg border text-center transition-all cursor-pointer ${
                          concessionType === c.id
                            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold border-transparent'
                            : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3: Residential & Mess Preferences (Full Annual Session Rates) */}
              <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <BedDouble className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    Step 3: Hostel &amp; Mess (Full Annual Session)
                  </h3>
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={includeHostel}
                      onChange={e => setIncludeHostel(e.target.checked)}
                      className="w-4 h-4 rounded accent-orange-600 cursor-pointer"
                    />
                    <span>Include Hostel &amp; Mess</span>
                  </label>
                </div>

                {includeHostel ? (
                  <div className="space-y-4 pt-1">
                    {/* Interactive Room Category Tabs */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          Room Category (Annual 10-Month Session)
                        </span>
                        <div className="flex gap-1">
                          {['Studio AC', 'Standard AC', 'Air-Cooled'].map(cat => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => {
                                setEstimatorRoomCategory(cat)
                                const first = hostelRooms.find(r => r.tag === cat)
                                if (first) setSelectedHostelRoom(first.id)
                              }}
                              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors cursor-pointer ${
                                estimatorRoomCategory === cat
                                  ? 'bg-orange-600 text-white'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {estimatorCategoryRooms.map(h => (
                          <button
                            key={h.id}
                            type="button"
                            onClick={() => setSelectedHostelRoom(h.id)}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              selectedHostelRoom === h.id
                                ? 'border-orange-600 bg-orange-50/70 dark:bg-orange-950/30 text-orange-950 dark:text-orange-100 ring-1 ring-orange-600'
                                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs font-bold">
                              <span className="truncate">{h.name}</span>
                              <span className="text-orange-600 dark:text-orange-400 shrink-0 tabular-nums">
                                ₹{h.cost.toLocaleString('en-IN')}/yr
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {h.bath} · {h.powerQuota}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Mess / Dining Plan */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                        Mess / Dining Plan (Official 2026–27 Session Rates)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {messPlans.map(m => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelectedMessPlan(m.id)}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              selectedMessPlan === m.id
                                ? 'border-orange-600 bg-orange-50/70 dark:bg-orange-950/30 text-orange-950 dark:text-orange-100 ring-1 ring-orange-600'
                                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs font-bold">
                              <span className="truncate">{m.name.split('(')[0].trim()}</span>
                              <span className="text-orange-600 dark:text-orange-400 shrink-0 tabular-nums">
                                {m.cost > 0 ? `₹${m.cost.toLocaleString('en-IN')}/yr` : 'Pay As You Eat'}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                              {m.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                    Currently calculated as <strong>Day Scholar</strong>. Toggle &ldquo;Include Hostel &amp; Mess&rdquo; above to add full annual on-campus accommodation and dining plans.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Sticky Financial Summary Card (5 cols) */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden sticky top-24">
              <div className="bg-gradient-to-br from-orange-50 via-white to-amber-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-orange-950/20 p-6 border-b border-slate-200 dark:border-slate-800 relative">
                <div className="absolute inset-x-0 top-0 h-1 bg-orange-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  Comprehensive Tenure Estimate
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {activeCalcProgram.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Full {calculations.durationYears}-Year Academic {includeHostel ? '& Campus Living ' : ''}Budget
                </p>

                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-baseline justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Net Estimated Degree Total</div>
                    <div className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                      ₹{calculations.grandDegreeTotal.toLocaleString('en-IN')}
                    </div>
                  </div>
                  {calculations.totalSavings > 0 && (
                    <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold tabular-nums shrink-0">
                      Save ₹{calculations.totalSavings.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </div>

              {/* Breakdown List */}
              <div className="p-6 space-y-5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Per-Semester Academic Tuition
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                      <span>Base Tuition Fee</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">
                        ₹{calculations.baseTuition.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {calculations.scholarshipDiscountPerSem > 0 && (
                      <div className="flex justify-between items-center text-emerald-700 dark:text-emerald-400">
                        <span>Scholarship Waiver ({calculations.scholarshipPercent}%)</span>
                        <span className="font-semibold tabular-nums">
                          -₹{calculations.scholarshipDiscountPerSem.toLocaleString('en-IN')}
                        </span>
                      </div>
                    )}

                    {calculations.concessionDiscountPerSem > 0 && (
                      <div className="flex justify-between items-center text-emerald-700 dark:text-emerald-400">
                        <span>Special Concession (20% on net)</span>
                        <span className="font-semibold tabular-nums">
                          -₹{calculations.concessionDiscountPerSem.toLocaleString('en-IN')}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                      <span>Net Tuition / Semester</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">
                        ₹{calculations.netTuitionPerSem.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                      <span>Examination &amp; Tech Access Fee</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">
                        ₹{calculations.examFeePerSem.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center font-bold text-sm text-slate-900 dark:text-white">
                      <span>Academic Payable / Semester</span>
                      <span className="text-orange-600 dark:text-orange-400 tabular-nums">
                        ₹{calculations.academicPerSemester.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>

                {includeHostel && (
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                      Annual Hostel &amp; Mess (Full 10-Mo Session)
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                        <span className="truncate pr-2">{calculations.roomInfo.name}</span>
                        <span className="font-bold text-orange-600 dark:text-orange-400 tabular-nums shrink-0">
                          ₹{calculations.hostelAnnual.toLocaleString('en-IN')} / yr
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                        <span className="truncate pr-2">{calculations.messInfo.name.split('(')[0].trim()}</span>
                        <span className="font-bold text-orange-600 dark:text-orange-400 tabular-nums shrink-0">
                          {calculations.messAnnual > 0 ? `₹${calculations.messAnnual.toLocaleString('en-IN')} / yr` : '₹0 (Pay As You Eat)'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white">
                    <span>Estimated Annual Total (Tuition + Living)</span>
                    <span className="tabular-nums">₹{calculations.annualTotal.toLocaleString('en-IN')} / yr</span>
                  </div>
                  <div className="flex justify-between text-slate-500 dark:text-slate-400">
                    <span>One-Time Admission &amp; Security (Year 1)</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">₹25,000 (₹10k Refundable)</span>
                  </div>
                </div>

                <button
                  onClick={openBudgetInChat}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-xs transition-colors shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuss This Budget in Live Chat
                </button>
              </div>
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB 3: HOSTEL & MESS (Full Annual Session Tariffs synced with Hostel.jsx)
           ========================================================================= */}
        {activeTab === 'hostel' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  On-Campus Hostel &amp; Mess Tariffs (Full 10-Month Session 2026–27)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Hostel rooms and mess plans are billed as consolidated annual 10-month session tariffs (there is no per-semester hostel fee). Select any room below to load it directly into the Degree Estimator.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {['All', 'Studio AC', 'Standard AC', 'Air-Cooled'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setHostelCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      hostelCategoryFilter === cat
                        ? 'bg-orange-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Room Category Cards (Full Annual Rates Only) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredHostelRooms.map(h => (
                <div
                  key={h.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs hover:border-orange-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      {h.tag}
                    </span>
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white mt-1">
                      {h.name}
                    </h4>

                    <div className="mt-4 mb-4 tabular-nums">
                      <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        ₹{h.cost.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 font-medium"> / full session</span>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>Washroom: {h.bath}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>Power Quota: {h.powerQuota}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>24/7 Campus Wi-Fi &amp; Security</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setEstimatorRoomCategory(h.tag)
                      setSelectedHostelRoom(h.id)
                      setIncludeHostel(true)
                      setActiveTab('estimator')
                    }}
                    className="mt-5 w-full py-2.5 bg-slate-900 hover:bg-orange-600 dark:bg-slate-800 dark:hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Select in Estimator
                  </button>
                </div>
              ))}
            </div>

            {/* Official Mess & Dining Plans */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  Mess &amp; Dining Plans (2026–27 Session)
                </h4>
                <span className="text-xs text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Hygienic Dining
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {messPlans.map(m => (
                  <div
                    key={m.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {m.name.split('(')[0].trim()}
                      </div>
                      <div className="text-lg font-extrabold text-orange-600 dark:text-orange-400 mt-1 tabular-nums">
                        {m.cost > 0 ? `₹${m.cost.toLocaleString('en-IN')}` : 'Pay As You Eat'}
                        {m.cost > 0 && <span className="text-[11px] font-normal text-slate-400"> / session</span>}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hostel FAQs */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-slate-400" />
                Frequently Asked Hostel &amp; Tariff Questions
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <div>
                  <strong className="text-slate-800 dark:text-slate-200 block mb-1">
                    Is mess food included in the room fee?
                  </strong>
                  Room accommodation and mess plans are billed separately for the full 10-month session: Standard Vegetarian (₹40,000), Special Multi-Cuisine (₹55,000), Non-Veg Add-On (₹60,000), or Uni-Mall Pay-As-You-Eat.
                </div>
                <div>
                  <strong className="text-slate-800 dark:text-slate-200 block mb-1">
                    Can I change room types between sessions?
                  </strong>
                  Yes, room upgrades or transfers are permitted before the beginning of the odd academic semester subject to slot availability.
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
