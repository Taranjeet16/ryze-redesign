import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, DollarSign, Clock, Target } from "lucide-react";
import { Link } from "react-router-dom";

const caseStudies = [
  {
    id: 1,
    company: "TechScale Inc.",
    industry: "SaaS",
    logo: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=500&fit=crop",
    challenge: "Struggling to scale paid acquisition efficiently while maintaining ROAS across 15+ ad platforms.",
    solution: "Implemented Get-Ryze AI to automate bid optimization, creative testing, and budget reallocation.",
    results: [
      { metric: "+156%", label: "ROAS Increase" },
      { metric: "-42%", label: "CPA Reduction" },
      { metric: "200hrs", label: "Saved Monthly" },
    ],
    quote: "Get-Ryze transformed our entire paid strategy. We're now scaling profitably for the first time.",
    author: "Sarah Chen",
    role: "VP of Growth",
    featured: true,
  },
  {
    id: 2,
    company: "GrowthLabs Agency",
    industry: "Marketing Agency",
    logo: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    challenge: "Managing 50+ client accounts manually was causing burnout and inconsistent performance.",
    solution: "Deployed AI agents across all client accounts for 24/7 optimization and automated reporting.",
    results: [
      { metric: "50+", label: "Accounts Managed" },
      { metric: "+89%", label: "Client Retention" },
      { metric: "3x", label: "Revenue Growth" },
    ],
    quote: "We went from managing 15 accounts to 50+ without adding headcount. Game changer.",
    author: "Marcus Johnson",
    role: "Founder & CEO",
    featured: false,
  },
  {
    id: 3,
    company: "ShopDirect",
    industry: "E-commerce",
    logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
    challenge: "Seasonal demand spikes made it impossible to maintain profitable ad spend year-round.",
    solution: "AI-powered demand forecasting and dynamic budget allocation across all seasons.",
    results: [
      { metric: "+$2.5M", label: "Revenue Increase" },
      { metric: "4.2x", label: "Peak Season ROAS" },
      { metric: "-65%", label: "Wasted Ad Spend" },
    ],
    quote: "Our Q4 performance was 3x better than previous years. The AI predicted demand perfectly.",
    author: "Emily Rodriguez",
    role: "Head of Digital",
    featured: false,
  },
];

const metrics = [
  { icon: TrendingUp, value: "156%", label: "Avg. ROAS Increase" },
  { icon: DollarSign, value: "$50M+", label: "Ad Spend Optimized" },
  { icon: Clock, value: "10,000+", label: "Hours Saved" },
  { icon: Target, value: "98%", label: "Client Success Rate" },
];

const CaseStudiesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Case Studies</Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Real Results from <span className="text-gradient">Real Clients</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  See how leading companies are achieving breakthrough performance with AI-powered marketing.
                </p>
              </div>
            </ScrollReveal>

            {/* Metrics */}
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
              {metrics.map((metric) => (
                <StaggerItem key={metric.label}>
                  <div className="text-center p-6 rounded-2xl bg-card border border-border">
                    <metric.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <p className="text-3xl font-bold text-gradient mb-1">{metric.value}</p>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Featured Case Study */}
        {caseStudies.filter((c) => c.featured).map((study) => (
          <section key={study.id} className="py-16 bg-muted/30">
            <div className="container mx-auto px-6">
              <ScrollReveal>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <Badge variant="secondary" className="mb-4">{study.industry}</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{study.company}</h2>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">The Challenge</h3>
                        <p className="text-muted-foreground">{study.challenge}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">The Solution</h3>
                        <p className="text-muted-foreground">{study.solution}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-8">
                      {study.results.map((result) => (
                        <div key={result.label} className="text-center p-4 rounded-xl bg-card border border-border">
                          <p className="text-2xl font-bold text-gradient">{result.metric}</p>
                          <p className="text-xs text-muted-foreground">{result.label}</p>
                        </div>
                      ))}
                    </div>
                    <blockquote className="mt-8 p-6 rounded-xl bg-card border-l-4 border-primary">
                      <p className="text-foreground italic mb-4">"{study.quote}"</p>
                      <footer className="text-sm">
                        <span className="font-semibold text-foreground">{study.author}</span>
                        <span className="text-muted-foreground"> — {study.role}, {study.company}</span>
                      </footer>
                    </blockquote>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <img
                      src={study.image}
                      alt={study.company}
                      className="rounded-2xl shadow-elevated w-full"
                    />
                    <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-glow opacity-30 pointer-events-none" />
                  </motion.div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        ))}

        {/* Other Case Studies */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-foreground mb-12">More Success Stories</h2>
            </ScrollReveal>
            <StaggerContainer className="grid md:grid-cols-2 gap-8">
              {caseStudies.filter((c) => !c.featured).map((study) => (
                <StaggerItem key={study.id}>
                  <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all group">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={study.image}
                        alt={study.company}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="secondary">{study.industry}</Badge>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3">{study.company}</h3>
                      <p className="text-muted-foreground mb-4">{study.challenge}</p>
                      <div className="flex gap-4 mb-6">
                        {study.results.slice(0, 2).map((result) => (
                          <div key={result.label}>
                            <p className="text-xl font-bold text-gradient">{result.metric}</p>
                            <p className="text-xs text-muted-foreground">{result.label}</p>
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full group">
                        Read Full Story
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Join hundreds of companies achieving breakthrough results with AI-powered marketing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" asChild>
                <Link to="/contact">Book a Demo</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link to="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudiesPage;
