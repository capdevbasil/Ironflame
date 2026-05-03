export default function AboutPage() {
  const values = [
    {
      title: "Honesty",
      description: "We tell you what's realistic, what's not, and what things actually take.",
      icon: "🔒",
    },
    {
      title: "Quality",
      description: "We write code we'd put our name on — because we do.",
      icon: "✨",
    },
    {
      title: "Communication",
      description: "Regular updates, no surprises. You'll always know where your project stands.",
      icon: "💬",
    },
    {
      title: "Ownership",
      description: "We treat every project like it's our own. Your app's success matters to us.",
      icon: "🔥",
    },
  ];

  const process = [
    { step: "01", title: "Discovery", description: "We learn about your project, goals, and constraints." },
    { step: "02", title: "Planning", description: "We map out the scope, timeline, and approach together." },
    { step: "03", title: "Building", description: "We develop your app with regular updates and feedback loops." },
    { step: "04", title: "Launch", description: "We deploy, test, and make sure everything runs smoothly." },
  ];

  return (
    <div className="pt-20">
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm uppercase tracking-wider mb-4">
                <span className="w-8 h-px bg-orange-500" />
                Who We Are
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 mb-8">
                About Ironflame
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed">
                We're a small, focused team that builds web and mobile applications.
                We started Ironflame because we believe you shouldn't have to deal with bloated agencies
                and disconnected project managers to get a quality product.
                You talk directly to the people writing your code. No layers, no runaround.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-3xl blur-xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-gray-800/50">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=500&fit=crop&q=80"
                    alt="Team collaborating"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-gray-800/50 mt-8">
                  <img
                    src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=500&fit=crop&q=80"
                    alt="Working on projects"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mb-32">
            <h2 className="text-3xl font-bold text-white text-center mb-16">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 hover:border-orange-500/30 rounded-2xl p-8 text-center transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{value.icon}</div>
                  <h3 className="text-white font-semibold text-lg mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-3xl blur-xl" />
                <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
                  <img
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=500&fit=crop&q=80"
                    alt="Planning and development"
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <h2 className="text-3xl font-bold text-white mb-12">How We Work</h2>
                <div className="space-y-8">
                  {process.map((item, index) => (
                    <div key={index} className="flex gap-6 group">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                          <span className="text-orange-500 font-bold text-lg">{item.step}</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-xl mb-2 group-hover:text-orange-400 transition-colors">{item.title}</h3>
                        <p className="text-gray-400">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
