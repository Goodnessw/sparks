import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Star, Truck, Tag } from 'lucide-react';
import { useFilterStore } from '@/lib/store/filters';

export function QuickFilters() {
  const { 
    onSale, 
    freeShipping, 
    rating, 
    setOnSale, 
    setFreeShipping, 
    setRating,
    clearFilters 
  } = useFilterStore();

  const quickFilters = [
    {
      label: 'Flash Deals',
      icon: Zap,
      active: onSale,
      action: () => setOnSale(!onSale)
    },
    {
      label: 'Free Shipping',
      icon: Truck,
      active: freeShipping,
      action: () => setFreeShipping(!freeShipping)
    },
    {
      label: '4+ Stars',
      icon: Star,
      active: rating >= 4,
      action: () => setRating(rating >= 4 ? 0 : 4)
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 p-4 bg-muted/10 border-b">
      <span className="text-sm font-medium text-muted-foreground mr-2">
        Quick filters:
      </span>
      
      {quickFilters.map((filter) => {
        const Icon = filter.icon;
        return (
          <Button
            key={filter.label}
            variant={filter.active ? "default" : "outline"}
            size="sm"
            onClick={filter.action}
            className="gap-2 h-8"
          >
            <Icon className="h-3 w-3" />
            {filter.label}
          </Button>
        );
      })}
      
      <div className="h-4 w-px bg-border mx-2" />
      
      <Button
        variant="ghost"
        size="sm"
        onClick={clearFilters}
        className="text-xs text-muted-foreground hover:text-foreground h-8"
      >
        Clear all
      </Button>
    </div>
  );
}