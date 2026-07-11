import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { PropertyCalendar } from "./PropertyCalendar";
import { 
  Search, 
  MapPin, 
  Users, 
  Star, 
  Wifi,
  Car,
  Utensils,
  Filter,
  ArrowRight,
  DollarSign
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const properties = [
  {
    code: "UAE001",
    title: "Dubai Marina Van Experience",
    type: "Fully Equipped Van",
    location: "Dubai, UAE",
    city: "Dubai",
    country: "UAE",
    monthlyRate: 800,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1632052865337-c80888f69435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbm9tYWQlMjB2YW4lMjBsaWZlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NjkwMzY1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amenities: ["WiFi", "Kitchen", "Parking", "Workspace"],
    available: true,
    nextAvailable: "2024-04-01"
  },
  {
    code: "UAE002", 
    title: "Abu Dhabi Desert Cabin",
    type: "Forest Cabin",
    location: "Abu Dhabi, UAE",
    city: "Abu Dhabi", 
    country: "UAE",
    monthlyRate: 1200,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1745894118353-88e64617e064?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwZm9yZXN0JTIwY2FiaW4lMjB3b3Jrc3BhY2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTY5MDQ1MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amenities: ["WiFi", "Fireplace", "Nature", "Coworking"],
    available: true,
    nextAvailable: "2024-05-01"
  },
  {
    code: "UAE003",
    title: "Sharjah Glamping Retreat",
    type: "Glamping Tent",
    location: "Sharjah, UAE",
    city: "Sharjah",
    country: "UAE", 
    monthlyRate: 600,
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1640751385695-9e09f24127c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFtcGluZyUyMHRlbnQlMjB3b3Jrc3BhY2UlMjBkZXNlcnR8ZW58MXx8fHwxNzU2OTAzNjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amenities: ["WiFi", "Adventure", "Nature", "Unique"],
    available: false,
    nextAvailable: "2024-06-01"
  },
  {
    code: "ESP001",
    title: "Barcelona Beach Villa",
    type: "Two-Story Villa",
    location: "Barcelona, Spain", 
    city: "Barcelona",
    country: "Spain",
    monthlyRate: 2500,
    rating: 4.9,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1697823749617-dd706d799838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGhvbWUlMjBvZmZpY2UlMjBwb29sJTIwdmlld3xlbnwxfHx8fDE3NTY5MDQ1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amenities: ["WiFi", "Pool", "Garden", "Luxury"],
    available: true,
    nextAvailable: "2024-04-01"
  },
  {
    code: "ESP002",
    title: "Madrid Sky Apartment",
    type: "High-Rise Apartment",
    location: "Madrid, Spain",
    city: "Madrid",
    country: "Spain", 
    monthlyRate: 1800,
    rating: 4.8,
    reviews: 167,
    image: "https://images.unsplash.com/photo-1570225206281-e24602dcd7a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBjaXR5JTIwdmlldyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTY5MDQ1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amenities: ["WiFi", "City View", "Gym", "Modern"],
    available: true,
    nextAvailable: "2024-05-01"
  }
];

interface PropertyBookingProps {
  onBack: () => void;
  userType: 'owner' | 'member';
  ownedPropertyRental?: number;
}

interface BookingData {
  property: any;
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  duration: number;
  totalCost: number;
  netIncome?: number;
}

export function PropertyBooking({ onBack, userType, ownedPropertyRental }: PropertyBookingProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [showBookingFlow, setShowBookingFlow] = useState(false);
  const [checkInDate, setCheckInDate] = useState<Date | undefined>();
  const [checkOutDate, setCheckOutDate] = useState<Date | undefined>();

  const filteredProperties = properties.filter(property => {
    return (
      (!searchTerm || property.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
       property.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (!selectedCountry || property.country === selectedCountry) &&
      (!selectedCity || property.city === selectedCity) &&
      (!selectedType || property.type === selectedType) &&
      (!priceRange || (
        priceRange === "under-1000" ? property.monthlyRate < 1000 :
        priceRange === "1000-2000" ? property.monthlyRate >= 1000 && property.monthlyRate <= 2000 :
        priceRange === "over-2000" ? property.monthlyRate > 2000 : true
      ))
    );
  });

  const calculateBooking = (): BookingData | null => {
    if (!selectedProperty || !checkInDate || !checkOutDate) return null;
    
    const timeDiff = checkOutDate.getTime() - checkInDate.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    const months = Math.ceil(daysDiff / 30);
    const totalCost = selectedProperty.monthlyRate * months;
    
    let netIncome = undefined;
    if (userType === 'owner' && ownedPropertyRental) {
      const totalOwnedIncome = ownedPropertyRental * months;
      netIncome = totalOwnedIncome - totalCost;
    }

    return {
      property: selectedProperty,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      duration: months,
      totalCost,
      netIncome
    };
  };

  const bookingData = calculateBooking();

  const handleBookNow = (property: any) => {
    setSelectedProperty(property);
    setShowBookingFlow(true);
  };

  const handleConfirmBooking = () => {
    // Here you would normally process the booking
    alert("Booking confirmed! You'll receive a confirmation email shortly.");
    setShowBookingFlow(false);
    setSelectedProperty(null);
    onBack();
  };

  if (showBookingFlow && selectedProperty) {
    return (
      <div className="min-h-screen bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <button 
            onClick={() => setShowBookingFlow(false)}
            className="mb-6 text-muted-foreground hover:text-foreground"
          >
            ← Back to search results
          </button>

          <div className="max-w-6xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Book Your Stay</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid lg:grid-cols-3 gap-6">
                  <div>
                    <ImageWithFallback
                      src={selectedProperty.image}
                      alt={selectedProperty.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{selectedProperty.code}</Badge>
                      <Badge>{selectedProperty.type}</Badge>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{selectedProperty.title}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin className="w-4 h-4" />
                      {selectedProperty.location}
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{selectedProperty.rating}</span>
                      <span className="text-muted-foreground">({selectedProperty.reviews} reviews)</span>
                    </div>
                    <div className="text-2xl font-bold">${selectedProperty.monthlyRate}<span className="text-sm font-normal text-muted-foreground">/month</span></div>
                  </div>

                  <div className="lg:col-span-2">
                    <PropertyCalendar
                      propertyTitle={selectedProperty.title}
                      onDateSelect={(checkIn, checkOut) => {
                        setCheckInDate(checkIn);
                        setCheckOutDate(checkOut);
                      }}
                      minStayMonths={1}
                      bookedDates={[]} // In real app, this would come from API
                    />

                    {bookingData && (
                      <div className="mt-6 border-t pt-4 space-y-3">
                        <h4 className="font-semibold">Booking Summary</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Duration:</span>
                            <span>{bookingData.duration} month{bookingData.duration > 1 ? 's' : ''}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Monthly Rate:</span>
                            <span>${selectedProperty.monthlyRate}</span>
                          </div>
                          <div className="flex justify-between font-semibold border-t pt-2">
                            <span>Total Cost:</span>
                            <span>${bookingData.totalCost}</span>
                          </div>
                          
                          {userType === 'owner' && bookingData.netIncome !== undefined && (
                            <div className={`border-t pt-2 ${bookingData.netIncome >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                              <div className="flex justify-between font-semibold">
                                <span>Net Income:</span>
                                <span>{bookingData.netIncome >= 0 ? '+' : ''}${bookingData.netIncome}</span>
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                Based on your property's ${ownedPropertyRental}/month rental income
                              </div>
                            </div>
                          )}
                        </div>

                        <Button 
                          className="w-full" 
                          onClick={handleConfirmBooking}
                          disabled={!checkInDate || !checkOutDate}
                        >
                          Confirm Booking
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          ← Back to dashboard
        </button>

        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Find Your Next Stay</h1>
            <p className="text-muted-foreground">
              Minimum 1-month stays • Properties across UAE and Spain
            </p>
          </div>

          {/* Search and Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <Input
                      placeholder="Search properties, cities, or locations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="bg-input-background"
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowFilters(!showFilters)}
                    className="px-6"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </div>

                {showFilters && (
                  <div className="grid md:grid-cols-4 gap-4 pt-4 border-t">
                    <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                      <SelectTrigger>
                        <SelectValue placeholder="Country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Countries</SelectItem>
                        <SelectItem value="UAE">UAE</SelectItem>
                        <SelectItem value="Spain">Spain</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={selectedCity} onValueChange={setSelectedCity}>
                      <SelectTrigger>
                        <SelectValue placeholder="City" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Cities</SelectItem>
                        <SelectItem value="Dubai">Dubai</SelectItem>
                        <SelectItem value="Abu Dhabi">Abu Dhabi</SelectItem>
                        <SelectItem value="Sharjah">Sharjah</SelectItem>
                        <SelectItem value="Barcelona">Barcelona</SelectItem>
                        <SelectItem value="Madrid">Madrid</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={selectedType} onValueChange={setSelectedType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Property Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Types</SelectItem>
                        <SelectItem value="Fully Equipped Van">Van</SelectItem>
                        <SelectItem value="Forest Cabin">Cabin</SelectItem>
                        <SelectItem value="Glamping Tent">Glamping</SelectItem>
                        <SelectItem value="Two-Story Villa">Villa</SelectItem>
                        <SelectItem value="High-Rise Apartment">Apartment</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={priceRange} onValueChange={setPriceRange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Price Range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Any Price</SelectItem>
                        <SelectItem value="under-1000">Under $1,000</SelectItem>
                        <SelectItem value="1000-2000">$1,000 - $2,000</SelectItem>
                        <SelectItem value="over-2000">Over $2,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                {filteredProperties.length} Properties Available
              </h2>
              <div className="text-sm text-muted-foreground">
                Showing minimum 1-month stays
              </div>
            </div>

            {filteredProperties.map((property) => (
              <Card key={property.code} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-4 gap-6 items-center p-6">
                    <div className="relative">
                      <ImageWithFallback
                        src={property.image}
                        alt={property.title}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <Badge 
                        className="absolute top-2 left-2 bg-white/90 text-black"
                        variant="outline"
                      >
                        {property.code}
                      </Badge>
                      {!property.available && (
                        <Badge 
                          className="absolute top-2 right-2 bg-red-500"
                          variant="destructive"
                        >
                          Not Available
                        </Badge>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge>{property.type}</Badge>
                        {property.available && (
                          <Badge variant="secondary" className="text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200">
                            Available Now
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-semibold mb-1">{property.title}</h3>
                      <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
                        <MapPin className="w-3 h-3" />
                        {property.location}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{property.rating}</span>
                        <span className="text-muted-foreground">({property.reviews} reviews)</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-2xl font-bold">${property.monthlyRate}</div>
                      <div className="text-sm text-muted-foreground">per month</div>
                      {userType === 'owner' && ownedPropertyRental && (
                        <div className={`text-sm font-semibold ${
                          ownedPropertyRental - property.monthlyRate >= 0 
                            ? 'text-green-600 dark:text-green-400' 
                            : 'text-red-600 dark:text-red-400'
                        }`}>
                          Net: {ownedPropertyRental - property.monthlyRate >= 0 ? '+' : ''}${ownedPropertyRental - property.monthlyRate}/month
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Button 
                        className="w-full"
                        onClick={() => handleBookNow(property)}
                        disabled={!property.available}
                      >
                        {property.available ? 'Book Now' : 'View Details'}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                      {!property.available && (
                        <div className="text-xs text-muted-foreground text-center">
                          Next available: {new Date(property.nextAvailable).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}