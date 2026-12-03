"use client";

import { Target, Palette, PenTool, ArrowRight } from "lucide-react";

const services = [
  { icon: Target, title: "Digital Marketing", subtitle: "AI-Enhanced Strategies", features: ["SEO & SEM Optimization (AI keyword research)", "Meta & Google Ads Management (AI bid optimization)", "Social Media Marketing (AI content scheduling)", "Email Marketing Automation (AI personalization)", "Analytics & Performance Tracking"] },
  { icon: Palette, title: "Creative Design", subtitle: "Visuals That Captivate", features: ["Brand Identity & Logo Design", "Social Media Graphics & Posts", "Marketing Collateral (Brochures, Flyers)", "UI/UX Design for Websites & Apps", "AI-Assisted Design Workflows"] },
  { icon: PenTool, title: "Copywriting", subtitle: "Words That Convert", features: ["Ad Copy & Landing Page Content", "Email Sequences & Newsletters", "Blog Posts & SEO Content", "Product Descriptions", "AI-Assisted Content Strategy"] },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="wow animate__bounceInDown glass text-gold text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block">What I Offer</span>
          <h2 className="wow animate__fadeInUp text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins)] mt-4 mb-3" data-wow-delay="0.1s">
            Services That <span className="wow animate__wobble text-gold inline-block text-glow" data-wow-delay="1s">Drive Results</span>
          </h2>
          <p className="wow animate__fadeIn text-light-gray max-w-2xl mx-auto text-sm md:text-base" data-wow-delay="0.2s">Leveraging AI tools for smarter, faster, better marketing</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div key={service.title} className={`wow animate__fadeInUp glass-card group relative rounded-2xl p-5 md:p-6`} data-wow-delay={`${index * 0.2}s`}>
              <div className="absolute inset-0 rounded-2xl bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="wow animate__rotateIn w-12 h-12 icon-gradient-glow rounded-xl flex items-center justify-center mb-4 icon-glow-container" data-wow-delay={`${index * 0.2 + 0.3}s`}>
                  <service.icon size={24} className="text-gold icon-glow" />
                </div>
                <h3 className="wow animate__fadeInRight text-lg font-bold font-[family-name:var(--font-poppins)] mb-1" data-wow-delay={`${index * 0.2 + 0.3}s`}>{service.title}</h3>
                <p className="wow animate__fadeInRight text-gold text-sm mb-4" data-wow-delay={`${index * 0.2 + 0.35}s`}>{service.subtitle}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className={`wow animate__fadeInLeft flex items-start gap-2 text-light-gray text-sm`} data-wow-delay={`${index * 0.2 + 0.4 + i * 0.05}s`}>
                      <span className="text-gold mt-0.5">✓</span>{feature}
                    </li>
                  ))}
                </ul>
                <button className="wow animate__bounceIn glass-btn-outline mt-4 flex items-center gap-2 text-sm font-semibold px-4 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" data-wow-delay={`${index * 0.2 + 0.7}s`}>
                  Learn More <ArrowRight size={14} className="icon-glow" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
