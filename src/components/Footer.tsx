"use client";

import { Globe, Users, MessageSquare, AtSign, Heart } from "lucide-react";

const quickLinks = [{ name: "Home", href: "#hero" }, { name: "About", href: "#about" }, { name: "Portfolio", href: "#portfolio" }, { name: "Contact", href: "#contact" }];
const services = [{ name: "Marketing", href: "#services" }, { name: "Design", href: "#services" }, { name: "Copywriting", href: "#services" }, { name: "Pricing", href: "#pricing" }];
const socials = [{ name: "LinkedIn", icon: Globe, href: "#" }, { name: "Instagram", icon: Users, href: "#" }, { name: "Facebook", icon: MessageSquare, href: "#" }, { name: "Twitter", icon: AtSign, href: "#" }];

export default function Footer() {
  return (
    <footer className="glass border-t border-white/5 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="wow animate__fadeInLeft">
            <h3 className="wow animate__bounceIn text-xl font-bold font-[family-name:var(--font-poppins)] text-gold mb-1" data-wow-delay="0.2s">Himel Roy</h3>
            <p className="wow animate__fadeIn text-light-gray text-sm" data-wow-delay="0.3s">Digital Marketer<br />& Creative Designer</p>
          </div>
          <div className="wow animate__fadeInUp" data-wow-delay="0.1s">
            <h4 className="wow animate__flipInX font-semibold mb-3 text-sm" data-wow-delay="0.3s">Quick Links</h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link, i) => (
                <li key={link.name} className={`wow animate__fadeInLeft`}><a href={link.href} className="text-light-gray hover:text-gold transition-colors text-sm" data-wow-delay={`${0.4 + i * 0.05}s`}>{link.name}</a></li>
              ))}
            </ul>
          </div>
          <div className="wow animate__fadeInUp" data-wow-delay="0.2s">
            <h4 className="wow animate__flipInX font-semibold mb-3 text-sm" data-wow-delay="0.4s">Services</h4>
            <ul className="space-y-1.5">
              {services.map((service, i) => (
                <li key={service.name} className={`wow animate__fadeInRight`}><a href={service.href} className="text-light-gray hover:text-gold transition-colors text-sm" data-wow-delay={`${0.5 + i * 0.05}s`}>{service.name}</a></li>
              ))}
            </ul>
          </div>
          <div className="wow animate__fadeInRight" data-wow-delay="0.3s">
            <h4 className="wow animate__flipInX font-semibold mb-3 text-sm" data-wow-delay="0.5s">Social</h4>
            <div className="flex gap-2">
              {socials.map((social, i) => (
                <a key={social.name} href={social.href} className={`wow animate__bounceIn w-9 h-9 icon-gradient-glow rounded-full flex items-center justify-center hover:bg-gold/20 hover:text-gold transition-all icon-glow-container`} data-wow-delay={`${0.6 + i * 0.1}s`} aria-label={social.name}>
                  <social.icon size={16} className="icon-glow" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="wow animate__fadeInUp border-t border-white/5 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3" data-wow-delay="0.5s">
          <p className="text-light-gray text-xs">&copy; 2026 Himel Roy. All rights reserved.</p>
          <p className="text-light-gray text-xs flex items-center gap-1">Made with <Heart size={12} className="text-gold fill-gold icon-glow" /> in Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
