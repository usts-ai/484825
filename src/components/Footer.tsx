import { motion } from "framer-motion";
import { footerLinks, socialLinks } from "../data/mockData";

const Footer = () => {
  return (
    <footer className="bg-[#001a3a] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6F00]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.a
              href="#accueil"
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6F00] to-[#C9A227] flex items-center justify-center">
                <span className="text-white font-bold">O</span>
              </div>
              <div>
                <span className="font-bold text-lg">EquiOdoo</span>
                <p className="text-[#C9A227] text-xs">Expert Odoo Equestre</p>
              </div>
            </motion.a>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Creation, configuration et accompagnement Odoo pour les
              entreprises du secteur equestre. Votre partenaire de confiance.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#FF6F00] hover:border-[#FF6F00]/50 transition-colors text-xs font-bold"
                  aria-label={social.name}
                >
                  {social.name.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#services"
                    whileHover={{ x: 5, color: "#FF6F00" }}
                    className="text-white/50 text-sm hover:text-[#FF6F00] transition-colors inline-block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Entreprise
            </h4>
            <ul className="space-y-3">
              {footerLinks.entreprise.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5, color: "#FF6F00" }}
                    className="text-white/50 text-sm hover:text-[#FF6F00] transition-colors inline-block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5, color: "#FF6F00" }}
                    className="text-white/50 text-sm hover:text-[#FF6F00] transition-colors inline-block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs sm:text-sm text-center sm:text-left">
            2026 EquiOdoo. Tous droits reserves. Partenaire Odoo certifie.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-white/40 text-xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
            Propulse par Odoo & PostgreSQL
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
