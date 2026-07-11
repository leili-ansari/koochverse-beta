import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { Calendar, DollarSign, Home, Users, TrendingUp, Settings, CheckCircle, XCircle, Clock, Mail, Phone, MapPin as MapPinIcon } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";

interface PropertyManagementProps {
  onBack: () => void;
  ownedProperty?: {
    code: string;
    title: string;
    type: string;
    location: string;
    monthlyRental: number;
  };
}

export function PropertyManagement({ onBack, ownedProperty }: PropertyManagementProps) {
  const [activeTab, setActiveTab] = useState("requests");
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [showRequestDialog, setShowRequestDialog] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  // Mock data for booking requests (pending approval)
  const bookingRequests = [
    {
      id: "REQ001",
      guestName: "David Martinez",
      guestEmail: "david.martinez@email.com",
      guestPhone: "+34 612 345 678",
      membershipTier: "premium",
      checkIn: "2026-05-01",
      checkOut: "2026-07-01",
      duration: 2, // months
      totalPrice: 5000,
      requestDate: "2025-10-20",
      status: "pending",
      guestProfile: {
        memberSince: "2024-01-15",
        propertiesVisited: 5,
        averageRating: 4.9,
        verified: true
      },
      message: "Hello! I'm a digital nomad working remotely as a software engineer. I'm looking for a quiet place to work and would love to stay in your property. I'm very respectful and have excellent reviews from previous hosts."
    },
    {
      id: "REQ002",
      guestName: "Lisa Anderson",
      guestEmail: "lisa.anderson@email.com",
      guestPhone: "+971 50 123 4567",
      membershipTier: "elite",
      checkIn: "2026-08-01",
      checkOut: "2026-11-01",
      duration: 3,
      totalPrice: 7500,
      requestDate: "2025-10-21",
      status: "pending",
      guestProfile: {
        memberSince: "2023-06-10",
        propertiesVisited: 12,
        averageRating: 5.0,
        verified: true
      },
      message: "I'm a freelance designer interested in staying for 3 months. I've been a KoochVerse member for over a year and have always maintained properties in excellent condition."
    },
    {
      id: "REQ003",
      guestName: "James Wilson",
      guestEmail: "james.wilson@email.com",
      guestPhone: "+1 415 555 0123",
      membershipTier: "basic",
      checkIn: "2026-04-15",
      checkOut: "2026-05-15",
      duration: 1,
      totalPrice: 2500,
      requestDate: "2025-10-22",
      status: "pending",
      guestProfile: {
        memberSince: "2025-09-01",
        propertiesVisited: 1,
        averageRating: 4.5,
        verified: true
      },
      message: "First time booking in UAE! Very excited to experience Dubai while working remotely."
    }
  ];

  // Mock data for confirmed bookings
  const upcomingBookings = [
    {
      id: "BK001",
      guestName: "Sarah Johnson",
      guestEmail: "sarah.j@email.com",
      checkIn: "2025-11-15",
      checkOut: "2025-12-15",
      totalPrice: 3200,
      status: "confirmed",
      confirmedDate: "2025-10-15"
    },
    {
      id: "BK002",
      guestName: "Michael Chen",
      guestEmail: "m.chen@email.com",
      checkIn: "2025-12-20",
      checkOut: "2026-02-20",
      totalPrice: 6400,
      status: "confirmed",
      confirmedDate: "2025-10-18"
    }
  ];

  const revenueData = [
    { month: "Jan", revenue: 3200, bookings: 1 },
    { month: "Feb", revenue: 3200, bookings: 1 },
    { month: "Mar", revenue: 6400, bookings: 2 },
    { month: "Apr", revenue: 3200, bookings: 1 },
    { month: "May", revenue: 0, bookings: 0 },
    { month: "Jun", revenue: 3200, bookings: 1 }
  ];

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  const totalBookings = revenueData.reduce((sum, item) => sum + item.bookings, 0);

  const handleApproveRequest = (request: any) => {
    toast.success(`Booking request from ${request.guestName} has been approved!`);
    setShowRequestDialog(false);
    setSelectedRequest(null);
  };

  const handleRejectRequest = (request: any) => {
    if (!rejectionReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    toast.success(`Booking request from ${request.guestName} has been declined.`);
    setShowRequestDialog(false);
    setSelectedRequest(null);
    setRejectionReason("");
  };

  const openRequestDetails = (request: any) => {
    setSelectedRequest(request);
    setShowRequestDialog(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="text-muted-foreground hover:text-foreground">
              ← Back to Dashboard
            </button>
            <h1 className="text-lg">Property Management</h1>
            <Badge variant="destructive" className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {bookingRequests.length} Pending
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Property Header */}
        {ownedProperty && (
          <Card className="p-6 mb-8">
            <div className="flex gap-6">
              <div className="w-64 h-48 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop"
                  alt={ownedProperty.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="mb-2">{ownedProperty.title}</h2>
                    <p className="text-muted-foreground">{ownedProperty.location}</p>
                    <div className="flex gap-2 mt-3">
                      <Badge variant="outline">{ownedProperty.type}</Badge>
                      <Badge variant="outline">ID: {ownedProperty.code}</Badge>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div>
                    <div className="text-sm text-muted-foreground">Monthly Rate</div>
                    <div className="text-xl mt-1">${ownedProperty.monthlyRental}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Occupancy Rate</div>
                    <div className="text-xl mt-1">75%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Rating</div>
                    <div className="text-xl mt-1">4.8 ⭐</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Pending Requests</div>
                <div className="text-2xl mt-1">{bookingRequests.length}</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Total Revenue</div>
                <div className="text-2xl mt-1">${totalRevenue.toLocaleString()}</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Total Bookings</div>
                <div className="text-2xl mt-1">{totalBookings}</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Active Guests</div>
                <div className="text-2xl mt-1">2</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="requests" className="relative">
              Booking Requests
              {bookingRequests.length > 0 && (
                <Badge variant="destructive" className="ml-2 h-5 min-w-5 px-1 text-xs">
                  {bookingRequests.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="bookings">Confirmed Bookings</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
          </TabsList>

          {/* Booking Requests Tab */}
          <TabsContent value="requests">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3>Pending Booking Requests</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Review and approve booking requests from members
                  </p>
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Requests</SelectItem>
                    <SelectItem value="new">New Today</SelectItem>
                    <SelectItem value="elite">Elite Members</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {bookingRequests.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No pending requests at the moment</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookingRequests.map((request) => (
                    <div key={request.id} className="border rounded-lg p-6 hover:border-primary transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-primary-foreground">
                            <span className="text-xl">
                              {request.guestName.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4>{request.guestName}</h4>
                              {request.guestProfile.verified && (
                                <Badge variant="outline" className="text-xs">
                                  ✓ Verified
                                </Badge>
                              )}
                              <Badge variant="secondary" className="text-xs capitalize">
                                {request.membershipTier}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground space-y-1">
                              <div className="flex items-center gap-2">
                                <Mail className="w-3 h-3" />
                                {request.guestEmail}
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="w-3 h-3" />
                                {request.guestPhone}
                              </div>
                            </div>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          Request ID: {request.id}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-4 gap-4 mb-4 p-4 bg-muted/30 rounded-lg">
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Check-in</div>
                          <div className="font-medium">{new Date(request.checkIn).toLocaleDateString()}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Check-out</div>
                          <div className="font-medium">{new Date(request.checkOut).toLocaleDateString()}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Duration</div>
                          <div className="font-medium">{request.duration} month{request.duration > 1 ? 's' : ''}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Total Price</div>
                          <div className="font-medium text-green-600">${request.totalPrice.toLocaleString()}</div>
                        </div>
                      </div>

                      <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Guest Profile</div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>Member since: <span className="font-medium">{new Date(request.guestProfile.memberSince).toLocaleDateString()}</span></div>
                          <div>Properties visited: <span className="font-medium">{request.guestProfile.propertiesVisited}</span></div>
                          <div>Rating: <span className="font-medium text-yellow-600">{request.guestProfile.averageRating} ⭐</span></div>
                        </div>
                      </div>

                      <div className="mb-4 p-3 border-l-4 border-primary bg-muted/20 rounded-r">
                        <div className="text-xs text-muted-foreground mb-1">Message from guest:</div>
                        <p className="text-sm">{request.message}</p>
                      </div>

                      <div className="flex gap-3">
                        <Button onClick={() => openRequestDetails(request)} className="flex-1" variant="outline">
                          View Full Details
                        </Button>
                        <Button 
                          onClick={() => handleApproveRequest(request)} 
                          className="flex-1 bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve Request
                        </Button>
                        <Button 
                          onClick={() => openRequestDetails(request)} 
                          variant="destructive" 
                          className="flex-1"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Decline
                        </Button>
                      </div>

                      <div className="mt-3 text-xs text-muted-foreground text-right">
                        Requested on {new Date(request.requestDate).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3>Upcoming Bookings</h3>
                <Select defaultValue="all">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Bookings</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <div key={booking.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4>{booking.guestName}</h4>
                          <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                            {booking.status}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {booking.checkIn} → {booking.checkOut}
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          Booking ID: {booking.id}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl mb-2">${booking.totalPrice}</div>
                        <Button size="sm" variant="outline">View Details</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Calendar Tab */}
          <TabsContent value="calendar">
            <Card className="p-6">
              <h3 className="mb-6">12-Month Booking Calendar</h3>
              <div className="grid grid-cols-12 gap-2">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, index) => {
                  const isBooked = index < 4 || index === 11;
                  const isPersonal = index === 4 || index === 5 || index === 6;
                  
                  return (
                    <div
                      key={month}
                      className={`p-4 rounded-lg text-center ${
                        isBooked ? 'bg-primary text-primary-foreground' :
                        isPersonal ? 'bg-secondary text-secondary-foreground' :
                        'bg-muted'
                      }`}
                    >
                      <div className="mb-2">{month}</div>
                      <div className="text-xs opacity-80">
                        {isBooked ? 'Booked' : isPersonal ? 'Personal' : 'Available'}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-6 mt-6 justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary" />
                  <span className="text-sm">Booked</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-secondary" />
                  <span className="text-sm">Personal Use</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-muted" />
                  <span className="text-sm">Available</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue">
            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="mb-6">Revenue Overview</h3>
                <div className="space-y-4">
                  {revenueData.map((item) => (
                    <div key={item.month} className="flex items-center gap-4">
                      <div className="w-12 text-sm text-muted-foreground">{item.month}</div>
                      <div className="flex-1 h-10 bg-muted rounded-lg overflow-hidden">
                        <div 
                          className="h-full bg-primary flex items-center justify-end pr-3"
                          style={{ width: `${(item.revenue / 6400) * 100}%` }}
                        >
                          {item.revenue > 0 && (
                            <span className="text-sm text-primary-foreground">${item.revenue}</span>
                          )}
                        </div>
                      </div>
                      <div className="w-20 text-sm text-muted-foreground text-right">
                        {item.bookings} booking{item.bookings !== 1 ? 's' : ''}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid grid-cols-3 gap-6">
                <Card className="p-6">
                  <div className="text-sm text-muted-foreground mb-2">Average Monthly Revenue</div>
                  <div className="text-2xl">${Math.round(totalRevenue / 6).toLocaleString()}</div>
                </Card>
                <Card className="p-6">
                  <div className="text-sm text-muted-foreground mb-2">Projected Annual Revenue</div>
                  <div className="text-2xl">${Math.round(totalRevenue * 2).toLocaleString()}</div>
                </Card>
                <Card className="p-6">
                  <div className="text-sm text-muted-foreground mb-2">Occupancy Rate</div>
                  <div className="text-2xl">75%</div>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Request Details Dialog */}
      {selectedRequest && (
        <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Booking Request Details</DialogTitle>
              <DialogDescription>
                Review and make a decision on the booking request from {selectedRequest.guestName}.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-primary-foreground">
                  <span className="text-xl">
                    {selectedRequest.guestName.split(' ').map((n: string) => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4>{selectedRequest.guestName}</h4>
                    {selectedRequest.guestProfile.verified && (
                      <Badge variant="outline" className="text-xs">
                        ✓ Verified
                      </Badge>
                    )}
                    <Badge variant="secondary" className="text-xs capitalize">
                      {selectedRequest.membershipTier}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      {selectedRequest.guestEmail}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3 h-3" />
                      {selectedRequest.guestPhone}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-4 p-4 bg-muted/30 rounded-lg">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Check-in</div>
                  <div className="font-medium">{new Date(selectedRequest.checkIn).toLocaleDateString()}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Check-out</div>
                  <div className="font-medium">{new Date(selectedRequest.checkOut).toLocaleDateString()}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Duration</div>
                  <div className="font-medium">{selectedRequest.duration} month{selectedRequest.duration > 1 ? 's' : ''}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Total Price</div>
                  <div className="font-medium text-green-600">${selectedRequest.totalPrice.toLocaleString()}</div>
                </div>
              </div>

              <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <div className="text-xs text-muted-foreground mb-1">Guest Profile</div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>Member since: <span className="font-medium">{new Date(selectedRequest.guestProfile.memberSince).toLocaleDateString()}</span></div>
                  <div>Properties visited: <span className="font-medium">{selectedRequest.guestProfile.propertiesVisited}</span></div>
                  <div>Rating: <span className="font-medium text-yellow-600">{selectedRequest.guestProfile.averageRating} ⭐</span></div>
                </div>
              </div>

              <div className="mb-4 p-3 border-l-4 border-primary bg-muted/20 rounded-r">
                <div className="text-xs text-muted-foreground mb-1">Message from guest:</div>
                <p className="text-sm">{selectedRequest.message}</p>
              </div>

              <div className="border-t pt-4">
                <label className="block mb-2 text-sm">Reason for rejection (optional):</label>
                <Textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Provide a reason if declining this request (e.g., dates not available, property scheduled for personal use, etc.)"
                  className="min-h-[80px]"
                />
              </div>
            </div>

            <DialogFooter className="flex gap-3">
              <Button 
                onClick={() => {
                  setShowRequestDialog(false);
                  setRejectionReason("");
                }}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                onClick={() => handleRejectRequest(selectedRequest)} 
                variant="destructive" 
                className="flex-1"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Decline Request
              </Button>
              <Button 
                onClick={() => handleApproveRequest(selectedRequest)} 
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve Request
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}