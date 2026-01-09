import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Target, Eye, Heart } from "lucide-react";

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Co-Founder",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    bio: "Former Google AI researcher with 15+ years in machine learning.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Marcus Johnson",
    role: "CTO & Co-Founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "Ex-Meta engineer, passionate about scalable AI infrastructure.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Emily Rodriguez",
    role: "VP of Product",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    bio: "Product leader with experience at Salesforce and HubSpot.",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "David Kim",
    role: "Head of Engineering",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    bio: "Built engineering teams at three successful startups.",
    linkedin: "#",
    twitter: "#",
  },
];

const timeline = [
  { year: "2020", title: "Company Founded", description: "Get-Ryze.ai was born from a vision to democratize AI analytics." },
  { year: "2021", title: "Seed Funding", description: "Raised $5M seed round led by top-tier VCs." },
  { year: "2022", title: "Product Launch", description: "Launched our flagship AI analytics platform to the public." },
  { year: "2023", title: "Series A", description: "Secured $25M Series A, expanded to 50+ team members." },
  { year: "2024", title: "Global Expansion", description: "Opened offices in London, Singapore, and expanded to 150+ enterprise clients." },
];

const values = [
  { icon: Target, title: "Mission-Driven", description: "We're committed to making AI accessible and actionable for every business." },
  { icon: Eye, title: "Transparency", description: "We believe in clear, explainable AI that builds trust with our users." },
  { icon: Heart, title: "Customer-First", description: "Every decision we make starts with how it benefits our customers." },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Building the Future of <span className="text-gradient">AI Analytics</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  We're on a mission to transform how businesses understand and leverage their data through the power of artificial intelligence.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
                Our Values
              </h2>
            </ScrollReveal>
            <StaggerContainer className="grid md:grid-cols-3 gap-8">
              {values.map((value) => (
                <StaggerItem key={value.title}>
                  <div className="bg-card border border-border rounded-2xl p-8 text-center h-full">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Meet Our Team
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  A diverse group of experts passionate about AI and helping businesses succeed.
                </p>
              </div>
            </ScrollReveal>
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <StaggerItem key={member.name}>
                  <div className="bg-card border border-border rounded-2xl p-6 text-center group hover:border-primary/50 transition-colors">
                    <div className="relative mb-4 mx-auto w-32 h-32 rounded-full overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                    <p className="text-primary text-sm mb-2">{member.role}</p>
                    <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                    <div className="flex justify-center gap-3">
                      <a href={member.linkedin} className="text-muted-foreground hover:text-primary transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a href={member.twitter} className="text-muted-foreground hover:text-primary transition-colors">
                        <Twitter className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16">
                Our Journey
              </h2>
            </ScrollReveal>
            <div className="max-w-3xl mx-auto">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 pb-12 last:pb-0 border-l-2 border-primary/30"
                >
                  <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-background" />
                  </div>
                  <div className="text-primary font-bold text-lg mb-1">{item.year}</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
