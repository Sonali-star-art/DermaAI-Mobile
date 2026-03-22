'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AyurvedicTreatment } from '@/lib/ayurvedic-treatments';
import { Clock, Leaf, ChevronDown, ChevronUp } from 'lucide-react';

interface AyurvedicTreatmentsProps {
  treatments: AyurvedicTreatment[];
}

export function AyurvedicTreatments({ treatments }: AyurvedicTreatmentsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(treatments[0]?.id || null);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Leaf className="w-6 h-6 text-secondary" />
          <h3 className="text-2xl font-bold text-foreground">Ayurvedic Treatments & Home Remedies</h3>
        </div>
        <p className="text-muted-foreground">
          Traditional natural treatments from Ayurvedic medicine that complement your skincare routine
        </p>
      </div>

      <div className="space-y-4">
        {treatments.map(treatment => (
          <Card
            key={treatment.id}
            className="bg-card border border-border overflow-hidden hover:border-secondary/40 transition-all"
          >
            {/* Header */}
            <button
              onClick={() => setExpandedId(expandedId === treatment.id ? null : treatment.id)}
              className="w-full p-6 flex items-start justify-between hover:bg-muted/20 transition-colors"
            >
              <div className="flex-1 text-left">
                <h4 className="text-lg font-bold text-foreground mb-2">{treatment.name}</h4>
                <p className="text-sm text-muted-foreground mb-3">{treatment.description}</p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 text-sm text-secondary font-semibold">
                    <Clock className="w-4 h-4" />
                    {treatment.duration}
                  </div>
                  <div className="text-sm text-secondary font-semibold">
                    Frequency: {treatment.frequency}
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 ml-4">
                {expandedId === treatment.id ? (
                  <ChevronUp className="w-6 h-6 text-secondary" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-muted-foreground" />
                )}
              </div>
            </button>

            {/* Expanded Content */}
            {expandedId === treatment.id && (
              <div className="px-6 pb-6 border-t border-border space-y-6">
                {/* Ingredients */}
                <div>
                  <h5 className="font-bold text-foreground mb-3 text-sm uppercase tracking-wider">
                    Ingredients
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {treatment.ingredients.map((ingredient, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-2 bg-muted/30 rounded-lg border border-border"
                      >
                        <Leaf className="w-4 h-4 text-secondary flex-shrink-0" />
                        <span className="text-sm text-foreground">{ingredient}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instructions */}
                <div>
                  <h5 className="font-bold text-foreground mb-3 text-sm uppercase tracking-wider">
                    How to Use
                  </h5>
                  <div className="space-y-2">
                    {treatment.instructions.map((instruction, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="w-6 h-6 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-secondary">{idx + 1}</span>
                        </div>
                        <p className="text-sm text-foreground pt-0.5">{instruction}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <h5 className="font-bold text-foreground mb-3 text-sm uppercase tracking-wider">
                    Benefits
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {treatment.benefits.map((benefit, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-secondary/20 text-secondary text-sm font-semibold rounded-full"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Suitable For */}
                <div>
                  <h5 className="font-bold text-foreground mb-3 text-sm uppercase tracking-wider">
                    Suitable For
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {treatment.suitableFor.map((condition, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-primary/20 text-primary text-sm font-semibold rounded-full"
                      >
                        {condition}
                      </span>
                    ))}
                  </div>
                </div>

                {/* DIY Badge */}
                {treatment.diy && (
                  <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
                    <p className="text-sm text-foreground">
                      <span className="font-bold text-accent">DIY Friendly:</span> You can easily make this
                      treatment at home using common kitchen ingredients.
                    </p>
                  </div>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Ayurveda Info Card */}
      <Card className="p-6 bg-secondary/10 border border-secondary/30">
        <h4 className="font-bold text-foreground mb-4">About Ayurvedic Skincare</h4>
        <p className="text-sm text-foreground leading-relaxed mb-4">
          Ayurveda is a 5,000-year-old holistic healing system from India. Ayurvedic skincare focuses on
          balancing the body's three doshas (Vata, Pitta, Kapha) using natural ingredients and traditional
          remedies to achieve radiant, healthy skin from within.
        </p>
        <ul className="space-y-2 text-sm text-foreground">
          <li className="flex gap-2">
            <span className="text-secondary font-bold">•</span>
            <span>Gentle on skin with minimal side effects</span>
          </li>
          <li className="flex gap-2">
            <span className="text-secondary font-bold">•</span>
            <span>Uses natural ingredients found in most kitchens</span>
          </li>
          <li className="flex gap-2">
            <span className="text-secondary font-bold">•</span>
            <span>Holistic approach treating root cause, not just symptoms</span>
          </li>
          <li className="flex gap-2">
            <span className="text-secondary font-bold">•</span>
            <span>Cost-effective and sustainable</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
