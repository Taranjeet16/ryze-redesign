import { Upload, Cpu, LineChart, Rocket } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Connect Your Data",
    description: "Seamlessly integrate your existing tools and data sources in minutes with our simple setup wizard.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analyzes",
    description: "Our advanced AI engine processes your data, identifies patterns, and generates actionable insights.",
  },
  {
    icon: LineChart,
    step: "03",
    title: "Get Insights",
    description: "Access real-time dashboards and automated reports that highlight opportunities and risks.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Scale & Grow",
    description: "Implement AI-driven recommendations and watch your business metrics improve dramatically.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-10 w-72 h-72 bg-glow animate-pulse-glow" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-glow animate-pulse-glow delay-300" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Get started in{" "}
            <span className="text-gradient">four simple steps</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From setup to scaling, our platform guides you every step of the way.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {/* Connection Line (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(50%+3rem)] w-[calc(100%-3rem)] h-0.5 bg-gradient-to-r from-primary/40 to-transparent" />
              )}

              <div className="text-center">
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-card-gradient border border-border mb-6 relative group hover:border-primary/50 transition-colors">
                  <step.icon className="w-8 h-8 text-primary" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
