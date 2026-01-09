import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { FAQ } from "@/components/sections/FAQ";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started with AI",
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      "Up to 5 team members",
      "10,000 data points/month",
      "Basic analytics dashboard",
      "Email support",
      "5 integrations",
      "Basic API access",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    description: "For growing teams that need more power",
    monthlyPrice: 149,
    yearlyPrice: 119,
    features: [
      "Up to 25 team members",
      "100,000 data points/month",
      "Advanced AI insights",
      "Priority support",
      "25 integrations",
      "Custom workflows",
      "Full API access",
      "Advanced security",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Custom solutions for large organizations",
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      "Unlimited team members",
      "Unlimited data points",
      "Dedicated AI models",
      "24/7 phone support",
      "Unlimited integrations",
      "Custom workflows",
      "Full API access",
      "SLA guarantee",
      "Dedicated success manager",
      "Custom contracts",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const PricingPage = () => {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-hero-gradient relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-glow animate-pulse-glow" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Pricing
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Simple, transparent{" "}
                <span className="text-gradient">pricing</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10">
                Start free and scale as you grow. No hidden fees, no surprises.
              </p>

              {/* Billing Toggle */}
              <div className="inline-flex items-center gap-4 p-1.5 rounded-full bg-secondary border border-border">
                <button
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    !isYearly ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={() => setIsYearly(false)}
                >
                  Monthly
                </button>
                <button
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    isYearly ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={() => setIsYearly(true)}
                >
                  Yearly
                  <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                    Save 20%
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                    plan.popular
                      ? "bg-card-gradient border-primary shadow-glow scale-[1.02]"
                      : "bg-card-gradient border-border hover:border-primary/30"
                  }`}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                        <Sparkles className="w-4 h-4" />
                        Most Popular
                      </span>
                    </div>
                  )}

                  {/* Plan Header */}
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-6">
                      {plan.description}
                    </p>
                    <div className="flex items-baseline gap-1">
                      {plan.monthlyPrice !== null ? (
                        <>
                          <span className="text-5xl font-bold text-foreground">
                            ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                          </span>
                          <span className="text-muted-foreground">/month</span>
                        </>
                      ) : (
                        <span className="text-4xl font-bold text-foreground">Custom</span>
                      )}
                    </div>
                    {isYearly && plan.monthlyPrice && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Billed annually (${plan.yearlyPrice! * 12}/year)
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant={plan.popular ? "cta" : "outline"}
                    className="w-full"
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </div>
              ))}
            </div>

            <p className="text-center text-muted-foreground text-sm mt-12">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Compare <span className="text-gradient">plans</span>
              </h2>
              <p className="text-muted-foreground">
                Detailed breakdown of what's included in each plan
              </p>
            </div>

            <div className="max-w-4xl mx-auto overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-medium text-foreground">Feature</th>
                    <th className="text-center py-4 px-4 font-medium text-foreground">Starter</th>
                    <th className="text-center py-4 px-4 font-medium text-primary">Pro</th>
                    <th className="text-center py-4 px-4 font-medium text-foreground">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Team Members", "5", "25", "Unlimited"],
                    ["Data Points", "10K/mo", "100K/mo", "Unlimited"],
                    ["Integrations", "5", "25", "Unlimited"],
                    ["AI Insights", "Basic", "Advanced", "Custom"],
                    ["Support", "Email", "Priority", "24/7 Phone"],
                    ["API Access", "Basic", "Full", "Full"],
                    ["Custom Workflows", "—", "✓", "✓"],
                    ["SLA", "—", "—", "✓"],
                    ["Dedicated Manager", "—", "—", "✓"],
                  ].map(([feature, starter, pro, enterprise]) => (
                    <tr key={feature} className="border-b border-border/50">
                      <td className="py-4 px-4 text-foreground">{feature}</td>
                      <td className="py-4 px-4 text-center text-muted-foreground">{starter}</td>
                      <td className="py-4 px-4 text-center text-muted-foreground">{pro}</td>
                      <td className="py-4 px-4 text-center text-muted-foreground">{enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <FAQ />
      </main>

      <Footer />
    </div>
  );
};

export default PricingPage;
