import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Wifi, Car, Users, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PropertyCardProps {
  id: string;
  title: string;
  type: string;
  location: string;
  image: string;
  price: {
    ownership: string;
    membership: string;
  };
  rating: number;
  amenities: string[];
  onClick: () => void;
}

export function PropertyCard({ 
  id,
  title, 
  type, 
  location, 
  image, 
  price, 
  rating, 
  amenities,
  onClick 
}: PropertyCardProps) {
  return (
    <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1" onClick={onClick}>
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <Badge className="absolute top-3 left-3 bg-white/90 text-black">
            {type}
          </Badge>
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs">{rating}</span>
          </div>
        </div>
        
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              {location}
            </div>
            <Badge variant="outline" className="text-xs font-mono">
              ID: {id}
            </Badge>
          </div>
          
          <h3 className="mb-2">{title}</h3>
          
          <div className="flex flex-wrap gap-2 mb-3">
            {amenities.slice(0, 3).map((amenity) => (
              <div key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground">
                {amenity === 'WiFi' && <Wifi className="w-3 h-3" />}
                {amenity === 'Parking' && <Car className="w-3 h-3" />}
                {amenity === 'Co-working' && <Users className="w-3 h-3" />}
                {amenity}
              </div>
            ))}
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Ownership</span>
              <span className="font-semibold">{price.ownership}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Membership</span>
              <span className="font-semibold">{price.membership}</span>
            </div>
          </div>
          
          <Button className="w-full" variant="outline">
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}