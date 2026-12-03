"use client";

const toolCategories = [
  { name: "Marketing", color: "#3B82F6", tools: ["Meta Ads", "Google Ads", "LinkedIn Ads", "Mailchimp", "Buffer"] },
  { name: "Design", color: "#8B5CF6", tools: ["Canva", "Photoshop", "Illustrator", "Figma", "InDesign"] },
  { name: "Copywriting", color: "#10B981", tools: ["ChatGPT", "Jasper AI", "Copy.ai", "Grammarly", "Surfer SEO"] },
  { name: "AI/Analytics", color: "#F5A623", tools: ["Google Analytics 4", "Google Tag Manager", "Looker Studio", "SEMrush", "Ahrefs"] },
];

export default function ToolsSection() {
  return (
    <section className="py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="wow animate__bounceInDown glass text-gold text-sm font-semibold tracking-wider uppercase px-3 py-1 rounded-full inline-block">My Toolkit</span>
          <h2 className="wow animate__fadeInUp text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins)] mt-4" data-wow-delay="0.1s">
            AI-Powered <span className="wow animate__wobble text-gold inline-block text-glow" data-wow-delay="1s">Tools I Use</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {toolCategories.map((category, catIndex) => (
            <div key={category.name} className="wow animate__fadeInLeft" data-wow-delay={`${catIndex * 0.15}s`}>
              <h3 className="wow animate__flipInX text-lg font-bold mb-3 text-center" style={{ color: category.color }} data-wow-delay={`${catIndex * 0.15 + 0.2}s`}>{category.name}</h3>
              <div className="space-y-2">
                {category.tools.map((tool, i) => (
                  <div key={tool} className={`wow animate__fadeInRight glass-card group flex items-center gap-3 px-3 py-2.5 rounded-xl`} data-wow-delay={`${catIndex * 0.15 + 0.3 + i * 0.06}s`}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0" style={{ backgroundColor: `${category.color}20` }}>{tool.charAt(0)}</div>
                    <span className="text-light-gray group-hover:text-white transition-colors text-sm">{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
