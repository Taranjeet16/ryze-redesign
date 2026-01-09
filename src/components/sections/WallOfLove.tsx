import { motion } from "framer-motion";
import { Heart, Quote, Linkedin } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

const testimonials = [
  {
    type: "quote",
    quote: "RYZE'S AI-DRIVEN ADS OUTPERFORM HUMAN OPTIMIZATION BY A HUGE MARGIN.",
    author: "Mathilde Biggs",
    role: "CEO MotifDigital Agency",
    image: null,
    featured: true,
  },
  {
    type: "stat",
    value: "+63%",
    label: "better ROAS after switching to AI agents",
  },
  {
    type: "testimonial",
    quote: "Got the whole team up and running in a day. Super easy to pick up",
    company: "Speedy",
    logo: "🚀",
  },
  {
    type: "linkedin",
    author: "Daniel Amezquita",
    role: "Global Ads Strategy - Glava",
    quote: "Broke down performance by asset—thumbnails, headlines, everything. Suggested swaps based on real data.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    type: "quote",
    quote: "Finally, an AI tool that actually understands paid media. The creative analysis alone saved us $50k/month.",
    author: "James Wilson",
    role: "CMO, ScaleUp Agency",
    featured: false,
  },
  {
    type: "stat",
    value: "4.2x",
    label: "average ROAS improvement in first 30 days",
  },
];

export const WallOfLove = () => {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Wall of <span className="text-accent">Love</span>{" "}
              <Heart className="inline-block w-10 h-10 text-accent fill-accent" />
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join thousands of marketers achieving breakthrough results with AI
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -5 }}
                className={`rounded-2xl p-6 h-full ${
                  item.type === "quote" && item.featured
                    ? "bg-foreground text-background col-span-1"
                    : item.type === "stat"
                    ? "bg-muted border border-border"
                    : "bg-card border border-border"
                }`}
              >
                {item.type === "quote" && (
                  <>
                    <Quote className={`w-8 h-8 mb-4 ${item.featured ? "text-background/30" : "text-primary/30"}`} />
                    <p className={`text-lg font-bold mb-6 ${item.featured ? "text-background" : "text-foreground"}`}>
                      "{item.quote}"
                    </p>
                    <div>
                      <p className={`font-semibold ${item.featured ? "text-background" : "text-foreground"}`}>
                        {item.author}
                      </p>
                      <p className={`text-sm ${item.featured ? "text-background/70" : "text-muted-foreground"}`}>
                        {item.role}
                      </p>
                    </div>
                  </>
                )}

                {item.type === "stat" && (
                  <div className="text-center py-4">
                    <p className="text-5xl font-bold text-gradient mb-2">{item.value}</p>
                    <p className="text-muted-foreground">{item.label}</p>
                  </div>
                )}

                {item.type === "testimonial" && (
                  <>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{item.logo}</span>
                      <span className="font-bold text-primary text-xl">{item.company}</span>
                    </div>
                    <p className="text-muted-foreground">{item.quote}</p>
                  </>
                )}

                {item.type === "linkedin" && (
                  <>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.author}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-semibold text-foreground">{item.author}</p>
                          <p className="text-xs text-muted-foreground">{item.role}</p>
                        </div>
                      </div>
                      <Linkedin className="w-5 h-5 text-[#0077B5]" />
                    </div>
                    <p className="text-muted-foreground">{item.quote}</p>
                  </>
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
