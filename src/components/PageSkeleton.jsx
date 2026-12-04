import React from 'react';

export default function PageSkeleton({ variant = 'page' }) {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-pulse" aria-busy="true" aria-label="Loading content">
      {/* Header skeleton */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-4">
        <div className="h-5 w-40 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-9 w-2/3 max-w-lg rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-full max-w-2xl rounded-lg bg-slate-100 dark:bg-slate-800/70" />
      </div>

      {/* KPI / Stat row */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${variant === 'admin' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-5`}>
        {[1, 2, 3, ...(variant === 'admin' ? [4] : [])].map((i) => (
          <div
            key={i}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-28 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-5 w-5 rounded-lg bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="h-8 w-24 rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-36 rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
        ))}
      </div>

      {/* Main content cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-5 w-24 rounded-full bg-slate-100 dark:bg-slate-800/70" />
            </div>
            <div className="h-5 w-3/4 rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-3.5 w-5/6 rounded bg-slate-100 dark:bg-slate-800/70" />
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div className="h-6 w-24 rounded-lg bg-slate-200 dark:bg-slate-800" />
              <div className="h-8 w-28 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
