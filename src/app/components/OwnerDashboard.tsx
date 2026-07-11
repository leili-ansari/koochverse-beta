import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Home, 
  TrendingUp, 
  Calendar, 
  MapPin, 
  DollarSign,
  Users,
  Star,
  ArrowRight
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface OwnerProperty {
  id: string;
  title: string;
  type: string;
  location: string;
  image: string;
  monthlyRental: number;
  occupancyRate: number;
  rating: number;
  totalEarnings: number;
  monthsOwned: number;
}

interface IncomeOpportunity {
  targetProperty: {
    id: string;
    title: string;
    type: string;
    location: string;
    image: string;
    monthlyRental: number;
  };
  netIncome: number;
  profitMargin: number;
}

const myProperty: OwnerProperty = {
  id: "my-cabin",
  title: "Forest Retreat Cabin",
  type: "Forest Cabin",
  location: "Abu Dhabi, UAE",
  image: "https://images.unsplash.com/photo-1745894118353-88e64617e064?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwZm9yZXN0JTIwY2FiaW4lMjB3b3Jrc3BhY2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTY5MDQ1MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  monthlyRental: 1200,
  occupancyRate: 85,
  rating: 4.9,
  totalEarnings: 18500,
  monthsOwned: 18
};

const incomeOpportunities: IncomeOpportunity[] = [
  {
    targetProperty: {
      id: "glamping1",
      title: "Desert Glamping Experience",
      type: "Glamping Tent",
      location: "Sharjah, UAE",
      image: "https://images.unsplash.com/photo-1640751385695-9e09f24127c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkZXNlcnQlMjBnbGFtcGluZyUyMHRlbnQlMjBvZmZpY2V8ZW58MXx8fHwxNzU2OTA0NTE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      monthlyRental: 600
    },
    netIncome: 600,
    profitMargin: 50
  },
  {
    targetProperty: {
      id: "van1",
      title: "Luxury Van Experience", 
      type: "Fully Equipped Van",
      location: "Dubai, UAE",
      image: "https://images.unsplash.com/photo-1632052865337-c80888f69435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbm9tYWQlMjB2YW4lMjBsaWZlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NjkwMzY1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      monthlyRental: 800
    },
    netIncome: 400,
    profitMargin: 33
  },
  {
    targetProperty: {
      id: "apartment1",
      title: "Sky High Living",
      type: "High-Rise Apartment", 
      location: "Dubai, UAE",
      image: "https://images.unsplash.com/photo-1570225206281-e24602dcd7a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBjaXR5JTIwdmlldyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTY5MDQ1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      monthlyRental: 1800
    },
    netIncome: -600,
    profitMargin: -33
  }
];

interface OwnerDashboardProps {
  onCalculateIncome: () => void;
}

export function OwnerDashboard({ onCalculateIncome }: OwnerDashboardProps) {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Property Owner Dashboard
            </h2>
            <p className="text-lg text-muted-foreground">
              Track your property performance and discover new income opportunities
            </p>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="opportunities">Income Opportunities</TabsTrigger>
              <TabsTrigger value="calculator">Calculator</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* My Property */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="w-5 h-5" />
                    Your Property
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="relative">
                      <ImageWithFallback
                        src={myProperty.image}
                        alt={myProperty.title}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <Badge className="absolute top-3 left-3 bg-white/90 text-black">
                        {myProperty.type}
                      </Badge>
                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">{myProperty.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold">{myProperty.title}</h3>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {myProperty.location}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-green-50 p-3 rounded-lg dark:bg-green-900/20">
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                            ${myProperty.monthlyRental}
                          </div>
                          <div className="text-sm text-muted-foreground">Monthly Rental</div>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-lg dark:bg-blue-900/20">
                          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            {myProperty.occupancyRate}%
                          </div>
                          <div className="text-sm text-muted-foreground">Occupancy Rate</div>
                        </div>
                      </div>

                      <div className="bg-purple-50 p-4 rounded-lg dark:bg-purple-900/20">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                          ${myProperty.totalEarnings.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Total Earnings ({myProperty.monthsOwned} months)
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="grid md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">15.2%</div>
                    <div className="text-sm text-muted-foreground">Annual ROI</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">3</div>
                    <div className="text-sm text-muted-foreground">Months Available</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">47</div>
                    <div className="text-sm text-muted-foreground">Total Guests</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{myProperty.rating}</div>
                    <div className="text-sm text-muted-foreground">Average Rating</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="opportunities" className="space-y-6">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold mb-2">Income Opportunities</h3>
                <p className="text-muted-foreground">
                  See how much you can earn or save by staying at different properties
                </p>
              </div>

              <div className="space-y-4">
                {incomeOpportunities.map((opportunity, index) => (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="grid md:grid-cols-3 gap-6 items-center">
                        <div className="flex items-center gap-4">
                          <ImageWithFallback
                            src={opportunity.targetProperty.image}
                            alt={opportunity.targetProperty.title}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div>
                            <h4 className="font-semibold">{opportunity.targetProperty.title}</h4>
                            <div className="text-sm text-muted-foreground">
                              {opportunity.targetProperty.type}
                            </div>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <MapPin className="w-3 h-3" />
                              {opportunity.targetProperty.location}
                            </div>
                          </div>
                        </div>

                        <div className="text-center">
                          <div className="text-sm text-muted-foreground mb-1">Monthly Calculation</div>
                          <div className="text-lg">
                            <span className="text-green-600 dark:text-green-400 font-semibold">
                              ${myProperty.monthlyRental}
                            </span>
                            <span className="mx-2 text-muted-foreground">−</span>
                            <span className="text-red-600 dark:text-red-400 font-semibold">
                              ${opportunity.targetProperty.monthlyRental}
                            </span>
                          </div>
                        </div>

                        <div className="text-center">
                          <div className={`text-2xl font-bold mb-1 ${
                            opportunity.netIncome >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                          }`}>
                            {opportunity.netIncome >= 0 ? '+' : ''}${opportunity.netIncome}
                          </div>
                          <Badge variant={opportunity.netIncome >= 0 ? "default" : "destructive"}>
                            {opportunity.netIncome >= 0 ? 'Profit' : 'Cost'}
                          </Badge>
                          <div className="text-sm text-muted-foreground mt-2">
                            {opportunity.profitMargin}% margin
                          </div>
                          <Button size="sm" className="mt-3" variant="outline">
                            Book Now
                            <ArrowRight className="w-3 h-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="calculator">
              <Card>
                <CardContent className="p-6 text-center">
                  <DollarSign className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Advanced Income Calculator</h3>
                  <p className="text-muted-foreground mb-6">
                    Calculate potential earnings for any property combination and plan your nomad journey
                  </p>
                  <Button onClick={onCalculateIncome} size="lg">
                    Open Income Calculator
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}