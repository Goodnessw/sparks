import React from 'react';
import { Button } from '@/components/ui/button';
import { categories } from '@/data/mock-products';
import { useFilterStore } from '@/lib/store/filters';
import { 
  Smartphone, 
  Shirt, 
  Home, 
  Gamepad2, 
  Heart, 
  Baby 
} from 'lucide-react';

const categoryIcons = {
  'Electronics': Smartphone,
  'Fashion': Shirt,
  'Home & Garden': Home,
  'Sports & Outdoors': Gamepad2,
  'Health & Beauty': Heart,
  'Toys & Games': Baby
};

export function CategoryCarousel() {
  const { setCategories } = useFilterStore();

  const handleCategoryClick = (categoryName: string) => {
    setCategories([categoryName]);
    // Scroll to products section
    setTimeout(() => {
      document.getElementById('all-products')?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 100);
  };

  return (
    <section className="py-8 bg-muted/20">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center">Shop by Category</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const IconComponent = categoryIcons[category.name as keyof typeof categoryIcons] || Smartphone;
            
            return (
              <Button
                key={category.id}
                variant="ghost"
                className="h-auto p-6 flex flex-col items-center gap-3 hover:bg-background hover:shadow-card transition-all duration-200"
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <IconComponent className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center">
                  <div className="font-medium text-sm">{category.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {category.productCount} items
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}