export default function ServicesPage() {
  const services = [
    {
      title: "Web Applications",
      description: "We build responsive, performant web applications using React, Next.js, and TypeScript. From simple landing pages to complex SaaS platforms.",
      features: [
        "Single-page applications with React/Next.js",
        "Server-side rendering for SEO and performance",
        "Responsive design that works on all devices",
        "Authentication and user management",
        "Admin dashboards and internal tools",
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80",
    },
    {
      title: "Mobile Applications",
      description: "Cross-platform mobile apps using React Native or Flutter. One codebase, both iOS and Android. No native compromises.",
      features: [
        "React Native or Flutter development",
        "iOS and Android from a single codebase",
        "App Store and Play Store deployment",
        "Push notifications and offline support",
        "Camera, GPS, and device API integration",
      ],
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&q=80",
    },
    {
      title: "UI/UX Design",
      description: "We design interfaces that make sense. No over-engineered concepts — just clean, usable designs that your actual users will understand.",
      features: [
        "Wireframes and low-fidelity prototypes",
        "High-fidelity mockups and design systems",
        "User flow and interaction design",
        "Mobile-first responsive layouts",
        "Usability testing and iteration",
      ],
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop&q=80",
    },
    {
      title: "API Development",
      description: "Custom APIs to power your applications. We build clean, documented APIs that your frontend and mobile apps can rely on.",
      features: [
        "RESTful API design and implementation",
        "GraphQL when it makes sense",
        "Third-party API integrations",
        "API documentation (OpenAPI/Swagger)",
        "Rate limiting and security best practices",
      ],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop&q=80",
    },
    {
      title: "Database & Backend",
      description: "Solid data architecture and backend systems. We choose the right database for your needs and build backends that scale when you need them to.",
      features: [
        "PostgreSQL and MongoDB database design",
        "Firebase for rapid prototyping",
        "Data modeling and migration strategies",
        "Serverless functions and microservices",
        "Caching and performance optimization",
      ],
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=400&fit=crop&q=80",
    },
    {
      title: "Deployment & Maintenance",
      description: "We don't just build and disappear. We handle deployment, set up monitoring, and stick around for maintenance and updates.",
      features: [
        "Cloud hosting setup (AWS, Vercel, etc.)",
        "CI/CD pipeline configuration",
        "Monitoring and error tracking",
        "Bug fixes and feature updates",
        "Performance optimization post-launch",
      ],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&q=80",
    },
  ];

  return (
    <div className="pt-20">
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-orange-500" />
              What We Do
              <span className="w-8 h-px bg-orange-500" />
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6">
              Our Services
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We build web and mobile applications. Everything below supports that — nothing more, nothing less.
            </p>
          </div>

          <div className="space-y-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 hover:border-orange-500/30 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-orange-500/5"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className={`p-8 lg:p-12 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <h2 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                      {service.description}
                    </p>
                    <ul className="space-y-4">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="h-64 lg:h-auto">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
