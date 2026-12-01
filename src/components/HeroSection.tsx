"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Download, Briefcase } from "lucide-react";
import Image from "next/image";
import { basePath } from "@/lib/paths";

const roles = ["Digital Marketer", "Creative Designer", "Copywriter"];

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex items-center pt-24 pb-8 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="wow animate__zoomIn absolute top-20 left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-float" data-wow-duration="2s" />
        <div className="wow animate__zoomIn absolute bottom-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-float-delayed" data-wow-duration="2s" data-wow-delay="0.5s" />
        <div className="wow animate__zoomIn absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-gold/5 rounded-full blur-3xl animate-float-slow" data-wow-duration="2s" data-wow-delay="1s" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side */}
          <div>
            <span className="wow animate__bounceInDown glass inline-block px-4 py-1.5 text-gold text-sm rounded-full mb-5" style={{ border: "1px solid rgba(245,166,35,0.3)" }} data-wow-delay="0.2s">
              AI-Powered Digital Marketing Expert
            </span>

            <h1 className="wow animate__fadeInLeft text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-poppins)] mb-3" data-wow-delay="0.3s">
              Hi, I&apos;m <span className="wow animate__rubberBand text-gold inline-block text-glow-strong" data-wow-delay="1.5s">Himel Roy</span>
            </h1>

            <div className="wow animate__fadeInLeft text-xl sm:text-2xl text-light-gray mb-4 h-8" data-wow-delay="0.4s">
              <Typewriter roles={roles} />
            </div>

            <p className="wow animate__fadeIn text-base text-light-gray max-w-lg mb-6" data-wow-delay="0.6s">
              I help brands grow with data-driven marketing strategies,
              eye-catching designs, and persuasive copy that converts.
            </p>

            <div className="wow animate__fadeInUp flex flex-wrap gap-3 mb-8" data-wow-delay="0.7s">
              <a href="#portfolio" className="wow animate__jackInTheBox glass-btn-primary px-5 py-2.5 font-semibold rounded-full flex items-center gap-2 text-sm" data-wow-delay="1s">
                <Briefcase size={16} className="icon-glow" /> View My Work
              </a>
              <a href="#contact" className="wow animate__jackInTheBox glass-btn-outline px-5 py-2.5 font-semibold rounded-full flex items-center gap-2 text-sm" data-wow-delay="1.1s">
                Hire Me <ArrowRight size={16} className="icon-glow" />
              </a>
              <a href="#" className="wow animate__jackInTheBox px-5 py-2.5 text-light-gray hover:text-gold font-semibold transition-all duration-300 flex items-center gap-2 text-sm glow-btn rounded-full" data-wow-delay="1.2s">
                <Download size={16} className="icon-glow" /> Download CV
              </a>
            </div>

            <div className="wow animate__fadeInUp glass-strong rounded-2xl p-4 inline-flex flex-wrap gap-4 md:gap-6 text-sm" data-wow-delay="0.9s">
              {[
                { value: "150+", label: "Clients" },
                { value: "200+", label: "Projects" },
                { value: "4+", label: "Years" },
                { value: "95%", label: "Success Rate" },
              ].map((stat, i) => (
                <div key={i} className={`wow animate__swing flex items-center gap-1.5`} data-wow-delay={`${1.3 + i * 0.1}s`}>
                  <span className="text-gold font-bold text-glow">{stat.value}</span>
                  <span className="text-light-gray">{stat.label}</span>
                  {i < 3 && <span className="text-light-gray/50">•</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="wow animate__fadeInRight relative flex justify-center" data-wow-delay="0.5s">
            <div className="relative">
              <div className="wow animate__pulse absolute inset-0 bg-gold/20 rounded-3xl blur-2xl animate-pulse-glow" data-wow-iteration="infinite" />
              <div className="wow animate__flipInY relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden border-2 border-gold/30 glow-gold animate-pulse-glow" data-wow-delay="0.8s">
                <Image src={`${basePath}/portfolio-1.jpg`} alt="Himel Roy" fill className="object-cover" priority />
              </div>

              <div className="wow animate__bounceInRight absolute -top-3 -right-3 px-3 py-1.5 glass-strong rounded-xl animate-bounce" style={{ border: "1px solid rgba(245,166,35,0.3)" }} data-wow-delay="1.2s">
                <span className="text-xs font-semibold text-gold">Meta Ads Certified</span>
              </div>
              <div className="wow animate__bounceInLeft absolute -bottom-3 -left-3 px-3 py-1.5 glass-strong rounded-xl animate-bounce" style={{ animationDelay: "1s", border: "1px solid rgba(245,166,35,0.3)" }} data-wow-delay="1.4s">
                <span className="text-xs font-semibold text-gold">Google Ads Pro</span>
              </div>
              <div className="wow animate__bounceInUp hidden sm:block absolute top-1/4 -left-6 px-2.5 py-1 glass-strong rounded-lg animate-bounce" style={{ animationDelay: "0.5s", border: "1px solid rgba(245,166,35,0.3)" }} data-wow-delay="1.6s">
                <span className="text-[10px] font-semibold text-gold">Top Rated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Typewriter({ roles }: { roles: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentIndex];
    const typeSpeed = isDeleting ? 50 : 100;
    const timeout = setTimeout(() => {
      if (!isDeleting && currentText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % roles.length);
      } else {
        setCurrentText(isDeleting ? currentRole.slice(0, currentText.length - 1) : currentRole.slice(0, currentText.length + 1));
      }
    }, typeSpeed);
    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentIndex, roles]);

  return (
    <span className="text-gold font-semibold">
      {currentText}<span className="animate-pulse">|</span>
    </span>
  );
}
