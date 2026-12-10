import { Button } from "@/components/ui/button";
import { useFormFeedback } from "@/hooks/useFormFeedback";
import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "@/hooks/use-toast";
import { submitForm } from "@/lib/submitForm";

export const NewsletterForm = ({ className = "mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center" }: { className?: string }) => {
  const a11y = useFormFeedback();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!a11y.validate(e.currentTarget)) return;
    setLoading(true);
    const res = await submitForm({
      formSource: "newsletter",
      fullName: "Newsletter Subscriber",
      email,
      message: "Subscribed to newsletter",
    });
    setLoading(false);
    if (!res.ok) {
      a11y.setStatus("Subscription failed. Please try again.");
      toast({ title: "Subscription failed", description: "Please try again.", variant: "destructive" });
      return;
    }
    toast({ title: "Subscribed", description: "Thank you for joining our mailing list." });
    a11y.setStatus("Thank you for joining our mailing list.");
    setEmail("");
  };

  return (
          <form noValidate aria-label="Newsletter subscription" onSubmit={handleSubmit} className={`${className} flex-wrap items-end`}>
            <div className="w-full min-w-0 flex-1 sm:w-auto">
            <label htmlFor="newsletter-email" className="mb-2 block text-base">Email address (required)</label>
            <input
              id="newsletter-email"
              autoComplete="email"
              {...a11y.field("newsletter-email")}
              type="email"
              maxLength={255}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-base text-foreground transition-colors duration-200 input-gold-focus focus:outline-none"
            />
            {a11y.error("newsletter-email")}
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="shrink-0 rounded-md bg-secondary px-8 py-3 text-sm font-semibold text-secondary-foreground transition-all duration-300 disabled:opacity-60"
            >
              {loading ? "..." : "Subscribe"}
            </Button>
            <div className="basis-full">{a11y.feedback}</div>
          </form>
  );
};

const NewsletterSection = () => {
  return (
    <section className="section-padding relative overflow-hidden bg-card">
      <div className="deco-orb right-0 bottom-0 h-56 w-56 bg-forest-light" />
      <div className="relative mx-auto max-w-2xl text-center">
        <ScrollReveal>
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Stay Connected.
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
            Get practical inclusion resources, DOE updates and upcoming training.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <NewsletterForm />
        </ScrollReveal>
      </div>
    </section>
  );
};

export default NewsletterSection;