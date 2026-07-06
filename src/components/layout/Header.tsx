import { useState, useEffect } from 'react';
import { Search, ShoppingCart, Heart, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/lib/store/cart';
import { useWishlistStore } from '@/lib/store/wishlist';
import { useFilterStore } from '@/lib/store/filters';
import { categories } from '@/data/mock-products';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const { getTotalItems, openCart } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { setSearchQuery: setGlobalSearchQuery, setCategories } = useFilterStore();
  const totalCartItems = getTotalItems();

  // Debounce search query updates
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setGlobalSearchQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, setGlobalSearchQuery]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top banner */}
      <div className="bg-gradient-cta text-primary-foreground py-2 px-4 text-center text-sm font-medium">
        🔥 Flash Sale: Up to 60% OFF - Limited Time Only!
      </div>
      
      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold gradient-text">SparrQle Fits</h1>
          </div>
          
          {/* Search bar */}
          <div className="flex-1 max-w-xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 w-full"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    // Scroll to products section when searching
                    document.getElementById('all-products')?.scrollIntoView({ 
                      behavior: 'smooth' 
                    });
                  }
                }}
              />
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Wishlist */}
            <Button variant="ghost" size="icon" className="relative">
              <Heart className="h-5 w-5" />
              {wishlistItems.length > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {wishlistItems.length}
                </Badge>
              )}
            </Button>
            
            {/* Cart */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={openCart}
            >
              <ShoppingCart className="h-5 w-5" />
              {totalCartItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs animate-cart-bounce">
                  {totalCartItems}
                </Badge>
              )}
            </Button>
            
            {/* User account */}
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            
            {/* Mobile menu */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 mt-4 pt-4 border-t">
          {categories.slice(0, 6).map((category) => (
            <Button 
              key={category.id}
              variant="ghost" 
              className="text-sm font-medium"
              onClick={() => {
                // Clear existing categories and add this one, then scroll to products
                setCategories([category.name]);
                setTimeout(() => {
                  document.getElementById('all-products')?.scrollIntoView({ 
                    behavior: 'smooth' 
                  });
                }, 100);
              }}
            >
              {category.name}
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}