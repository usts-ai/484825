import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1553284965-83fd3eef3847?w=1920&q=80"
          alt="Fond equestre"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#002D62]/85" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6F00]/20 text-[#FF6F00] text-sm font-semibold mb-6">
            Pret a transformer votre activite ?
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Lancez votre projet Odoo
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6F00] to-[#C9A227]">
              des aujourd hui
            </span>
          </h2>

          <p className="text-white/70 text-base sm:text-lg mb-10 max-w-2xl mx-auto">
            Beneficiez d un audit gratuit de vos processus et decouvrez comment
            Odoo peut revolutionner votre e-commerce, production et gestion de
            stocks equestres.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 50px rgba(255,111,0,0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#FF6F00] to-[#E60023] text-white font-bold rounded-full shadow-xl shadow-[#FF6F00]/30 text-base sm:text-lg"
            >
              Demander un audit gratuit
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-colors text-base sm:text-lg"
            >
              Explorer nos services
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-10 text-white/50 text-sm"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
              Reponse sous 24h
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
              Audit sans engagement
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
              Expertise equestre
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
