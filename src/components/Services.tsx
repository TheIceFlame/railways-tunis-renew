import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package, Sparkles, Shield, Clock, Wifi } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Passenger Services",
    description: "Comfortable travel with modern amenities, spacious seating, and punctual service.",
    color: "text-primary"
  },
  {
    icon: Package,
    title: "Freight Transport",
    description: "Reliable cargo solutions for businesses across Tunisia with tracked shipments.",
    color: "text-accent"
  },
  {
    icon: Sparkles,
    title: "Premium Class",
    description: "Luxury travel experience with exclusive lounges and priority boarding.",
    color: "text-primary-glow"
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Industry-leading safety standards with regular maintenance and trained staff.",
    color: "text-primary"
  },
  {
    icon: Clock,
    title: "On-Time Guarantee",
    description: "96% punctuality rate ensuring you reach your destination as scheduled.",
    color: "text-accent"
  },
  {
    icon: Wifi,
    title: "Connected Journey",
    description: "Free WiFi on all trains, mobile ticketing, and real-time updates.",
    color: "text-primary-glow"
  }
];

const Services = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="container max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive railway solutions designed for modern Tunisia
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors`}>
                      <Icon className={`h-8 w-8 ${service.color}`} />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
