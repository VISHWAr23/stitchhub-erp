import React from 'react';
import {
  Skeleton,
  SkeletonText,
  SkeletonCard,
  SkeletonButton,
  SkeletonAvatar,
  SkeletonTable,
} from './Skeleton';

/**
 * Standard Page Header Skeleton (Title, subtitle, and optional action button)
 */
export function PageHeaderSkeleton({ hasButton = true, buttonWidth = 'w-36' }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="space-y-2">
        <Skeleton className="h-7 sm:h-8 w-48 sm:w-64" />
        <Skeleton className="h-4 w-36 sm:w-48" />
      </div>
      {hasButton && <SkeletonButton width={buttonWidth} className="h-11 shadow-sm" />}
    </div>
  );
}

/**
 * Search & Filter Bar Skeleton
 */
export function FilterBarSkeleton({ cols = 3 }) {
  return (
    <div className="bg-white border border-surface-200 p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
      <div className="w-full sm:w-72">
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-28 sm:w-32" />
        ))}
      </div>
    </div>
  );
}

/**
 * 1. Dashboard Shadow Loader
 */
export function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <PageHeaderSkeleton hasButton={false} />

      {/* Primary Stats Grid (matching dark bg-surface-900 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton-card-dark p-6 border border-surface-800">
            <div className="flex items-start justify-between">
              <div className="space-y-3 flex-1">
                <Skeleton dark className="h-3.5 w-24" />
                <Skeleton dark className="h-8 w-28" />
              </div>
              <Skeleton dark className="w-10 h-10 rounded-lg flex-shrink-0" />
            </div>
            <div className="mt-4 pt-2 border-t border-surface-800/60">
              <Skeleton dark className="h-4 w-28" />
            </div>
          </div>
        ))}
      </div>

      {/* Financial Overview Cards */}
      <div className="space-y-4">
        <Skeleton className="h-6 w-44" />
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} className="p-4 space-y-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-6 w-24" />
            </SkeletonCard>
          ))}
        </div>
      </div>

      {/* Secondary Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonCard className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="space-y-3 pt-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-surface-50">
                <div className="flex items-center gap-3">
                  <SkeletonAvatar size="sm" />
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        </SkeletonCard>

        <SkeletonCard className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="space-y-3 pt-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-surface-50">
                <div className="space-y-1">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-5 w-20" />
              </div>
            ))}
          </div>
        </SkeletonCard>
      </div>
    </div>
  );
}

/**
 * 2. Attendance Shadow Loader
 */
export function AttendanceSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header with View Mode switch */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-44" />
        </div>
        <div className="flex gap-2 bg-surface-100 p-1 rounded-lg">
          <Skeleton className="h-9 w-24 rounded-md" />
          <Skeleton className="h-9 w-24 rounded-md" />
        </div>
      </div>

      {/* Date & Filter Bar */}
      <FilterBarSkeleton cols={2} />

      {/* Attendance Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} className="p-4 space-y-2 text-center">
            <Skeleton className="h-3 w-16 mx-auto" />
            <Skeleton className="h-7 w-12 mx-auto" />
          </SkeletonCard>
        ))}
      </div>

      {/* Attendance Table */}
      <SkeletonTable rows={7} cols={5} />
    </div>
  );
}

/**
 * 3. Daily Work Shadow Loader
 */
export function DailyWorkSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeaderSkeleton buttonWidth="w-36" />
      <FilterBarSkeleton cols={3} />

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} className="p-4 space-y-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-7 w-32" />
          </SkeletonCard>
        ))}
      </div>

      {/* Work Table */}
      <SkeletonTable rows={7} cols={6} />
    </div>
  );
}

/**
 * 4. Workers Shadow Loader
 */
export function WorkersSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeaderSkeleton buttonWidth="w-36" />

      {/* Summary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} className="p-4 space-y-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-7 w-16" />
          </SkeletonCard>
        ))}
      </div>

      {/* Search Toolbar */}
      <FilterBarSkeleton cols={2} />

      {/* Workers Table with Avatars */}
      <div className="table-container bg-white border border-surface-200 overflow-hidden shadow-sm">
        <div className="bg-surface-50 border-b border-surface-200 px-6 py-3.5 flex items-center justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="divide-y divide-surface-100">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <SkeletonAvatar size="md" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-24" />
              <div className="flex gap-2">
                <Skeleton className="h-8 w-8 rounded" />
                <Skeleton className="h-8 w-8 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 5. Worker Detail Shadow Loader
 */
export function WorkerDetailSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back button */}
      <Skeleton className="h-5 w-28" />

      {/* Profile Header Card */}
      <SkeletonCard className="p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <SkeletonAvatar size="xl" className="w-20 h-20" />
          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <Skeleton className="h-7 w-48 mx-auto sm:mx-0" />
              <Skeleton className="h-6 w-20 rounded-full mx-auto sm:mx-0" />
            </div>
            <Skeleton className="h-4 w-36 mx-auto sm:mx-0" />
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 pt-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
          <SkeletonButton width="w-28" />
        </div>
      </SkeletonCard>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} className="p-4 space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-24" />
          </SkeletonCard>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-surface-200 pb-2">
        <Skeleton className="h-9 w-24 rounded-t" />
        <Skeleton className="h-9 w-28 rounded-t" />
        <Skeleton className="h-9 w-24 rounded-t" />
      </div>

      {/* Detail Table */}
      <SkeletonTable rows={5} cols={5} />
    </div>
  );
}

/**
 * 6. Exports Shadow Loader
 */
export function ExportsSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeaderSkeleton buttonWidth="w-40" />

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} className="p-5 space-y-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-28" />
          </SkeletonCard>
        ))}
      </div>

      <FilterBarSkeleton cols={2} />
      <SkeletonTable rows={6} cols={6} />
    </div>
  );
}

/**
 * 7. Finance Shadow Loader
 */
export function FinanceSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeaderSkeleton buttonWidth="w-36" />

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} className="p-5 space-y-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-32" />
          </SkeletonCard>
        ))}
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-24 rounded-full flex-shrink-0" />
        ))}
      </div>

      <FilterBarSkeleton cols={2} />
      <SkeletonTable rows={6} cols={5} />
    </div>
  );
}

/**
 * 8. Financial Analytics Shadow Loader
 */
export function FinancialAnalyticsSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-72" />
        </div>
        <Skeleton className="h-10 w-44" />
      </div>

      {/* Analytics Tabs */}
      <div className="flex gap-2 border-b border-surface-200 pb-2 overflow-x-auto">
        {['Overview', 'Revenue Analysis', 'Salary Analytics', 'Worker Productivity'].map((_, i) => (
          <Skeleton key={i} className="h-10 w-36 rounded-md flex-shrink-0" />
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} className="p-5 space-y-3">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3 w-28" />
          </SkeletonCard>
        ))}
      </div>

      {/* Chart Placeholders with subtle bar/line simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonCard className="p-6 space-y-4">
          <Skeleton className="h-5 w-40" />
          <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2">
            {[45, 65, 30, 80, 55, 90, 70, 85].map((height, i) => (
              <div key={i} className="w-full flex flex-col items-center gap-2">
                <Skeleton className="w-full rounded-t" style={{ height: `${height}%` }} />
                <Skeleton className="h-3 w-6" />
              </div>
            ))}
          </div>
        </SkeletonCard>

        <SkeletonCard className="p-6 space-y-4">
          <Skeleton className="h-5 w-40" />
          <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2">
            {[60, 40, 75, 50, 85, 60, 95, 70].map((height, i) => (
              <div key={i} className="w-full flex flex-col items-center gap-2">
                <Skeleton className="w-full rounded-t" style={{ height: `${height}%` }} />
                <Skeleton className="h-3 w-6" />
              </div>
            ))}
          </div>
        </SkeletonCard>
      </div>

      <SkeletonTable rows={5} cols={5} />
    </div>
  );
}

/**
 * 9. Home Expenses Shadow Loader
 */
export function HomeExpensesSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeaderSkeleton buttonWidth="w-36" />

      {/* Tabs */}
      <div className="flex gap-2 border-b border-surface-200 pb-2">
        <Skeleton className="h-10 w-28 rounded-md" />
        <Skeleton className="h-10 w-28 rounded-md" />
        <Skeleton className="h-10 w-28 rounded-md" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} className="p-5 space-y-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-32" />
          </SkeletonCard>
        ))}
      </div>

      <FilterBarSkeleton cols={2} />
      <SkeletonTable rows={6} cols={5} />
    </div>
  );
}

/**
 * 10. Reports Shadow Loader
 */
export function ReportsSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeaderSkeleton buttonWidth="w-36" />

      {/* Date range picker & filter box */}
      <SkeletonCard className="p-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="flex items-end">
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </SkeletonCard>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} className="p-4 space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-24" />
          </SkeletonCard>
        ))}
      </div>

      <SkeletonTable rows={6} cols={6} />
    </div>
  );
}

/**
 * 11. My Work Shadow Loader (Worker View)
 */
export function MyWorkSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} className="p-5 space-y-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-28" />
          </SkeletonCard>
        ))}
      </div>

      {/* Work Entries Table */}
      <SkeletonTable rows={6} cols={5} />
    </div>
  );
}

/**
 * 12. My Salary Shadow Loader (Worker View)
 */
export function MySalarySkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-56" />
      </div>

      {/* Salary Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} className="p-5 space-y-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-32" />
          </SkeletonCard>
        ))}
      </div>

      {/* Monthly Breakdown Card */}
      <SkeletonCard className="p-6 space-y-4">
        <Skeleton className="h-5 w-40" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="p-3 bg-surface-50 space-y-1.5">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-5 w-24" />
            </div>
          ))}
        </div>
      </SkeletonCard>

      {/* History Table */}
      <SkeletonTable rows={5} cols={4} />
    </div>
  );
}

/**
 * 13. My Profile Shadow Loader (Worker View)
 */
export function MyProfileSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-60" />
      </div>

      {/* Profile Banner Card */}
      <SkeletonCard className="p-6">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <SkeletonAvatar size="xl" className="w-20 h-20" />
          <div className="space-y-2 text-center sm:text-left flex-1">
            <Skeleton className="h-6 w-44 mx-auto sm:mx-0" />
            <Skeleton className="h-5 w-24 rounded-full mx-auto sm:mx-0" />
            <Skeleton className="h-4 w-32 mx-auto sm:mx-0" />
          </div>
        </div>
      </SkeletonCard>

      {/* Details Grid & Password Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonCard className="p-6 space-y-4">
          <Skeleton className="h-5 w-36" />
          <div className="space-y-4 pt-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        </SkeletonCard>

        <SkeletonCard className="p-6 space-y-4">
          <Skeleton className="h-5 w-36" />
          <div className="space-y-4 pt-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
            <div className="pt-2">
              <SkeletonButton width="w-36" />
            </div>
          </div>
        </SkeletonCard>
      </div>
    </div>
  );
}

/**
 * Full App Layout Shadow Loader (used in ProtectedRoute during auth resolution)
 */
export function AppSkeleton() {
  return (
    <div className="flex h-screen bg-surface-100 overflow-hidden animate-fade-in">
      {/* Sidebar Skeleton */}
      <div className="hidden md:flex md:w-64 flex-col bg-surface-900 border-r border-surface-800 p-4 space-y-6">
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 py-2">
          <Skeleton dark className="w-8 h-8 rounded-lg" />
          <Skeleton dark className="h-5 w-28" />
        </div>
        {/* Nav links */}
        <div className="space-y-2 pt-4 flex-1">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-lg">
              <Skeleton dark className="w-5 h-5 rounded" />
              <Skeleton dark className="h-4 w-28" />
            </div>
          ))}
        </div>
        {/* User bottom pill */}
        <div className="flex items-center gap-3 px-3 py-3 border-t border-surface-800">
          <Skeleton dark className="w-8 h-8 rounded-full" />
          <div className="space-y-1.5 flex-1">
            <Skeleton dark className="h-3.5 w-20" />
            <Skeleton dark className="h-3 w-14" />
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <div className="h-16 bg-white border-b border-surface-200 px-6 flex items-center justify-between shadow-sm">
          <Skeleton className="h-9 w-48 sm:w-64" />
          <div className="flex items-center gap-3">
            <Skeleton className="w-8 h-8 rounded-full" />
            <Skeleton className="w-8 h-8 rounded-full" />
          </div>
        </div>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <PageHeaderSkeleton buttonWidth="w-36" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <SkeletonCard key={i} className="p-5 space-y-2">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-8 w-28" />
                </SkeletonCard>
              ))}
            </div>
            <SkeletonTable rows={5} cols={5} />
          </div>
        </main>
      </div>
    </div>
  );
}
