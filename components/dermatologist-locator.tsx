'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Phone, Clock, Award, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface Dermatologist {
  id: number;
  name: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  distance: string;
  address: string;
  phone: string;
  hours: string;
  imageColor: string;
  acceptsInsurance: boolean;
  availability: string;
}

// Mock dermatologist database with varying locations
const dermatologistDatabase: Dermatologist[] = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    specialties: ['Acne', 'Anti-aging', 'Cosmetic'],
    rating: 4.9,
    reviewCount: 287,
    distance: '0.8 km',
    address: '123 Medical Plaza, Suite 100',
    phone: '(555) 123-4567',
    hours: 'Mon-Fri 9AM-6PM',
    imageColor: 'bg-blue-100',
    acceptsInsurance: true,
    availability: 'Available Today',
  },
  {
    id: 2,
    name: 'Dr. James Chen',
    specialties: ['Rosacea', 'Psoriasis', 'Eczema'],
    rating: 4.8,
    reviewCount: 156,
    distance: '1.2 km',
    address: '456 Health Center Drive',
    phone: '(555) 234-5678',
    hours: 'Mon-Thu 8AM-5PM',
    imageColor: 'bg-purple-100',
    acceptsInsurance: true,
    availability: 'Available Tomorrow',
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    specialties: ['Skin Cancer', 'Moles', 'Preventative'],
    rating: 4.7,
    reviewCount: 203,
    distance: '2.1 km',
    address: '789 Dermatology Clinic Lane',
    phone: '(555) 345-6789',
    hours: 'Mon-Sat 10AM-7PM',
    imageColor: 'bg-green-100',
    acceptsInsurance: false,
    availability: 'Available This Week',
  },
  {
    id: 4,
    name: 'Dr. Michael Park',
    specialties: ['Pediatric', 'Sensitive Skin', 'Allergies'],
    rating: 4.9,
    reviewCount: 342,
    distance: '1.5 km',
    address: '321 Care Plaza',
    phone: '(555) 456-7890',
    hours: 'Tue-Fri 9AM-5PM',
    imageColor: 'bg-pink-100',
    acceptsInsurance: true,
    availability: 'Available in 2 Days',
  },
  {
    id: 5,
    name: 'Dr. Lisa Wong',
    specialties: ['Laser Treatment', 'Hair Removal', 'Cosmetic'],
    rating: 4.8,
    reviewCount: 198,
    distance: '2.3 km',
    address: '654 Modern Derm Center',
    phone: '(555) 567-8901',
    hours: 'Mon-Fri 9AM-6PM, Sat 10AM-4PM',
    imageColor: 'bg-orange-100',
    acceptsInsurance: true,
    availability: 'Available Today',
  },
  {
    id: 6,
    name: 'Dr. Thomas Anderson',
    specialties: ['General Dermatology', 'Acne', 'Warts'],
    rating: 4.6,
    reviewCount: 124,
    distance: '3.2 km',
    address: '987 Medical District',
    phone: '(555) 678-9012',
    hours: 'Mon-Thu 8AM-5PM',
    imageColor: 'bg-cyan-100',
    acceptsInsurance: true,
    availability: 'Available Next Week',
  },
];

export function DermatologistLocator() {
  const { user } = useAuth();
  const router = useRouter();
  const [location, setLocation] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [dermatologists, setDermatologists] = useState<Dermatologist[]>(dermatologistDatabase);
  const [hasLocation, setHasLocation] = useState(false);
  const [matchedDermatologists, setMatchedDermatologists] = useState<Set<number>>(new Set());

  useEffect(() => {
    // Simulate geolocation access
    if (navigator.geolocation && !hasLocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLocation('Current Location');
          setHasLocation(true);
        },
        () => {
          setLocation('Using default location');
        }
      );
    }

    // Auto-match dermatologists based on user's skin concerns
    if (user?.skinConcerns && user.skinConcerns.length > 0) {
      const matched = new Set<number>();
      const concernsLower = user.skinConcerns.map(c => c.toLowerCase());

      dermatologistDatabase.forEach(doc => {
        const hasMatchingSpecialty = doc.specialties.some(spec =>
          concernsLower.some(concern => spec.toLowerCase().includes(concern))
        );
        if (hasMatchingSpecialty) {
          matched.add(doc.id);
        }
      });

      setMatchedDermatologists(matched);
    }
  }, [hasLocation, user?.skinConcerns]);

  const handleSearch = () => {
    let filtered = dermatologistDatabase;

    if (specialty) {
      filtered = filtered.filter((doc) =>
        doc.specialties.some((s) => s.toLowerCase().includes(specialty.toLowerCase()))
      );
    }

    // Sort by matched dermatologists first
    filtered = filtered.sort((a, b) => {
      const aMatched = matchedDermatologists.has(a.id) ? -1 : 1;
      const bMatched = matchedDermatologists.has(b.id) ? -1 : 1;
      return aMatched !== bMatched ? aMatched - bMatched : 0;
    });

    setDermatologists(filtered);
  };

  const allSpecialties = Array.from(
    new Set(dermatologistDatabase.flatMap((doc) => doc.specialties))
  ).sort();

  return (
    <div className="space-y-6">
      {/* User Profile Context */}
      {user?.completedQuestionnaire && user.skinConcerns && (
        <Card className="p-4 bg-secondary/10 border border-secondary/30">
          <p className="text-sm text-muted-foreground mb-2">Recommended for your profile</p>
          <p className="text-sm text-foreground">
            Based on your <strong>{user.skinConcerns.join(', ')}</strong> concerns, we're matching you
            with dermatologists who specialize in these areas.
          </p>
        </Card>
      )}

      {/* Search Filters */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Search & Filter</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Location</label>
            <Input
              placeholder="Enter location or use current"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled
              className="bg-muted/50"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Specialty</label>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            >
              <option value="">All Specialties</option>
              {allSpecialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <Button onClick={handleSearch} className="w-full">
              Search
            </Button>
          </div>
        </div>
      </Card>

      {/* Results Summary */}
      <div className="text-sm text-muted-foreground">
        Found {dermatologists.length} dermatologist{dermatologists.length !== 1 ? 's' : ''} near you
      </div>

      {/* Dermatologist Cards */}
      <div className="space-y-4">
        {dermatologists.map((dermatologist) => {
          const isMatched = matchedDermatologists.has(dermatologist.id);
          return (
          <Card
            key={dermatologist.id}
            className={`p-6 hover:border-primary/50 hover:shadow-lg transition-all border-2 ${
              isMatched ? 'border-secondary/50 bg-secondary/5' : 'border-border'
            }`}
          >
            <div className="flex flex-col md:flex-row gap-6 relative">
              {isMatched && (
                <div className="absolute -top-3 -right-3 bg-secondary text-secondary-foreground rounded-full p-1">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              )}

              {/* Avatar */}
              <div className={`w-20 h-20 rounded-full ${dermatologist.imageColor} flex-shrink-0 flex items-center justify-center font-bold text-2xl`}>
                {dermatologist.name.charAt(0)}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{dermatologist.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Award className="w-4 h-4" />
                      <span>Board Certified Dermatologist</span>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-1">
                        <span className="font-bold">{dermatologist.rating}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(dermatologist.rating)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {dermatologist.reviewCount} reviews
                      </p>
                    </div>
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {dermatologist.specialties.map((spec, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 bg-secondary/10 text-secondary rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Details Grid */}
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-border">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium">{dermatologist.distance}</p>
                      <p className="text-xs text-muted-foreground">{dermatologist.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium">Call</p>
                      <p className="text-xs text-muted-foreground">{dermatologist.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium">Hours</p>
                      <p className="text-xs text-muted-foreground">{dermatologist.hours}</p>
                    </div>
                  </div>

                  <div className="text-sm">
                    <p className="font-medium">{dermatologist.availability}</p>
                    <p className="text-xs text-muted-foreground">
                      {dermatologist.acceptsInsurance ? 'Insurance Accepted' : 'Private Pay'}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button className="flex-1" asChild>
                    <a href="#book">Book Appointment</a>
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    View Profile
                  </Button>
                </div>
              </div>
            </div>
          </Card>
          );
        })}
      </div>

      {/* No Results Message */}
      {dermatologists.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-4">No dermatologists found matching your criteria.</p>
          <Button onClick={() => setSpecialty('')}>Clear Filters</Button>
        </Card>
      )}

      {/* CTA Section */}
      <Card className="p-6 bg-primary/5 border-primary/20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold mb-1">Can't find what you're looking for?</h3>
            <p className="text-sm text-muted-foreground">
              Get a virtual consultation with a dermatologist from home
            </p>
          </div>
          <Button asChild>
            <a href="#telemedicine">Start Virtual Consultation</a>
          </Button>
        </div>
      </Card>
    </div>
  );
}
