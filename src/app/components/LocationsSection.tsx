import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Calendar, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const locations = [
  {
    id: "dubai",
    name: "Dubai, UAE",
    description: "Modern metropolis with luxury amenities",
    image: "https://images.unsplash.com/photo-1667753979736-5893291ac7f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMHNreWxpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzU2NTU3MTAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    properties: 3,
    bestSeason: "Nov - Mar",
    status: "Available Now"
  },
  {
    id: "abu-dhabi", 
    name: "Abu Dhabi, UAE",
    description: "Cultural capital with business opportunities",
    image: "https://images.unsplash.com/photo-1600298881974-6be191ceeda1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfGFidSUyMGRoYWJpfGVufDF8fHx8MTc1NjU1NzEwNHww&ixlib=rb-4.0.3&q=80&w=1080",
    properties: 1,
    bestSeason: "Oct - Apr",
    status: "Available Now"
  },
  {
    id: "sharjah",
    name: "Sharjah, UAE", 
    description: "Cultural hub with affordable living",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGFyamFofGVufDF8fHx8MTc1NjU1NzEwNnww&ixlib=rb-4.0.3&q=80&w=1080",
    properties: 1,
    bestSeason: "Nov - Mar", 
    status: "Available Now"
  }
];

const spainLocations = [
  { 
    name: "Barcelona, Spain", 
    status: "Available Now",
    properties: 2,
    codes: ["ESP001", "ESP003"],
    description: "Beach city with Mediterranean lifestyle"
  },
  { 
    name: "Madrid, Spain", 
    status: "Available Now",
    properties: 1,
    codes: ["ESP002"], 
    description: "Capital with vibrant coworking culture"
  }
];

const upcomingLocations = [
  { name: "Valencia, Spain", status: "Coming Q2 2025" },
  { name: "Lisbon, Portugal", status: "Coming Q3 2025" },
  { name: "Canggu, Indonesia", status: "Coming Q4 2025" },
  { name: "Mexico City, Mexico", status: "Coming 2026" },
  { name: "Cape Town, South Africa", status: "Coming 2026" }
];

export function LocationsSection() {
  return (
    <section id="locations" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nomad-Friendly Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Starting in the UAE, we're expanding to create a global network of digital nomad hubs. 
            Each location is chosen for its infrastructure, community, and quality of life.
          </p>
        </div>

        {/* UAE Locations */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-6 text-center">United Arab Emirates</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((location) => (
              <Card key={location.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                <div className="relative">
                  <ImageWithFallback
                    src={location.image}
                    alt={location.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 right-3 bg-green-500 text-white">
                    {location.status}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold">{location.name}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {location.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {location.properties} Properties
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {location.bestSeason}
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Explore {location.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Spain Locations */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-6 text-center">Spain</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {spainLocations.map((location) => (
              <Card key={location.name} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                <div className="relative">
                  <ImageWithFallback
                    src={`https://images.unsplash.com/photo-1549881894-1fe5a508ea85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2NTU3Mjc4fDA&ixlib=rb-4.1.0&q=80&w=1080`}
                    alt={location.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 right-3 bg-green-500 text-white">
                    {location.status}
                  </Badge>
                  <div className="absolute top-3 left-3 space-x-1">
                    {location.codes.map((code) => (
                      <Badge key={code} variant="outline" className="bg-white/90 text-black text-xs">
                        {code}
                      </Badge>
                    ))}
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold">{location.name}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {location.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {location.properties} Properties
                    </div>
                    <div className="text-xs">
                      Codes: {location.codes.join(', ')}
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Explore {location.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Locations */}
        <div className="bg-card p-8 rounded-lg border">
          <h3 className="text-2xl font-semibold mb-6 text-center">Coming Soon</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingLocations.map((location) => (
              <div key={location.name} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div>
                  <div className="font-medium">{location.name}</div>
                  <div className="text-sm text-muted-foreground">{location.status}</div>
                </div>
                <Button size="sm" variant="ghost">
                  Notify Me
                </Button>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <h4 className="font-semibold mb-2">Want to suggest a location?</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Help us build the nomad network by suggesting your dream destinations
            </p>
            <Button variant="outline">
              Suggest a Location
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}