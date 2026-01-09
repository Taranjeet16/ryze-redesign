import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { MapPin, Clock, DollarSign, Users, Zap, Heart, Coffee, Check, Loader2, X } from "lucide-react";

const applicationSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  position: z.string().min(1, "Please select a position"),
  resume: z.string().trim().url("Please enter a valid URL").max(500).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional(),
});

type ApplicationData = z.infer<typeof applicationSchema>;

const perks = [
  { icon: DollarSign, title: "Competitive Salary", description: "Top-tier compensation with equity options" },
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive health, dental, and vision coverage" },
  { icon: Clock, title: "Flexible Hours", description: "Work when you're most productive" },
  { icon: MapPin, title: "Remote First", description: "Work from anywhere in the world" },
  { icon: Coffee, title: "Unlimited PTO", description: "Take the time you need to recharge" },
  { icon: Zap, title: "Learning Budget", description: "$2,500 annual learning & development" },
];

const jobs = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$150k - $200k",
    description: "Build and scale our AI-powered dashboard used by thousands of marketers worldwide.",
  },
  {
    id: 2,
    title: "Machine Learning Engineer",
    department: "AI/ML",
    location: "Remote / SF",
    type: "Full-time",
    salary: "$180k - $250k",
    description: "Develop and optimize ML models for ad performance prediction and optimization.",
  },
  {
    id: 3,
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    salary: "$130k - $170k",
    description: "Shape the future of AI-powered marketing tools with intuitive, beautiful interfaces.",
  },
  {
    id: 4,
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Remote / NYC",
    type: "Full-time",
    salary: "$90k - $120k",
    description: "Help enterprise clients achieve breakthrough results with our platform.",
  },
];

const CareersPage = () => {
  const [selectedJob, setSelectedJob] = useState<typeof jobs[0] | null>(null);
  const [formData, setFormData] = useState<ApplicationData>({
    name: "",
    email: "",
    position: "",
    resume: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationData, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleApply = (job: typeof jobs[0]) => {
    setSelectedJob(job);
    setFormData((prev) => ({ ...prev, position: job.title }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = applicationSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ApplicationData, string>> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof ApplicationData] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setStatus("success");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-20 bg-hero-gradient">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">We're Hiring!</Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Join the <span className="text-gradient">AI Revolution</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Help us build the future of AI-powered marketing. We're looking for passionate people who want to make an impact.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Culture & Perks */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-center text-foreground mb-4">Why Join Get-Ryze?</h2>
              <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                We believe in creating an environment where talented people can do their best work.
              </p>
            </ScrollReveal>
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {perks.map((perk) => (
                <StaggerItem key={perk.title}>
                  <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <perk.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{perk.title}</h3>
                    <p className="text-muted-foreground">{perk.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Job Listings */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">Open Positions</h2>
                  <p className="text-muted-foreground">{jobs.length} roles available</p>
                </div>
                <Users className="w-10 h-10 text-primary/30" />
              </div>
            </ScrollReveal>
            <StaggerContainer className="space-y-4">
              {jobs.map((job) => (
                <StaggerItem key={job.id}>
                  <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="text-xl font-semibold text-foreground">{job.title}</h3>
                          <Badge variant="secondary">{job.department}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-3">{job.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" /> {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" /> {job.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" /> {job.salary}
                          </span>
                        </div>
                      </div>
                      <Button onClick={() => handleApply(job)}>Apply Now</Button>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Application Modal */}
        <AnimatePresence>
          {selectedJob && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedJob(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-card border border-border rounded-2xl p-6 max-h-[90vh] overflow-y-auto"
              >
                {status === "success" ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Application Submitted!</h3>
                    <p className="text-muted-foreground mb-6">
                      Thanks for applying to {selectedJob.title}. We'll be in touch soon.
                    </p>
                    <Button onClick={() => { setSelectedJob(null); setStatus("idle"); }}>Close</Button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">Apply for {selectedJob.title}</h3>
                        <p className="text-sm text-muted-foreground">{selectedJob.department} • {selectedJob.location}</p>
                      </div>
                      <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Full Name *</label>
                        <Input
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={errors.name ? "border-destructive" : ""}
                        />
                        {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Email *</label>
                        <Input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={errors.email ? "border-destructive" : ""}
                        />
                        {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Resume/LinkedIn URL</label>
                        <Input
                          value={formData.resume}
                          onChange={(e) => setFormData({ ...formData, resume: e.target.value })}
                          placeholder="https://linkedin.com/in/..."
                          className={errors.resume ? "border-destructive" : ""}
                        />
                        {errors.resume && <p className="text-sm text-destructive mt-1">{errors.resume}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Why do you want to join?</label>
                        <Textarea
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={4}
                          className={errors.message ? "border-destructive" : ""}
                        />
                        {errors.message && <p className="text-sm text-destructive mt-1">{errors.message}</p>}
                      </div>
                      <Button type="submit" className="w-full" disabled={status === "loading"}>
                        {status === "loading" ? <Loader2 className="w-4 h-4 animate-spin" /> : "Submit Application"}
                      </Button>
                    </form>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default CareersPage;
