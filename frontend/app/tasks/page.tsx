'use client';

import { TodoDashboardWithSuspense } from '../components/TodoDashboard/TodoDashboardWithSuspense';

export default function TasksPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Your Tasks</h1>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full"></div>
        </div>
        <TodoDashboardWithSuspense />
      </div>
    </div>
  );
}