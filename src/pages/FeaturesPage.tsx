import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { CTA } from "@/components/sections/CTA";
import { 
  Brain, 
  Zap, 
  Shield, 
  BarChart3, 
  Workflow, 
  Globe,
  ArrowRight,
  CheckCircle,
  Cpu,
  Database,
  Lock,
  Layers
} from "lucide-react";

const mainFeatures = [
  {
    icon: Brain,
    title: "AI-Powered Analytics",
    description: "Our advanced machine learning algorithms analyze millions of data points to deliver insights that would take humans weeks to uncover.",
    benefits: [
      "Predictive trend analysis",
      "Anomaly detection",
      "Natural language queries",
      "Custom AI models",
    ],
  },
  {
    icon: Zap,
    title: "Intelligent Automation",
    description: "Automate complex workflows with AI that learns your processes and optimizes them over time for maximum efficiency.",
    benefits: [
      "Smart task routing",
      "Conditional logic",
      "Scheduled triggers",
      "Error handling",
    ],
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade security features protect your data at every layer, ensuring compliance with industry standards.",
    benefits: [
      "SOC 2 Type II certified",
      "AES-256 encryption",
      "Role-based access",
      "Audit logging",
    ],
  },
];

const additionalFeatures = [
  { icon: BarChart3, title: "Real-Time Dashboards", description: "Live metrics and visualizations that update instantly" },
  { icon: Workflow, title: "100+ Integrations", description: "Connect with all your favorite tools and platforms" },
  { icon: Globe, title: "Global CDN", description: "Lightning-fast performance across all regions" },
  { icon: Cpu, title: "Custom Models", description: "Train AI on your specific business needs" },
  { icon: Database, title: "Data Warehouse", description: "Centralized data storage and management" },
  { icon: Lock, title: "SSO & SAML", description: "Enterprise authentication solutions" },
  { icon: Layers, title: "API First", description: "Full API access for custom development" },
  { icon: CheckCircle, title: "99.9% Uptime", description: "Reliable infrastructure you can trust" },
];

const FeaturesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-hero-gradient relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-glow animate-pulse-glow" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Features
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Powerful features for{" "}
                <span className="text-gradient">modern teams</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Everything you need to harness the power of AI and transform your business operations.
              </p>
              <Button variant="cta" size="xl">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </div>
          </div>
        </section>

        {/* Main Features */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="space-y-24">
              {mainFeatures.map((feature, index) => (
                <div 
                  key={feature.title}
                  className={`flex flex-col lg:flex-row gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1 max-w-xl">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 shadow-glow">
                      <feature.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                      {feature.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-8">
                      {feature.description}
                    </p>
                    <ul className="space-y-3">
                      {feature.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual */}
                  <div className="flex-1">
                    <div className="aspect-square max-w-md mx-auto bg-card-gradient rounded-3xl border border-border p-8 flex items-center justify-center shadow-elevated">
                      <div className="text-center">
                        <feature.icon className="w-24 h-24 text-primary/50 mx-auto mb-4" />
                        <p className="text-muted-foreground">Interactive Demo</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Features Grid */}
        <section className="py-24 bg-secondary/20">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                And so much <span className="text-gradient">more</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Every feature you need to build, scale, and succeed.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalFeatures.map((feature) => (
                <div 
                  key={feature.title}
                  className="p-6 rounded-xl bg-card-gradient border border-border hover:border-primary/30 transition-colors"
                >
                  <feature.icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
};

export default FeaturesPage;
