import { useState, useMemo } from 'react'
import {
  CreditCard,
  Building,
  GraduationCap,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  TrendingUp,
  Download,
  Calendar,
  Layers,
  Percent,
  Compass,
  FileCheck2,
  Clock,
  ShieldCheck,
  ChevronRight,
  Calculator,
  Bed,
  UtensilsCrossed,
  DollarSign
} from 'lucide-react'
import { programs, fees } from '../data/mockData'

export default function Fees() {
  const [activeTab, setActiveTab] = useState('program-fees') // 'program-fees' | 'estimator' | 'hostel'
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDiscipline, setSelectedDiscipline] = useState('All')
  
  // Degree Estimator State
  const [calcProgramId, setCalcProgramId] = useState('btech-cse')
  const [scholarshipTier, setScholarshipTier] = useState('cat1') // none, cat1 (30%), cat2 (20%), cat3 (10%)
  const [customScholarshipPercent, setCustomScholarshipPercent] = useState(0)
  const [concessionType, setConcessionType] = useState('none') // 'none', 'defense' (5%), 'alumni' (10%)
  const [includeHostel, setIncludeHostel] = useState(false)
  const [selectedHostelRoom, setSelectedHostelRoom] = useState('2ac') // '1ac', '2ac', '3ac', '4nac'

  // Helper to parse tuition numeric value from mockData fee string (e.g. "₹1,60,000 / semester (Base)")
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

  // Helper to parse duration years from string like "4 Years (8 Semesters)"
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
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tagStr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id.toLowerCase().includes(searchQuery.toLowerCase())
      const matchDiscipline = selectedDiscipline === 'All' || p.tags?.[0] === selectedDiscipline
      return matchSearch && matchDiscipline
    })
  }, [searchQuery, selectedDiscipline])

  // Hostel Options
  const hostelOptions = [
    { id: '1ac', name: '1-Seater Luxury AC', perSem: 85000, food: 'Included 4 meals/day', bath: 'Attached Private' },
    { id: '2ac', name: '2-Seater Standard AC', perSem: 65000, food: 'Included 4 meals/day', bath: 'Attached Shared' },
    { id: '3ac', name: '3-Seater Comfort AC', perSem: 52000, food: 'Included 4 meals/day', bath: 'Shared' },
    { id: '4nac', name: '4-Seater Non-AC Economy', perSem: 38000, food: 'Included 4 meals/day', bath: 'Shared Common' },
  ]

  // Selected Program for Estimator
  const activeCalcProgram = useMemo(() => {
    return programs.find(p => p.id === calcProgramId) || programs[0]
  }, [calcProgramId])

  // Estimator Calculations
  const calculations = useMemo(() => {
    const baseTuition = getProgramTuition(activeCalcProgram.id)
    const durationYears = getDurationYears(activeCalcProgram.duration)
    const totalSemesters = durationYears * 2

    let scholarshipPercent = 0
    if (scholarshipTier === 'cat1') scholarshipPercent = 30
    else if (scholarshipTier === 'cat2') scholarshipPercent = 20
    else if (scholarshipTier === 'cat3') scholarshipPercent = 10
    else if (scholarshipTier === 'custom') scholarshipPercent = Math.min(100, Math.max(0, customScholarshipPercent))

    let concessionPercent = 0
    if (concessionType === 'defense') concessionPercent = 5
    else if (concessionType === 'alumni') concessionPercent = 10

    const effectivePercent = Math.min(100, scholarshipPercent + concessionPercent)
    const tuitionDiscountPerSem = Math.round((baseTuition * effectivePercent) / 100)
    const netTuitionPerSem = baseTuition - tuitionDiscountPerSem

    // Hostel per sem
    const hostelRate = includeHostel ? (hostelOptions.find(h => h.id === selectedHostelRoom)?.perSem || 0) : 0

    // Security & exam fees
    const examFeePerSem = 4500
    const oneTimeRegistrationFee = 15000 // one time only
    const refundableSecurityDeposit = 10000 // one time refundable

    const totalPerSemester = netTuitionPerSem + hostelRate + examFeePerSem
    const grandDegreeTotal = (totalPerSemester * totalSemesters) + oneTimeRegistrationFee + refundableSecurityDeposit
    const totalSavings = (tuitionDiscountPerSem * totalSemesters)

    return {
      baseTuition,
      durationYears,
      totalSemesters,
      effectivePercent,
      tuitionDiscountPerSem,
      netTuitionPerSem,
      hostelRate,
      examFeePerSem,
      oneTimeRegistrationFee,
      refundableSecurityDeposit,
      totalPerSemester,
      grandDegreeTotal,
      totalSavings
    }
  }, [activeCalcProgram, scholarshipTier, customScholarshipPercent, concessionType, includeHostel, selectedHostelRoom])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Modern Minimal Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold text-xs tracking-wider uppercase mb-1">
              <Sparkles className="w-4 h-4" />
              Transparent & Verified Financial Guide
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Academic & Living Fee Structure
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Explore officially verified semester tuition across all disciplines, calculate exact multi-year costs with merit scholarships, and compare on-campus residential tariffs.
            </p>
          </div>

          {/* Quick Navigation Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 bg-slate-200/70 dark:bg-slate-800/80 rounded-xl self-start md:self-auto border border-slate-300/40 dark:border-slate-700/60 shadow-inner">
            <button
              onClick={() => setActiveTab('program-fees')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'program-fees'
                  ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              Tuition Directory
            </button>
            <button
              onClick={() => setActiveTab('estimator')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'estimator'
                  ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              Degree Estimator
            </button>
            <button
              onClick={() => setActiveTab('hostel')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'hostel'
                  ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Bed className="w-3.5 h-3.5" />
              Living & Hostels
            </button>
          </div>
        </div>

        {/* =========================================================================
            TAB 1: TUITION DIRECTORY (Clean, searchable, non-duplicative)
           ========================================================================= */}
        {activeTab === 'program-fees' && (
          <div className="space-y-6">
            {/* Search & Filter Bar */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search program (e.g. AI & ML, CSE, MBA, Law)..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-800 dark:text-slate-100 placeholder-slate-400"
                />
              </div>

              {/* Discipline Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
                <span className="text-xs text-slate-500 flex items-center gap-1 mr-1">
                  <Filter className="w-3.5 h-3.5" /> Filter:
                </span>
                {disciplines.map(d => (
                  <button
                    key={d}
                    onClick={() => setSelectedDiscipline(d)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                      selectedDiscipline === d
                        ? 'bg-primary-600 text-white shadow-sm'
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
                const cat1Waiver = Math.round(semFee * 0.7) // 30% scholarship

                return (
                  <div
                    key={p.id}
                    className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm hover:shadow-md hover:border-primary-500/40 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {p.tags?.[0] || 'Engineering'}
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">
                          {duration} Years ({duration * 2} Semesters)
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {p.description || `Comprehensive ${duration}-year curriculum with hands-on labs and placement prep.`}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="flex items-baseline justify-between mb-1.5">
                        <span className="text-xs text-slate-500">Regular Tuition:</span>
                        <div className="text-right">
                          <span className="text-lg font-black text-slate-900 dark:text-white">
                            ₹{semFee.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-slate-400 font-normal"> / sem</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs py-1 px-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-medium mb-3">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                          LPUNEST Cat-1 (30% off):
                        </span>
                        <span className="font-bold">₹{cat1Waiver.toLocaleString('en-IN')}/sem</span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-slate-400">
                          Annual: ~₹{annualFee.toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => {
                            setCalcProgramId(p.id)
                            setActiveTab('estimator')
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 group-hover:translate-x-0.5 transition-transform"
                        >
                          Estimate Total
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {filteredPrograms.length === 0 && (
              <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">No matching programs found</h3>
                <p className="text-xs text-slate-500 mt-1">Try tweaking your search keywords or clearing discipline filters.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedDiscipline('All') }}
                  className="mt-4 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-medium rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                >
                  Reset Search
                </button>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 2: INTERACTIVE DEGREE ESTIMATOR (Multi-Year, Scholarships, Hostels)
           ========================================================================= */}
        {activeTab === 'estimator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Estimator Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Card 1: Program Selection */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-primary-500" />
                    Step 1: Choose Academic Program
                  </h3>
                  <span className="text-xs text-slate-500">
                    {calculations.durationYears} Years ({calculations.totalSemesters} Semesters)
                  </span>
                </div>

                <div>
                  <select
                    value={calcProgramId}
                    onChange={e => setCalcProgramId(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-800 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                  >
                    {programs.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.tags?.[0] || 'Engineering'}) — ₹{getProgramTuition(p.id).toLocaleString('en-IN')}/sem
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Card 2: Scholarship & Merit Concessions */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  Step 2: Merit Scholarships & Concessions
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'cat1', label: 'Cat-1 (30%)', sub: '95%+ / Top rank' },
                    { id: 'cat2', label: 'Cat-2 (20%)', sub: '90-94.9%' },
                    { id: 'cat3', label: 'Cat-3 (10%)', sub: '80-89.9%' },
                    { id: 'none', label: 'No Waiver', sub: 'Standard Tuition' },
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setScholarshipTier(opt.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        scholarshipTier === opt.id
                          ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-950/30 text-primary-900 dark:text-primary-100 font-semibold ring-1 ring-primary-500'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{opt.sub}</div>
                    </button>
                  ))}
                </div>

                {/* Additional Concessions */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-2">
                    Special Concessions (Stackable):
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'none', label: 'None' },
                      { id: 'defense', label: 'Defense Personnel (5%)' },
                      { id: 'alumni', label: 'Alumni / Sibling (10%)' },
                    ].map(c => (
                      <button
                        key={c.id}
                        onClick={() => setConcessionType(c.id)}
                        className={`px-3 py-2 text-xs rounded-lg border text-center transition-all ${
                          concessionType === c.id
                            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold border-transparent'
                            : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card 3: Residential / Hostel Choice */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Bed className="w-4 h-4 text-indigo-500" />
                    Step 3: Residential & Mess Preferences
                  </h3>
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeHostel}
                      onChange={e => setIncludeHostel(e.target.checked)}
                      className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
                    />
                    <span>Include Hostel Accommodation</span>
                  </label>
                </div>

                {includeHostel ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {hostelOptions.map(h => (
                      <div
                        key={h.id}
                        onClick={() => setSelectedHostelRoom(h.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          selectedHostelRoom === h.id
                            ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30 text-indigo-950 dark:text-indigo-100 ring-1 ring-indigo-500'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>{h.name}</span>
                          <span className="text-indigo-600 dark:text-indigo-400">
                            ₹{h.perSem.toLocaleString('en-IN')}/sem
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-2">
                          <span>{h.food}</span> • <span>{h.bath}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                    Currently selected as <strong>Day Scholar</strong>. Hostel and mess boarding fees are excluded.
                  </p>
                )}
              </div>

            </div>

            {/* Right Column: Financial Summary Card (5 cols) */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden sticky top-8">
              <div className="bg-gradient-to-br from-primary-600 to-indigo-700 p-6 text-white">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary-200">
                  Comprehensive Tenure Estimate
                </span>
                <h2 className="text-2xl font-black mt-1">{activeCalcProgram.name}</h2>
                <p className="text-xs text-primary-100 mt-0.5">
                  Full {calculations.durationYears}-Year Academic & Campus Living Budget
                </p>

                <div className="mt-5 pt-4 border-t border-white/20 flex items-baseline justify-between">
                  <div>
                    <div className="text-xs text-primary-200">Net Estimated Total</div>
                    <div className="text-3xl font-black">
                      ₹{calculations.grandDegreeTotal.toLocaleString('en-IN')}
                    </div>
                  </div>
                  {calculations.totalSavings > 0 && (
                    <div className="text-right">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-500/30 text-emerald-100 border border-emerald-400/30 text-xs font-bold">
                        Save ₹{calculations.totalSavings.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Breakdown List */}
              <div className="p-6 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Per-Semester Breakdown
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                    <span>Base Tuition Fee</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-200">
                      ₹{calculations.baseTuition.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {calculations.tuitionDiscountPerSem > 0 && (
                    <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400">
                      <span>Total Scholarship / Concession ({calculations.effectivePercent}%)</span>
                      <span className="font-semibold">
                        -₹{calculations.tuitionDiscountPerSem.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                    <span>Examination & Tech Access Fee</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-200">
                      ₹{calculations.examFeePerSem.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {includeHostel && (
                    <div className="flex justify-between items-center text-indigo-600 dark:text-indigo-400">
                      <span>Hostel & Dining (All-Inclusive)</span>
                      <span className="font-semibold">
                        +₹{calculations.hostelRate.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center font-bold text-sm text-slate-900 dark:text-white">
                    <span>Net Amount Payable / Semester</span>
                    <span className="text-primary-600 dark:text-primary-400">
                      ₹{calculations.totalPerSemester.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    One-Time Initial Fees (Year 1 Only)
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex justify-between">
                      <span>Admission Registration & Enrollment</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200">₹15,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Refundable Security Deposit</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200">₹10,000 (Refundable)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => window.print()}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-bold text-xs transition-colors shadow-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download / Print Estimate Sheet
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB 3: LIVING & HOSTELS (Clean, comparative room tariff matrix)
           ========================================================================= */}
        {activeTab === 'hostel' && (
          <div className="space-y-8">
            {/* Header intro */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  On-Campus Residential Living Tariffs
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                  Hostel packages feature 24/7 high-speed fiber Wi-Fi, hygienic 4-meal daily dining, laundry allowance, 24/7 security & hospital access, gymnasiums, and sports arenas.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> 24/7 Security
                </span>
                <span className="flex items-center gap-1.5">
                  <UtensilsCrossed className="w-4 h-4 text-amber-500" /> 4 Meals / Day
                </span>
              </div>
            </div>

            {/* Room Category Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {hostelOptions.map(h => (
                <div
                  key={h.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:border-indigo-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-500">
                      Standard Package
                    </span>
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-1">
                      {h.name}
                    </h4>

                    <div className="mt-4 mb-5">
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        ₹{h.perSem.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 font-medium"> / semester</span>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        ₹{(h.perSem * 2).toLocaleString('en-IN')} annually
                      </div>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{h.food}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Washroom: {h.bath}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Bi-weekly linen & laundry</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>High-speed Wi-Fi & backup power</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedHostelRoom(h.id)
                      setIncludeHostel(true)
                      setActiveTab('estimator')
                    }}
                    className="mt-6 w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-colors"
                  >
                    Select in Estimator
                  </button>
                </div>
              ))}
            </div>

            {/* Refund & Security FAQs */}
            <div className="bg-slate-100/70 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-slate-400" />
                Frequently Asked Hostel & Tariff Questions
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400">
                <div>
                  <strong className="text-slate-800 dark:text-slate-200 block mb-1">
                    Is mess food included in the tariff?
                  </strong>
                  Yes, all university hostel packages are fully inclusive of breakfast, lunch, evening snacks, and dinner with North & South Indian options.
                </div>
                <div>
                  <strong className="text-slate-800 dark:text-slate-200 block mb-1">
                    Can I change room types between semesters?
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
