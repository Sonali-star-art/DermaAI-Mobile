'use client';

import React from "react"

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AnalysisResult } from '@/components/analysis-result';
import { useAuth } from '@/lib/auth-context';
import { saveAnalysisToHistory } from '@/lib/user-storage';
import { Upload, Loader2, AlertCircle } from 'lucide-react';

export function SkinAnalyzer() {
  const { user } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.completedQuestionnaire) {
      router.push('/questionnaire');
    }
  }, [user, router]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setAnalysisResult(null);
        setSaveMessage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setSaveMessage(null);
    
    // Simulate AI analysis with timeout
    setTimeout(() => {
      const conditions = ['Acne', 'Dark Spots', 'Fine Lines', 'Redness', 'Sensitivity'];
      const skinTypes = ['Oily', 'Dry', 'Combination', 'Normal'];
      
      const result = {
        skinType: skinTypes[Math.floor(Math.random() * skinTypes.length)],
        confidence: Math.floor(Math.random() * 20) + 80,
        conditions: conditions.slice(0, Math.floor(Math.random() * 3) + 1),
        severity: ['Mild', 'Moderate', 'Severe'][Math.floor(Math.random() * 3)],
        recommendations: [
          'Use a gentle cleanser twice daily',
          'Apply moisturizer with SPF 30+ daily',
          'Consider weekly exfoliation',
          'Drink at least 2 liters of water daily',
          'Avoid direct sun exposure during peak hours',
        ],
        healthScore: Math.floor(Math.random() * 30) + 60,
      };

      setAnalysisResult(result);

      // Save analysis to user history
      if (user?.id) {
        try {
          saveAnalysisToHistory(user.id, {
            imageUrl: selectedImage,
            skinType: result.skinType,
            conditions: result.conditions,
            healthScore: result.healthScore,
            severity: result.severity,
            ingredients: ['niacinamide', 'hyaluronic-acid'],
            confidence: result.confidence / 100,
          });
          setSaveMessage('Analysis saved to your history');
        } catch (error) {
          console.error('Error saving analysis:', error);
          setSaveMessage('Error saving analysis');
        }
      }
      
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleClear = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      {/* User Profile Summary */}
      {user?.completedQuestionnaire && (
        <Card className="p-4 bg-primary/5 border border-primary/20">
          <p className="text-sm text-muted-foreground mb-2">Your Profile</p>
          <div className="flex flex-wrap gap-4 items-center text-sm">
            <span><strong>Skin Type:</strong> <span className="capitalize">{user.skinType}</span></span>
            <span><strong>Concerns:</strong> {user.skinConcerns?.slice(0, 2).join(', ') || 'General'}</span>
            {user.allergies?.length ? (
              <span><strong>Allergies:</strong> {user.allergies.slice(0, 2).join(', ')}</span>
            ) : null}
          </div>
        </Card>
      )}

      {!selectedImage ? (
        <Card className="p-8 md:p-12 border-2 border-dashed">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Upload Your Photo</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Upload a clear, well-lit photo of your face for accurate analysis
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => fileInputRef.current?.click()}
                size="lg"
                className="gap-2"
              >
                <Upload className="w-4 h-4" />
                Choose Photo
              </Button>
              <Button variant="outline" size="lg" asChild>
                <label className="cursor-pointer">Camera</label>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Supported formats: JPG, PNG (Max 5MB)
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Image Preview */}
          <Card className="p-4 overflow-hidden">
            <div className="relative w-full aspect-square md:aspect-auto md:h-96 bg-muted rounded-lg">
              <Image
                src={selectedImage || "/placeholder.svg"}
                alt="Selected face photo"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </Card>

          {/* Analysis Controls */}
          {!analysisResult && (
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                size="lg"
                className="flex-1 gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Run Analysis'
                )}
              </Button>
              <Button
                onClick={handleClear}
                disabled={isAnalyzing}
                variant="outline"
                size="lg"
              >
                Choose Different Photo
              </Button>
            </div>
          )}

          {/* Analysis Result */}
          {analysisResult && (
            <div className="space-y-6">
              {saveMessage && (
                <div className={`p-4 rounded-lg border flex items-start gap-3 ${
                  saveMessage.includes('Error')
                    ? 'bg-destructive/10 border-destructive/30'
                    : 'bg-green-50 border-green-200'
                }`}>
                  <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                    saveMessage.includes('Error') ? 'text-destructive' : 'text-green-600'
                  }`} />
                  <p className={`text-sm ${
                    saveMessage.includes('Error') ? 'text-destructive' : 'text-green-700'
                  }`}>
                    {saveMessage}
                  </p>
                </div>
              )}
              <AnalysisResult result={analysisResult} />
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={handleClear} variant="outline" size="lg" className="flex-1 bg-transparent">
                  Analyze Another Photo
                </Button>
                <Button size="lg" className="flex-1" asChild>
                  <a href="/recommendations">Get Recommendations</a>
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
