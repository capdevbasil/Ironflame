const testimonials = [
  {
    name: "Priya Sharma",
    role: "Founder, HealthSync",
    content: "Ironflame took our rough idea and turned it into a polished mobile app in weeks. Direct communication meant no miscommunication. Exactly what we needed.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80",
  },
  {
    name: "Marcus Chen",
    role: "CTO, RetailFlow",
    content: "We needed a custom dashboard for our operations team. They delivered something cleaner and faster than what larger agencies quoted us. Highly recommend.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80",
  },
  {
    name: "Sarah Mitchell",
    role: "Product Lead, EduConnect",
    content: "What stood out was their honesty. They told us upfront what features were worth building and what weren't. Saved us time and money.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80",
  },
  {
    name: "David Park",
    role: "CEO, LogiTrack",
    content: "Our web app needed a complete redesign. Ironflame nailed the UI overhaul and improved our user retention by 40%. Great work.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80",
  },
  {
    name: "Elena Rodriguez",
    role: "Founder, FitPlan",
    content: "Built our fitness tracking app from scratch. The React Native app works flawlessly on both iOS and Android. Zero regrets choosing them.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&q=80",
  },
  {
    name: "James Wilson",
    role: "Operations Director, SupplyNet",
    content: "They built us an internal tool that replaced three different SaaS subscriptions. The ROI was clear within the first month. Solid developers.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-px bg-orange-500" />
            Client Feedback
            <span className="w-8 h-px bg-orange-500" />
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6">
            What People Say
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Don't take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 hover:border-orange-500/30 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-orange-500 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-8">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-800">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-700 group-hover:border-orange-500/50 transition-colors">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-white font-medium">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
