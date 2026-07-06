import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoryCarousel } from '@/components/home/CategoryCarousel';
import { FlashSaleStrip } from '@/components/home/FlashSaleStrip';
import { FilteredProductGrid } from '@/components/products/FilteredProductGrid';
import { FilterSidebar } from '@/components/filters/FilterSidebar';
import { FilterPills } from '@/components/filters/FilterPills';
import { QuickFilters } from '@/components/filters/QuickFilters';
import { SortDropdown } from '@/components/filters/SortDropdown';
import { MobileFilterDrawer } from '@/components/filters/MobileFilterDrawer';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Grid3X3, List } from 'lucide-react';
import { featuredProducts, mockProducts } from '@/data/mock-products';
import { useFilterStore } from '@/lib/store/filters';

const Index = () => {
  const { isFiltersActive } = useFilterStore();
  const showFilters = isFiltersActive();

  return (
    <MainLayout>
      {/* Hero Section */}
      <HeroSection />
      
      {/* Category Navigation */}
      <CategoryCarousel />
      
      {/* Flash Sale Strip */}
      <FlashSaleStrip />
      
      {/* Featured Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Featured Products</h2>
          </div>
          <Button variant="outline" className="gap-2">
            View All
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        
        <FilteredProductGrid products={featuredProducts} />
      </section>
      
      {/* Main Products with Filters */}
      <section id="all-products" className="border-t">
        {/* Quick Filters */}
        <QuickFilters />
        
        {/* Filter Pills */}
        <FilterPills />
        
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-6">
            {/* Desktop Filter Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <FilterSidebar />
              </div>
            </div>
            
            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Header with Sort & Mobile Filters */}
              <div className="flex items-center justify-between mb-6 gap-4">
                <h2 className="text-3xl font-bold">All Products</h2>
                
                <div className="flex items-center gap-3">
                  {/* Mobile Filter Button */}
                  <div className="lg:hidden">
                    <MobileFilterDrawer />
                  </div>
                  
                  {/* Sort Dropdown */}
                  <SortDropdown />
                  
                  {/* View Toggle (placeholder for future) */}
                  <div className="hidden sm:flex border rounded-md">
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-r-none">
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-l-none border-l">
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Products Grid */}
              <FilteredProductGrid products={mockProducts} />
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;
