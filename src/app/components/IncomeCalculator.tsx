import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";
import { Calculator, TrendingUp, TrendingDown, DollarSign, Calendar } from "lucide-react";

// Property pricing by country and type
const propertyPricing = {
  UAE: {
    'Two-Story Villa': 2500,
    'High-Rise Apartment': 1800,
    'Forest Cabin': 1200,
    'Fully Equipped Van': 800,
    'Glamping Tent': 600
  },
  Spain: {
    'Two-Story Villa': 2200,
    'High-Rise Apartment': 1600,
    'Forest Cabin': 1100,
    'Fully Equipped Van': 700,
    'Glamping Tent': 500
  }
};

const getCountryFromLocation = (location: string): 'UAE' | 'Spain' => {
  return location.includes('Spain') ? 'Spain' : 'UAE';
};

const getPropertyPrice = (type: string, location: string): number => {
  const country = getCountryFromLocation(location);
  return propertyPricing[country][type as keyof typeof propertyPricing['UAE']] || 0;
};

const properties = [
  // UAE Properties
  {
    id: "uae_van1",
    title: "Luxury Van Experience",
    type: "Fully Equipped Van",
    location: "Dubai, UAE",
    monthlyRental: getPropertyPrice("Fully Equipped Van", "Dubai, UAE")
  },
  {
    id: "uae_cabin1", 
    title: "Forest Retreat Cabin",
    type: "Forest Cabin",
    location: "Abu Dhabi, UAE",
    monthlyRental: getPropertyPrice("Forest Cabin", "Abu Dhabi, UAE")
  },
  {
    id: "uae_glamping1",
    title: "Desert Glamping Experience",
    type: "Glamping Tent",
    location: "Sharjah, UAE",
    monthlyRental: getPropertyPrice("Glamping Tent", "Sharjah, UAE")
  },
  {
    id: "uae_villa1",
    title: "Modern Villa Estate",
    type: "Two-Story Villa", 
    location: "Dubai, UAE",
    monthlyRental: getPropertyPrice("Two-Story Villa", "Dubai, UAE")
  },
  {
    id: "uae_apartment1",
    title: "Sky High Living",
    type: "High-Rise Apartment",
    location: "Dubai, UAE",
    monthlyRental: getPropertyPrice("High-Rise Apartment", "Dubai, UAE")
  },
  // Spain Properties
  {
    id: "spain_van1",
    title: "Barcelona Mobile Van",
    type: "Fully Equipped Van",
    location: "Barcelona, Spain",
    monthlyRental: getPropertyPrice("Fully Equipped Van", "Barcelona, Spain")
  },
  {
    id: "spain_cabin1", 
    title: "Madrid Forest Cabin",
    type: "Forest Cabin",
    location: "Madrid, Spain",
    monthlyRental: getPropertyPrice("Forest Cabin", "Madrid, Spain")
  },
  {
    id: "spain_glamping1",
    title: "Valencia Glamping",
    type: "Glamping Tent",
    location: "Valencia, Spain",
    monthlyRental: getPropertyPrice("Glamping Tent", "Valencia, Spain")
  },
  {
    id: "spain_villa1",
    title: "Barcelona Villa Estate",
    type: "Two-Story Villa", 
    location: "Barcelona, Spain",
    monthlyRental: getPropertyPrice("Two-Story Villa", "Barcelona, Spain")
  },
  {
    id: "spain_apartment1",
    title: "Valencia Beach Apartment",
    type: "High-Rise Apartment",
    location: "Valencia, Spain",
    monthlyRental: getPropertyPrice("High-Rise Apartment", "Valencia, Spain")
  }
];

export function IncomeCalculator() {
  const [ownedProperty, setOwnedProperty] = useState<string>("");
  const [targetProperty, setTargetProperty] = useState<string>("");
  const [stayDuration, setStayDuration] = useState<number>(3);

  const getProperty = (id: string) => properties.find(p => p.id === id);
  const ownedProp = getProperty(ownedProperty);
  const targetProp = getProperty(targetProperty);

  const calculateIncome = () => {
    if (!ownedProp || !targetProp) return null;
    const monthlyDifference = ownedProp.monthlyRental - targetProp.monthlyRental;
    return {
      monthlyDifference,
      totalDifference: monthlyDifference * stayDuration,
      rentalIncome: ownedProp.monthlyRental * stayDuration,
      stayExpense: targetProp.monthlyRental * stayDuration
    };
  };

  const calculation = calculateIncome();
  const isProfit = calculation && calculation.totalDifference > 0;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Income Calculator
            </h2>
            <p className="text-lg text-muted-foreground">
              Calculate your potential earnings as a property owner while staying at different locations
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Property Owner Income Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Your Property */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Your Property</label>
                  <Select value={ownedProperty} onValueChange={setOwnedProperty}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your property" />
                    </SelectTrigger>
                    <SelectContent>
                      {properties.map((property) => (
                        <SelectItem key={property.id} value={property.id}>
                          <div className="flex flex-col">
                            <span className="font-medium">{property.title}</span>
                            <span className="text-xs text-muted-foreground">
                              {property.type} • ${property.monthlyRental}/month
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {ownedProp && (
                    <div className="bg-green-50 p-3 rounded-lg dark:bg-green-900/20">
                      <div className="text-sm text-green-800 dark:text-green-200">
                        Monthly Rental Income: <span className="font-semibold">${ownedProp.monthlyRental}</span>
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-400">
                        {ownedProp.location} • {getCountryFromLocation(ownedProp.location)} pricing
                      </div>
                    </div>
                  )}
                </div>

                {/* Target Property */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Where you want to stay</label>
                  <Select value={targetProperty} onValueChange={setTargetProperty}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination property" />
                    </SelectTrigger>
                    <SelectContent>
                      {properties
                        .filter(p => p.id !== ownedProperty)
                        .map((property) => (
                        <SelectItem key={property.id} value={property.id}>
                          <div className="flex flex-col">
                            <span className="font-medium">{property.title}</span>
                            <span className="text-xs text-muted-foreground">
                              {property.type} • ${property.monthlyRental}/month
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {targetProp && (
                    <div className="bg-blue-50 p-3 rounded-lg dark:bg-blue-900/20">
                      <div className="text-sm text-blue-800 dark:text-blue-200">
                        Monthly Stay Cost: <span className="font-semibold">${targetProp.monthlyRental}</span>
                      </div>
                      <div className="text-xs text-blue-600 dark:text-blue-400">
                        {targetProp.location} • {getCountryFromLocation(targetProp.location)} pricing
                      </div>
                      {ownedProp && getCountryFromLocation(ownedProp.location) !== getCountryFromLocation(targetProp.location) && (
                        <div className="text-xs text-blue-500 mt-1">
                          💱 Cross-country pricing: {getCountryFromLocation(ownedProp.location)} → {getCountryFromLocation(targetProp.location)}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Stay Duration Selector */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <label className="text-sm font-medium">Stay Duration: {stayDuration} month{stayDuration !== 1 ? 's' : ''}</label>
                </div>
                <Slider
                  value={[stayDuration]}
                  onValueChange={(value) => setStayDuration(value[0])}
                  max={12}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1 month</span>
                  <span>6 months</span>
                  <span>12 months</span>
                </div>
              </div>

              {/* Calculation Result */}
              {calculation && ownedProp && targetProp && (
                <div className="border-t pt-6">
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg dark:from-purple-900/20 dark:to-pink-900/20">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-4">Financial Calculation</h3>
                      
                      <div className="grid grid-cols-4 gap-4 mb-6 text-sm">
                        <div className="text-center">
                          <div className="text-green-600 dark:text-green-400 font-semibold">
                            +${calculation.rentalIncome.toLocaleString()}
                          </div>
                          <div className="text-muted-foreground">Rental income</div>
                          <div className="text-xs text-green-600">{stayDuration} months</div>
                        </div>
                        <div className="text-center flex items-center justify-center">
                          <span className="text-muted-foreground">−</span>
                        </div>
                        <div className="text-center">
                          <div className="text-red-600 dark:text-red-400 font-semibold">
                            ${calculation.stayExpense.toLocaleString()}
                          </div>
                          <div className="text-muted-foreground">Stay cost</div>
                          <div className="text-xs text-red-600">{stayDuration} months</div>
                        </div>
                        <div className="text-center flex items-center justify-center">
                          <span className="text-muted-foreground">=</span>
                        </div>
                      </div>

                      <div className="border-t pt-4">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          {isProfit ? (
                            <TrendingUp className="w-6 h-6 text-green-500" />
                          ) : (
                            <TrendingDown className="w-6 h-6 text-red-500" />
                          )}
                          <span className="text-3xl font-bold">
                            {isProfit ? '+' : ''}${Math.abs(calculation.totalDifference).toLocaleString()}
                          </span>
                        </div>
                        
                        <div className="flex justify-center gap-4 mb-4">
                          <Badge variant={isProfit ? "default" : "destructive"}>
                            {isProfit ? "Net Profit" : "Additional Cost"}
                          </Badge>
                          <Badge variant="outline">
                            ${Math.abs(calculation.monthlyDifference).toLocaleString()}/month
                          </Badge>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4">
                          {isProfit 
                            ? `You'll earn ${calculation.totalDifference.toLocaleString()} total (${calculation.monthlyDifference.toLocaleString()}/month) while staying at ${targetProp.title} for ${stayDuration} month${stayDuration !== 1 ? 's' : ''}`
                            : `You'll pay an additional ${Math.abs(calculation.totalDifference).toLocaleString()} total (${Math.abs(calculation.monthlyDifference).toLocaleString()}/month) to stay at ${targetProp.title} for ${stayDuration} month${stayDuration !== 1 ? 's' : ''}`
                          }
                        </p>

                        {/* ROI Calculation */}
                        {calculation.rentalIncome > 0 && (
                          <div className="bg-muted/30 p-3 rounded-lg">
                            <div className="text-xs text-muted-foreground mb-1">Return on Investment</div>
                            <div className={`font-semibold ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
                              {Math.round((calculation.totalDifference / calculation.rentalIncome) * 100)}% 
                              {isProfit ? ' profit margin' : ' additional cost'}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {calculation && (
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Button className="flex-1">
                      Book {targetProp?.title}
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Save Calculation
                    </Button>
                  </div>
                  
                  {/* Quick comparison with other properties */}
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h4 className="font-semibold mb-3 text-sm">Quick Comparison (for {stayDuration} month{stayDuration !== 1 ? 's' : ''})</h4>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
                      {properties
                        .filter(p => p.id !== ownedProperty)
                        .map((prop) => {
                          const diff = (ownedProp!.monthlyRental - prop.monthlyRental) * stayDuration;
                          return (
                            <div key={prop.id} className={`p-2 rounded border ${prop.id === targetProperty ? 'bg-primary/10 border-primary' : ''}`}>
                              <div className="font-medium truncate">{prop.type}</div>
                              <div className={`font-semibold ${diff >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {diff >= 0 ? '+' : ''}${diff.toLocaleString()}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Example Scenarios with Regional Pricing */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <span className="font-semibold">High Profit Strategy</span>
                </div>
                <div className="text-sm space-y-2">
                  <div>Own: UAE Villa ($2,500/month)</div>
                  <div>Stay: Spain Glamping ($500/month)</div>
                  <div className="font-semibold text-green-600 dark:text-green-400">
                    Net Profit: +$2,000/month
                  </div>
                  <div className="text-xs text-muted-foreground">Cross-country arbitrage</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold">Regional Comparison</span>
                </div>
                <div className="text-sm space-y-2">
                  <div>UAE Apartment: $1,800/month</div>
                  <div>Spain Apartment: $1,600/month</div>
                  <div className="font-semibold text-blue-600 dark:text-blue-400">
                    Save: $200/month in Spain
                  </div>
                  <div className="text-xs text-muted-foreground">Regional pricing difference</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingDown className="w-5 h-5 text-red-500" />
                  <span className="font-semibold">Luxury Upgrade</span>
                </div>
                <div className="text-sm space-y-2">
                  <div>Own: Spain Van ($700/month)</div>
                  <div>Stay: UAE Villa ($2,500/month)</div>
                  <div className="font-semibold text-red-600 dark:text-red-400">
                    Additional Cost: $1,800/month
                  </div>
                  <div className="text-xs text-muted-foreground">Premium lifestyle upgrade</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}