import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { User, Mail, Lock, Home, Users } from "lucide-react";

interface AuthDialogProps {
  open: boolean;
  onClose: () => void;
  onLogin: (user: UserProfile) => void;
}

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

export function AuthDialog({ open, onClose, onLogin }: AuthDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  // Demo users
  const demoUsers: UserProfile[] = [
    {
      id: "OWN001",
      name: "Sarah Johnson",
      email: "sarah@koochverse.com",
      userType: "owner",
      ownedProperty: {
        code: "UAD001",
        title: "Desert Villa Estate",
        type: "Two-Story Villa",
        location: "Dubai, UAE",
        monthlyRental: 2500
      },
      currentResidence: {
        propertyCode: "ESP005",
        title: "Valencia Beach Apartment",
        location: "Valencia, Spain", 
        checkIn: "2024-10-01",
        checkOut: "2024-12-31"
      }
    },
    {
      id: "MEM001", 
      name: "Alex Chen",
      email: "alex@koochverse.com",
      userType: "member",
      membershipTier: "premium",
      currentResidence: {
        propertyCode: "ESP002",
        title: "Barcelona Loft Apartment",
        location: "Barcelona, Spain",
        checkIn: "2024-02-01",
        checkOut: "2024-04-30"
      }
    }
  ];

  const handleDemoLogin = (user: UserProfile) => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin(user);
      onClose();
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Welcome to KoochVerse</DialogTitle>
          <DialogDescription>
            Sign in with your unique citizen entry code or create a new account to start your journey
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="entry-code">Citizen Entry Code</Label>
                <Input
                  id="entry-code"
                  type="text"
                  placeholder="e.g., OWN001 or MEM001"
                  className="bg-input-background font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="bg-input-background"
                />
              </div>
              <Button className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </div>

            <div className="space-y-3">
              <div className="text-center text-sm text-muted-foreground">
                Or try demo accounts:
              </div>
              
              <div className="space-y-2">
                {demoUsers.map((user) => (
                  <div key={user.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {user.userType === 'owner' ? (
                          <Home className="w-4 h-4 text-green-600" />
                        ) : (
                          <Users className="w-4 h-4 text-blue-600" />
                        )}
                        <span className="font-medium">{user.name}</span>
                      </div>
                      <Badge variant={user.userType === 'owner' ? 'default' : 'secondary'}>
                        {user.userType === 'owner' ? 'Owner' : 'Member'}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mb-2">
                      Entry Code: {user.id} • {user.email}
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleDemoLogin(user)}
                      disabled={isLoading}
                    >
                      Login as {user.name}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="signup" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-name">Full Name</Label>
                <Input
                  id="signup-name"
                  placeholder="John Doe"
                  className="bg-input-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="john@example.com"
                  className="bg-input-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  className="bg-input-background"
                />
              </div>
              <div className="space-y-2">
                <Label>I want to:</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="h-auto p-3 flex-col">
                    <Home className="w-5 h-5 mb-1" />
                    <span>Buy Property</span>
                    <span className="text-xs text-muted-foreground">Become Owner</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-3 flex-col">
                    <Users className="w-5 h-5 mb-1" />
                    <span>Get Membership</span>
                    <span className="text-xs text-muted-foreground">Access Properties</span>
                  </Button>
                </div>
              </div>
              <Button className="w-full">Create Account</Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}