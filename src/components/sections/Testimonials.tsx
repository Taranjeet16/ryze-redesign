import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Get-Ryze.ai transformed how we handle customer data. The AI insights have directly contributed to a 40% increase in our conversion rates.",
    author: "Sarah Chen",
    role: "VP of Growth",
    company: "TechScale Inc.",
    avatar: "SC",
  },
  {
    quote: "The automation capabilities are incredible. We've saved over 200 hours per month on repetitive tasks, allowing our team to focus on strategy.",
    author: "Michael Rodriguez",
    role: "Head of Operations",
    company: "DataFlow Systems",
    avatar: "MR",
  },
  {
    quote: "Implementation was seamless, and the ROI was visible within the first month. This is enterprise AI that actually delivers on its promises.",
    author: "Emily Watson",
    role: "CEO",
    company: "InnovateLabs",
    avatar: "EW",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Loved by teams{" "}
            <span className="text-gradient">worldwide</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            See what industry leaders are saying about Get-Ryze.ai
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="relative p-8 rounded-2xl bg-card-gradient border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/90 leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-border">
          {[
            { value: "500+", label: "Companies" },
            { value: "10M+", label: "Data Points Analyzed" },
            { value: "99.9%", label: "Uptime" },
            { value: "4.9/5", label: "Customer Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
