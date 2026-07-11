import { Button } from "./ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Card } from "./ui/card";
import { HelpCircle, Home, DollarSign, Calendar, Users, Globe } from "lucide-react";

interface FAQPageProps {
  onBack: () => void;
}

const FAQ_CATEGORIES = [
  {
    icon: Home,
    title: "Property & Ownership",
    questions: [
      {
        q: "What are the different property types available?",
        a: "KoochVerse offers five unique property types: Modern High-rise Apartments, Two-story Villas, Equipped Vans, Wooden Cabins, and Glamping Tents. Each is designed with digital nomads in mind, featuring co-working spaces, high-speed internet, and flexible living arrangements."
      },
      {
        q: "How does property ownership work?",
        a: "As an owner, you receive a unique property ID and can use your property for 3 months per year. The remaining 9 months can be rented out to generate income. You have full control over your property schedule and rental pricing."
      },
      {
        q: "Can I own multiple properties?",
        a: "Yes! Many of our nomads own multiple properties across different locations to maximize their income potential and lifestyle flexibility. Contact our team to learn about multi-property ownership benefits."
      },
      {
        q: "What amenities are included in each property?",
        a: "All properties include: high-speed internet (100+ Mbps), dedicated co-working space, separate work/living entrances, 25-55m² living space, modern furnishings, and access to community social areas. Premium properties include additional amenities."
      }
    ]
  },
  {
    icon: Users,
    title: "Membership",
    questions: [
      {
        q: "What's included in membership?",
        a: "Members can book any available property across our network in UAE and Spain. Membership includes access to all property amenities, co-working spaces, community events, and our AI-powered accommodation planning tool."
      },
      {
        q: "How long can I book a property as a member?",
        a: "Minimum booking duration is 1 month. You can book properties for 1-12 months depending on availability. Longer bookings often receive discounted rates."
      },
      {
        q: "Can I switch properties during my stay?",
        a: "Yes! Members have the flexibility to book different properties in different locations. This is perfect for digital nomads who want to experience multiple cities or countries throughout the year."
      },
      {
        q: "Are there different membership tiers?",
        a: "Yes, we offer Basic, Premium, and Elite tiers. Higher tiers include benefits like priority booking, discounted rates, and access to exclusive properties. Check our Membership section for full details."
      }
    ]
  },
  {
    icon: DollarSign,
    title: "Pricing & Income",
    questions: [
      {
        q: "How much can I earn by renting out my property?",
        a: "Income varies by location and property type. UAE properties typically earn $2,500-$5,000/month, while Spain properties earn $1,500-$3,500/month. Our Income Calculator can provide personalized projections based on your property."
      },
      {
        q: "What is cross-country arbitrage?",
        a: "This strategy involves owning a property in a high-rental market (like UAE) while staying in a lower-cost market (like Spain). The income from your UAE property can more than cover your accommodation costs in Spain, generating net positive cash flow."
      },
      {
        q: "How are rental payments handled?",
        a: "All payments are processed securely through KoochVerse. Rental income is deposited to your account monthly. We handle all payment processing, currency conversion, and provide detailed financial reports."
      },
      {
        q: "Are there any fees or commissions?",
        a: "KoochVerse charges a 15% service fee on rental income to cover platform operations, maintenance, cleaning, and guest support. Owners receive 85% of the rental income."
      }
    ]
  },
  {
    icon: Calendar,
    title: "Booking & Scheduling",
    questions: [
      {
        q: "How does the 12-month calendar work?",
        a: "Both owners and members can view availability and bookings for the entire year. Owners can block dates for personal use, and members can see real-time availability across all properties."
      },
      {
        q: "Can I change my booking dates?",
        a: "Members can modify bookings up to 30 days before check-in, subject to availability. Owners can adjust their personal use schedule based on existing bookings."
      },
      {
        q: "What happens if I need to cancel?",
        a: "Cancellation policies vary by membership tier. Generally, cancellations 30+ days in advance receive full refunds. Contact support for specific cases or emergencies."
      },
      {
        q: "How far in advance can I book?",
        a: "You can book up to 12 months in advance. We recommend booking popular locations and dates early, especially during peak seasons."
      }
    ]
  },
  {
    icon: Globe,
    title: "Locations & Travel",
    questions: [
      {
        q: "Which locations are currently available?",
        a: "We currently operate in UAE (Dubai, Abu Dhabi) and Spain (Barcelona, Madrid). We're expanding to Portugal, Thailand, and Bali in 2026."
      },
      {
        q: "Do you help with visa and residency?",
        a: "Yes! We provide guidance on digital nomad visas, long-term residency options, and can connect you with immigration consultants. Some of our properties qualify for investment visa programs."
      },
      {
        q: "Can I move between countries easily?",
        a: "Absolutely! That's one of our core features. Many nomads spend 3 months in Spain, 3 months in UAE, and the rest traveling or at other properties. Our AI consultant can help plan your ideal year-round schedule."
      },
      {
        q: "What about internet reliability?",
        a: "All properties guarantee minimum 100 Mbps internet with backup connections. We understand reliable internet is critical for remote work, and we take this very seriously."
      }
    ]
  },
  {
    icon: HelpCircle,
    title: "General",
    questions: [
      {
        q: "How is KoochVerse different from Airbnb?",
        a: "KoochVerse is designed specifically for long-term digital nomad living (minimum 1 month). We offer ownership opportunities, income generation, co-working spaces, and community features that Airbnb doesn't provide."
      },
      {
        q: "What is the AI consultation feature?",
        a: "Our AI analyzes your work style, budget, and preferences to recommend optimal properties and create personalized 12-month schedules. It helps maximize both lifestyle quality and income potential."
      },
      {
        q: "Is there a community aspect?",
        a: "Yes! All properties include access to community social areas. We also host regular nomad meetups, co-working sessions, and networking events in each location."
      },
      {
        q: "How do I get started?",
        a: "Create an account and choose whether you want to be an owner or member. Owners can browse properties for purchase, while members can immediately start booking available properties."
      }
    ]
  }
];

export function FAQPage({ onBack }: FAQPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="text-muted-foreground hover:text-foreground">
              ← Back
            </button>
            <h1 className="text-lg">Frequently Asked Questions</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="mb-4">How Can We Help You?</h2>
          <p className="text-muted-foreground">
            Find answers to common questions about KoochVerse
          </p>
        </div>

        <div className="space-y-8">
          {FAQ_CATEGORIES.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <Card key={catIndex} className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3>{category.title}</h3>
                </div>

                <Accordion type="single" collapsible>
                  {category.questions.map((item, qIndex) => (
                    <AccordionItem key={qIndex} value={`item-${catIndex}-${qIndex}`}>
                      <AccordionTrigger className="text-left">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            );
          })}
        </div>

        {/* Still Have Questions */}
        <Card className="p-8 mt-12 text-center bg-primary/5">
          <h3 className="mb-4">Still Have Questions?</h3>
          <p className="text-muted-foreground mb-6">
            Our support team is here to help you with any questions about KoochVerse
          </p>
          <Button onClick={() => window.location.href = '#contact'}>
            Contact Support
          </Button>
        </Card>
      </div>
    </div>
  );
}