import Image from "next/image";

const reasons = [
  {
    title: "Direct Communication",
    description: "You work directly with the people building your app. No account managers, no handoffs, no lost context.",
    icon: "💬",
  },
  {
    title: "Focused Expertise",
    description: "Web and mobile is where we bring our best work — deep knowledge, proven patterns, and no distractions.",
    icon: "🎯",
  },
  {
    title: "Lean & Efficient",
    description: "No bloated agency overhead. Every dollar goes into building your product, not funding a large team.",
    icon: "⚡",
  },
  {
    title: "We Care About The Product",
    description: "Small team means every project matters to us personally. Your success is our reputation.",
    icon: "🔥",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950/50 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-orange-500" />
              Why Ironflame
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-8">
              Why Work With Us
            </h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              We build apps the way we'd want them built. We started Ironflame so we could
              work directly with clients and deliver quality apps without the agency overhead.
            </p>

            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-xl group-hover:bg-orange-500/20 transition-colors">
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-orange-400 transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-3xl blur-xl" />
            <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
              <div className="aspect-[4/3] bg-gray-900">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop&q=80"
                  alt="Development workspace"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">Our Tech Stack</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                label: "Frontend",
                techs: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
                image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop&q=80",
              },
              {
                label: "Mobile",
                techs: ["React Native", "Flutter", "Expo"],
                image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop&q=80",
              },
              {
                label: "Backend",
                techs: ["Node.js", "Python", "PostgreSQL", "MongoDB"],
                image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop&q=80",
              },
              {
                label: "Cloud & DevOps",
                techs: ["AWS", "Vercel", "Docker", "GitHub Actions"],
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop&q=80",
              },
            ].map((category, index) => (
              <div key={index} className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 hover:border-orange-500/30 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1">
                <div className="h-32 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.label}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500"
                  />
                </div>
                <div className="p-6">
                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-4 font-medium">{category.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {category.techs.map((tech) => (
                      <span key={tech} className="bg-gray-800/80 border border-gray-700/50 text-gray-300 text-xs px-3 py-1.5 rounded-lg hover:border-orange-500/30 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
