import { useState, useMemo } from 'react'
import {
  CreditCard,
  GraduationCap,
  Search,
  Filter,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Download,
  Percent,
  ShieldCheck,
  Calculator,
  BedDouble,
  UtensilsCrossed,
  Award,
  SlidersHorizontal,
  IndianRupee
} from 'lucide-react'
import { programs, fees } from '../data/mockData'
import { HOSTEL_RATES, MESS_RATES } from '../data/feeConstants'

export default function Fees() {
  const [activeTab, setActiveTab] = useState('program-fees') // 'program-fees' | 'estimator' | 'hostel'
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDiscipline, setSelectedDiscipline] = useState('All')

  // Degree Estimator State
  const [calcProgramId, setCalcProgramId] = useState('btech-cse')
  const [scholarshipTier, setScholarshipTier] = useState('cat1') // 'none' | 'cat1' | 'cat2' | 'cat3' | 'custom'
  const [customScholarshipPercent, setCustomScholarshipPercent] = useState(25)
  const [customInputMode, setCustomInputMode] = useState('percent') // 'percent' | 'net_fee'
  const [directNetTuition, setDirectNetTuition] = useState('')
  const [concessionType, setConcessionType] = useState('none') // 'none' | 'defense' | 'alumni'

  // Residential & Mess State (synced with Hostel.jsx rates in feeConstants.js)
  const [includeHostel, setIncludeHostel] = useState(false)
  const [selectedHostelRoom, setSelectedHostelRoom] = useState('ac-2')
  const [selectedMessPlan, setSelectedMessPlan] = useState('std-veg')
  const [hostelCategoryFilter, setHostelCategoryFilter] = useState('All')

  // Parse numeric semester tuition from mockData fee string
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

  // Parse duration years from string like "4 Years (8 Semesters)"
  const getDurationYears = (durationStr) => {
    if (!durationStr) return 4
    const match = durationStr.match(/(\d+)\s*Year/)
    return match ? parseInt(match[1], 10) : 4
  }

  // Extract Disciplines
  const disciplines = useMemo(() => {
    const list = new Set(programs.map(p => p.tags?.[0] || 'General'))
    return ['All', ...Array.from(list)]
  }, [])

  // Filter Programs
  const filteredPrograms = useMemo(() => {
    return programs.filter(p => {
      const tagStr = (p.tags || []).join(' ')
      const q = searchQuery.toLowerCase()
      const matchSearch =
        p.name.toLowerCase().includes(q) ||
        tagStr.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
      const matchDiscipline = selectedDiscipline === 'All' || p.tags?.[0] === selectedDiscipline
      return matchSearch && matchDiscipline
    })
  }, [searchQuery, selectedDiscipline])

  // Hostel room entries from official HOSTEL_RATES (excluding 'none')
  const hostelRooms = useMemo(() => {
    return Object.entries(HOSTEL_RATES)
      .filter(([id]) => id !== 'none')
      .map(([id, info]) => ({
        id,
        ...info,
        perSem: Math.round(info.cost / 2)
      }))
  }, [])

  const filteredHostelRooms = useMemo(() => {
    if (hostelCategoryFilter === 'All') return hostelRooms
    return hostelRooms.filter(r => r.tag === hostelCategoryFilter)
  }, [hostelRooms, hostelCategoryFilter])

  const messPlans = useMemo(() => {
    return Object.entries(MESS_RATES).map(([id, info]) => ({
      id,
      ...info,
      perSem: Math.round(info.cost / 2)
    }))
  }, [])

  // Selected Program for Estimator
  const activeCalcProgram = useMemo(() => {
    return programs.find(p => p.id === calcProgramId) || programs[0]
  }, [calcProgramId])

  // Sync helpers for Custom % <-> Direct Net Fee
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

  // Estimator Calculations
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

    let concessionPercent = 0
    if (concessionType === 'defense') concessionPercent = 5
    else if (concessionType === 'alumni') concessionPercent = 10

    const effectivePercent = Math.min(100, Math.round((scholarshipPercent + concessionPercent) * 100) / 100)

    // If user directly typed a net fee in custom mode with no extra concession, honour exact rupee entry
    let netTuitionPerSem
    let tuitionDiscountPerSem
    if (
      scholarshipTier === 'custom' &&
      customInputMode === 'net_fee' &&
      directNetTuition !== '' &&
      concessionPercent === 0
    ) {
      const parsedNet = Math.min(baseTuition, Math.max(0, parseInt(directNetTuition, 10) || 0))
      netTuitionPerSem = parsedNet
      tuitionDiscountPerSem = baseTuition - parsedNet
    } else {
      tuitionDiscountPerSem = Math.round((baseTuition * effectivePercent) / 100)
      netTuitionPerSem = Math.max(0, baseTuition - tuitionDiscountPerSem)
    }

    // Hostel & Mess (annual from HOSTEL_RATES / MESS_RATES -> split per semester)
    const roomInfo = HOSTEL_RATES[selectedHostelRoom] || HOSTEL_RATES['ac-2']
    const messInfo = MESS_RATES[selectedMessPlan] || MESS_RATES['std-veg']
    const hostelAnnual = includeHostel ? roomInfo.cost : 0
    const messAnnual = includeHostel ? messInfo.cost : 0
    const hostelPerSem = Math.round(hostelAnnual / 2)
    const messPerSem = Math.round(messAnnual / 2)

    const examFeePerSem = 4500
    const oneTimeRegistrationFee = 15000
    const refundableSecurityDeposit = 10000

    const totalPerSemester = netTuitionPerSem + hostelPerSem + messPerSem + examFeePerSem
    const annualEstimate = totalPerSemester * 2
    const grandDegreeTotal = (totalPerSemester * totalSemesters) + oneTimeRegistrationFee + refundableSecurityDeposit
    const totalSavings = tuitionDiscountPerSem * totalSemesters

    return {
      baseTuition,
      durationYears,
      totalSemesters,
      scholarshipPercent,
      concessionPercent,
      effectivePercent,
      tuitionDiscountPerSem,
      netTuitionPerSem,
      roomInfo,
      messInfo,
      hostelAnnual,
      messAnnual,
      hostelPerSem,
      messPerSem,
      examFeePerSem,
      oneTimeRegistrationFee,
      refundableSecurityDeposit,
      totalPerSemester,
      annualEstimate,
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

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Editorial Header + Tab Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-200/80 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200/80 dark:border-orange-800/60 text-orange-700 dark:text-orange-400 font-semibold text-[11px] tracking-wider uppercase mb-3">
              <Award className="w-3.5 h-3.5" />
              Verified 2026–27 Financial Guide
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Academic &amp; Living Fee Structure
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Explore semester tuition across all disciplines, calculate exact multi-year budgets using custom scholarship percentages or your net offer fee, and compare official on-campus hostel &amp; mess tariffs.
            </p>
          </div>

          {/* Pill Navigation Tabs */}
          <div className="flex items-center gap-1 p-1 bg-white dark:bg-[#0D131F] rounded-xl self-start lg:self-auto border border-slate-200 dark:border-slate-800 shadow-sm">
            {[
              { id: 'program-fees', label: 'Tuition Directory', icon: CreditCard },
              { id: 'estimator', label: 'Degree Estimator', icon: Calculator },
              { id: 'hostel', label: 'Living & Hostels', icon: BedDouble },
            ].map(tab => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? 'bg-orange-700 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* =========================================================================
            TAB 1: TUITION DIRECTORY
           ========================================================================= */}
        {activeTab === 'program-fees' && (
          <div className="space-y-6">
            {/* Search & Discipline Filter Bar */}
            <div className="bg-white dark:bg-[#0D131F] p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search program (e.g. AI & ML, CSE, MBA, BCA)..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF9F6] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600 text-slate-800 dark:text-slate-100 placeholder-slate-400 transition-all"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
                <span className="text-xs text-slate-500 flex items-center gap-1 mr-1 shrink-0">
                  <Filter className="w-3.5 h-3.5" /> Discipline:
                </span>
                {disciplines.map(d => (
                  <button
                    key={d}
                    onClick={() => setSelectedDiscipline(d)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                      selectedDiscipline === d
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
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

                return (
                  <div
                    key={p.id}
                    className="group bg-white dark:bg-[#0D131F] rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm hover:shadow-md hover:border-orange-500/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 border border-orange-200/70 dark:border-orange-800/50">
                          {p.tags?.[0] || 'Engineering'}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium tabular-nums">
                          {duration} Years · {duration * 2} Sems
                        </span>
                      </div>

                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                        {p.description || `Comprehensive ${duration}-year curriculum with hands-on labs and placement preparation.`}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Base Tuition</span>
                        <div className="text-right tabular-nums">
                          <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                            ₹{semFee.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-slate-400"> / sem</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300 font-medium mb-3">
                        <span className="flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          Cat-1 Merit (30% off)
                        </span>
                        <span className="font-bold tabular-nums">₹{cat1Waiver.toLocaleString('en-IN')}/sem</span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="tabular-nums">Annual: ₹{annualFee.toLocaleString('en-IN')}</span>
                        <button
                          onClick={() => {
                            handleProgramChange(p.id)
                            setActiveTab('estimator')
                          }}
                          className="inline-flex items-center gap-1 text-orange-700 dark:text-orange-400 font-semibold hover:underline cursor-pointer"
                        >
                          Estimate Budget <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {filteredPrograms.length === 0 && (
              <div className="bg-white dark:bg-[#0D131F] rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  No programs matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedDiscipline('All')
                  }}
                  className="mt-3 text-xs font-semibold text-orange-700 dark:text-orange-400 hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 2: DEGREE ESTIMATOR (Custom % + Direct Net Fee + Synced Hostel/Mess)
           ========================================================================= */}
        {activeTab === 'estimator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

            {/* Left Column: Configurator (7 cols) */}
            <div className="lg:col-span-7 space-y-6">

              {/* Step 1: Program Selection */}
              <div className="bg-white dark:bg-[#0D131F] p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-orange-700 dark:text-orange-400" />
                    Step 1: Select Academic Program
                  </h3>
                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    {calculations.durationYears} Years ({calculations.totalSemesters} Sems)
                  </span>
                </div>
                <select
                  value={calcProgramId}
                  onChange={e => handleProgramChange(e.target.value)}
                  className="w-full px-4 py-3 text-sm font-medium bg-[#FAF9F6] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600 text-slate-900 dark:text-slate-100"
                >
                  {programs.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} — ₹{getProgramTuition(p.id).toLocaleString('en-IN')}/sem ({p.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* Step 2: Merit Scholarships, Custom % & Direct Net Fee */}
              <div className="bg-white dark:bg-[#0D131F] p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Award className="w-4 h-4 text-orange-700 dark:text-orange-400" />
                    Step 2: Scholarship &amp; Custom Fee Calculator
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/50 tabular-nums">
                    Active Waiver: {calculations.effectivePercent}%
                  </span>
                </div>

                {/* Preset & Custom Mode Pills */}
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
                          : 'border-slate-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{opt.sub}</div>
                    </button>
                  ))}
                </div>

                {/* Dual Custom Calculator Box: Enter Custom % OR Enter Fee After Scholarship */}
                <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/80 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-orange-700 dark:text-orange-400" />
                      Custom Percentage or Net Tuition Lookup
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Base: ₹{calculations.baseTuition.toLocaleString('en-IN')}/sem
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Input A: Custom Scholarship % */}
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
                          className="w-full pl-9 pr-3 py-2 text-sm font-semibold tabular-nums bg-white dark:bg-[#0D131F] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600"
                        />
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={scholarshipTier === 'custom' ? customScholarshipPercent : calculations.scholarshipPercent}
                        onChange={e => handleCustomPercentChange(e.target.value)}
                        className="w-full mt-2 accent-orange-700 cursor-pointer"
                      />
                    </div>

                    {/* Input B: Direct Net Fee After Scholarship */}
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
                          className="w-full pl-9 pr-3 py-2 text-sm font-semibold tabular-nums bg-white dark:bg-[#0D131F] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600"
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                        Auto-detects <strong className="text-emerald-700 dark:text-emerald-400">{calculations.scholarshipPercent}%</strong> waiver (saves ₹{(calculations.baseTuition - calculations.netTuitionPerSem).toLocaleString('en-IN')}/sem)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stackable Concessions */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-2">
                    Special Concessions (Stackable with Scholarship):
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'none', label: 'None (0%)' },
                      { id: 'defense', label: 'Defense Personnel (5%)' },
                      { id: 'alumni', label: 'Alumni / Sibling (10%)' },
                    ].map(c => (
                      <button
                        key={c.id}
                        onClick={() => setConcessionType(c.id)}
                        className={`px-3 py-2 text-xs rounded-lg border text-center transition-all cursor-pointer ${
                          concessionType === c.id
                            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold border-transparent'
                            : 'bg-[#FAF9F6] dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3: Residential & Mess Preferences (Synced with Hostel.jsx) */}
              <div className="bg-white dark:bg-[#0D131F] p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <BedDouble className="w-4 h-4 text-orange-700 dark:text-orange-400" />
                    Step 3: Residential &amp; Mess Preferences
                  </h3>
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={includeHostel}
                      onChange={e => setIncludeHostel(e.target.checked)}
                      className="w-4 h-4 rounded accent-orange-700 cursor-pointer"
                    />
                    <span>Include Hostel &amp; Mess</span>
                  </label>
                </div>

                {includeHostel ? (
                  <div className="space-y-4 pt-1">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                        Hostel Room Category (Official 2026–27 Session Rates)
                      </label>
                      <select
                        value={selectedHostelRoom}
                        onChange={e => setSelectedHostelRoom(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm font-medium bg-[#FAF9F6] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600/30 focus:border-orange-600 text-slate-900 dark:text-slate-100"
                      >
                        {hostelRooms.map(h => (
                          <option key={h.id} value={h.id}>
                            [{h.tag}] {h.name} — ₹{h.cost.toLocaleString('en-IN')}/yr (₹{h.perSem.toLocaleString('en-IN')}/sem)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                        Mess / Dining Plan (Optional Add-On)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {messPlans.map(m => (
                          <button
                            key={m.id}
                            onClick={() => setSelectedMessPlan(m.id)}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              selectedMessPlan === m.id
                                ? 'border-orange-600 bg-orange-50/70 dark:bg-orange-950/30 text-orange-950 dark:text-orange-100 ring-1 ring-orange-600'
                                : 'border-slate-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs font-bold">
                              <span className="truncate">{m.name.split('(')[0].trim()}</span>
                              <span className="text-orange-700 dark:text-orange-400 shrink-0 tabular-nums">
                                ₹{m.cost.toLocaleString('en-IN')}/yr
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
                  <p className="text-xs text-slate-500 dark:text-slate-400 bg-[#FAF9F6] dark:bg-slate-900/50 p-3.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                    Currently calculated as <strong>Day Scholar</strong>. Toggle &ldquo;Include Hostel &amp; Mess&rdquo; above to add on-campus accommodation and dining plans.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Sticky Financial Summary Card (5 cols) */}
            <div className="lg:col-span-5 bg-white dark:bg-[#0D131F] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden sticky top-8">
              <div className="bg-slate-900 dark:bg-[#111827] p-6 text-white border-b border-slate-800 relative">
                <div className="absolute inset-x-0 top-0 h-1 bg-orange-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                  Comprehensive Tenure Estimate
                </span>
                <h2 className="font-display text-2xl font-bold mt-1">{activeCalcProgram.name}</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Full {calculations.durationYears}-Year Academic {includeHostel ? '& Campus Living ' : ''}Budget
                </p>

                <div className="mt-5 pt-4 border-t border-slate-800 flex items-baseline justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-400">Net Estimated Degree Total</div>
                    <div className="font-display text-3xl font-extrabold tabular-nums">
                      ₹{calculations.grandDegreeTotal.toLocaleString('en-IN')}
                    </div>
                  </div>
                  {calculations.totalSavings > 0 && (
                    <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold tabular-nums shrink-0">
                      Save ₹{calculations.totalSavings.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </div>

              {/* Breakdown List */}
              <div className="p-6 space-y-5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Per-Semester Breakdown
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                      <span>Base Tuition Fee</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">
                        ₹{calculations.baseTuition.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {calculations.tuitionDiscountPerSem > 0 && (
                      <div className="flex justify-between items-center text-emerald-700 dark:text-emerald-400">
                        <span>Scholarship / Concession ({calculations.effectivePercent}%)</span>
                        <span className="font-semibold tabular-nums">
                          -₹{calculations.tuitionDiscountPerSem.toLocaleString('en-IN')}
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

                    {includeHostel && (
                      <>
                        <div className="flex justify-between items-center text-orange-700 dark:text-orange-400">
                          <span className="truncate pr-2">Hostel ({calculations.roomInfo.name})</span>
                          <span className="font-semibold tabular-nums shrink-0">
                            +₹{calculations.hostelPerSem.toLocaleString('en-IN')}
                          </span>
                        </div>
                        {calculations.messPerSem > 0 && (
                          <div className="flex justify-between items-center text-orange-700 dark:text-orange-400">
                            <span className="truncate pr-2">Mess ({calculations.messInfo.name.split('(')[0].trim()})</span>
                            <span className="font-semibold tabular-nums shrink-0">
                              +₹{calculations.messPerSem.toLocaleString('en-IN')}
                            </span>
                          </div>
                        )}
                      </>
                    )}

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center font-bold text-sm text-slate-900 dark:text-white">
                      <span>Net Payable / Semester</span>
                      <span className="text-orange-700 dark:text-orange-400 tabular-nums">
                        ₹{calculations.totalPerSemester.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Estimated Annual Total (2 Semesters)</span>
                      <span className="font-semibold tabular-nums">
                        ₹{calculations.annualEstimate.toLocaleString('en-IN')} / yr
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    One-Time Initial Fees (Year 1 Only)
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex justify-between">
                      <span>Admission Registration &amp; Enrollment</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">₹15,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Refundable Security Deposit</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">₹10,000 (Refundable)</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => window.print()}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-orange-700 hover:bg-orange-800 text-white rounded-xl font-bold text-xs transition-colors shadow-sm cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Print / Save Estimate Sheet
                </button>
              </div>
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB 3: LIVING & HOSTELS (Synced 1:1 with Hostel.jsx official rates)
           ========================================================================= */}
        {activeTab === 'hostel' && (
          <div className="space-y-8">
            <div className="bg-white dark:bg-[#0D131F] p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  On-Campus Residential &amp; Mess Tariffs (2026–27)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Exact annual 10-month session tariffs synchronized with the Campus Living &amp; Hostel directory. Room fees and mess plans are billed separately so you can pick your preferred dining option.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {['All', 'Studio AC', 'Standard AC', 'Air-Cooled'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setHostelCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      hostelCategoryFilter === cat
                        ? 'bg-orange-700 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Room Category Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredHostelRooms.map(h => (
                <div
                  key={h.id}
                  className="bg-white dark:bg-[#0D131F] rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm hover:border-orange-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                      {h.tag}
                    </span>
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white mt-1">
                      {h.name}
                    </h4>

                    <div className="mt-4 mb-4 tabular-nums">
                      <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        ₹{h.cost.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 font-medium"> / year</span>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        ₹{h.perSem.toLocaleString('en-IN')} per semester
                      </div>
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
                      setSelectedHostelRoom(h.id)
                      setIncludeHostel(true)
                      setActiveTab('estimator')
                    }}
                    className="mt-5 w-full py-2.5 bg-slate-900 hover:bg-orange-700 dark:bg-slate-800 dark:hover:bg-orange-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Select in Estimator
                  </button>
                </div>
              ))}
            </div>

            {/* Official Mess & Dining Plans */}
            <div className="bg-white dark:bg-[#0D131F] p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4 text-orange-700 dark:text-orange-400" />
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
                    className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {m.name.split('(')[0].trim()}
                      </div>
                      <div className="text-lg font-extrabold text-orange-700 dark:text-orange-400 mt-1 tabular-nums">
                        {m.cost > 0 ? `₹${m.cost.toLocaleString('en-IN')}` : '₹0 Mandatory'}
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
            <div className="bg-white dark:bg-[#0D131F] p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-slate-400" />
                Frequently Asked Hostel &amp; Tariff Questions
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <div>
                  <strong className="text-slate-800 dark:text-slate-200 block mb-1">
                    Is mess food included in the room fee?
                  </strong>
                  Room accommodation and mess plans are billed separately so students can choose between Standard Veg (₹40,000), Special Multi-Cuisine (₹55,000), Non-Veg Add-On (₹60,000), or Uni-Mall Pay-As-You-Eat.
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
