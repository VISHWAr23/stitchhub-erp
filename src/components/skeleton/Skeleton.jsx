import React from 'react';

/**
 * Base Skeleton block with continuous shimmer wave
 */
export function Skeleton({ className = '', dark = false, style, ...props }) {
  return (
    <div
      className={`skeleton-box ${dark ? 'skeleton-shimmer-dark' : 'skeleton-shimmer'} rounded-md ${className}`}
      style={style}
      aria-hidden="true"
      {...props}
    />
  );
}

/**
 * Text line skeleton
 */
export function SkeletonText({ lines = 1, className = '', dark = false, lastLineWidth = '70%' }) {
  if (lines === 1) {
    return <Skeleton className={`h-4 w-full ${className}`} dark={dark} />;
  }

  return (
    <div className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className="h-4"
          dark={dark}
          style={{ width: index === lines - 1 ? lastLineWidth : '100%' }}
        />
      ))}
    </div>
  );
}

/**
 * Avatar skeleton
 */
export function SkeletonAvatar({ size = 'md', className = '', dark = false }) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <Skeleton
      className={`${sizeMap[size] || sizeMap.md} rounded-full flex-shrink-0 ${className}`}
      dark={dark}
      style={{ borderRadius: '9999px' }}
    />
  );
}

/**
 * Button skeleton
 */
export function SkeletonButton({ className = '', width = 'w-28', height = 'h-10', dark = false }) {
  return <Skeleton className={`${width} ${height} rounded-lg ${className}`} dark={dark} />;
}

/**
 * Card skeleton wrapper with realistic subtle elevation shadow and border
 */
export function SkeletonCard({ children, className = '', dark = false }) {
  return (
    <div
      className={`${
        dark ? 'skeleton-card-dark' : 'skeleton-card'
      } p-5 sm:p-6 transition-all ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Table skeleton with header and customizable rows & columns
 */
export function SkeletonTable({ rows = 5, cols = 5, className = '' }) {
  return (
    <div className={`table-container bg-white border border-surface-200 overflow-hidden shadow-sm ${className}`}>
      {/* Table Head */}
      <div className="bg-surface-50 border-b border-surface-200 px-6 py-3.5 flex items-center justify-between gap-4">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className={`h-4 ${i === 0 ? 'w-28' : 'w-20'}`} />
        ))}
      </div>
      {/* Table Rows */}
      <div className="divide-y divide-surface-100">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="px-6 py-4 flex items-center justify-between gap-4 transition-colors"
          >
            {Array.from({ length: cols }).map((_, colIndex) => (
              <Skeleton
                key={colIndex}
                className={`h-4 ${
                  colIndex === 0
                    ? 'w-32'
                    : colIndex === 1
                    ? 'w-24'
                    : colIndex === cols - 1
                    ? 'w-16'
                    : 'w-20'
                }`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skeleton;
