"use client";

import { Search, LineChart, Paintbrush, TrendingUp } from "lucide-react";

const steps = [
  { icon: Search, number: "01", title: "Discover", description: "Research & Analysis", details: "Deep dive into your brand, audience, and competitors using AI-powered analytics tools." },
  { icon: LineChart, number: "02", title: "Strategize", description: "Build data-driven marketing plan", details: "Create a tailored strategy based on insights, with clear KPIs and growth roadmaps." },
  { icon: Paintbrush, number: "03", title: "Create", description: "Design & write compelling content", details: "Produce stunning visuals and persuasive copy that resonates with your target audience." },
  { icon: TrendingUp, number: "04", title: "Optimize", description: "Monitor, test, and improve", details: "Continuously refine campaigns using AI insights to maximize ROI and performance." },
];

export default function ProcessSection() {
  return (
    <section className="py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="wow animate__bounceInDown glass text-gold text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block">My Process</span>
          <h2 className="wow animate__fadeInUp text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins)] mt-4" data-wow-delay="0.1s">
            4-Step Framework for <span className="wow animate__swing text-gold inline-block text-glow" data-wow-delay="1s">Success</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 relative">
          <div className="hidden lg:block absolute top-14 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-gold/30 to-transparent" />
          {steps.map((step, index) => (
            <div key={step.title} className={`wow animate__fadeInUp relative group`} data-wow-delay={`${index * 0.2}s`}>
              <div className="glass-card bg-card-dark rounded-2xl p-4 md:p-5 h-full">
                <div className="wow animate__flipInX text-3xl font-bold text-gold/20 font-[family-name:var(--font-poppins)] mb-3" data-wow-delay={`${index * 0.2 + 0.3}s`}>{step.number}</div>
                <div className="wow animate__rotateIn w-10 h-10 icon-gradient-glow rounded-xl flex items-center justify-center mb-3 icon-glow-container" data-wow-delay={`${index * 0.2 + 0.35}s`}>
                  <step.icon size={20} className="text-gold icon-glow" />
                </div>
                <h3 className="wow animate__fadeInRight text-lg font-bold font-[family-name:var(--font-poppins)] mb-1" data-wow-delay={`${index * 0.2 + 0.4}s`}>{step.title}</h3>
                <p className="wow animate__fadeIn text-light-gray text-sm mb-3" data-wow-delay={`${index * 0.2 + 0.45}s`}>{step.description}</p>
                <p className="text-light-gray/70 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">{step.details}</p>
              </div>
              <div className="hidden lg:block absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-gold rounded-full border-3 border-navy z-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
