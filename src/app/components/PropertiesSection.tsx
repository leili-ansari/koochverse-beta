import image_43c7e781b78644c02a8b46b34403b5b5916653d5 from 'figma:asset/43c7e781b78644c02a8b46b34403b5b5916653d5.png';
import image_a6bb86b5a9fa7190d1e560d2c9160091f9184667 from 'figma:asset/a6bb86b5a9fa7190d1e560d2c9160091f9184667.png';
import image_bafd69e36c6f8dc4c439a5d5c6d3f95af761c986 from 'figma:asset/bafd69e36c6f8dc4c439a5d5c6d3f95af761c986.png';
import { useState } from "react";
import { PropertyCard } from "./PropertyCard";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const properties = [
  {
    id: "UAE005",
    title: "Sky High Living",
    type: "High-Rise Apartment",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1570225206281-e24602dcd7a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBjaXR5JTIwdmlldyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTY5MDQ1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: {
      ownership: "$120,000", 
      membership: "$1,800/month"
    },
    rating: 4.8,
    amenities: ["WiFi", "Gym", "Co-working"]
  },
  {
    id: "UAE004",
    title: "Modern Villa Estate",
    type: "Two-Story Villa", 
    location: "Dubai, UAE",
    image: image_43c7e781b78644c02a8b46b34403b5b5916653d5,
    price: {
      ownership: "$180,000",
      membership: "$2,500/month"
    },
    rating: 5.0,
    amenities: ["WiFi", "Pool", "Co-working"]
  },
  {
    id: "UAE001",
    title: "Luxury Van Experience",
    type: "Fully Equipped Van",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1632052865337-c80888f69435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbm9tYWQlMjB2YW4lMjBsaWZlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NjkwMzY1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: {
      ownership: "$45,000",
      membership: "$800/month"
    },
    rating: 4.8,
    amenities: ["WiFi", "Parking", "Co-working"]
  },
  {
    id: "UAE002", 
    title: "Forest Retreat Cabin",
    type: "Forest Cabin",
    location: "Abu Dhabi, UAE",
    image: image_a6bb86b5a9fa7190d1e560d2c9160091f9184667,
    price: {
      ownership: "$65,000",
      membership: "$1,200/month"
    },
    rating: 4.9,
    amenities: ["WiFi", "Co-working", "Nature"]
  },
  {
    id: "UAE003",
    title: "Desert Glamping Experience",
    type: "Glamping Tent",
    location: "Sharjah, UAE", 
    image: image_bafd69e36c6f8dc4c439a5d5c6d3f95af761c986,
    price: {
      ownership: "$35,000",
      membership: "$600/month"
    },
    rating: 4.7,
    amenities: ["WiFi", "Adventure", "Unique"]
  }
];

interface PropertiesSectionProps {
  onPropertyClick: (property: any) => void;
}

export function PropertiesSection({ onPropertyClick }: PropertiesSectionProps) {
  const [viewAll, setViewAll] = useState(false);
  const displayProperties = viewAll ? properties : properties.slice(0, 3);

  return (
    <section id="properties" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Choose Your Nomad Style
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Five property styles optimized for both living and working. Each property has a unique ID 
            and includes premium workspace amenities, high-speed internet, and everything needed for productive remote work.
          </p>
        </div>

        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="apartment">Apartment</TabsTrigger>
            <TabsTrigger value="villa">Villa</TabsTrigger>
            <TabsTrigger value="van">Van</TabsTrigger>
            <TabsTrigger value="cabin">Cabin</TabsTrigger>
            <TabsTrigger value="glamping">Glamping</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  onClick={() => onPropertyClick(property)}
                />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="apartment" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProperties.filter(p => p.type === "High-Rise Apartment").map((property) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  onClick={() => onPropertyClick(property)}
                />
              ))}
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Modern city living with stunning skyline views, co-working spaces, and access to urban amenities.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="villa" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProperties.filter(p => p.type === "Two-Story Villa").map((property) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  onClick={() => onPropertyClick(property)}
                />
              ))}
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Spacious luxury villas with private pools, dedicated offices, and premium amenities for extended stays.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="van" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProperties.filter(p => p.type === "Fully Equipped Van").map((property) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  onClick={() => onPropertyClick(property)}
                />
              ))}
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Experience ultimate freedom with our fully equipped vans. Perfect for nomads who love to travel and work on the road.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="cabin" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProperties.filter(p => p.type === "Forest Cabin").map((property) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  onClick={() => onPropertyClick(property)}
                />
              ))}
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Disconnect from the city and reconnect with nature in our modern forest cabins with all work amenities.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="glamping" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProperties.filter(p => p.type === "Glamping Tent").map((property) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  onClick={() => onPropertyClick(property)}
                />
              ))}
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Unique desert experiences combining luxury camping with modern workspace facilities and stunning views.
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {!viewAll && (
          <div className="text-center">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => setViewAll(true)}
            >
              View All Properties
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}