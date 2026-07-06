import React from 'react';
import { X, Star, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useFilterStore } from '@/lib/store/filters';
import { categories } from '@/data/mock-products';
import { PRICE_RANGES } from '@/types/filters';

interface FilterSidebarProps {
  className?: string;
  onClose?: () => void;
}

export function FilterSidebar({ className = '', onClose }: FilterSidebarProps) {
  const {
    categories: selectedCategories,
    priceRange,
    rating,
    inStock,
    onSale,
    freeShipping,
    addCategory,
    removeCategory,
    setPriceRange,
    setRating,
    setInStock,
    setOnSale,
    setFreeShipping,
    clearFilters,
    getActiveFilterCount
  } = useFilterStore();

  const activeFilters = getActiveFilterCount();

  const handleCategoryChange = (categoryName: string, checked: boolean) => {
    if (checked) {
      addCategory(categoryName);
    } else {
      removeCategory(categoryName);
    }
  };

  const handlePriceRangeSelect = (min: number, max: number) => {
    setPriceRange([min, max === Infinity ? 1000 : max]);
  };

  const isRangeSelected = (min: number, max: number) => {
    return priceRange[0] === min && priceRange[1] === (max === Infinity ? 1000 : max);
  };

  return (
    <div className={`bg-background border-r h-full overflow-y-auto ${className}`}>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Filters</h3>
          <div className="flex items-center gap-2">
            {activeFilters > 0 && (
              <Badge variant="secondary" className="text-xs">
                {activeFilters}
              </Badge>
            )}
            {onClose && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-8 w-8 md:hidden"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Clear All */}
        {activeFilters > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearFilters}
            className="w-full"
          >
            Clear All Filters
          </Button>
        )}

        {/* Quick Filters */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm">Quick Filters</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="on-sale"
                checked={onSale}
                onCheckedChange={setOnSale}
              />
              <Label htmlFor="on-sale" className="text-sm">On Sale</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="free-shipping"
                checked={freeShipping}
                onCheckedChange={setFreeShipping}
              />
              <Label htmlFor="free-shipping" className="text-sm">Free Shipping</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="in-stock"
                checked={inStock}
                onCheckedChange={setInStock}
              />
              <Label htmlFor="in-stock" className="text-sm">In Stock</Label>
            </div>
          </div>
        </div>

        <Separator />

        {/* Categories */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm">Categories</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category.id}`}
                  checked={selectedCategories.includes(category.name)}
                  onCheckedChange={(checked) => 
                    handleCategoryChange(category.name, checked as boolean)
                  }
                />
                <Label 
                  htmlFor={`category-${category.id}`} 
                  className="text-sm flex-1 cursor-pointer"
                >
                  {category.name}
                </Label>
                <span className="text-xs text-muted-foreground">
                  {category.productCount}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Price Range */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm">Price Range</h4>
          <div className="space-y-2">
            {PRICE_RANGES.map((range, index) => (
              <Button
                key={index}
                variant={isRangeSelected(range.min, range.max) ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start h-8"
                onClick={() => handlePriceRangeSelect(range.min, range.max)}
              >
                {isRangeSelected(range.min, range.max) && (
                  <Check className="h-3 w-3 mr-2" />
                )}
                {range.label}
              </Button>
            ))}
          </div>
          
          {/* Custom Price Range */}
          <div className="space-y-2 pt-2">
            <Label className="text-xs text-muted-foreground">
              Custom Range: ${priceRange[0]} - ${priceRange[1]}
            </Label>
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={1000}
              min={0}
              step={10}
              className="w-full"
            />
          </div>
        </div>

        <Separator />

        {/* Rating */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm">Minimum Rating</h4>
          <div className="space-y-1">
            {[4, 3, 2, 1].map((stars) => (
              <Button
                key={stars}
                variant={rating === stars ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start h-8"
                onClick={() => setRating(rating === stars ? 0 : stars)}
              >
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < stars
                          ? 'text-accent fill-current'
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                  <span className="ml-1 text-xs">& up</span>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}