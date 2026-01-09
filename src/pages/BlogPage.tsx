import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = ["All", "AI & ML", "Product Updates", "Industry Insights", "Tutorials", "Company News"];

const articles = [
  {
    id: 1,
    title: "The Future of Predictive Analytics in Enterprise",
    excerpt: "Discover how AI-powered predictive analytics is transforming decision-making across industries.",
    category: "AI & ML",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    date: "Jan 5, 2026",
    readTime: "8 min read",
    featured: true,
  },
  {
    id: 2,
    title: "Introducing Get-Ryze 2.0: Next-Gen Dashboard",
    excerpt: "We're excited to announce our biggest product update yet with enhanced visualization tools.",
    category: "Product Updates",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    date: "Jan 3, 2026",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: 3,
    title: "How Retail Giants Are Using AI to Boost Sales",
    excerpt: "Case study: Learn how top retailers increased revenue by 40% with data-driven insights.",
    category: "Industry Insights",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    date: "Dec 28, 2025",
    readTime: "10 min read",
    featured: false,
  },
  {
    id: 4,
    title: "Getting Started with Custom AI Models",
    excerpt: "A step-by-step guide to building and deploying your first custom AI model on our platform.",
    category: "Tutorials",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
    date: "Dec 20, 2025",
    readTime: "12 min read",
    featured: false,
  },
  {
    id: 5,
    title: "Get-Ryze Raises $25M Series A",
    excerpt: "We're thrilled to announce our Series A funding to accelerate AI innovation.",
    category: "Company News",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&h=400&fit=crop",
    date: "Dec 15, 2025",
    readTime: "4 min read",
    featured: false,
  },
  {
    id: 6,
    title: "Understanding Neural Network Architectures",
    excerpt: "Deep dive into the neural network architectures powering modern AI applications.",
    category: "AI & ML",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    date: "Dec 10, 2025",
    readTime: "15 min read",
    featured: false,
  },
];

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredArticles = filteredArticles.filter((a) => a.featured);
  const regularArticles = filteredArticles.filter((a) => !a.featured);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Insights & <span className="text-gradient">Resources</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Stay updated with the latest in AI, product news, and industry insights.
                </p>
              </div>
            </ScrollReveal>

            {/* Search & Filters */}
            <ScrollReveal delay={0.1}>
              <div className="max-w-4xl mx-auto mb-12 space-y-6">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 py-6 text-lg bg-card border-border"
                  />
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {categories.map((category) => (
                    <Badge
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      className={`cursor-pointer px-4 py-2 text-sm transition-colors ${
                        selectedCategory === category
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-primary/10"
                      }`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <section className="pb-16">
            <div className="container mx-auto px-6">
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-foreground mb-8">Featured</h2>
              </ScrollReveal>
              <StaggerContainer className="grid md:grid-cols-2 gap-8">
                {featuredArticles.map((article) => (
                  <StaggerItem key={article.id}>
                    <Link to="#" className="group block">
                      <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300">
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-6">
                          <Badge variant="secondary" className="mb-3">{article.category}</Badge>
                          <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{article.date}</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {article.readTime}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        )}

        {/* All Articles */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-foreground mb-8">
                {selectedCategory === "All" ? "All Articles" : selectedCategory}
              </h2>
            </ScrollReveal>
            {regularArticles.length === 0 && featuredArticles.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
              </div>
            ) : (
              <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularArticles.map((article) => (
                  <StaggerItem key={article.id}>
                    <Link to="#" className="group block h-full">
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
                              Read more <ArrowRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
