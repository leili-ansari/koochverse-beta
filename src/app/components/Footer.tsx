import { MapPin, Mail, Phone, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold">KoochVerse</span>
            </div>
            <p className="text-muted-foreground text-sm mb-2">
              "A home in your pocket. A life in your pocket."
            </p>
            <p className="text-muted-foreground text-sm mb-4">
              The world's first digital nomad citizenship platform combining travel, 
              property ownership, and income generation.
            </p>
            <div className="flex space-x-2">
              <Button size="sm" variant="ghost">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost">
                <Linkedin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#properties" className="text-muted-foreground hover:text-foreground">Browse Properties</a></li>
              <li><a href="#membership" className="text-muted-foreground hover:text-foreground">Membership Plans</a></li>
              <li><a href="#ownership" className="text-muted-foreground hover:text-foreground">Property Ownership</a></li>
              <li><a href="#locations" className="text-muted-foreground hover:text-foreground">Locations</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Income Calculator</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Help Center</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Contact Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Community</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Safety Guidelines</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Stay Updated</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get the latest updates on new properties, locations, and nomad opportunities.
            </p>
            <div className="flex gap-2">
              <Input 
                placeholder="Enter your email"
                className="flex-1"
              />
              <Button size="sm">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <div>
            © 2025 KoochVerse. All rights reserved.
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}