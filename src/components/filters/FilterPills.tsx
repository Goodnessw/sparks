import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useFilterStore } from '@/lib/store/filters';

export function FilterPills() {
  const {
    categories,
    priceRange,
    rating,
    inStock,
    onSale,
    freeShipping,
    searchQuery,
    removeCategory,
    setPriceRange,
    setRating,
    setInStock,
    setOnSale,
    setFreeShipping,
    setSearchQuery,
    clearFilters,
    isFiltersActive
  } = useFilterStore();

  if (!isFiltersActive()) return null;

  const handleRemovePriceRange = () => {
    setPriceRange([0, 1000]);
  };

  const isPriceRangeActive = priceRange[0] > 0 || priceRange[1] < 1000;

  return (
    <div className="flex flex-wrap items-center gap-2 p-4 bg-muted/20 border-b">
      <span className="text-sm font-medium text-muted-foreground mr-2">
        Active filters:
      </span>

      {/* Search Query */}
      {searchQuery && (
        <Badge variant="secondary" className="gap-1">
          Search: "{searchQuery}"
          <Button
            variant="ghost"
            size="icon"
            className="h-3 w-3 p-0 hover:bg-transparent"
            onClick={() => setSearchQuery('')}
          >
            <X className="h-2 w-2" />
          </Button>
        </Badge>
      )}

      {/* Categories */}
      {categories.map((category) => (
        <Badge key={category} variant="secondary" className="gap-1">
          {category}
          <Button
            variant="ghost"
            size="icon"
            className="h-3 w-3 p-0 hover:bg-transparent"
            onClick={() => removeCategory(category)}
          >
            <X className="h-2 w-2" />
          </Button>
        </Badge>
      ))}

      {/* Price Range */}
      {isPriceRangeActive && (
        <Badge variant="secondary" className="gap-1">
          ${priceRange[0]} - ${priceRange[1]}
          <Button
            variant="ghost"
            size="icon"
            className="h-3 w-3 p-0 hover:bg-transparent"
            onClick={handleRemovePriceRange}
          >
            <X className="h-2 w-2" />
          </Button>
        </Badge>
      )}

      {/* Rating */}
      {rating > 0 && (
        <Badge variant="secondary" className="gap-1">
          {rating}+ stars
          <Button
            variant="ghost"
            size="icon"
            className="h-3 w-3 p-0 hover:bg-transparent"
            onClick={() => setRating(0)}
          >
            <X className="h-2 w-2" />
          </Button>
        </Badge>
      )}

      {/* Quick Filters */}
      {onSale && (
        <Badge variant="secondary" className="gap-1">
          On Sale
          <Button
            variant="ghost"
            size="icon"
            className="h-3 w-3 p-0 hover:bg-transparent"
            onClick={() => setOnSale(false)}
          >
            <X className="h-2 w-2" />
          </Button>
        </Badge>
      )}

      {freeShipping && (
        <Badge variant="secondary" className="gap-1">
          Free Shipping
          <Button
            variant="ghost"
            size="icon"
            className="h-3 w-3 p-0 hover:bg-transparent"
            onClick={() => setFreeShipping(false)}
          >
            <X className="h-2 w-2" />
          </Button>
        </Badge>
      )}

      {inStock && (
        <Badge variant="secondary" className="gap-1">
          In Stock
          <Button
            variant="ghost"
            size="icon"
            className="h-3 w-3 p-0 hover:bg-transparent"
            onClick={() => setInStock(false)}
          >
            <X className="h-2 w-2" />
          </Button>
        </Badge>
      )}

      {/* Clear All */}
      <Button
        variant="ghost"
        size="sm"
        onClick={clearFilters}
        className="text-xs text-destructive hover:text-destructive ml-2"
      >
        Clear all
      </Button>
    </div>
  );
}