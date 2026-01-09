import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does Get-Ryze.ai handle my data?",
    answer: "We take data security seriously. All data is encrypted in transit and at rest using industry-standard AES-256 encryption. We're SOC 2 Type II compliant and never share your data with third parties. You maintain full ownership and can export or delete your data at any time.",
  },
  {
    question: "What integrations do you support?",
    answer: "We support 100+ integrations including Salesforce, HubSpot, Slack, Microsoft Teams, Google Workspace, Shopify, and many more. We also offer a robust API for custom integrations. New integrations are added regularly based on customer requests.",
  },
  {
    question: "How long does it take to get started?",
    answer: "Most teams are up and running within 24 hours. Our onboarding wizard guides you through connecting your data sources and configuring your first dashboards. Enterprise customers receive dedicated implementation support.",
  },
  {
    question: "Can I try Get-Ryze.ai before committing?",
    answer: "Absolutely! All plans include a 14-day free trial with full access to features. No credit card required. You can also book a personalized demo with our team to see how Get-Ryze.ai can help your specific use case.",
  },
  {
    question: "What kind of support do you offer?",
    answer: "All plans include email support with response times under 24 hours. Pro plans get priority support with response times under 4 hours. Enterprise customers enjoy 24/7 phone support and a dedicated customer success manager.",
  },
  {
    question: "Is there a limit on the number of users?",
    answer: "Each plan has different user limits. Starter supports up to 5 users, Pro supports up to 25 users, and Enterprise plans include unlimited users. All users get full access to features within your plan.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Frequently asked{" "}
            <span className="text-gradient">questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about Get-Ryze.ai
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card-gradient border border-border rounded-xl px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left text-foreground font-medium py-5 hover:no-underline hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
