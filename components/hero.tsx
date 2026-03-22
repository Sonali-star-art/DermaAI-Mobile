'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32 max-w-7xl mx-auto">
      <div className="text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full border border-secondary/20">
          <span className="text-xs font-semibold text-secondary">Powered by AI</span>
          <span className="text-xs text-secondary/70">Advanced Deep Learning Technology</span>
        </div>

        {/* Main Title */}
        <div className="space-y-3">
          <p className="text-xs md:text-sm font-bold text-primary tracking-wide">
            <span className="hidden md:inline">DermaAI - Your AI-Powered Skin Care Solution</span>
            <span className="md:hidden">DermaAI</span>
          </p>
          
          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight text-balance">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Smart Skin
            </span>
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Analysis</span>
          </h1>
        </div>

        {/* Subheading */}
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          <span className="block md:inline">Upload a photo, get instant AI analysis </span>
          <span className="block md:inline">of your skin with personalized care tips.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button asChild size="lg" className="gap-2">
            <Link href="/analyze">
              Start Your Analysis
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#features">Learn More</Link>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-12 text-sm text-muted-foreground border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full"></div>
            <span>AI-Powered Analysis</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full"></div>
            <span>HIPAA Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full"></div>
            <span>Dermatologist Verified</span>
          </div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-primary/5 to-transparent rounded-full -z-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-secondary/5 to-transparent rounded-full -z-10 blur-3xl"></div>
    </section>
  );
}
