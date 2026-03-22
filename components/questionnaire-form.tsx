'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, ArrowRight } from 'lucide-react';

type SkinType = 'oily' | 'dry' | 'combination' | 'normal' | 'sensitive';

export function QuestionnaireForm() {
  const router = useRouter();
  const { user, updateUserProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [skinType, setSkinType] = useState<SkinType>('');
  const [allergies, setAllergies] = useState<string[]>([]);
  const [allergiesFree, setAllergiesFree] = useState(false);
  const [customAllergy, setCustomAllergy] = useState('');
  const [concerns, setConcerns] = useState<string[]>([]);
  const [pastProducts, setPastProducts] = useState<string[]>([]);
  const [ageRange, setAgeRange] = useState('');
  const [budget, setBudget] = useState('');
  const [productType, setProductType] = useState<string[]>([]);

  const skinTypeOptions: SkinType[] = ['oily', 'dry', 'combination', 'normal', 'sensitive'];
  const concernOptions = [
    'Acne',
    'Dark spots',
    'Fine lines',
    'Puffiness',
    'Redness',
    'Dryness',
    'Oiliness',
    'Large pores',
    'Texture issues',
    'Uneven tone',
  ];
  const commonAllergies = ['Fragrance', 'Sulfates', 'Parabens', 'Silicones', 'Alcohol'];
  const productTypeOptions = ['Chemical', 'Natural', 'Organic'];

  const handleToggleConcern = (concern: string) => {
    setConcerns(prev =>
      prev.includes(concern) ? prev.filter(c => c !== concern) : [...prev, concern]
    );
  };

  const handleToggleAllergy = (allergy: string) => {
    setAllergies(prev =>
      prev.includes(allergy) ? prev.filter(a => a !== allergy) : [...prev, allergy]
    );
  };

  const handleToggleProductType = (type: string) => {
    setProductType(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleAddCustomAllergy = () => {
    if (customAllergy && !allergies.includes(customAllergy)) {
      setAllergies([...allergies, customAllergy]);
      setCustomAllergy('');
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const finalAllergies = allergiesFree ? [] : allergies;

      updateUserProfile({
        skinType,
        allergies: finalAllergies,
        pastProducts,
        skinConcerns: concerns,
        ageRange,
        budget,
        preferredProductTypes: productType,
        completedQuestionnaire: true,
      });

      // Redirect to analysis
      router.push('/analyze');
    } catch (error) {
      console.error('Error submitting questionnaire:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="p-8 bg-card border border-border">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-foreground">Get to Know Your Skin</h2>
            <span className="text-sm font-semibold text-muted-foreground">
              Step {currentStep} of 4
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Skin Type & Concerns */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">What is your skin type?</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {skinTypeOptions.map(type => (
                  <button
                    key={type}
                    onClick={() => setSkinType(type)}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all border-2 capitalize ${
                      skinType === type
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border bg-muted/30 text-foreground hover:border-primary'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">What are your skin concerns? (Select all that apply)</h3>
              <div className="grid grid-cols-2 gap-3">
                {concernOptions.map(concern => (
                  <button
                    key={concern}
                    onClick={() => handleToggleConcern(concern)}
                    className={`py-3 px-4 rounded-lg font-semibold text-sm transition-all border-2 ${
                      concerns.includes(concern)
                        ? 'bg-primary/20 text-primary border-primary'
                        : 'border-border bg-muted/30 text-foreground hover:border-primary'
                    }`}
                  >
                    {concern}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Allergies */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Do you have any known allergies?</h3>

              <div className="mb-4">
                <button
                  onClick={() => {
                    setAllergiesFree(!allergiesFree);
                    if (!allergiesFree) setAllergies([]);
                  }}
                  className={`w-full py-4 px-4 rounded-lg font-semibold text-sm transition-all border-2 ${
                    allergiesFree
                      ? 'bg-primary/20 text-primary border-primary'
                      : 'border-border bg-muted/30 text-foreground hover:border-primary'
                  }`}
                >
                  {allergiesFree ? 'Yes, I am allergy-free' : 'No known allergies'}
                </button>
              </div>

              {!allergiesFree && (
                <>
                  <p className="text-sm text-muted-foreground mb-3">Common allergens:</p>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {commonAllergies.map(allergy => (
                      <button
                        key={allergy}
                        onClick={() => handleToggleAllergy(allergy)}
                        className={`py-3 px-4 rounded-lg font-semibold text-sm transition-all border-2 ${
                          allergies.includes(allergy)
                            ? 'bg-primary/20 text-primary border-primary'
                            : 'border-border bg-muted/30 text-foreground hover:border-primary'
                        }`}
                      >
                        {allergy}
                      </button>
                    ))}
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-muted-foreground mb-2">Custom allergy:</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={customAllergy}
                        onChange={e => setCustomAllergy(e.target.value)}
                        placeholder="Add custom allergy..."
                        className="flex-1 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground"
                      />
                      <Button
                        onClick={handleAddCustomAllergy}
                        variant="outline"
                        className="border border-border hover:bg-muted/30"
                      >
                        Add
                      </Button>
                    </div>
                  </div>

                  {allergies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {allergies.map(allergy => (
                        <span
                          key={allergy}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-semibold flex items-center gap-2"
                        >
                          {allergy}
                          <button
                            onClick={() => setAllergies(allergies.filter(a => a !== allergy))}
                            className="hover:text-primary/70"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Products & Preferences */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Age Range</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['18-25', '25-35', '35-45', '45+'].map(range => (
                  <button
                    key={range}
                    onClick={() => setAgeRange(range)}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all border-2 ${
                      ageRange === range
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border bg-muted/30 text-foreground hover:border-primary'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Budget Range</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Budget', 'Mid-range', 'Premium', 'Luxury'].map(b => (
                  <button
                    key={b}
                    onClick={() => setBudget(b)}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all border-2 ${
                      budget === b
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border bg-muted/30 text-foreground hover:border-primary'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Preferred Product Types</h3>
              <div className="grid grid-cols-3 gap-3">
                {productTypeOptions.map(type => (
                  <button
                    key={type}
                    onClick={() => handleToggleProductType(type)}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all border-2 ${
                      productType.includes(type)
                        ? 'bg-primary/20 text-primary border-primary'
                        : 'border-border bg-muted/30 text-foreground hover:border-primary'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Summary */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground mb-6">Review Your Profile</h3>

            <div className="space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Skin Type</p>
                <p className="text-foreground font-semibold capitalize">{skinType}</p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Skin Concerns</p>
                <p className="text-foreground font-semibold">{concerns.join(', ')}</p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Allergies</p>
                <p className="text-foreground font-semibold">
                  {allergiesFree ? 'None' : allergies.join(', ')}
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Age & Budget</p>
                <p className="text-foreground font-semibold">
                  {ageRange} • {budget}
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">Preferred Products</p>
                <p className="text-foreground font-semibold">
                  {productType.length > 0 ? productType.join(', ') : 'All types'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8">
          <Button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            variant="outline"
            disabled={currentStep === 1}
            className="flex-1 border border-border hover:bg-muted/30"
          >
            Back
          </Button>

          {currentStep < 4 ? (
            <Button
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={
                (currentStep === 1 && (!skinType || concerns.length === 0)) ||
                (currentStep === 2 && !allergiesFree && allergies.length === 0) ||
                (currentStep === 3 && (!ageRange || !budget))
              }
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Complete & Continue
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
