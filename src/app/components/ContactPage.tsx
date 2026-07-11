import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Mail, Phone, MapPin, MessageSquare, Clock, Globe } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    toast.success("Message sent successfully! We'll get back to you within 24 hours.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="text-muted-foreground hover:text-foreground">
              ← Back
            </button>
            <h1 className="text-lg">Contact & Support</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="mb-4">Get in Touch</h2>
          <p className="text-muted-foreground">
            Have questions? We're here to help you start your nomadic journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="mb-1">Email</div>
                    <a href="mailto:support@koochverse.com" className="text-sm text-muted-foreground hover:text-foreground">
                      support@koochverse.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="mb-1">Phone</div>
                    <div className="text-sm text-muted-foreground">
                      UAE: +971 4 123 4567<br />
                      Spain: +34 912 345 678
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="mb-1">Support Hours</div>
                    <div className="text-sm text-muted-foreground">
                      24/7 Online Support<br />
                      Phone: Mon-Fri 9AM-6PM
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-6">Office Locations</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="mb-1">Dubai, UAE</div>
                    <div className="text-sm text-muted-foreground">
                      Dubai Marina<br />
                      Al Sufouh Road
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="mb-1">Barcelona, Spain</div>
                    <div className="text-sm text-muted-foreground">
                      Passeig de Gràcia<br />
                      Eixample District
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-6">Quick Links</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Live Chat Support
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Globe className="w-4 h-4 mr-2" />
                  Schedule a Call
                </Button>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <Card className="p-8">
              <h3 className="mb-6">Send Us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 text-sm">Your Name *</label>
                    <Input
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm">Email Address *</label>
                    <Input
                      required
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Subject *</label>
                  <Select 
                    value={formData.subject}
                    onValueChange={(value) => setFormData({ ...formData, subject: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="property">Property Information</SelectItem>
                      <SelectItem value="membership">Membership Question</SelectItem>
                      <SelectItem value="booking">Booking Support</SelectItem>
                      <SelectItem value="technical">Technical Issue</SelectItem>
                      <SelectItem value="payment">Payment & Billing</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Message *</label>
                  <Textarea
                    required
                    placeholder="Tell us how we can help you..."
                    className="min-h-[150px]"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t">
                <p className="text-sm text-muted-foreground text-center">
                  We typically respond within 24 hours. For urgent matters, please call us directly.
                </p>
              </div>
            </Card>

            {/* Common Topics */}
            <div className="mt-8">
              <h3 className="mb-4">Common Topics</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-4 hover:border-primary cursor-pointer transition-colors">
                  <h4 className="mb-2">Property Ownership</h4>
                  <p className="text-sm text-muted-foreground">
                    Learn about buying and managing properties
                  </p>
                </Card>
                <Card className="p-4 hover:border-primary cursor-pointer transition-colors">
                  <h4 className="mb-2">Membership Plans</h4>
                  <p className="text-sm text-muted-foreground">
                    Compare membership tiers and benefits
                  </p>
                </Card>
                <Card className="p-4 hover:border-primary cursor-pointer transition-colors">
                  <h4 className="mb-2">Income Calculator</h4>
                  <p className="text-sm text-muted-foreground">
                    Calculate potential rental income
                  </p>
                </Card>
                <Card className="p-4 hover:border-primary cursor-pointer transition-colors">
                  <h4 className="mb-2">Visa & Residency</h4>
                  <p className="text-sm text-muted-foreground">
                    Get help with digital nomad visas
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <Card className="p-6 bg-primary/5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="mb-2">24/7 Emergency Support</h3>
              <p className="text-muted-foreground mb-3">
                For urgent property or booking issues, our emergency line is available around the clock.
              </p>
              <div className="flex gap-4">
                <span className="px-4 py-2 bg-background rounded-lg">
                  UAE: +971 50 999 9999
                </span>
                <span className="px-4 py-2 bg-background rounded-lg">
                  Spain: +34 600 999 999
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}