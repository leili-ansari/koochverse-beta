import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MapPin, Users, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroSectionProps {
  onGetStarted?: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps = {}) {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1653567461945-162426401322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbm9tYWQlMjB3b3JraW5nJTIwbGFwdG9wJTIwYmVhY2h8ZW58MXx8fHwxNzU2NTU2OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Digital nomad working on laptop at beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl text-white">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">
            🏠 A home in your pocket. A life in your pocket.
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="text-yellow-300">Live Anywhere</span> <br />
            Earn Everywhere
          </h1>
          
          <p className="text-xl md:text-2xl mb-4 text-white/90 leading-relaxed">
            Own property or join as a member. Gain citizenship and access to premium 
            home-offices worldwide. Live, work, and earn from anywhere.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-yellow-500 hover:bg-yellow-600 text-black"
              onClick={onGetStarted}
            >
              Get Started Today
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
              Explore Properties
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-6 text-white/80">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>UAE & Spain • 5 Property Types</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Minimum 1-Month Stays</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              <span>Income Generation Tools</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}