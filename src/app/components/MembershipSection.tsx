import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Users, Crown, Zap } from "lucide-react";

interface MembershipSectionProps {
  onJoinNow?: () => void;
}

const membershipTiers = [
  {
    name: "Explorer",
    icon: Users,
    price: "$299",
    period: "/month",
    description: "Perfect for trying the nomad lifestyle",
    features: [
      "Unique citizen entry code",
      "Access to van and glamping properties",
      "1-month minimum stays (no daily rentals)",
      "Basic co-working spaces & storage",
      "Community access",
      "24/7 support"
    ],
    popular: false
  },
  {
    name: "Nomad",
    icon: Zap,
    price: "$599", 
    period: "/month",
    description: "For the committed digital nomad",
    features: [
      "Unique citizen entry code",
      "Access to all 5 property types",
      "1-month minimum stays (UAE & Spain)", 
      "Premium co-working spaces & storage",
      "Priority booking",
      "Community events",
      "24/7 support",
      "Income opportunities access"
    ],
    popular: true
  },
  {
    name: "Citizen",
    icon: Crown,
    price: "$999",
    period: "/month", 
    description: "Full digital citizenship experience",
    features: [
      "Premium citizen entry code",
      "Access to all properties worldwide",
      "Flexible stay durations",
      "Luxury amenities & storage",
      "VIP community access",
      "Personal concierge",
      "Investment opportunities",
      "Income generation tools",
      "Annual rewards program"
    ],
    popular: false
  }
];

const ownershipBenefits = [
  "Unique property ID and citizen entry code",
  "Use your property 3 months per year",
  "Earn rental income remaining 9 months", 
  "Access other properties at member rates",
  "Time-share and swap opportunities",
  "Potential property value appreciation",
  "Tax benefits and deductions",
  "Exit strategy after 3 years"
];

export function MembershipSection({ onJoinNow }: MembershipSectionProps = {}) {
  return (
    <section id="membership" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Become a KoochVerse Citizen
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose your path to citizenship: flexible membership for access or property ownership for income. 
            Both include a unique citizen entry code and access to our global home-office network.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Membership Plans */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">Citizenship Through Membership</h3>
            <div className="space-y-4">
              {membershipTiers.map((tier) => {
                const IconComponent = tier.icon;
                return (
                  <Card key={tier.name} className={`relative ${tier.popular ? 'ring-2 ring-primary' : ''}`}>
                    {tier.popular && (
                      <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary">
                        Most Popular
                      </Badge>
                    )}
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <IconComponent className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{tier.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{tier.description}</p>
                        </div>
                        <div className="ml-auto text-right">
                          <div className="text-2xl font-bold">{tier.price}</div>
                          <div className="text-sm text-muted-foreground">{tier.period}</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-4">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full" 
                        variant={tier.popular ? "default" : "outline"}
                        onClick={onJoinNow}
                      >
                        Choose {tier.name}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Property Ownership */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">Citizenship Through Ownership</h3>
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Crown className="w-5 h-5 text-yellow-500" />
                  Become a Property Owner
                </CardTitle>
                <p className="text-muted-foreground">
                  Invest in digital nomad real estate and earn while you travel
                </p>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="text-3xl font-bold mb-2">$35k - $180k</div>
                  <div className="text-sm text-muted-foreground">One-time investment</div>
                </div>

                <ul className="space-y-3 mb-6">
                  {ownershipBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-green-50 p-4 rounded-lg mb-4 dark:bg-green-900/20">
                  <div className="font-semibold text-green-800 dark:text-green-200 mb-1">
                    Potential Annual Return
                  </div>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    12-18%
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400">
                    Based on rental income and property appreciation
                  </div>
                </div>

                <Button className="w-full" onClick={onJoinNow}>
                  Explore Ownership
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-10 shadow-2xl border-2 border-blue-300">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-4">
            <span className="text-2xl">🤖</span>
            <span className="text-sm uppercase tracking-wide">AI-Powered Guidance</span>
          </div>
          <h3 className="text-2xl mb-3">Not sure which option is right for you?</h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto text-lg">
            Book a <strong>FREE AI-powered consultation</strong> with our nomad experts to analyze your work style, 
            budget, and lifestyle goals. Get personalized recommendations tailored to your unique needs.
          </p>
          <Button size="lg" onClick={onJoinNow} className="bg-white text-blue-600 hover:bg-white/90 px-8 py-6 text-lg">
            Schedule Free AI Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}