'use client';

import { Card } from '@/components/ui/card';
import { CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';

interface AnalysisResultProps {
  result: {
    skinType: string;
    confidence: number;
    conditions: string[];
    severity: string;
    recommendations: string[];
    healthScore: number;
  };
}

export function AnalysisResult({ result }: AnalysisResultProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Mild':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'Moderate':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Severe':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">Analysis Complete</h2>
            <p className="text-sm text-muted-foreground">Based on your photo</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-green-600">{result.confidence}% Confidence</span>
          </div>
        </div>
      </Card>

      {/* Main Results Grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Skin Type */}
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Skin Type</p>
          <p className="text-2xl font-bold text-primary">{result.skinType}</p>
        </Card>

        {/* Health Score */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Overall Health</p>
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          <p className="text-2xl font-bold">{result.healthScore}/100</p>
        </Card>

        {/* Severity */}
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Severity Level</p>
          <div className={`inline-flex px-3 py-1 rounded-full border text-sm font-semibold ${getSeverityColor(result.severity)}`}>
            {result.severity}
          </div>
        </Card>
      </div>

      {/* Detected Conditions */}
      {result.conditions.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <h3 className="font-semibold">Detected Conditions</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.conditions.map((condition, idx) => (
              <div key={idx} className="px-3 py-1 bg-orange-50 border border-orange-200 rounded-full text-sm text-orange-900">
                {condition}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recommendations */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Personalized Recommendations</h3>
        <ul className="space-y-3">
          {result.recommendations.map((rec, idx) => (
            <li key={idx} className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
              <span className="text-sm text-foreground">{rec}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Disclaimer */}
      <Card className="p-4 bg-blue-50 border border-blue-200">
        <p className="text-xs text-blue-900">
          <strong>Disclaimer:</strong> This analysis is for informational purposes only and should not be considered medical advice. 
          For serious skin conditions, please consult with a licensed dermatologist.
        </p>
      </Card>
    </div>
  );
}
