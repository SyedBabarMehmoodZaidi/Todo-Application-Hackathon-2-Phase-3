'use client';

import { Card, CardContent, CardHeader, CardTitle } from '../../ui/Card';

interface Feature {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface FeaturesProps {
  features: Feature[];
}

const Features = ({
  features = [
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
  ]
}: FeaturesProps) => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-foreground">Powerful Features</h2>
            <p className="text-secondary-foreground md:text-xl">
              Everything you need to stay organized and productive
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 py-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 bg-card border-border">
              <CardHeader className="p-0 pb-4">
                <CardTitle className="text-xl text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-secondary-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Features };