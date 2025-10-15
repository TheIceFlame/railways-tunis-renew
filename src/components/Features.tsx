import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import tracksPattern from "@/assets/tracks-pattern.jpg";

const features = [
  "Real-time train tracking",
  "Mobile ticket purchasing",
  "Flexible cancellation policy",
  "Family and group discounts",
  "Accessible facilities",
  "Multi-language support"
];

const Features = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <img
          src={tracksPattern}
          alt="Railway tracks pattern"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="space-y-8 animate-fade-in">
            <Badge className="bg-primary/20 text-primary border-primary/30 text-sm px-4 py-1">
              Why Choose SNCFT
            </Badge>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Tunisia's Most
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mt-2">
                Trusted Railway
              </span>
            </h2>

            <p className="text-xl text-muted-foreground leading-relaxed">
              For over 140 years, SNCFT has been the backbone of Tunisian transportation,
              connecting communities and driving economic growth across the nation.
            </p>

            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-lg animate-slide-in-right"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              className="bg-primary hover:bg-primary-glow text-lg px-8 py-6 shadow-glow transition-all duration-300 hover:scale-105"
            >
              Learn More About Us
            </Button>
          </div>

          {/* Stats Side */}
          <div className="grid grid-cols-2 gap-6 animate-scale-in">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-2xl p-8 hover:shadow-glow transition-all duration-300 hover:scale-105">
              <div className="text-5xl font-bold text-primary mb-2">2,200km</div>
              <div className="text-lg text-muted-foreground">Network Coverage</div>
            </div>

            <div className="bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 rounded-2xl p-8 hover:shadow-glow transition-all duration-300 hover:scale-105 mt-12">
              <div className="text-5xl font-bold text-accent mb-2">50M+</div>
              <div className="text-lg text-muted-foreground">Annual Passengers</div>
            </div>

            <div className="bg-gradient-to-br from-primary-glow/20 to-primary-glow/5 border border-primary-glow/30 rounded-2xl p-8 hover:shadow-glow transition-all duration-300 hover:scale-105 -mt-6">
              <div className="text-5xl font-bold text-primary-glow mb-2">140+</div>
              <div className="text-lg text-muted-foreground">Years of Service</div>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-2xl p-8 hover:shadow-glow transition-all duration-300 hover:scale-105 mt-6">
              <div className="text-5xl font-bold text-primary mb-2">96%</div>
              <div className="text-lg text-muted-foreground">On-Time Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
