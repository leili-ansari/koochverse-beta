import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { MapPin, Star, Wifi, Car, Users, Utensils, Waves, Dumbbell, Calendar, TrendingUp, Calculator, DollarSign, TrendingDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { PropertyCalendar } from "./PropertyCalendar";
import { useState } from "react";

interface PropertyDetailsProps {
  property: any;
  open: boolean;
  onClose: () => void;
}

const ownerProperties = [
  { id: "van1", title: "Luxury Van Experience", monthlyRental: 800 },
  { id: "cabin1", title: "Forest Retreat Cabin", monthlyRental: 1200 },
  { id: "glamping1", title: "Desert Glamping Experience", monthlyRental: 600 },
  { id: "villa1", title: "Modern Villa Estate", monthlyRental: 2500 },
  { id: "apartment1", title: "Sky High Living", monthlyRental: 1800 }
];

const getAmenityIcon = (amenity: string) => {
  const icons: Record<string, any> = {
    'WiFi': Wifi,
    'Parking': Car,
    'Co-working': Users,
    'Kitchen': Utensils,
    'Pool': Waves,
    'Gym': Dumbbell,
    'Nature': Calendar,
    'Adventure': TrendingUp
  };
  return icons[amenity] || Users;
};

export function PropertyDetails({ property, open, onClose }: PropertyDetailsProps) {
  const [selectedOwnedProperty, setSelectedOwnedProperty] = useState<string>("");
  const [selectedDates, setSelectedDates] = useState<{checkIn: Date, checkOut: Date} | null>(null);
  
  if (!property) return null;

  // Mock booked dates for demo (in real app, this would come from API)
  const getBookedDates = () => {
    const bookedDates: Date[] = [];
    const today = new Date();
    
    // Add some random booked periods
    for (let i = 15; i < 25; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      bookedDates.push(date);
    }
    
    for (let i = 45; i < 60; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      bookedDates.push(date);
    }
    
    return bookedDates;
  };

  const handleDateSelection = (checkIn: Date, checkOut: Date) => {
    setSelectedDates({ checkIn, checkOut });
  };

  const fullAmenities = [
    'WiFi', 'Parking', 'Co-working', 'Kitchen', 'Pool', 'Gym', 
    'Laundry', '24/7 Security', 'Cleaning Service', 'Storage'
  ];

  // Get rental price from property (extract number from string like "$800/month")
  const getMonthlyRental = (priceString: string) => {
    const match = priceString.match(/\$(\d+)/);
    return match ? parseInt(match[1]) : 0;
  };

  const currentPropertyRental = getMonthlyRental(property.price?.membership || "$0");
  const ownedProp = ownerProperties.find(p => p.id === selectedOwnedProperty);
  const netIncome = ownedProp ? ownedProp.monthlyRental - currentPropertyRental : null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{property.title}</DialogTitle>
          <DialogDescription>
            Detailed information about {property.title} - {property.type} in {property.location}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Image and Basic Info */}
          <div className="relative">
            <ImageWithFallback
              src={property.image}
              alt={property.title}
              className="w-full h-64 md:h-80 object-cover rounded-lg"
            />
            <Badge className="absolute top-4 left-4 bg-white/90 text-black">
              {property.type}
            </Badge>
            <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{property.rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            {property.location}
          </div>

          {/* Tabs for detailed information */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="amenities">Amenities</TabsTrigger>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
              <TabsTrigger value="pricing">Pricing</TabsTrigger>
              <TabsTrigger value="income">Income</TabsTrigger>
              <TabsTrigger value="calculator">Owner Calc</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">About this space</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Experience the perfect blend of comfort and adventure with our {property.type.toLowerCase()}. 
                  Designed specifically for digital nomads, this space offers everything you need to work 
                  productively while enjoying your travels. Located in {property.location}, you'll have 
                  easy access to local attractions, coworking communities, and essential services.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-muted/30 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Space Highlights</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Fully furnished and equipped</li>
                    <li>• High-speed internet (100+ Mbps)</li>
                    <li>• Dedicated workspace area</li>
                    <li>• All utilities included</li>
                  </ul>
                </div>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Perfect for</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Digital nomads & remote workers</li>
                    <li>• Freelancers & entrepreneurs</li>
                    <li>• Long-term travelers (1+ months)</li>
                    <li>• Location-independent professionals</li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="amenities" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {fullAmenities.map((amenity) => {
                  const IconComponent = getAmenityIcon(amenity);
                  return (
                    <div key={amenity} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <IconComponent className="w-5 h-5 text-primary" />
                      <span>{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="calendar" className="mt-6">
              <PropertyCalendar
                propertyTitle={property.title}
                onDateSelect={handleDateSelection}
                minStayMonths={1}
                bookedDates={getBookedDates()}
              />
              
              {selectedDates && (
                <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-semibold mb-2">Selected Dates</h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Check-in: </span>
                      <span className="font-medium">{selectedDates.checkIn.toLocaleDateString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Check-out: </span>
                      <span className="font-medium">{selectedDates.checkOut.toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="pricing" className="space-y-6 mt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg dark:from-blue-900/20 dark:to-blue-800/20">
                  <h3 className="text-xl font-semibold mb-2">Membership Access</h3>
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    {property.price.membership}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Access this property with your KoochVerse membership
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Minimum 1-month stays</li>
                    <li>• Book up to 3 months in advance</li>
                    <li>• All amenities included</li>
                    <li>• 24/7 support</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg dark:from-green-900/20 dark:to-green-800/20">
                  <h3 className="text-xl font-semibold mb-2">Property Ownership</h3>
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                    {property.price.ownership}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Own this property and earn rental income
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Use 3 months per year</li>
                    <li>• Earn rental income 9 months</li>
                    <li>• Access other properties at member rates</li>
                    <li>• Potential value appreciation</li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="income" className="space-y-6 mt-6">
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg dark:from-yellow-900/20 dark:to-orange-900/20">
                <h3 className="text-xl font-semibold mb-4">Income Generation Potential</h3>
                
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">$2,800</div>
                    <div className="text-sm text-muted-foreground">Monthly rental income</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">75%</div>
                    <div className="text-sm text-muted-foreground">Occupancy rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">15%</div>
                    <div className="text-sm text-muted-foreground">Annual ROI</div>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Gross monthly rental</span>
                    <span className="font-semibold">$2,800</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Platform fees (10%)</span>
                    <span className="text-red-600 dark:text-red-400">-$280</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Maintenance & utilities</span>
                    <span className="text-red-600 dark:text-red-400">-$200</span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold">
                    <span>Net monthly income</span>
                    <span className="text-green-600 dark:text-green-400">$2,320</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                * Income projections are estimates based on current market data and historical performance. 
                Actual results may vary based on market conditions, seasonality, and property management.
              </p>
            </TabsContent>

            <TabsContent value="calculator" className="space-y-6 mt-6">
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg dark:from-purple-900/20 dark:to-indigo-900/20">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <h3 className="text-xl font-semibold">Property Owner Income Calculator</h3>
                </div>
                
                <p className="text-muted-foreground mb-6">
                  See how much you can earn by staying here while your property generates rental income.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Select Your Property</label>
                    <Select value={selectedOwnedProperty} onValueChange={setSelectedOwnedProperty}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your property" />
                      </SelectTrigger>
                      <SelectContent>
                        {ownerProperties.map((prop) => (
                          <SelectItem key={prop.id} value={prop.id}>
                            <div className="flex flex-col">
                              <span className="font-medium">{prop.title}</span>
                              <span className="text-xs text-muted-foreground">
                                ${prop.monthlyRental}/month rental income
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {ownedProp && (
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-4">Income Calculation</h4>
                      
                      <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-center">
                        <div className="bg-green-50 p-3 rounded-lg dark:bg-green-900/20">
                          <div className="font-semibold text-green-600 dark:text-green-400">
                            +${ownedProp.monthlyRental}
                          </div>
                          <div className="text-muted-foreground text-xs">Your rental income</div>
                        </div>
                        <div className="flex items-center justify-center">
                          <span className="text-muted-foreground text-xl">−</span>
                        </div>
                        <div className="bg-red-50 p-3 rounded-lg dark:bg-red-900/20">
                          <div className="font-semibold text-red-600 dark:text-red-400">
                            ${currentPropertyRental}
                          </div>
                          <div className="text-muted-foreground text-xs">Stay cost here</div>
                        </div>
                      </div>

                      <div className="text-center border-t pt-4">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          {netIncome && netIncome >= 0 ? (
                            <TrendingUp className="w-6 h-6 text-green-500" />
                          ) : (
                            <TrendingDown className="w-6 h-6 text-red-500" />
                          )}
                          <span className={`text-3xl font-bold ${
                            netIncome && netIncome >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                          }`}>
                            {netIncome && netIncome >= 0 ? '+' : ''}${netIncome}
                          </span>
                          <span className="text-muted-foreground">/month</span>
                        </div>
                        
                        <Badge 
                          variant={netIncome && netIncome >= 0 ? "default" : "destructive"} 
                          className="mb-4"
                        >
                          {netIncome && netIncome >= 0 ? "Net Profit" : "Additional Cost"}
                        </Badge>

                        <p className="text-sm text-muted-foreground">
                          {netIncome && netIncome >= 0
                            ? `You'll earn ${netIncome} per month while staying at ${property.title}`
                            : `You'll pay an additional ${Math.abs(netIncome || 0)} per month to stay at ${property.title}`
                          }
                        </p>

                        <div className="mt-4 p-4 bg-blue-50 rounded-lg dark:bg-blue-900/20">
                          <div className="text-sm">
                            <div className="font-semibold text-blue-800 dark:text-blue-200 mb-1">
                              Annual Impact
                            </div>
                            <div className={`text-2xl font-bold ${
                              netIncome && netIncome >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'
                            }`}>
                              {netIncome && netIncome >= 0 ? '+' : ''}${(netIncome || 0) * 12}
                            </div>
                            <div className="text-xs text-blue-600 dark:text-blue-400">
                              Based on 12-month projection
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6">
            <Button 
              className="flex-1" 
              size="lg"
              disabled={!selectedDates}
            >
              {selectedDates ? 'Book Selected Dates' : 'Select Dates to Book'}
            </Button>
            <Button variant="outline" className="flex-1" size="lg">
              Inquire about Ownership
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}