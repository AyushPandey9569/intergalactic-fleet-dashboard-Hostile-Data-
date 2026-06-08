import React from 'react';

/**
 * Loader component that renders a grid of animated skeleton card panels
 * designed to match the Intergalactic Fleet card dimensions.
 */
export const Loader = () => {
  const skeletonCards = Array.from({ length: 6 });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {skeletonCards.map((_, index) => (
        <div
          key={index}
          className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-100/50 dark:bg-slate-900/30 flex flex-col justify-between h-[340px] animate-pulse"
        >
          {/* Card Header Skeleton */}
          <div>
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-2 w-2/3">
                <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-lg w-full"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-1/2"></div>
              </div>
              <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-full w-16"></div>
            </div>
            
            <div className="h-12 bg-slate-200/60 dark:bg-slate-800/60 rounded-xl my-4"></div>

            {/* Technical Specs List Skeleton */}
            <div className="space-y-3 mt-4">
              <div className="flex justify-between">
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
              </div>
              <div className="flex justify-between">
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
              </div>
              <div className="flex justify-between">
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
              </div>
            </div>
          </div>

          {/* Footer Badge Skeleton */}
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/60">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-full w-20"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loader;
