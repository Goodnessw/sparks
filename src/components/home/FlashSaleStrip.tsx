import React, { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, ArrowRight } from 'lucide-react';
import { flashSaleProducts } from '@/data/mock-products';
import { ProductCard } from '@/components/products/ProductCard';

export function FlashSaleStrip() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 32
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-8 bg-gradient-to-r from-destructive/10 via-accent/10 to-primary/10">
      <div className="container mx-auto px-4">
        {/* Flash Sale Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-3">
            <Badge className="deal-badge text-lg px-4 py-2">
              🔥 FLASH SALE
            </Badge>
            <div className="flex items-center gap-2 text-lg font-bold">
              <Clock className="h-5 w-5 text-destructive" />
              <span className="text-destructive">
                {String(timeLeft.hours).padStart(2, '0')}:
                {String(timeLeft.minutes).padStart(2, '0')}:
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
          
          <Button variant="outline" className="gap-2">
            View All Flash Deals
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Flash Sale Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {flashSaleProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product}
              index={index}
            />
          ))}
        </div>
        
        {/* Sale Info */}
        <div className="text-center mt-6 p-4 bg-accent/10 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-accent">Limited time offer!</span> 
            {' '}Free shipping on flash sale items. No minimum purchase required.
          </p>
        </div>
      </div>
    </section>
  );
}