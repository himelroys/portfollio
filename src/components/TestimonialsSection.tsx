"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  { quote: "Himel transformed our online presence. Our leads increased by 300% in just 3 months. Highly recommended!", name: "Rahim Ahmed", company: "TechStart BD", role: "CEO" },
  { quote: "The brand identity Himel created for us perfectly captured our vision. Our customers love the new look!", name: "Sarah Khan", company: "Bloom Fashion", role: "Founder" },
  { quote: "Exceptional copywriting skills. Our email open rates went from 15% to 45% after Himel rewrote our campaigns.", name: "Karim Hassan", company: "GrowthLab", role: "Marketing Director" },
];

export default function TestimonialsSection() {
  return (
    <section className="py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="wow animate__bounceInDown glass text-gold text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block">Client Feedback</span>
          <h2 className="wow animate__fadeInUp text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins)] mt-4" data-wow-delay="0.1s">
            What My <span className="wow animate__swing text-gold inline-block text-glow" data-wow-delay="1s">Clients Say</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className={`wow animate__fadeInUp glass-card relative rounded-2xl p-5 md:p-6`} data-wow-delay={`${index * 0.2}s`}>
              <Quote className="wow animate__rotateInDownLeft text-gold/30 w-8 h-8 mb-3 icon-glow" data-wow-delay={`${index * 0.2 + 0.2}s`} />
              <div className="wow animate__fadeIn flex gap-1 mb-3" data-wow-delay={`${index * 0.2 + 0.25}s`}>
                {[...Array(5)].map((_, i) => (<Star key={i} size={14} className="text-gold fill-gold icon-glow" />))}
              </div>
              <p className="wow animate__fadeIn text-light-gray mb-4 leading-relaxed text-sm" data-wow-delay={`${index * 0.2 + 0.3}s`}>&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="wow animate__fadeInUp flex items-center gap-3" data-wow-delay={`${index * 0.2 + 0.4}s`}>
                <div className="w-10 h-10 icon-gradient-glow rounded-full flex items-center justify-center text-gold font-bold text-sm icon-glow-container">{testimonial.name.charAt(0)}</div>
                <div>
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-light-gray text-xs">{testimonial.role} at {testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
