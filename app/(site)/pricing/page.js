import Pricing from "@/components/Pricing";
import { Section } from "@/components/ui";

export default function PricingPage() {
  return (
    <div className="bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10">
      <Section title="Pricing and Pro Plans" sub="Free to start. Upgrade with Stripe for unlimited posts, a verified badge or priority booking. Cancel anytime.">
        <Pricing />
      </Section>
    </div>
  );
}
