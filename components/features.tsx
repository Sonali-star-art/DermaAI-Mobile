'use client';

import { Zap, MapPin, Lightbulb, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Deep Learning Analysis',
    description: 'Advanced AI models trained on thousands of skin conditions to provide accurate assessments in seconds.',
  },
  {
    icon: Lightbulb,
    title: 'Personalized Recommendations',
    description: 'Get tailored skincare product suggestions and treatment plans based on your specific skin profile.',
  },
  {
    icon: MapPin,
    title: 'Find Dermatologists',
    description: 'Discover qualified dermatologists near you with ratings, specialties, and instant booking options.',
  },
  {
    icon: TrendingUp,
    title: 'Track Progress',
    description: 'Monitor your skin health over time with detailed reports and before-after comparisons.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">Comprehensive Skin Care Solution</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need for effective, accessible skin care management
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
