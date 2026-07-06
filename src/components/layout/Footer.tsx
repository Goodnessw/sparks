import { Facebook, Twitter, Instagram, Youtube, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold gradient-text">SparrQle Fits</h3>
            <p className="text-sm text-muted-foreground">
              Your destination for amazing deals on quality products. 
              Shop with confidence and save more every day.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Customer Service</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Help Center</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Size Guide</a></li>
            </ul>
          </div>
          
          {/* About */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">About SparrQle</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sell on SparrQle</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Press & News</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Investor Relations</a></li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Stay Connected</h4>
            <p className="text-sm text-muted-foreground">
              Get the latest deals and updates delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="text-sm"
              />
              <Button variant="default" size="sm">
                Subscribe
              </Button>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <Smartphone className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm font-medium">Get the App</p>
                <p className="text-xs text-muted-foreground">Download for exclusive deals</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Accessibility</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 SparrQle Fits. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}