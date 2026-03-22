'use client';

import { Card } from '@/components/ui/card';
import { Sun, Moon, Sparkles } from 'lucide-react';

interface ProductRoutineProps {
  routine: {
    morning: string[];
    night: string[];
    weekly: string[];
  };
}

export function ProductRoutine({ routine }: ProductRoutineProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-2">Your Daily Skincare Routine</h3>
        <p className="text-muted-foreground">
          Follow this routine consistently for best results. Give your skin 4-8 weeks to adapt
        </p>
      </div>

      {/* Morning Routine */}
      <Card className="p-6 bg-card border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
            <Sun className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-foreground">Morning Routine</h4>
            <p className="text-sm text-muted-foreground">Essential steps to protect & prepare skin</p>
          </div>
        </div>

        <div className="space-y-3">
          {routine.morning.map((step, idx) => (
            <div key={idx} className="flex items-start gap-4 p-3 bg-muted/30 rounded-lg border border-border">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-primary">{idx + 1}</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">{step}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {getStepTips(step, 'morning')}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-4 p-3 bg-accent/10 rounded-lg border border-accent/20">
          Time required: 5-10 minutes
        </p>
      </Card>

      {/* Evening Routine */}
      <Card className="p-6 bg-card border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
            <Moon className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-foreground">Evening Routine</h4>
            <p className="text-sm text-muted-foreground">Deep treatment & overnight repair</p>
          </div>
        </div>

        <div className="space-y-3">
          {routine.night.map((step, idx) => (
            <div key={idx} className="flex items-start gap-4 p-3 bg-muted/30 rounded-lg border border-border">
              <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-secondary">{idx + 1}</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">{step}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {getStepTips(step, 'night')}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-4 p-3 bg-secondary/10 rounded-lg border border-secondary/20">
          Time required: 10-15 minutes
        </p>
      </Card>

      {/* Weekly Treatments */}
      <Card className="p-6 bg-card border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-foreground">Weekly Treatments</h4>
            <p className="text-sm text-muted-foreground">Intensive care boosts</p>
          </div>
        </div>

        <div className="space-y-3">
          {routine.weekly.map((step, idx) => (
            <div key={idx} className="flex items-start gap-4 p-3 bg-muted/30 rounded-lg border border-border">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p className="font-semibold text-foreground">{step}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Pro Tips */}
      <Card className="p-6 bg-accent/10 border border-accent/30">
        <h4 className="font-bold text-foreground mb-4">Pro Tips for Best Results</h4>
        <ul className="space-y-3 text-sm text-foreground">
          <li className="flex gap-3">
            <span className="text-accent font-bold">•</span>
            <span>Use lukewarm water, not hot water, to avoid stripping natural oils</span>
          </li>
          <li className="flex gap-3">
            <span className="text-accent font-bold">•</span>
            <span>Apply products to damp skin for better absorption</span>
          </li>
          <li className="flex gap-3">
            <span className="text-accent font-bold">•</span>
            <span>Wait 30 seconds between product applications</span>
          </li>
          <li className="flex gap-3">
            <span className="text-accent font-bold">•</span>
            <span>Never skip sunscreen even on cloudy days or indoors</span>
          </li>
          <li className="flex gap-3">
            <span className="text-accent font-bold">•</span>
            <span>Be consistent - skincare results take time and dedication</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}

function getStepTips(step: string, time: string): string {
  const tips: Record<string, Record<string, string>> = {
    morning: {
      'Cleanser (gentle)': 'Remove dead skin and impurities overnight. Massage for 30-60 seconds.',
      'Toner (optional)': 'Balances pH and preps skin for serums. Use cotton pad or apply with hands.',
      'Moisturizer': 'Lock in hydration. Use while skin is still slightly damp.',
      'Sunscreen SPF 30+': 'Non-negotiable! Reapply every 2 hours if outdoors.',
    },
    night: {
      'Cleanser (gentle)': 'Double cleanse if wearing makeup. Use gentle massage.',
      'Toner (optional)': 'Refreshes skin and aids in serum penetration.',
      'Night Moisturizer': 'Choose richer formula for overnight barrier repair.',
      'Exfoliant (1-2 times per week)': 'Remove dead skin. Follow with hydrating serums.',
      'Face Mask (1-2 times per week)': 'Intensive treatment while watching TV or reading.',
      'Deep hydrating treatment (1 time per week)': 'Pamper your skin with nourishing ingredients.',
    },
  };

  return tips[time]?.[step] || 'Apply as directed on product packaging.';
}
