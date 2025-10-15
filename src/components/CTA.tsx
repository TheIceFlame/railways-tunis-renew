import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 px-4">
      <div className="container max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent p-1 animate-glow-pulse">
          <div className="bg-background/95 backdrop-blur-sm rounded-3xl p-12 md:p-16">
            <div className="text-center space-y-8">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="p-4 bg-primary/20 rounded-full">
                  <Smartphone className="h-12 w-12 text-primary" />
                </div>
              </div>

              {/* Heading */}
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Ready to Start Your Journey?
                </span>
              </h2>

              {/* Description */}
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Download the SNCFT mobile app for instant booking, real-time updates, and exclusive offers. Available on iOS and Android.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Button
                  size="lg"
                  className="group bg-primary hover:bg-primary-glow text-lg px-8 py-6 shadow-glow transition-all duration-300 hover:scale-105"
                >
                  Download App
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-2 border-primary/50 hover:border-primary hover:bg-primary/10"
                >
                  Contact Support
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <span>ISO 9001 Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-accent rounded-full" />
                  <span>Award-Winning Service</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-primary-glow rounded-full" />
                  <span>Carbon Neutral</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
