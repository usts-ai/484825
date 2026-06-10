import { motion } from "framer-motion";
import { services } from "../data/mockData";

const Services = () => {
  return (
    <section id="services" className="py-20 sm:py-28 bg-[#FAF3E0] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6F00]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#002D62]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-[#FF6F00] text-sm font-semibold uppercase tracking-widest">
            Nos expertises
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-4">
            Une solution Odoo complete
          </h2>
          <p className="text-[#333333]/70 text-base sm:text-lg max-w-2xl mx-auto">
            De la boutique en ligne a la fabrication, nous structurons l ensemble
            de votre activite equestre sur une plateforme unique.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg shadow-[#002D62]/5 hover:shadow-2xl hover:shadow-[#002D62]/10 transition-shadow duration-500"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div
                  className="absolute inset-0 opacity-40 mix-blend-multiply"
                  style={{ backgroundColor: service.accent }}
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {service.stats.map((stat) => (
                    <span
                      key={stat}
                      className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-[#002D62]"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div
                  className="w-10 h-1 rounded-full mb-4 transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: service.accent }}
                />
                <h3 className="text-xl sm:text-2xl font-bold text-[#002D62] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#333333]/70 text-sm sm:text-base leading-relaxed">
                  {service.description}
                </p>
                <motion.span
                  className="inline-flex items-center gap-2 mt-5 text-sm font-semibold cursor-pointer"
                  style={{ color: service.accent }}
                  whileHover={{ x: 5 }}
                >
                  En savoir plus
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
