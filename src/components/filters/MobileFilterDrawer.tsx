import React from 'react';
import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { FilterSidebar } from './FilterSidebar';
import { useFilterStore } from '@/lib/store/filters';

export function MobileFilterDrawer() {
  const { getActiveFilterCount } = useFilterStore();
  const activeFilters = getActiveFilterCount();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="gap-2 relative">
          <Filter className="h-4 w-4" />
          <span>Filters</span>
          {activeFilters > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {activeFilters}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 p-0">
        <SheetHeader className="p-4 pb-0">
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <FilterSidebar className="border-none" />
      </SheetContent>
    </Sheet>
  );
}