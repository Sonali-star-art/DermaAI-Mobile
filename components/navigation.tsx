'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              D
            </div>
            <span className="hidden sm:inline">DermaAI</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-foreground hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-foreground hover:text-primary transition-colors">
              How It Works
            </Link>
            <Link href="#about" className="text-sm text-foreground hover:text-primary transition-colors">
              About
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Button asChild variant="outline" className="hidden sm:inline-flex bg-transparent">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/analyze">Start Analysis</Link>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="#features" className="block px-2 py-2 text-sm hover:bg-muted rounded-lg">
              Features
            </Link>
            <Link href="#how-it-works" className="block px-2 py-2 text-sm hover:bg-muted rounded-lg">
              How It Works
            </Link>
            <Link href="#about" className="block px-2 py-2 text-sm hover:bg-muted rounded-lg">
              About
            </Link>
            <Button asChild variant="outline" className="w-full justify-center mt-4 bg-transparent">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild className="w-full justify-center">
              <Link href="/analyze">Start Analysis</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
