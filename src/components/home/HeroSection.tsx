import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';

export function HeroSection() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Hero Content */}
          <div className="space-y-6 z-10 relative">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              Flash Sale Event
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="gradient-text">Amazing Deals</span>
              <br />
              Every Day
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-lg">
              Discover incredible savings on thousands of products. 
              From electronics to fashion, find what you love for less.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-cta hover:opacity-90 text-lg px-8"
              >
                Shop Flash Sale
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8"
              >
                Browse Categories
              </Button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold text-primary">50M+</div>
                <div className="text-sm text-muted-foreground">Products</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary">15M+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">99.9%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-brand opacity-20 rounded-2xl"></div>
            <img
              src={heroBanner}
              alt="Amazing deals on quality products"
              className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-brand"
            />
            
            {/* Floating deal badge */}
            <div className="absolute top-4 right-4 bg-card shadow-deal rounded-lg p-3 animate-deal-pulse">
              <div className="text-2xl font-bold gradient-text">60%</div>
              <div className="text-xs text-muted-foreground">OFF</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}