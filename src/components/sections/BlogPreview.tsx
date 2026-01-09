import { Link } from "react-router-dom";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ArrowRight } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "The Future of Predictive Analytics in Enterprise",
    excerpt: "Discover how AI-powered predictive analytics is transforming decision-making.",
    category: "AI & ML",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    date: "Jan 5, 2026",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Introducing Get-Ryze 2.0: Next-Gen Dashboard",
    excerpt: "We're excited to announce our biggest product update yet.",
    category: "Product Updates",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
    date: "Jan 3, 2026",
    readTime: "5 min read",
  },
  {
    id: 3,
    title: "How Retail Giants Are Using AI to Boost Sales",
    excerpt: "Case study: Learn how top retailers increased revenue by 40%.",
    category: "Industry Insights",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
    date: "Dec 28, 2025",
    readTime: "10 min read",
  },
];

export const BlogPreview = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              From Our Blog
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Latest Insights & Updates
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stay informed with the latest trends in AI and product updates from our team.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-3 gap-8 mb-12">
          {articles.map((article) => (
            <StaggerItem key={article.id}>
              <Link to="/blog" className="group block h-full">
                <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <Badge variant="secondary" className="w-fit mb-3">{article.category}</Badge>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-1">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </span>
                      <span className="flex items-center gap-1 text-primary group-hover:gap-2 transition-all">
                        Read <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal>
          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/blog" className="inline-flex items-center gap-2">
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
