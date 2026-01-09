import { 
  Brain, 
  Zap, 
  Shield, 
  BarChart3, 
  Workflow, 
  Globe 
} from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analytics",
    description: "Deep learning algorithms analyze your data to uncover patterns, predict trends, and deliver actionable insights in real-time.",
  },
  {
    icon: Zap,
    title: "Instant Automation",
    description: "Automate repetitive tasks and complex workflows with intelligent triggers that learn and adapt to your business needs.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption, SOC 2 compliance, and advanced access controls keep your data protected at every layer.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboards",
    description: "Beautiful, customizable dashboards that update in real-time, giving you instant visibility into key metrics.",
  },
  {
    icon: Workflow,
    title: "Seamless Integrations",
    description: "Connect with 100+ tools you already use. Native integrations with Slack, Salesforce, HubSpot, and more.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Built on modern cloud infrastructure, Get-Ryze scales effortlessly from startup to enterprise across all regions.",
  },
];

export const Features = () => {
  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-glow opacity-30 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Everything you need to{" "}
            <span className="text-gradient">grow faster</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A complete AI platform designed to help you make smarter decisions, 
            automate workflows, and scale your business efficiently.
          </p>
        </ScrollReveal>

        {/* Features Grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" staggerDelay={0.1}>
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="group relative p-8 rounded-2xl bg-card-gradient border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-card h-full">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:shadow-glow transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover accent */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
