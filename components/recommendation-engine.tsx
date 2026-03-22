'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, ShoppingCart, Info } from 'lucide-react';

const skinTypes = ['Oily', 'Dry', 'Combination', 'Normal', 'Sensitive'];

const productDatabase = {
  Oily: {
    cleanser: [
      {
        name: 'Gel-Based Face Wash',
        brand: 'ClearSkin Pro',
        price: '$12.99',
        rating: 4.8,
        benefits: ['Controls oil', 'Non-drying', 'Gentle on skin'],
      },
      {
        name: 'Salicylic Acid Cleanser',
        brand: 'PurifyX',
        price: '$14.99',
        rating: 4.7,
        benefits: ['Pore cleansing', 'Acne prevention', 'Oil control'],
      },
    ],
    moisturizer: [
      {
        name: 'Oil-Free Hydrator',
        brand: 'LightWeight Care',
        price: '$18.99',
        rating: 4.6,
        benefits: ['Non-comedogenic', 'Fast absorbing', 'Lightweight'],
      },
    ],
    treatment: [
      {
        name: 'Niacinamide Serum',
        brand: 'SkinLab',
        price: '$16.99',
        rating: 4.9,
        benefits: ['Oil regulation', 'Pore minimizing', 'Anti-inflammatory'],
      },
    ],
  },
  Dry: {
    cleanser: [
      {
        name: 'Hydrating Cream Cleanser',
        brand: 'MoistureLock',
        price: '$13.99',
        rating: 4.8,
        benefits: ['Gentle cleansing', 'Hydrating', 'No stripping'],
      },
    ],
    moisturizer: [
      {
        name: 'Rich Moisturizing Cream',
        brand: 'HydraMax',
        price: '$22.99',
        rating: 4.9,
        benefits: ['Deep hydration', 'Long-lasting', 'Barrier repair'],
      },
    ],
    treatment: [
      {
        name: 'Hyaluronic Acid Serum',
        brand: 'HydraBoost',
        price: '$19.99',
        rating: 4.8,
        benefits: ['Deep hydration', 'Plumping effect', 'Wrinkle reduction'],
      },
    ],
  },
  Combination: {
    cleanser: [
      {
        name: 'Balanced pH Cleanser',
        brand: 'HarmonyTone',
        price: '$13.99',
        rating: 4.7,
        benefits: ['pH balanced', 'Gentle', 'Non-irritating'],
      },
    ],
    moisturizer: [
      {
        name: 'Lightweight Gel-Cream',
        brand: 'BalanceCare',
        price: '$17.99',
        rating: 4.6,
        benefits: ['Lightweight', 'Hydrating', 'Balanced'],
      },
    ],
    treatment: [
      {
        name: 'Vitamin C Brightening',
        brand: 'RadiantGlow',
        price: '$24.99',
        rating: 4.8,
        benefits: ['Brightening', 'Antioxidant', 'Evens tone'],
      },
    ],
  },
  Normal: {
    cleanser: [
      {
        name: 'Daily Gentle Cleanser',
        brand: 'PureEssence',
        price: '$11.99',
        rating: 4.7,
        benefits: ['Gentle', 'Effective', 'Daily use'],
      },
    ],
    moisturizer: [
      {
        name: 'Daily Moisturizing Lotion',
        brand: 'EverydayGlow',
        price: '$15.99',
        rating: 4.6,
        benefits: ['Lightweight', 'Daily protection', 'SPF 30'],
      },
    ],
    treatment: [
      {
        name: 'Multi-Active Serum',
        brand: 'SkiNeu',
        price: '$21.99',
        rating: 4.7,
        benefits: ['Antioxidant', 'Anti-aging', 'Nourishing'],
      },
    ],
  },
  Sensitive: {
    cleanser: [
      {
        name: 'Ultra-Gentle Cleanser',
        brand: 'SensitiveTouch',
        price: '$14.99',
        rating: 4.9,
        benefits: ['Hypoallergenic', 'Fragrance-free', 'Dermatologist tested'],
      },
    ],
    moisturizer: [
      {
        name: 'Calming Moisturizer',
        brand: 'SootheSkin',
        price: '$19.99',
        rating: 4.8,
        benefits: ['Anti-redness', 'Calming', 'Non-irritating'],
      },
    ],
    treatment: [
      {
        name: 'Centella Asiatica Serum',
        brand: 'CalmEffect',
        price: '$20.99',
        rating: 4.9,
        benefits: ['Soothing', 'Barrier repair', 'Anti-inflammatory'],
      },
    ],
  },
};

const routines = {
  morning: [
    'Cleanse with your recommended cleanser',
    'Apply treatment serum',
    'Use moisturizer',
    'Apply SPF 30+ sunscreen',
  ],
  evening: [
    'Cleanse with your recommended cleanser',
    'Apply treatment serum',
    'Use moisturizer',
    'Optional: mask or intensive treatment 2x weekly',
  ],
};

interface ProductProps {
  product: {
    name: string;
    brand: string;
    price: string;
    rating: number;
    benefits: string[];
  };
}

function ProductCard({ product }: ProductProps) {
  return (
    <Card className="p-4 hover:border-primary/50 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-2">
        <div>
          <p className="text-sm text-muted-foreground">{product.brand}</p>
          <h4 className="font-semibold text-sm">{product.name}</h4>
        </div>
        <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-semibold">{product.rating}</span>
        </div>
      </div>
      <p className="text-lg font-bold text-primary mb-3">{product.price}</p>
      <div className="flex flex-wrap gap-1 mb-3">
        {product.benefits.map((benefit, idx) => (
          <span key={idx} className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded">
            {benefit}
          </span>
        ))}
      </div>
      <Button size="sm" className="w-full gap-2 bg-transparent" variant="outline">
        <ShoppingCart className="w-4 h-4" />
        Add to Cart
      </Button>
    </Card>
  );
}

export function RecommendationEngine() {
  const [selectedSkinType, setSelectedSkinType] = useState('Oily');
  const products = productDatabase[selectedSkinType as keyof typeof productDatabase];

  return (
    <div className="space-y-8">
      {/* Skin Type Selector */}
      <Card className="p-6 bg-muted/30">
        <h3 className="font-semibold mb-4">Select Your Skin Type</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {skinTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedSkinType(type)}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedSkinType === type
                  ? 'border-primary bg-primary/10 text-primary font-semibold'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </Card>

      {/* Tabs for different sections */}
      <Tabs defaultValue="products" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="routine">Daily Routine</TabsTrigger>
          <TabsTrigger value="tips">Tips & Advice</TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-6">
          {/* Cleanser */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Face Cleanser</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {products.cleanser.map((product, idx) => (
                <ProductCard key={idx} product={product} />
              ))}
            </div>
          </div>

          {/* Moisturizer */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Moisturizer</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {products.moisturizer.map((product, idx) => (
                <ProductCard key={idx} product={product} />
              ))}
            </div>
          </div>

          {/* Treatment */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Treatment Serum</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {products.treatment.map((product, idx) => (
                <ProductCard key={idx} product={product} />
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Routine Tab */}
        <TabsContent value="routine" className="space-y-6">
          {/* Morning Routine */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Morning Routine</h3>
            <Card className="p-6">
              <ol className="space-y-3">
                {routines.morning.map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <span className="text-foreground pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>

          {/* Evening Routine */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Evening Routine</h3>
            <Card className="p-6">
              <ol className="space-y-3">
                {routines.evening.map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <span className="text-foreground pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </TabsContent>

        {/* Tips Tab */}
        <TabsContent value="tips" className="space-y-4">
          {[
            {
              title: 'Consistency is Key',
              description: 'Follow your skincare routine consistently for at least 6-8 weeks to see visible results.',
            },
            {
              title: 'Patch Test First',
              description: 'Always patch test new products on a small area before full application to avoid allergic reactions.',
            },
            {
              title: 'Sun Protection',
              description: 'Use SPF 30+ daily, even on cloudy days, to prevent premature aging and skin damage.',
            },
            {
              title: 'Stay Hydrated',
              description: 'Drink at least 2 liters of water daily to support your skin health from within.',
            },
            {
              title: 'Avoid Over-Treating',
              description: 'Do not use too many active ingredients at once, as this can irritate your skin.',
            },
            {
              title: 'Professional Help',
              description: 'If your skin condition worsens or persists, consult a dermatologist for personalized treatment.',
            },
          ].map((tip, idx) => (
            <Card key={idx} className="p-4 flex gap-3">
              <Info className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold mb-1">{tip.title}</h4>
                <p className="text-sm text-muted-foreground">{tip.description}</p>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Call to Action */}
      <Card className="p-6 bg-primary/5 border-primary/20">
        <h3 className="font-semibold mb-2">Ready to Get Started?</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Create an account to save your preferences, track progress, and get personalized recommendations.
        </p>
        <Button asChild>
          <a href="/dashboard">Go to Dashboard</a>
        </Button>
      </Card>
    </div>
  );
}
