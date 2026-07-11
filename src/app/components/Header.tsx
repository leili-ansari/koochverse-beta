import { Button } from "./ui/button";
import { MapPin, Menu, Calculator, HelpCircle, Mail } from "lucide-react";

interface HeaderProps {
  onShowIncomeCalculator?: () => void;
  onSignIn?: () => void;
  onShowFAQ?: () => void;
  onShowContact?: () => void;
}

export function Header({ onShowIncomeCalculator, onSignIn, onShowFAQ, onShowContact }: HeaderProps = {}) {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-semibold">KoochVerse</span>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="#properties" className="text-muted-foreground hover:text-foreground transition-colors">
            Properties
          </a>
          <a href="#membership" className="text-muted-foreground hover:text-foreground transition-colors">
            Membership
          </a>
          <a href="#ownership" className="text-muted-foreground hover:text-foreground transition-colors">
            Ownership
          </a>
          <a href="#locations" className="text-muted-foreground hover:text-foreground transition-colors">
            Locations
          </a>
          {onShowIncomeCalculator && (
            <button 
              onClick={onShowIncomeCalculator}
              className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Calculator className="w-4 h-4" />
              Calculator
            </button>
          )}
          {onShowFAQ && (
            <button 
              onClick={onShowFAQ}
              className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
            >
              <HelpCircle className="w-4 h-4" />
              FAQ
            </button>
          )}
          {onShowContact && (
            <button 
              onClick={onShowContact}
              className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Mail className="w-4 h-4" />
              Contact
            </button>
          )}
        </nav>

        <div className="flex items-center space-x-2">
          {onSignIn && (
            <>
              <Button variant="outline" className="hidden md:flex" onClick={onSignIn}>
                Sign In
              </Button>
              <Button onClick={onSignIn}>Get Started</Button>
            </>
          )}
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}