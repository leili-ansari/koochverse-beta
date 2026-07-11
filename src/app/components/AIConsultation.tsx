import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Slider } from "./ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ConsultationProps {
  onBack: () => void;
  userType: 'owner' | 'member';
}

const PROPERTY_TYPES = [
  { id: 'apartment', label: 'Modern High-rise Apartment', basePrice: 2500 },
  { id: 'villa', label: 'Two-story Villa', basePrice: 3500 },
  { id: 'van', label: 'Equipped Van', basePrice: 800 },
  { id: 'cabin', label: 'Wooden Cabin', basePrice: 1200 },
  { id: 'glamping', label: 'Equipped Tent (Glamping)', basePrice: 600 }
];

const LOCATIONS = [
  { id: 'dubai', country: 'UAE', multiplier: 1.4 },
  { id: 'abu-dhabi', country: 'UAE', multiplier: 1.3 },
  { id: 'barcelona', country: 'Spain', multiplier: 1.0 },
  { id: 'madrid', country: 'Spain', multiplier: 0.9 }
];

export function AIConsultation({ onBack, userType }: ConsultationProps) {
  const [workStyle, setWorkStyle] = useState('hybrid');
  const [budget, setBudget] = useState([3000]);
  const [duration, setDuration] = useState('3');
  const [showResults, setShowResults] = useState(false);

  const generateRecommendations = () => {
    setShowResults(true);
  };

  const getRecommendedProperties = () => {
    const recommendations = [];
    const budgetValue = budget[0];

    for (const property of PROPERTY_TYPES) {
      for (const location of LOCATIONS) {
        const monthlyPrice = Math.round(property.basePrice * location.multiplier);
        if (monthlyPrice <= budgetValue * 1.2) {
          recommendations.push({
            property,
            location,
            monthlyPrice,
            score: Math.random() * 100
          });
        }
      }
    }

    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  };

  const generateYearlySchedule = () => {
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    
    const locations = ['Dubai', 'Barcelona', 'Madrid', 'Abu Dhabi'];
    const schedule = months.map((month, index) => ({
      month,
      location: locations[Math.floor(Math.random() * locations.length)],
      type: index % 4 === 0 ? 'Own Property' : 'Rental',
      income: index % 4 === 0 ? 0 : Math.round(800 + Math.random() * 2000)
    }));

    return schedule;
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
            <h1 className="text-lg">AI Consultation</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="mb-4">Personalized Accommodation Planning</h2>
          <p className="text-muted-foreground">
            Let our AI help you plan the perfect year-round nomadic lifestyle
          </p>
        </div>

        {/* Consultation Form */}
        <Card className="p-8 mb-8">
          <div className="space-y-8">
            {/* Work Style */}
            <div>
              <label className="block mb-3">What's your work style?</label>
              <Select value={workStyle} onValueChange={setWorkStyle}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Full Remote - Need quiet space</SelectItem>
                  <SelectItem value="hybrid">Hybrid - Mix of work and exploration</SelectItem>
                  <SelectItem value="coworking">Co-working - Social environment</SelectItem>
                  <SelectItem value="flexible">Flexible - Adapt to location</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Budget */}
            <div>
              <label className="block mb-3">Monthly Budget: ${budget[0]}</label>
              <Slider
                value={budget}
                onValueChange={setBudget}
                min={500}
                max={5000}
                step={100}
                className="w-full"
              />
              <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                <span>$500</span>
                <span>$5000</span>
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block mb-3">Typical stay duration</label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 month</SelectItem>
                  <SelectItem value="2">2 months</SelectItem>
                  <SelectItem value="3">3 months</SelectItem>
                  <SelectItem value="6">6 months</SelectItem>
                  <SelectItem value="12">12 months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={generateRecommendations} className="w-full">
              Generate Recommendations
            </Button>
          </div>
        </Card>

        {/* Results */}
        {showResults && (
          <div className="space-y-8">
            {/* Recommended Properties */}
            <div>
              <h3 className="mb-6">Top Recommendations for You</h3>
              <div className="grid gap-6">
                {getRecommendedProperties().map((rec, index) => (
                  <Card key={index} className="p-6">
                    <div className="flex gap-6">
                      <div className="w-48 h-32 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={`https://images.unsplash.com/photo-${index === 0 ? '1545324418-cc1a3fa10c00' : index === 1 ? '1564013799919-ab600027ffc6' : '1506905925346-21bda4d32df4'}?w=400&h=300&fit=crop`}
                          alt={rec.property.label}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="mb-1">{rec.property.label}</h4>
                            <p className="text-sm text-muted-foreground">
                              {rec.location.country} - {rec.location.id}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-xl">${rec.monthlyPrice}</div>
                            <div className="text-sm text-muted-foreground">per month</div>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-wrap mt-3">
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                            High-speed Internet
                          </span>
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                            Co-working Space
                          </span>
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                            {rec.property.id === 'apartment' || rec.property.id === 'villa' ? '25-55m²' : 'Compact'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* 12-Month Suggested Schedule (for Owners) */}
            {userType === 'owner' && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Calendar className="w-5 h-5" />
                  <h3>Your Suggested 12-Month Schedule</h3>
                </div>
                <Card className="p-6">
                  <div className="grid grid-cols-12 gap-2">
                    {generateYearlySchedule().map((item, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg text-center ${
                          item.type === 'Own Property' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted'
                        }`}
                      >
                        <div className="text-xs mb-1">{item.month}</div>
                        <div className="text-xs opacity-80">{item.location}</div>
                        {item.type === 'Rental' && (
                          <div className="text-xs mt-1">+${item.income}</div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-sm text-muted-foreground">Projected Annual Income</div>
                        <div className="text-2xl mt-1">
                          ${generateYearlySchedule().reduce((sum, item) => sum + item.income, 0).toLocaleString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Your Usage</div>
                        <div className="text-xl mt-1">3 months/year</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Lifestyle Advice */}
            <Card className="p-6 bg-primary/5">
              <h4 className="mb-4">Personalized Advice</h4>
              <div className="space-y-3">
                <p className="text-sm">
                  • Based on your {workStyle} work style and ${budget[0]} budget, we recommend a mix of urban and nature locations.
                </p>
                <p className="text-sm">
                  • Consider alternating between UAE (higher cost, better infrastructure) and Spain (lower cost, vibrant culture).
                </p>
                {userType === 'owner' && (
                  <p className="text-sm">
                    • By renting your property for 9 months while staying elsewhere, you can potentially earn enough to cover all your accommodation costs.
                  </p>
                )}
                <p className="text-sm">
                  • All recommended properties include co-working spaces, high-speed internet, and separate work/living areas.
                </p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
