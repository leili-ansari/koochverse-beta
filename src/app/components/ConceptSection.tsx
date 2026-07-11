import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Calendar, Home, Smartphone, TrendingUp, Users, Wifi, Brain, Briefcase } from "lucide-react";

export function ConceptSection() {
  const features = [
    {
      icon: Smartphone,
      title: "A Home in Your Pocket",
      description: "Access your global home-office network with your unique citizen entry code. Your life, portable and ready anywhere.",
      badge: "Lifestyle"
    },
    {
      icon: Calendar,
      title: "Minimum 1-Month Stays",
      description: "Unlike Airbnb's daily rentals, we focus on meaningful stays. Build routines, create community, live like a local.",
      badge: "Philosophy"
    },
    {
      icon: Users,
      title: "Digital Citizenship",
      description: "Become a KoochVerse citizen through ownership or membership. Join a global community of location-independent professionals.",
      badge: "Community"
    },
    {
      icon: Home,
      title: "Home-Office Design",
      description: "Every property is optimized for both living and working. Dedicated workspaces, premium internet, storage solutions.",
      badge: "Workspace"
    },
    {
      icon: TrendingUp,
      title: "Income Generation",
      description: "Property owners earn rental income while traveling. Members access income opportunities through our network.",
      badge: "Financial"
    },
    {
      icon: Wifi,
      title: "Premium Infrastructure",
      description: "High-speed internet, co-working spaces, IT infrastructure, and everything needed for productive remote work.",
      badge: "Technology"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary">
            The KoochVerse Difference
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Redefining Long-Term Travel
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            KoochVerse isn't another short-term rental platform. We're building a global ecosystem 
            for digital nomads that combines citizenship, income generation, and meaningful community experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{feature.title}</h3>
                        <Badge variant="outline" className="text-xs">
                          {feature.badge}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* BOLD Highlighted Section for Freelancers & AI Consultation */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Freelancer-Focused Design */}
          <Card className="border-2 border-purple-500 shadow-2xl bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-4 rounded-xl bg-purple-500 shadow-lg">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <Badge className="bg-purple-600 text-white px-3 py-1.5 text-sm">
                  🎨 FOR FREELANCERS & CREATIVES
                </Badge>
              </div>
              <h3 className="text-2xl mb-3">
                Custom-Designed Workspaces
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Every property is meticulously designed with freelancers, designers, developers, and digital professionals in mind. 
                <strong className="text-foreground"> Dedicated workstations, ergonomic setups, premium lighting, and soundproofing</strong> ensure 
                maximum productivity while maintaining the comfort of home.
              </p>
              <ul className="space-y-2 text-sm mb-4">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  <span><strong>Ergonomic desks & chairs</strong> - designed for 8+ hour workdays</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  <span><strong>Professional lighting</strong> - perfect for video calls & creative work</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  <span><strong>High-speed fiber internet</strong> - 500+ Mbps guaranteed</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  <span><strong>Soundproof spaces</strong> - for calls, recordings & focus time</span>
                </li>
              </ul>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                Explore Freelancer-Friendly Properties
              </Button>
            </CardContent>
          </Card>

          {/* AI Consultation Highlight */}
          <Card className="border-2 border-blue-500 shadow-2xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-4 rounded-xl bg-blue-500 shadow-lg animate-pulse">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <Badge className="bg-blue-600 text-white px-3 py-1.5 text-sm">
                  🤖 AI-POWERED CONSULTATION
                </Badge>
              </div>
              <h3 className="text-2xl mb-3">
                Personalized AI Recommendations
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our <strong className="text-foreground">intelligent AI consultant analyzes your work style, budget, and lifestyle preferences</strong> to 
                recommend the perfect properties and create a customized 12-month travel schedule optimized for both productivity and income.
              </p>
              <ul className="space-y-2 text-sm mb-4">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span><strong>Smart property matching</strong> - based on your work requirements</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span><strong>Annual schedule planning</strong> - optimize tax & visa benefits</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span><strong>Income maximization</strong> - rental arbitrage strategies</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span><strong>Climate & season matching</strong> - work from ideal locations</span>
                </li>
              </ul>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Start Free AI Consultation
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center bg-white/50 backdrop-blur-sm rounded-lg p-8 dark:bg-white/5">
          <h3 className="text-xl font-semibold mb-2">
            "A home in your pocket. A life in your pocket."
          </h3>
          <p className="text-muted-foreground">
            This isn't just our tagline—it's our promise. KoochVerse gives you the freedom to live 
            and work from anywhere, with the security and income potential of property ownership.
          </p>
        </div>
      </div>
    </section>
  );
}