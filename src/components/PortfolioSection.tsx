"use client";

import { useState } from "react";
import { ArrowRight, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { basePath } from "@/lib/paths";

const img = (path: string) => `${basePath}${path}`;
const categories = ["All", "Google Ads", "Meta Ads", "Design/Creative"];

const projects = [
  { title: "GL Hair - Google Ads", category: "Google Ads", image: "/google-ads-1.png", stats: "250% ROAS | 45K Clicks", caseStudyUrl: "/case-study/gl-hair-google-ads" },
  { title: "Hair Nova - Branch 1", category: "Google Ads", image: "/google-ads-2.png", stats: "180% ROAS | 32K Clicks", caseStudyUrl: "/case-study/hair-nova" },
  { title: "Hair Nova - Branch 2", category: "Google Ads", image: "/google-ads-3.png", stats: "210% ROAS | 38K Clicks", caseStudyUrl: "/case-study/hair-nova" },
  { title: "Hair Nova - Branch 3", category: "Google Ads", image: "/google-ads-4.png", stats: "195% ROAS | 35K Clicks", caseStudyUrl: "/case-study/hair-nova" },
  { title: "GL Hair - Meta Ads", category: "Meta Ads", image: "/meta-ads-1.png", stats: "300% ROAS | 120K Reach", caseStudyUrl: "/case-study/gl-hair-meta-ads" },
  { title: "Real Estate - Meta Ads", category: "Meta Ads", image: "/meta-ads-2.png", stats: "220% ROAS | 85K Reach", caseStudyUrl: "/case-study/ndl-real-estate" },
  { title: "Architectural Blueprint & Vision", category: "Design/Creative", image: "/product-01.jpg", stats: "Kuthi Sea Resort / Real Estate", caseStudyUrl: null },
  { title: "Keyhole to Cox's Bazar", category: "Design/Creative", image: "/product-02.jpg", stats: "Kuthi Sea Resort / Investment", caseStudyUrl: null },
  { title: "Jummah Mubarak - Blue Dome", category: "Design/Creative", image: "/product-03.jpg", stats: "Kuthi Group / Greeting", caseStudyUrl: null },
  { title: "Oceanfront Balcony Investment", category: "Design/Creative", image: "/product-04.jpg", stats: "Kuthi Sea Resort / Cox's Bazar", caseStudyUrl: null },
  { title: "Sunrise Infinity Pool", category: "Design/Creative", image: "/product-05.jpg", stats: "Kuthi Sea Resort / Hospitality", caseStudyUrl: null },
  { title: "Own a Share in Cox's Bazar", category: "Design/Creative", image: "/product-06.jpg", stats: "Kuthi Sea Resort / Pool & Bar", caseStudyUrl: null },
  { title: "Coastal Paragliding Adventure", category: "Design/Creative", image: "/product-07.jpg", stats: "Kuthi Sea Resort / Lifestyle", caseStudyUrl: null },
  { title: "July - A Month That Changed a Nation", category: "Design/Creative", image: "/product-08.jpg", stats: "Kuthi Group / Tribute", caseStudyUrl: null },
  { title: "Tea Hills Zipline Escape", category: "Design/Creative", image: "/product-09.jpg", stats: "Kuthi Tea Resort / Sreemangal", caseStudyUrl: null },
  { title: "Night Skyline & Beach View", category: "Design/Creative", image: "/product-10.jpg", stats: "Kuthi Sea Resort / Cox's Bazar", caseStudyUrl: null },
  { title: "Sreemangal Tea Valley Cottages", category: "Design/Creative", image: "/product-11.jpg", stats: "Kuthi Tea Resort / Nature", caseStudyUrl: null },
  { title: "Marine Drive Billboard", category: "Design/Creative", image: "/product-12.jpg", stats: "Kuthi Sea Resort / Branding", caseStudyUrl: null },
  { title: "Poolside Wooden Deck Lounge", category: "Design/Creative", image: "/product-13.jpg", stats: "Kuthi Sea Resort / Hospitality", caseStudyUrl: null },
  { title: "Lantern-Lit Cottage Steps", category: "Design/Creative", image: "/product-14.jpg", stats: "Kuthi Tea Resort / Sreemangal", caseStudyUrl: null },
  { title: "Campfire & Acoustic Evening", category: "Design/Creative", image: "/product-15.jpg", stats: "Kuthi Tea Resort / Lifestyle", caseStudyUrl: null },
  { title: "Seaside Rooftop Family Dining", category: "Design/Creative", image: "/product-16.jpg", stats: "Kuthi Sea Resort / Family", caseStudyUrl: null },
  { title: "Generations by the Sea", category: "Design/Creative", image: "/product-17.jpg", stats: "Kuthi Sea Resort / Family", caseStudyUrl: null },
  { title: "Executive Coffee & Tea Hills", category: "Design/Creative", image: "/product-18.jpg", stats: "Kuthi Tea Resort / Retreat", caseStudyUrl: null },
  { title: "Marine Drive Coastal Arrival", category: "Design/Creative", image: "/product-19.jpg", stats: "Kuthi Group / Investment", caseStudyUrl: null },
  { title: "Work & Invest by the Ocean", category: "Design/Creative", image: "/product-20.jpg", stats: "Kuthi Sea Resort / Remote Life", caseStudyUrl: null },
  { title: "Morning Tea Overlooking Hills", category: "Design/Creative", image: "/product-21.jpg", stats: "Kuthi Tea Resort / Sreemangal", caseStudyUrl: null },
  { title: "Jummah Mubarak - Crescent Sky", category: "Design/Creative", image: "/product-22.jpg", stats: "Kuthi Group / Greeting", caseStudyUrl: null },
  { title: "Jummah Mubarak - Beach Sunrise", category: "Design/Creative", image: "/product-23.jpg", stats: "Kuthi Sea Resort / Greeting", caseStudyUrl: null },
  { title: "Jummah Mubarak - Minimalist Minaret", category: "Design/Creative", image: "/product-24.jpg", stats: "Kuthi Group / Greeting", caseStudyUrl: null },
  { title: "Resort Amenities & Masterplan", category: "Design/Creative", image: "/product-25.jpg", stats: "Kuthi Sea Resort / Facilities", caseStudyUrl: null },
  { title: "Aerial Resort & Pool Villas", category: "Design/Creative", image: "/product-26.jpg", stats: "Kuthi Sea Resort / Overview", caseStudyUrl: null },
  { title: "Kuthi Group Dual Resort Brand", category: "Design/Creative", image: "/product-27.jpg", stats: "Tea & Sea Resorts / Brand", caseStudyUrl: null },
  { title: "Cox's Bazar Coastline Aerial", category: "Design/Creative", image: "/product-28.jpg", stats: "Kuthi Sea Resort / Jahajpura", caseStudyUrl: null },
  { title: "Beachfront Resort Masterplan", category: "Design/Creative", image: "/product-29.jpg", stats: "Kuthi Sea Resort / Architecture", caseStudyUrl: null },
  { title: "Garden Lawn Relaxation", category: "Design/Creative", image: "/product-30.jpg", stats: "Kuthi Tea Resort / Tourism", caseStudyUrl: null },
  { title: "Interest-Free Tourism Investment", category: "Design/Creative", image: "/product-31.jpg", stats: "Kuthi Sea Resort / Cox's Bazar", caseStudyUrl: null },
  { title: "Glass Lounge Business Meet", category: "Design/Creative", image: "/product-32.jpg", stats: "Kuthi Tea Resort / Investment", caseStudyUrl: null },
  { title: "Starry Night Island Resort", category: "Design/Creative", image: "/product-33.jpg", stats: "Kuthi Sea Resort / Future Asset", caseStudyUrl: null },
  { title: "Banglawash Cricket", category: "Design/Creative", image: "/new-design-18.jpg", stats: "Sports", caseStudyUrl: null },
];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState("");
  const openModal = (image: string, title: string) => { setModalImage(image); setModalTitle(title); document.body.style.overflow = "hidden"; };
  const closeModal = () => { setModalImage(null); setModalTitle(""); document.body.style.overflow = "auto"; };
  const filteredProjects = activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <section id="portfolio" className="py-14 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="wow animate__bounceInDown glass text-gold text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block">My Work</span>
            <h2 className="wow animate__fadeInUp text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins)] mt-4 mb-5" data-wow-delay="0.1s">
              Featured <span className="wow animate__swing text-gold inline-block text-glow" data-wow-delay="1s">Projects</span>
            </h2>
            <div className="wow animate__fadeIn flex flex-wrap justify-center gap-2" data-wow-delay="0.2s">
              {categories.map((cat, i) => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`wow animate__bounceIn px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 glow-btn ${activeCategory === cat ? "glass-btn-primary" : "glass-btn-outline"}`}
                  data-wow-delay={`${0.3 + i * 0.1}s`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredProjects.map((project, index) => (
              <div key={project.title} className="wow animate__fadeInUp glass-card group relative rounded-2xl overflow-hidden" data-wow-delay={`${(index % 6) * 0.08}s`}>
                <div className={`relative aspect-square overflow-hidden bg-navy/40 ${!project.caseStudyUrl ? "cursor-pointer" : ""}`}
                  onClick={() => !project.caseStudyUrl && openModal(project.image, project.title)}>
                  <Image src={img(project.image)} alt={project.title} fill className="object-contain transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {!project.caseStudyUrl && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 glass-strong rounded-full flex items-center justify-center glow-gold"><ZoomIn size={20} className="text-gold icon-glow" /></div>
                    </div>
                  )}
                  {project.caseStudyUrl && (
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Link href={project.caseStudyUrl} className="glass-btn-primary flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-full">
                        View Case Study <ArrowRight size={12} className="icon-glow" />
                      </Link>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="wow animate__fadeInLeft text-sm font-bold font-[family-name:var(--font-poppins)] line-clamp-1" data-wow-delay={`${(index % 6) * 0.08 + 0.2}s`}>{project.title}</h3>
                    <span className="shrink-0 px-2 py-0.5 glass-btn-primary text-[10px] font-semibold rounded-full">{project.category}</span>
                  </div>
                  <p className="wow animate__fadeInRight text-gold text-xs font-medium" data-wow-delay={`${(index % 6) * 0.08 + 0.25}s`}>{project.stats}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {modalImage && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4" onClick={closeModal}>
          <button onClick={closeModal} className="wow animate__bounceIn absolute top-4 right-4 w-10 h-10 glass-strong hover:bg-gold rounded-full flex items-center justify-center transition-colors z-10">
            <X size={20} className="text-white icon-glow" />
          </button>
          <div className="wow animate__zoomIn relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center" data-wow-duration="0.3s" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full h-[70vh]">
              <Image src={img(modalImage!)} alt={modalTitle} fill className="object-contain" sizes="(max-width: 1280px) 100vw, 1280px" />
            </div>
            <p className="wow animate__fadeInUp text-white text-base font-semibold mt-3 text-center" data-wow-delay="0.2s">{modalTitle}</p>
          </div>
        </div>
      )}
    </>
  );
}
