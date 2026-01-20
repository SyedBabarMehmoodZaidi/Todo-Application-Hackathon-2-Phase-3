'use client';

import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Features } from './components/Features/Features';
import { Footer } from './components/Footer/Footer';
import { TodoDashboardWithSuspense } from './components/TodoDashboard/TodoDashboardWithSuspense';

// Define navigation items
const navigationItems = [
  { name: 'Home', href: '/' },
  { name: 'Tasks', href: '/tasks' },
  { name: 'About', href: '/about' },
  { name: 'Login', href: '/login' },
];

// Define features
const features = [
  {
    title: 'Task Management',
    description: 'Easily create, update, and track your tasks with our intuitive interface.'
  },
  {
    title: 'AI-Powered Assistance',
    description: 'Get intelligent suggestions and automate routine tasks with AI.'
  },
  {
    title: 'Collaboration',
    description: 'Share tasks and collaborate with your team in real-time.'
  },
  {
    title: 'Secure & Private',
    description: 'Your data is encrypted and stored securely with privacy in mind.'
  }
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header logoText="Todo App" navLinks={navigationItems} />

      <main className="flex-grow">
        <Hero
          headline="Manage Your Tasks Efficiently"
          subtitle="A professional Todo application to boost your productivity"
          ctaText="Get Started"
        />

        <Features features={features} />

        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-center text-foreground">
              Your Tasks
            </h2>
            <TodoDashboardWithSuspense />
          </div>
        </section>
      </main>

      <Footer
        copyrightText="© 2026 Todo App. All rights reserved."
        links={navigationItems}
      />
    </div>
  );
}