"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { basePath } from "@/lib/paths";

const skills = ["SEO", "Meta Ads", "Google Ads", "Canva", "Photoshop", "Copywriting", "Brand Strategy", "Email Marketing"];

export default function AboutSection() {
  return (
    <section id="about" className="py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left - Image */}
          <div className="wow animate__fadeInLeft relative">
            <div className="relative w-full max-w-md mx-auto">
              <div className="wow animate__flipInY relative w-full aspect-[4/3] rounded-2xl overflow-hidden glow-gold bg-white" style={{ border: "2px solid rgba(245,166,35,0.25)" }} data-wow-delay="0.3s">
                <Image src={`${basePath}/portfolio-2.jpg`} alt="Himel Roy at work" fill className="object-contain" />
              </div>
              <div className="wow animate__zoomIn absolute -top-4 -right-4 w-40 h-40 bg-gold/10 rounded-2xl z-0" data-wow-delay="0.5s" />
              <div className="wow animate__zoomIn absolute -bottom-4 -left-4 w-40 h-40 glass-strong rounded-2xl z-0" data-wow-delay="0.6s" />
              <div className="wow animate__fadeIn absolute -right-6 top-1/2 -translate-y-1/2">
                <div className="text-xs text-gold/60 font-semibold tracking-widest whitespace-nowrap animate-pulse" style={{ writingMode: "vertical-rl" }}>
                  MARKETING • DESIGN • COPYWRITING • STRATEGY •
                </div>
              </div>
            </div>
          </div>

          {/* Right - Text */}
          <div>
            <span className="wow animate__bounceIn glass text-gold text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block">About Me</span>

            <h2 className="wow animate__fadeInRight text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins)] mt-4 mb-4" data-wow-delay="0.2s">
              Transforming Brands with <span className="wow animate__tada text-gold inline-block text-glow" data-wow-delay="1s">Creative Marketing</span> Solutions
            </h2>

            <p className="wow animate__fadeInRight text-light-gray text-base mb-4" data-wow-delay="0.3s">
              I&apos;m Himel Roy, a results-driven digital marketing professional
              specializing in AI-powered marketing strategies, creative design,
              and conversion-focused copywriting. With 3+ years of experience,
              I&apos;ve helped 50+ businesses across Bangladesh grow their online
              presence and increase revenue.
            </p>

            <p className="wow animate__fadeIn text-light-gray mb-2 text-sm" data-wow-delay="0.4s">My approach combines:</p>
            <ul className="space-y-1.5 mb-6">
              {["Data-driven decision making with AI analytics tools", "Visually stunning designs that capture attention", "Persuasive copy that turns visitors into customers"].map((item, i) => (
                <li key={i} className={`wow animate__fadeInLeft flex items-start gap-2 text-light-gray text-sm`} data-wow-delay={`${0.5 + i * 0.1}s`}>
                  <span className="wow animate__rotateIn text-gold mt-0.5 inline-block" data-wow-delay={`${0.6 + i * 0.1}s`}>✓</span>{item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mb-6">
              {skills.map((skill, i) => (
                <span key={skill} className={`wow animate__bounceIn glass-strong px-3 py-1.5 rounded-full text-xs text-light-gray hover:text-gold hover:border-gold/40 transition-all duration-300 glow-gold`} data-wow-delay={`${0.7 + i * 0.05}s`}>
                  {skill}
                </span>
              ))}
            </div>

            <a href="#contact" className="wow animate__bounceInLeft glass-btn-primary inline-flex items-center gap-2 px-5 py-2.5 font-semibold rounded-full text-sm" data-wow-delay="1.2s">
              Let&apos;s Talk <ArrowRight size={16} className="icon-glow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
