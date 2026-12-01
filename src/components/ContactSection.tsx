"use client";

import { Mail, Phone, MapPin, Send, MessageCircle, Calendar } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); alert("Thank you! I'll get back to you soon."); };

  return (
    <section id="contact" className="py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="wow animate__bounceInDown glass text-gold text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block">Let&apos;s Connect</span>
          <h2 className="wow animate__fadeInUp text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins)] mt-4" data-wow-delay="0.1s">
            Ready to Grow Your <span className="wow animate__swing text-gold inline-block text-glow" data-wow-delay="1s">Brand</span>?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="wow animate__fadeInLeft">
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 md:p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="wow animate__fadeInLeft" data-wow-delay="0.2s">
                  <label className="block text-sm font-medium mb-1.5">Name</label>
                  <input type="text" required className="w-full px-3 py-2.5 glass rounded-xl focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all text-white placeholder:text-light-gray/50 text-sm" placeholder="Your name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="wow animate__fadeInRight" data-wow-delay="0.3s">
                  <label className="block text-sm font-medium mb-1.5">Email</label>
                  <input type="email" required className="w-full px-3 py-2.5 glass rounded-xl focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all text-white placeholder:text-light-gray/50 text-sm" placeholder="your@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="wow animate__fadeInLeft" data-wow-delay="0.4s">
                  <label className="block text-sm font-medium mb-1.5">Phone</label>
                  <input type="tel" className="w-full px-3 py-2.5 glass rounded-xl focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all text-white placeholder:text-light-gray/50 text-sm" placeholder="+880 1XXX-XXXXXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </div>
                <div className="wow animate__fadeInRight" data-wow-delay="0.5s">
                  <label className="block text-sm font-medium mb-1.5">Service</label>
                  <select className="w-full px-3 py-2.5 glass rounded-xl focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all text-white text-sm" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })}>
                    <option value="">Select a service</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="creative-design">Creative Design</option>
                    <option value="copywriting">Copywriting</option>
                    <option value="all">All Services</option>
                  </select>
                </div>
              </div>
              <div className="wow animate__fadeInUp" data-wow-delay="0.6s">
                <label className="block text-sm font-medium mb-1.5">Message</label>
                <textarea rows={4} required className="w-full px-3 py-2.5 glass rounded-xl focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all text-white placeholder:text-light-gray/50 resize-none text-sm" placeholder="Tell me about your project..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
              </div>
              <button type="submit" className="wow animate__bounceIn w-full py-3 glass-btn-primary font-bold rounded-full flex items-center justify-center gap-2 text-sm" data-wow-delay="0.7s">
                <Send size={16} className="icon-glow" /> Send Message
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="space-y-3">
              {[
                { icon: Mail, title: "Email", value: "himelroyinfo@gmail.com" },
                { icon: Phone, title: "Phone", value: "01904642577" },
                { icon: MapPin, title: "Location", value: "Dhaka, Bangladesh" },
              ].map((item, i) => (
                <div key={item.title} className={`wow animate__fadeInRight glass-card flex items-center gap-3 p-3 rounded-xl`} data-wow-delay={`${0.2 + i * 0.1}s`}>
                  <div className="wow animate__rotateIn w-10 h-10 icon-gradient-glow rounded-lg flex items-center justify-center shrink-0 icon-glow-container" data-wow-delay={`${0.3 + i * 0.1}s`}>
                    <item.icon size={18} className="text-gold icon-glow" />
                  </div>
                  <div>
                    <h4 className="wow animate__fadeIn font-semibold text-sm" data-wow-delay={`${0.4 + i * 0.1}s`}>{item.title}</h4>
                    <p className="wow animate__fadeIn text-light-gray text-xs" data-wow-delay={`${0.45 + i * 0.1}s`}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="wow animate__fadeInUp grid grid-cols-3 gap-3" data-wow-delay="0.6s">
              <a href="https://wa.me/8801904642577" target="_blank" rel="noopener noreferrer" className="wow animate__bounceInLeft glass-card flex flex-col items-center gap-1.5 p-3 rounded-xl" data-wow-delay="0.7s">
                <MessageCircle size={20} className="text-gold icon-glow" /><span className="text-[10px] text-light-gray">WhatsApp</span>
              </a>
              <a href="#" className="wow animate__bounceInUp glass-card flex flex-col items-center gap-1.5 p-3 rounded-xl" data-wow-delay="0.8s">
                <Calendar size={20} className="text-gold icon-glow" /><span className="text-[10px] text-light-gray">Schedule</span>
              </a>
              <a href="mailto:himelroyinfo@gmail.com" className="wow animate__bounceInRight glass-card flex flex-col items-center gap-1.5 p-3 rounded-xl" data-wow-delay="0.9s">
                <Mail size={20} className="text-gold icon-glow" /><span className="text-[10px] text-light-gray">Email Me</span>
              </a>
            </div>

            <div className="wow animate__zoomIn glass-card w-full h-36 rounded-xl flex items-center justify-center" data-wow-delay="1s">
              <div className="text-center text-light-gray">
                <MapPin size={24} className="mx-auto mb-1 text-gold icon-glow" /><p className="text-xs">Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
