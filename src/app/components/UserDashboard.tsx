import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  User, 
  Home, 
  Calendar, 
  MapPin, 
  DollarSign, 
  TrendingUp,
  Clock,
  Key,
  Star,
  Users,
  Search,
  CalendarCheck,
  Calculator,
  TrendingDown,
  PiggyBank,
  CreditCard,
  Brain
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PropertyCalendar } from "./PropertyCalendar";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  userType: 'owner' | 'member';
  ownedProperty?: {
    code: string;
    title: string;
    type: string;
    location: string;
    monthlyRental: number;
  };
  membershipTier?: 'basic' | 'premium' | 'elite';
  currentResidence?: {
    propertyCode: string;
    title: string;
    location: string;
    checkIn: string;
    checkOut: string;
  };
}

interface UserDashboardProps {
  user: UserProfile;
  onLogout: () => void;
  onBookProperty: () => void;
  onManageProperty?: () => void;
  onShowCalculator?: () => void;
  onShowAIConsultation?: () => void;
}

const getAllYearBookings = (userType: string) => {
  if (userType === 'owner') {
    const barcelonaPrice = getPropertyPrice('High-Rise Apartment', 'Barcelona, Spain');
    const valenciaPrice = getPropertyPrice('High-Rise Apartment', 'Valencia, Spain');
    
    return [
      {
        propertyCode: "UAD001",
        title: "Desert Villa Estate (Own Property)",
        type: "Two-Story Villa",
        location: "Dubai, UAE",
        checkIn: "2024-01-01",
        checkOut: "2024-03-31",
        status: "completed",
        monthlyRate: 0, // Owner's personal stay - no cost
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGludGVyaW9yJTIwbW9kZXJufGVufDF8fHx8MTc1NjkwNDUxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        bookingType: "owner-residence"
      },
      {
        propertyCode: "ESP002",
        title: "Barcelona Modern Loft",
        type: "High-Rise Apartment",
        location: "Barcelona, Spain",
        checkIn: "2024-04-01",
        checkOut: "2024-06-30",
        status: "completed",
        monthlyRate: barcelonaPrice, // Spain apartment price
        image: "https://images.unsplash.com/photo-1570225206281-e24602dcd7a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBjaXR5JTIwdmlldyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTY5MDQ1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        bookingType: "membership-booking"
      },
      {
        propertyCode: "ESP005",
        title: "Valencia Beach Apartment",
        type: "High-Rise Apartment",
        location: "Valencia, Spain",
        checkIn: "2024-10-01",
        checkOut: "2024-12-31",
        status: "confirmed",
        monthlyRate: valenciaPrice, // Spain apartment price
        image: "https://images.unsplash.com/photo-1570225206281-e24602dcd7a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBjaXR5JTIwdmlldyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTY5MDQ1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        bookingType: "membership-booking"
      }
    ];
  } else {
    return [
      {
        propertyCode: "ESP002",
        title: "Barcelona Loft Apartment",
        type: "High-Rise Apartment",
        location: "Barcelona, Spain",
        checkIn: "2024-02-01",
        checkOut: "2024-04-30",
        status: "completed",
        monthlyRate: getPropertyPrice('High-Rise Apartment', 'Barcelona, Spain'),
        image: "https://images.unsplash.com/photo-1570225206281-e24602dcd7a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBjaXR5JTIwdmlldyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTY5MDQ1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        bookingType: "membership-booking"
      }
    ];
  }
};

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

const ownerStats = {
  totalEarnings: 24750,
  currentBookings: 2,
  occupancyRate: 82,
  averageRating: 4.8,
  monthsOwned: 14,
  timeshareOpportunities: 5
};

export function UserDashboard({ user, onLogout, onBookProperty, onManageProperty, onShowCalculator, onShowAIConsultation }: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showCalendar, setShowCalendar] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysRemaining = (checkOut: string) => {
    const today = new Date();
    const endDate = new Date(checkOut);
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getResidencyStatus = (checkOut: string) => {
    const daysRemaining = getDaysRemaining(checkOut);
    if (daysRemaining < 0) {
      return { status: 'completed', display: 'Completed', color: 'text-muted-foreground' };
    } else if (daysRemaining === 0) {
      return { status: 'ending', display: 'Ending Today', color: 'text-orange-500' };
    } else if (daysRemaining <= 7) {
      return { status: 'ending-soon', display: `${daysRemaining} Days`, color: 'text-orange-500' };
    } else {
      return { status: 'active', display: `${daysRemaining} Days`, color: 'text-primary' };
    }
  };

  const calculateOwnerFinancials = () => {
    if (user.userType !== 'owner' || !user.ownedProperty) return null;

    const yearlyBookings = getAllYearBookings(user.userType);
    
    // Sara's villa rental income (UAE price) - she rents it out 9 months
    const ownPropertyRental = getPropertyPrice(user.ownedProperty.type, user.ownedProperty.location);
    const rentalIncome = ownPropertyRental * 9; // 9 months rented out
    
    // Calculate expenses for stays in different countries with correct pricing
    const membershipBookings = yearlyBookings.filter(b => b.bookingType === 'membership-booking');
    const totalExpenses = membershipBookings.reduce((sum, booking) => {
      const months = Math.ceil((new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) / (1000 * 60 * 60 * 24 * 30));
      const correctPrice = getPropertyPrice(booking.type, booking.location);
      return sum + (correctPrice * months);
    }, 0);
    
    const netIncome = rentalIncome - totalExpenses;
    
    // Detailed breakdown for display
    const breakdown = {
      uaeVillaRental: ownPropertyRental,
      barcelonaCost: getPropertyPrice('High-Rise Apartment', 'Barcelona, Spain') * 3,
      valenciaCost: getPropertyPrice('High-Rise Apartment', 'Valencia, Spain') * 3
    };
    
    return {
      rentalIncome,
      totalExpenses,
      netIncome,
      ownPropertyRental,
      monthsRentedOut: 9,
      monthsUsedByOwner: 3,
      breakdown
    };
  };

  const getCurrentYearResidency = () => {
    const currentYear = new Date().getFullYear();
    
    // This would typically come from backend data
    // For demo purposes, showing a comprehensive year for Sarah with correct pricing
    if (user.userType === 'owner') {
      return [
        {
          propertyCode: "UAD001",
          title: "Desert Villa Estate (Own Property)",
          location: "Dubai, UAE",
          checkIn: "2024-01-01",
          checkOut: "2024-03-31",
          type: "owner-residence",
          cost: 0, // No cost for own property
          propertyType: "Two-Story Villa"
        },
        {
          propertyCode: "ESP002",
          title: "Barcelona Modern Loft",
          location: "Barcelona, Spain",
          checkIn: "2024-04-01",
          checkOut: "2024-06-30",
          type: "booking",
          cost: getPropertyPrice('High-Rise Apartment', 'Barcelona, Spain'),
          propertyType: "High-Rise Apartment"
        },
        {
          propertyCode: "ESP005",
          title: "Valencia Beach Apartment",
          location: "Valencia, Spain",
          checkIn: "2024-10-01",
          checkOut: "2024-12-31",
          type: "booking",
          cost: getPropertyPrice('High-Rise Apartment', 'Valencia, Spain'),
          propertyType: "High-Rise Apartment"
        }
      ];
    } else {
      return [
        {
          propertyCode: "ESP002",
          title: "Barcelona Loft Apartment",
          location: "Barcelona, Spain",
          checkIn: "2024-02-01",
          checkOut: "2024-04-30",
          type: "booking",
          cost: getPropertyPrice('High-Rise Apartment', 'Barcelona, Spain'),
          propertyType: "High-Rise Apartment"
        }
      ];
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        {/* User Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-lg">
                {user.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Welcome back, {user.name.split(' ')[0]}!</h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <span className="font-mono">Citizen Code: {user.id}</span>
                <Badge variant={user.userType === 'owner' ? 'default' : 'secondary'}>
                  {user.userType === 'owner' ? 'Property Owner' : 'Member'}
                </Badge>
                {user.membershipTier && (
                  <Badge variant="outline" className="capitalize">
                    {user.membershipTier} Tier
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout}>
            Logout
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className={user.userType === 'owner' ? "grid w-full grid-cols-5" : "grid w-full grid-cols-3"}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="explore">Explore</TabsTrigger>
            {user.userType === 'owner' && (
              <>
                <TabsTrigger value="finances">Finances</TabsTrigger>
                <TabsTrigger value="property">My Property</TabsTrigger>
              </>
            )}
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Current Residence */}
            {user.currentResidence && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="w-5 h-5" />
                    Current Residence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-3 mb-4">
                        <Badge className="bg-primary/10 text-primary">
                          {user.currentResidence.propertyCode}
                        </Badge>
                        <h3 className="text-lg font-semibold">{user.currentResidence.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <MapPin className="w-4 h-4" />
                        {user.currentResidence.location}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-muted-foreground">Check-in</div>
                          <div className="font-medium">{formatDate(user.currentResidence.checkIn)}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Check-out</div>
                          <div className="font-medium">{formatDate(user.currentResidence.checkOut)}</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      {(() => {
                        const residencyStatus = getResidencyStatus(user.currentResidence.checkOut);
                        return (
                          <>
                            <div className={`text-3xl font-bold mb-1 ${residencyStatus.color}`}>
                              {residencyStatus.status === 'completed' ? 'Finished' : residencyStatus.display}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {residencyStatus.status === 'completed' ? 'Residency ended' : 'Days remaining'}
                            </div>
                            {residencyStatus.status !== 'completed' && (
                              <Button size="sm" variant="outline" className="mt-3">
                                Extend Stay
                              </Button>
                            )}
                            {residencyStatus.status === 'completed' && (
                              <Button size="sm" variant="default" className="mt-3">
                                Book New Stay
                              </Button>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Annual Residency Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  2024 Residency Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getCurrentYearResidency().map((period, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Badge variant="outline">{period.propertyCode}</Badge>
                        <div>
                          <div className="font-semibold">{period.title}</div>
                          <div className="text-sm text-muted-foreground">{period.location}</div>
                          <div className="text-sm text-muted-foreground">
                            {formatDate(period.checkIn)} - {formatDate(period.checkOut)}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {(() => {
                          const status = getResidencyStatus(period.checkOut);
                          return (
                            <Badge variant={status.status === 'completed' ? 'secondary' : 'default'}>
                              {status.status === 'completed' ? 'Completed' : 'Active'}
                            </Badge>
                          );
                        })()}
                        <div className="text-sm text-muted-foreground mt-1">
                          {period.type === 'owner-residence' ? 'Owner Period' : 'Booking'}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Remaining year availability */}
                  <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">Remaining 2024</div>
                        <div className="text-sm text-muted-foreground">
                          July - September available
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">3 months</div>
                        <div className="text-sm text-muted-foreground">Available</div>
                      </div>
                    </div>
                    <Button size="sm" className="mt-3 w-full" onClick={onBookProperty}>
                      Book Next Stay
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Financial Overview for Owners */}
            {user.userType === 'owner' && (() => {
              const financials = calculateOwnerFinancials();
              if (!financials) return null;
              
              return (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PiggyBank className="w-5 h-5" />
                      2024 Financial Overview
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Your property income vs. travel expenses breakdown
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Main Financial Summary */}
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg text-center">
                          <div className="flex items-center justify-center gap-2 mb-2">
                            <TrendingUp className="w-5 h-5 text-green-600" />
                            <span className="font-semibold text-green-800 dark:text-green-200">Rental Income</span>
                          </div>
                          <div className="text-2xl font-bold text-green-600">${financials.rentalIncome.toLocaleString()}</div>
                          <div className="text-sm text-green-600 dark:text-green-400">
                            {financials.monthsRentedOut} months × ${financials.ownPropertyRental}/month
                          </div>
                        </div>
                        
                        <div className="bg-red-50 dark:bg-red-950 p-4 rounded-lg text-center">
                          <div className="flex items-center justify-center gap-2 mb-2">
                            <CreditCard className="w-5 h-5 text-red-600" />
                            <span className="font-semibold text-red-800 dark:text-red-200">Travel Expenses</span>
                          </div>
                          <div className="text-2xl font-bold text-red-600">${financials.totalExpenses.toLocaleString()}</div>
                          <div className="text-sm text-red-600 dark:text-red-400">
                            Membership stays cost
                          </div>
                        </div>
                        
                        <div className={`p-4 rounded-lg text-center ${financials.netIncome >= 0 ? 'bg-blue-50 dark:bg-blue-950' : 'bg-orange-50 dark:bg-orange-950'}`}>
                          <div className="flex items-center justify-center gap-2 mb-2">
                            {financials.netIncome >= 0 ? (
                              <DollarSign className="w-5 h-5 text-blue-600" />
                            ) : (
                              <TrendingDown className="w-5 h-5 text-orange-600" />
                            )}
                            <span className={`font-semibold ${financials.netIncome >= 0 ? 'text-blue-800 dark:text-blue-200' : 'text-orange-800 dark:text-orange-200'}`}>
                              Net Result
                            </span>
                          </div>
                          <div className={`text-2xl font-bold ${financials.netIncome >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                            {financials.netIncome >= 0 ? '+' : ''}${financials.netIncome.toLocaleString()}
                          </div>
                          <div className={`text-sm ${financials.netIncome >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'}`}>
                            {financials.netIncome >= 0 ? 'Profit' : 'Additional cost'}
                          </div>
                        </div>
                      </div>
                      
                      {/* Detailed Breakdown */}
                      <div className="border-t pt-4">
                        <h4 className="font-semibold mb-3">Detailed Breakdown</h4>
                        <div className="space-y-3 text-sm">
                          <div className="font-medium text-blue-600 mb-2">Villa Rental Income (UAE):</div>
                          <div className="flex justify-between items-center ml-4">
                            <span>9 months rental @ ${financials.ownPropertyRental}/month:</span>
                            <span className="font-semibold text-green-600">+${financials.rentalIncome.toLocaleString()}</span>
                          </div>
                          
                          <div className="border-t pt-3">
                            <div className="font-medium text-red-600 mb-2">Travel Expenses:</div>
                            <div className="flex justify-between items-center ml-4">
                              <span>Barcelona apartment (Spain) - 3 months @ ${financials.breakdown.barcelonaCost / 3}/month:</span>
                              <span className="font-semibold text-red-600">-${financials.breakdown.barcelonaCost.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center ml-4">
                              <span>Valencia apartment (Spain) - 3 months @ ${financials.breakdown.valenciaCost / 3}/month:</span>
                              <span className="font-semibold text-red-600">-${financials.breakdown.valenciaCost.toLocaleString()}</span>
                            </div>
                          </div>
                          
                          <div className="border-t pt-3">
                            <div className="font-medium text-gray-600 mb-2">Personal Use:</div>
                            <div className="flex justify-between items-center ml-4">
                              <span>Own villa (Dubai) - 3 months personal stay:</span>
                              <span className="font-semibold text-gray-600">$0 (Free)</span>
                            </div>
                          </div>
                          
                          <div className="border-t pt-2 font-semibold">
                            <div className="flex justify-between items-center">
                              <span>Net Annual Result:</span>
                              <span className={financials.netIncome >= 0 ? 'text-green-600' : 'text-red-600'}>
                                {financials.netIncome >= 0 ? '+' : ''}${financials.netIncome.toLocaleString()}
                              </span>
                            </div>
                            <div className="text-xs text-muted-foreground text-right">
                              (${Math.round(financials.netIncome/12).toLocaleString()}/month average)
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Button onClick={onShowCalculator} className="flex-1">
                          <Calculator className="w-4 h-4 mr-2" />
                          Calculate New Scenarios
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Optimize Earnings
                        </Button>
                      </div>
                      
                      {/* Tips for Optimization */}
                      <div className="bg-muted/30 p-4 rounded-lg">
                        <h5 className="font-semibold mb-2">💡 Financial Tips</h5>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                          <li>• Your villa generates strong rental income of $2,500/month</li>
                          <li>• Consider staying in lower-cost properties to maximize profit</li>
                          <li>• Book premium stays during off-peak rental periods</li>
                          <li>• You're earning ${Math.round(financials.netIncome/12).toLocaleString()}/month net after all expenses</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })()}

            {/* Quick Stats */}
            {user.userType === 'owner' ? (
              <div className="grid md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">${ownerStats.totalEarnings.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Total Earnings</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{ownerStats.occupancyRate}%</div>
                    <div className="text-sm text-muted-foreground">Occupancy Rate</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{ownerStats.averageRating}</div>
                    <div className="text-sm text-muted-foreground">Average Rating</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{ownerStats.timeshareOpportunities}</div>
                    <div className="text-sm text-muted-foreground">Timeshare Opportunities</div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">6</div>
                    <div className="text-sm text-muted-foreground">Properties Visited</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <MapPin className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">4</div>
                    <div className="text-sm text-muted-foreground">Cities Explored</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">18</div>
                    <div className="text-sm text-muted-foreground">Months as Member</div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">My 2024 Residency & Bookings</h2>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowCalendar(!showCalendar)}>
                  <CalendarCheck className="w-4 h-4 mr-2" />
                  {showCalendar ? 'Hide Calendar' : 'Show Calendar'}
                </Button>
                <Button onClick={onBookProperty}>
                  <Search className="w-4 h-4 mr-2" />
                  Book New Stay
                </Button>
              </div>
            </div>

            {/* Calendar View */}
            {showCalendar && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Available Periods Calendar
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Plan your next stays. Available periods: July - September 2024
                  </p>
                </CardHeader>
                <CardContent>
                  <PropertyCalendar
                    propertyTitle="Available Properties"
                    onDateSelect={(checkIn, checkOut) => {
                      alert(`Selected dates: ${checkIn.toLocaleDateString()} to ${checkOut.toLocaleDateString()}`);
                    }}
                    minStayMonths={1}
                    bookedDates={[
                      // Block out Sara's already booked periods
                      ...Array.from({length: 90}, (_, i) => {
                        const date = new Date(2024, 0, 1);
                        date.setDate(date.getDate() + i);
                        return date;
                      }), // Jan-Mar (her property)
                      ...Array.from({length: 91}, (_, i) => {
                        const date = new Date(2024, 3, 1);
                        date.setDate(date.getDate() + i);
                        return date;
                      }), // Apr-Jun (Barcelona)
                      ...Array.from({length: 92}, (_, i) => {
                        const date = new Date(2024, 9, 1);
                        date.setDate(date.getDate() + i);
                        return date;
                      }) // Oct-Dec (Valencia)
                    ]}
                  />
                </CardContent>
              </Card>
            )}

            {/* All Year Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Complete 2024 Residency History</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Your full year overview including completed, current, and upcoming stays
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getAllYearBookings(user.userType).map((booking, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="grid md:grid-cols-4 gap-6 items-center">
                        <div className="flex items-center gap-4">
                          <ImageWithFallback
                            src={booking.image}
                            alt={booking.title}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div>
                            <Badge variant="outline" className="mb-2">
                              {booking.propertyCode}
                            </Badge>
                            <h3 className="font-semibold">{booking.title}</h3>
                            <div className="text-sm text-muted-foreground">{booking.type}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {booking.location}
                        </div>

                        <div className="text-center">
                          <div className="font-semibold">
                            {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {Math.round((new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) / (1000 * 60 * 60 * 24 * 30))} months
                          </div>
                          {booking.monthlyRate > 0 ? (
                            <div className="text-lg font-bold mt-1">${booking.monthlyRate}/month</div>
                          ) : (
                            <div className="text-sm text-green-600 mt-1">Owner's Personal Stay</div>
                          )}
                        </div>

                        <div className="text-center">
                          {(() => {
                            const status = getResidencyStatus(booking.checkOut);
                            return (
                              <>
                                <Badge 
                                  variant={
                                    booking.status === 'completed' ? 'secondary' : 
                                    booking.status === 'confirmed' ? 'default' : 'outline'
                                  }
                                  className="mb-3"
                                >
                                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                </Badge>
                                <div className="text-xs text-muted-foreground mb-2">
                                  {booking.bookingType === 'owner-residence' ? 'Owner Period' : 'Membership Booking'}
                                </div>
                                <div className="space-x-2">
                                  <Button size="sm" variant="outline">
                                    View Details
                                  </Button>
                                  {booking.status === 'confirmed' && status.status !== 'completed' && (
                                    <Button size="sm" variant="destructive">
                                      Modify
                                    </Button>
                                  )}
                                </div>
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Available Periods Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Remaining 2024 Availability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-green-50 dark:bg-green-950">
                      <div>
                        <div className="font-semibold text-green-800 dark:text-green-200">July - September 2024</div>
                        <div className="text-sm text-green-600 dark:text-green-400">3 months available</div>
                        <div className="text-xs text-muted-foreground">Perfect for summer destinations</div>
                      </div>
                      <Button size="sm" onClick={onBookProperty}>
                        Book Now
                      </Button>
                    </div>
                    
                    <div className="p-4 border rounded-lg bg-muted/30">
                      <div className="font-semibold mb-2">2024 Usage Summary</div>
                      <div className="text-sm space-y-1">
                        <div className="flex justify-between">
                          <span>Personal residence (as owner):</span>
                          <span>3 months</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Membership bookings:</span>
                          <span>6 months</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Available to book:</span>
                          <span className="text-green-600">3 months</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="font-semibold mb-3">Why not use the full year?</div>
                    <div className="text-sm text-muted-foreground space-y-2">
                      <p>Many nomads prefer to:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Keep flexibility for spontaneous travel</li>
                        <li>Visit family and friends</li>
                        <li>Explore non-KoochVerse destinations</li>
                        <li>Take breaks in their home country</li>
                        <li>Use the time for business travel</li>
                      </ul>
                      <p className="mt-3 font-medium">You can always book additional stays when you're ready!</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="explore" className="space-y-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-semibold mb-2">Explore Properties</h2>
              <p className="text-muted-foreground mb-6">
                Find your next destination across UAE and Spain
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={onBookProperty} size="lg" className="px-8">
                  <Search className="w-5 h-5 mr-2" />
                  Start Exploring
                </Button>
                {onShowAIConsultation && (
                  <Button onClick={onShowAIConsultation} size="lg" variant="outline" className="px-8">
                    <Brain className="w-5 h-5 mr-2" />
                    AI Consultation
                  </Button>
                )}
              </div>
            </div>

            {/* Quick Access Cards */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="p-6 hover:border-primary transition-colors cursor-pointer" onClick={onBookProperty}>
                <Search className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="text-center mb-2">Browse Properties</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Explore all available properties across UAE and Spain
                </p>
              </Card>

              {onShowAIConsultation && (
                <Card className="p-6 hover:border-primary transition-colors cursor-pointer" onClick={onShowAIConsultation}>
                  <Brain className="w-10 h-10 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-center mb-2">AI Recommendations</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    Get personalized property suggestions based on your lifestyle
                  </p>
                </Card>
              )}

              {onShowCalculator && (
                <Card className="p-6 hover:border-primary transition-colors cursor-pointer" onClick={onShowCalculator}>
                  <Calculator className="w-10 h-10 text-green-500 mx-auto mb-4" />
                  <h3 className="text-center mb-2">Income Calculator</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    Calculate potential earnings from property ownership
                  </p>
                </Card>
              )}
            </div>
          </TabsContent>

          {user.userType === 'owner' && (
            <TabsContent value="finances" className="space-y-6">
              {(() => {
                const financials = calculateOwnerFinancials();
                if (!financials) return null;
                
                return (
                  <>
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold">Financial Management</h2>
                      <Button onClick={onShowCalculator}>
                        <Calculator className="w-4 h-4 mr-2" />
                        Income Calculator
                      </Button>
                    </div>

                    {/* Annual Financial Summary */}
                    <Card>
                      <CardHeader>
                        <CardTitle>2024 Annual Performance</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Complete financial breakdown of your property ownership
                        </p>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-4 gap-4 mb-6">
                          <div className="text-center p-4 border rounded-lg">
                            <div className="text-2xl font-bold text-green-600">${financials.rentalIncome.toLocaleString()}</div>
                            <div className="text-sm text-muted-foreground">Total Rental Income</div>
                            <div className="text-xs text-green-600 mt-1">9 months rented</div>
                          </div>
                          <div className="text-center p-4 border rounded-lg">
                            <div className="text-2xl font-bold text-red-600">${financials.totalExpenses.toLocaleString()}</div>
                            <div className="text-sm text-muted-foreground">Travel Expenses</div>
                            <div className="text-xs text-red-600 mt-1">6 months travel</div>
                          </div>
                          <div className="text-center p-4 border rounded-lg">
                            <div className={`text-2xl font-bold ${financials.netIncome >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                              {financials.netIncome >= 0 ? '+' : ''}${financials.netIncome.toLocaleString()}
                            </div>
                            <div className="text-sm text-muted-foreground">Net Profit</div>
                            <div className={`text-xs mt-1 ${financials.netIncome >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                              ${Math.round(financials.netIncome/12).toLocaleString()}/month
                            </div>
                          </div>
                          <div className="text-center p-4 border rounded-lg">
                            <div className="text-2xl font-bold text-purple-600">
                              {Math.round((financials.netIncome / financials.rentalIncome) * 100)}%
                            </div>
                            <div className="text-sm text-muted-foreground">Profit Margin</div>
                            <div className="text-xs text-purple-600 mt-1">ROI after expenses</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Monthly Cash Flow */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Monthly Cash Flow Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {[
                            { month: 'Jan-Mar 2024', type: 'Personal Stay', income: financials.ownPropertyRental * 3, expense: 0, note: 'Living in your own property (Dubai)' },
                            { month: 'Apr-Jun 2024', type: 'Travel + Rental', income: financials.ownPropertyRental * 3, expense: financials.breakdown.barcelonaCost, note: 'Barcelona stay while property rented' },
                            { month: 'Jul-Sep 2024', type: 'Available', income: financials.ownPropertyRental * 3, expense: 0, note: 'Property can be rented, you can book anywhere' },
                            { month: 'Oct-Dec 2024', type: 'Travel + Rental', income: financials.ownPropertyRental * 3, expense: financials.breakdown.valenciaCost, note: 'Valencia stay while property rented' }
                          ].map((period, index) => (
                            <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="flex-1">
                                <div className="font-semibold">{period.month}</div>
                                <div className="text-sm text-muted-foreground">{period.note}</div>
                              </div>
                              <div className="flex items-center gap-6 text-sm">
                                <div className="text-center">
                                  <div className="text-green-600 font-semibold">+${period.income.toLocaleString()}</div>
                                  <div className="text-xs text-muted-foreground">Rental Income</div>
                                </div>
                                {period.expense > 0 && (
                                  <div className="text-center">
                                    <div className="text-red-600 font-semibold">-${period.expense.toLocaleString()}</div>
                                    <div className="text-xs text-muted-foreground">Stay Cost</div>
                                  </div>
                                )}
                                <div className="text-center">
                                  <div className={`font-bold ${(period.income - period.expense) >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                    {(period.income - period.expense) >= 0 ? '+' : ''}${(period.income - period.expense).toLocaleString()}
                                  </div>
                                  <div className="text-xs text-muted-foreground">Net</div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Optimization Suggestions */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="w-5 h-5" />
                          Optimization Opportunities
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-3 text-green-600">Maximize Profit Strategies</h4>
                            <ul className="space-y-2 text-sm">
                              <li className="flex items-start gap-2">
                                <span className="text-green-600">•</span>
                                <span>Stay in Spain van ($700/month) = +$1,800 profit vs current Spain apartments</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-green-600">•</span>
                                <span>Book Spain glamping ($500/month) = +$2,000 profit vs UAE villa price</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-green-600">•</span>
                                <span>Cross-country arbitrage: Rent UAE villa, stay in Spain properties</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-green-600">•</span>
                                <span>Regional pricing advantage: Spain properties are 10-15% cheaper</span>
                              </li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-3 text-blue-600">Current Performance</h4>
                            <ul className="space-y-2 text-sm">
                              <li className="flex items-start gap-2">
                                <span className="text-blue-600">•</span>
                                <span>Property utilization: 75% (9/12 months rented)</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-blue-600">•</span>
                                <span>Average stay cost: $1,500/month (premium properties)</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-blue-600">•</span>
                                <span>Net earning: ${Math.round(financials.netIncome/12).toLocaleString()}/month passive income</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                        
                        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 rounded-lg">
                          <h5 className="font-semibold mb-2">🎯 Pro Tip</h5>
                          <p className="text-sm">
                            Your villa is a premium asset! By strategically choosing stays in different property tiers, 
                            you can either maximize profits (budget stays) or upgrade your lifestyle (luxury stays) 
                            while still earning passive income.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                );
              })()}
            </TabsContent>
          )}

          {user.userType === 'owner' && (
            <TabsContent value="property" className="space-y-6">
              {user.ownedProperty && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Key className="w-5 h-5" />
                      Your Property
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            {user.ownedProperty.code}
                          </Badge>
                          <h3 className="text-lg font-semibold">{user.ownedProperty.title}</h3>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Home className="w-4 h-4" />
                            {user.ownedProperty.type}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {user.ownedProperty.location}
                          </div>
                          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                            <DollarSign className="w-4 h-4" />
                            ${user.ownedProperty.monthlyRental}/month rental income
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Button className="w-full" onClick={onManageProperty}>
                          Manage Property
                        </Button>
                        <Button variant="outline" className="w-full">
                          View Rental Calendar
                        </Button>
                        <Button variant="outline" className="w-full">
                          Set Timeshare Schedule
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}