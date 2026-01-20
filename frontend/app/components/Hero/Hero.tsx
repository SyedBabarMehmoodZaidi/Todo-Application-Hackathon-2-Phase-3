'use client';

import { Button } from '../../ui/Button';

interface HeroProps {
  headline?: string;
  subtitle?: string;
  ctaText?: string;
}

const Hero = ({
  headline = 'Manage Your Tasks Efficiently',
  subtitle = 'A professional Todo application to boost your productivity',
  ctaText = 'Get Started'
}: HeroProps) => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-foreground">
              {headline}
            </h1>
            <p className="mx-auto max-w-[700px] text-lg md:text-xl text-secondary-foreground">
              {subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg">{ctaText}</Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Hero };