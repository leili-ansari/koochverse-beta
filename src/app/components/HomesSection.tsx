import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Home, Users, Zap, Globe, Coffee, Wifi } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Briefcase } from "lucide-react";

interface HomesSectionProps {
  onLearnMore?: () => void;
}

export function HomesSection({ onLearnMore }: HomesSectionProps) {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            🏗️ Custom Development
          </Badge>
          <h2 className="mb-6">Homes Built for the Nomadic Lifestyle</h2>
          <p className="max-w-3xl mx-auto text-muted-foreground">
            We design and build homes tailored to the needs of <strong className="text-foreground">digital nomads, freelancers, and remote workers</strong>. 
            Each space is carefully crafted to maximize both <strong className="text-foreground">productivity and comfort</strong> in your nomadic journey.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-full border-2 border-purple-300 dark:border-purple-700">
            <Briefcase className="w-5 h-5 text-purple-600" />
            <span className="font-semibold text-purple-900 dark:text-purple-100">
              Every property features dedicated workspace design
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob21lJTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NjU1Njk2NXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Modern nomad-friendly home interior with workspace"
              className="rounded-lg shadow-lg w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg bg-[rgba(219,27,27,0.17)]"></div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <Home className="w-8 h-8 text-primary mb-3" />
                  <h3 className="mb-2">Perfect Size</h3>
                  <p className="text-sm text-muted-foreground">
                    25-55 square meters designed for singles and couples
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <Coffee className="w-8 h-8 text-primary mb-3" />
                  <h3 className="mb-2">Live + Work</h3>
                  <p className="text-sm text-muted-foreground">
                    Combined living and working spaces optimized for productivity
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <Users className="w-8 h-8 text-primary mb-3" />
                  <h3 className="mb-2">Community</h3>
                  <p className="text-sm text-muted-foreground">
                    Balance privacy with co-working and social opportunities
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <Globe className="w-8 h-8 text-primary mb-3" />
                  <h3 className="mb-2">Citizenship</h3>
                  <p className="text-sm text-muted-foreground">
                    Property ownership grants KoochVerse Citizenship access
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-yellow-500" />
                <h3>Development Approach</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• New construction designed from the ground up for nomadic living</li>
                <li>• Adaptation of existing spaces to meet nomad-specific requirements</li>
                <li>• Integration of high-speed connectivity and modern amenities</li>
                <li>• Access to community services and co-working facilities</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Home className="w-8 h-8 text-primary" />
            </div>
            <h3 className="mb-3">Functional Design</h3>
            <p className="text-muted-foreground">
              Every square meter is optimized for both living comfort and work efficiency, 
              creating the perfect home-office environment.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wifi className="w-8 h-8 text-primary" />
            </div>
            <h3 className="mb-3">Modern Amenities</h3>
            <p className="text-muted-foreground">
              High-speed internet, ergonomic workspaces, and all the technology 
              infrastructure needed for seamless remote work.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-primary" />
            </div>
            <h3 className="mb-3">Global Community</h3>
            <p className="text-muted-foreground">
              Property ownership connects you to a worldwide network of nomads, 
              creating opportunities wherever you travel.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg" 
            onClick={onLearnMore}
            className="bg-primary hover:bg-primary/90"
          >
            Explore Development Projects
          </Button>
        </div>
      </div>
    </section>
  );
}