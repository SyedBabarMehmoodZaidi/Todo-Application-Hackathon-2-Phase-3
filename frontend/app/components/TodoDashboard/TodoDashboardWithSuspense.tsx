'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import TodoDashboard with loading fallback
const LazyTodoDashboard = dynamic(
  () => import('./TodoDashboard').then(mod => mod.default),
  {
    loading: () => (
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-card border border-border rounded-lg shadow-sm p-6">
          <div className="animate-pulse">
            <div className="h-8 bg-secondary rounded w-1/3 mb-6"></div>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-lg border border-border">
                  <div className="flex items-center space-x-3 flex-grow">
                    <div className="h-5 w-5 rounded bg-secondary"></div>
                    <div className="h-4 bg-secondary rounded flex-grow"></div>
                  </div>
                  <div className="flex space-x-2 w-full sm:w-auto justify-end">
                    <div className="h-8 w-20 bg-secondary rounded"></div>
                    <div className="h-8 w-16 bg-secondary rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  }
);

// Wrapper component with suspense
export const TodoDashboardWithSuspense = () => {
  return (
    <Suspense fallback={
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-card border border-border rounded-lg shadow-sm p-6">
          <div className="animate-pulse">
            <div className="h-8 bg-secondary rounded w-1/3 mb-6"></div>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-16 bg-secondary rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    }>
      <LazyTodoDashboard />
    </Suspense>
  );
};