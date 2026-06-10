import { motion } from "framer-motion";
import { processSteps } from "../data/mockData";

const Process = () => {
  return (
    <section id="methode" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-[#FF6F00] text-sm font-semibold uppercase tracking-widest">
            Notre methode
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-4">
            De l audit a l optimisation
          </h2>
          <p className="text-[#333333]/70 text-base sm:text-lg max-w-2xl mx-auto">
            Un accompagnement structure en quatre etapes pour deployer Odoo
            efficacement dans votre entreprise equestre.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF6F00] via-[#C9A227] to-[#4CAF50] -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#002D62] to-[#004080] flex items-center justify-center mb-6 shadow-xl shadow-[#002D62]/20 group-hover:shadow-[#FF6F00]/20 transition-shadow"
                  >
                    <span className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF6F00] to-[#C9A227]">
                      {step.step}
                    </span>
                  </motion.div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#002D62] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#333333]/70 text-sm sm:text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
