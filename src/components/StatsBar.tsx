"use client";

import { useEffect, useState, useRef } from "react";

const stats = [
  { value: 150, suffix: "+", label: "Clients", sublabel: "Managed" },
  { value: 200, suffix: "+", label: "Projects", sublabel: "Delivered" },
  { value: 4, suffix: "+", label: "Years", sublabel: "Experience" },
  { value: 20, prefix: "$ ", suffix: "k+", label: "Total Ad Spend", sublabel: "(Approx.)" },
];

function AnimatedCounter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);
  const sectionRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;
    const animateCount = (target: number) => {
      const duration = 2000;
      let start: number | null = null;
      setCount(0);

      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeOut * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setCount(target);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const parentSection = el.closest("section");
    if (!parentSection) {
      hasAnimatedRef.current = true;
      animateCount(value);
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          animateCount(value);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(parentSection);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <span ref={sectionRef}>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section className="py-6 md:py-8 bg-card-dark relative overflow-hidden">
      {/* Glow background effect */}
      <div className="absolute inset-0 bg-linear-to-r from-gold/5 via-transparent to-gold/5 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="wow animate__zoomInUp text-center relative card-glow rounded-xl py-3" data-wow-delay={`${index * 0.15}s`}>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gold mb-1 font-[family-name:var(--font-poppins)] text-glow-strong">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="wow animate__fadeInUp text-white font-semibold text-sm md:text-base" data-wow-delay={`${index * 0.15 + 0.4}s`}>{stat.label}</div>
              <div className="wow animate__fadeInUp text-light-gray text-xs md:text-sm" data-wow-delay={`${index * 0.15 + 0.5}s`}>{stat.sublabel}</div>
              {index < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-10 bg-linear-to-b from-transparent via-gold/40 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
