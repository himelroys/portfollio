"use client";

import { Check, Zap } from "lucide-react";

const plans = [
  { name: "Starter", price: "৳5,000", period: "/mo", description: "Perfect for small businesses starting out", features: ["Basic social media management", "10 graphics/month", "Basic reporting", "Email support", "1 platform management"], cta: "Get Started", highlighted: false },
  { name: "Professional", price: "৳15,000", period: "/mo", description: "Best for growing businesses", features: ["Full digital marketing suite", "30 graphics/month", "Advanced analytics + AI insights", "Priority support", "3 platforms management", "Monthly strategy calls"], cta: "Most Popular", highlighted: true },
  { name: "Enterprise", price: "Custom", period: "", description: "For large-scale operations", features: ["Dedicated marketing team", "Unlimited designs", "White-label solutions", "24/7 support", "All platforms", "Custom integrations"], cta: "Contact Me", highlighted: false },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="wow animate__bounceInDown glass text-gold text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block">Investment</span>
          <h2 className="wow animate__fadeInUp text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins)] mt-4" data-wow-delay="0.1s">
            Flexible <span className="wow animate__swing text-gold inline-block text-glow" data-wow-delay="1s">Packages</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 items-center">
          {plans.map((plan, index) => (
            <div key={plan.name} className={`wow animate__fadeInUp relative rounded-2xl p-5 md:p-6 transition-all duration-500 ${plan.highlighted ? "glass-strong border-2 border-gold scale-[1.02] shadow-lg shadow-gold/10" : "glass-card"}`} data-wow-delay={`${index * 0.2}s`}>
              {plan.highlighted && (
                <div className="wow animate__bounceIn absolute -top-3 left-1/2 -translate-x-1/2 glass-btn-primary px-3 py-0.5 text-xs font-bold rounded-full flex items-center gap-1" data-wow-delay="0.5s">
                  <Zap size={12} className="icon-glow" /> Most Popular
                </div>
              )}
              <h3 className="wow animate__fadeInRight text-lg font-bold font-[family-name:var(--font-poppins)] mb-1" data-wow-delay={`${index * 0.2 + 0.2}s`}>{plan.name}</h3>
              <div className="wow animate__flipInX flex items-baseline gap-1 mb-1" data-wow-delay={`${index * 0.2 + 0.3}s`}>
                <span className="text-3xl font-bold text-gold">{plan.price}</span>
                <span className="text-light-gray text-sm">{plan.period}</span>
              </div>
              <p className="wow animate__fadeIn text-light-gray text-xs mb-4" data-wow-delay={`${index * 0.2 + 0.35}s`}>{plan.description}</p>
              <ul className="space-y-2 mb-5">
                {plan.features.map((feature, i) => (
                  <li key={i} className={`wow animate__fadeInLeft flex items-start gap-2 text-xs`} data-wow-delay={`${index * 0.2 + 0.4 + i * 0.05}s`}>
                    <Check size={14} className="text-gold mt-0.5 shrink-0 icon-glow" />
                    <span className="text-light-gray">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`wow animate__bounceIn block text-center py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${plan.highlighted ? "glass-btn-primary" : "glass-btn-outline"}`} data-wow-delay={`${index * 0.2 + 0.7}s`}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
