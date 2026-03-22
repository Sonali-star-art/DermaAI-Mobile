'use client';

import { Card } from '@/components/ui/card';
import { AnalysisHistory } from '@/lib/user-storage';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';

interface SeverityTrackerProps {
  history: AnalysisHistory[];
}

export function SeverityTracker({ history }: SeverityTrackerProps) {
  if (history.length === 0) {
    return (
      <Card className="p-8 bg-card border border-border text-center">
        <p className="text-muted-foreground">No analysis history yet. Complete your first skin analysis to start tracking.</p>
      </Card>
    );
  }

  // Calculate trend
  const latestAnalysis = history[0];
  const previousAnalysis = history[1];
  const scoreImprovement = previousAnalysis
    ? latestAnalysis.healthScore - previousAnalysis.healthScore
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-2">Your Skin Health Progress</h3>
        <p className="text-muted-foreground">Track improvements in your skin health over time</p>
      </div>

      {/* Current Status */}
      <Card className="p-6 bg-primary/10 border border-primary/30">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Health Score */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">Current Health Score</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-primary">{latestAnalysis.healthScore}</span>
              <span className="text-muted-foreground">/100</span>
            </div>
            {previousAnalysis && scoreImprovement !== 0 && (
              <div className="flex items-center gap-2 mt-2">
                {scoreImprovement > 0 ? (
                  <>
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-semibold text-green-500">
                      +{scoreImprovement} points
                    </span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-4 h-4 text-orange-500" />
                    <span className="text-sm font-semibold text-orange-500">
                      {scoreImprovement} points
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Current Severity */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">Current Severity Level</p>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-black ${getSeverityColor(latestAnalysis.severity)}`}>
                {latestAnalysis.severity}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Skin condition status</p>
          </div>

          {/* Analysis Date */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">Last Analysis</p>
            <p className="text-lg font-bold text-foreground">
              {formatDate(latestAnalysis.date)}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {getDaysAgo(latestAnalysis.date)} days ago
            </p>
          </div>
        </div>
      </Card>

      {/* Condition History */}
      <div>
        <h4 className="text-lg font-bold text-foreground mb-4">Analysis History</h4>
        <div className="space-y-3">
          {history.map((analysis, idx) => (
            <Card key={analysis.id} className="p-4 bg-card border border-border hover:border-primary/40 transition-all">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="font-semibold text-foreground mb-1">{formatDate(analysis.date)}</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.conditions.map((condition, cidx) => (
                      <span
                        key={cidx}
                        className="px-2 py-1 bg-muted/50 text-foreground text-xs font-semibold rounded"
                      >
                        {condition}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground mb-1">Health Score</p>
                    <p className="text-2xl font-bold text-primary">{analysis.healthScore}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground mb-1">Severity</p>
                    <p className={`text-lg font-bold ${getSeverityColor(analysis.severity)}`}>
                      {analysis.severity}
                    </p>
                  </div>
                  {idx > 0 && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">Change</p>
                      <div className="flex items-center gap-1">
                        {history[idx - 1].healthScore > analysis.healthScore ? (
                          <>
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span className="text-sm font-bold text-green-500">
                              +{history[idx - 1].healthScore - analysis.healthScore}
                            </span>
                          </>
                        ) : history[idx - 1].healthScore < analysis.healthScore ? (
                          <>
                            <TrendingDown className="w-4 h-4 text-orange-500" />
                            <span className="text-sm font-bold text-orange-500">
                              {history[idx - 1].healthScore - analysis.healthScore}
                            </span>
                          </>
                        ) : (
                          <>
                            <Minus className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm font-bold text-muted-foreground">No change</span>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'Mild':
      return 'text-emerald-500';
    case 'Moderate':
      return 'text-amber-500';
    case 'Severe':
      return 'text-red-500';
    default:
      return 'text-blue-500';
  }
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getDaysAgo(date: Date): number {
  const today = new Date();
  const analysisDate = new Date(date);
  const diffTime = Math.abs(today.getTime() - analysisDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
