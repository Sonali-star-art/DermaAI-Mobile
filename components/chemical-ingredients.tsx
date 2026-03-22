'use client';

import { Card } from '@/components/ui/card';
import { ingredients } from '@/lib/ingredients';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';

interface ChemicalIngredientsProps {
  recommendedIngredientIds: string[];
  allAllergies?: string[];
}

export function ChemicalIngredients({ recommendedIngredientIds, allAllergies = [] }: ChemicalIngredientsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-2">Recommended Ingredients</h3>
        <p className="text-muted-foreground">
          These chemical ingredients are specifically chosen to address your skin concerns
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendedIngredientIds.map(id => {
          const ingredient = Object.values(ingredients).find(i => i.id === id);
          if (!ingredient) return null;

          return (
            <Card
              key={ingredient.id}
              className="p-6 bg-card border border-border hover:border-primary/40 transition-all"
            >
              {/* Header */}
              <div className="mb-4">
                <h4 className="text-lg font-bold text-foreground mb-2">{ingredient.name}</h4>
                <p className="text-sm text-muted-foreground">{ingredient.description}</p>
              </div>

              {/* Benefits */}
              <div className="mb-4">
                <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Benefits</p>
                <div className="space-y-1">
                  {ingredient.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suitable For */}
              <div className="mb-4">
                <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">Targets</p>
                <div className="flex flex-wrap gap-2">
                  {ingredient.suitableFor.map((concern, idx) => (
                    <span key={idx} className="px-2 py-1 bg-secondary/20 text-secondary text-xs font-semibold rounded">
                      {concern}
                    </span>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Concentration</span>
                  <span className="font-semibold text-foreground">{ingredient.concentration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-accent" />
                  <span className="text-muted-foreground">Results in:</span>
                  <span className="font-semibold text-foreground">{ingredient.timeToSeeResults}</span>
                </div>

                {ingredient.notSuitableFor.length > 0 && (
                  <div className="flex items-start gap-2 text-sm p-3 bg-destructive/10 rounded-lg mt-3">
                    <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-destructive">Caution:</p>
                      <p className="text-destructive/80 text-xs">{ingredient.notSuitableFor.join(', ')}</p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Tips */}
      <Card className="p-6 bg-accent/10 border border-accent/30">
        <h4 className="font-bold text-foreground mb-3">How to Use These Ingredients</h4>
        <ul className="space-y-2 text-sm text-foreground">
          <li className="flex gap-3">
            <span className="font-bold text-accent min-w-fit">Step 1:</span>
            <span>Start with the lowest concentration and patch test first</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-accent min-w-fit">Step 2:</span>
            <span>Introduce one new ingredient at a time, 1-2 weeks apart</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-accent min-w-fit">Step 3:</span>
            <span>Use as directed and give it 4-8 weeks to see full results</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-accent min-w-fit">Step 4:</span>
            <span>Always use SPF during the day with active ingredients</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
