export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Modules", href: "#modules" },
  { label: "Tableau de bord", href: "#dashboard" },
  { label: "Methode", href: "#methode" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    id: "ecommerce",
    title: "Boutique en ligne Odoo",
    description:
      "Configuration complete de votre site e-commerce : catalogue produits, panier, paiements Stripe et PayPal, suivi des commandes et livraisons.",
    image: "https://images.unsplash.com/photo-1598971639054-f7a0c97d3fb2?w=800&q=80",
    accent: "#FF6F00",
    stats: ["+340% ventes", "48h mise en ligne"],
  },
  {
    id: "production",
    title: "Gestion de production",
    description:
      "Nomenclatures, ordres de fabrication et planification optimisee pour vos ateliers de sellerie et equipement equestre.",
    image: "https://images.unsplash.com/photo-1568765123260-c9d6409e6c54?w=800&q=80",
    accent: "#4CAF50",
    stats: ["-35% delais", "100% tracabilite"],
  },
  {
    id: "stocks",
    title: "Stocks et achats",
    description:
      "Inventaire en temps reel, reapprovisionnement automatique et integration comptable pour une logistique sans faille.",
    image: "https://images.unsplash.com/photo-1551884831-b8913bf2624e?w=800&q=80",
    accent: "#002D62",
    stats: ["-28% ruptures", "Flux integres"],
  },
];

export const modules = [
  {
    name: "Website & E-commerce",
    icon: "cart",
    features: ["Design responsive", "Paiements securises", "SEO optimise"],
    color: "#FF6F00",
  },
  {
    name: "Manufacturing",
    icon: "factory",
    features: ["Nomenclatures", "Ordres de fabrication", "Planification MRP"],
    color: "#4CAF50",
  },
  {
    name: "Inventory",
    icon: "box",
    features: ["Multi-entrepots", "Inventaire mobile", "Alertes stock"],
    color: "#002D62",
  },
  {
    name: "Accounting",
    icon: "chart",
    features: ["Facturation auto", "Rapprochement bancaire", "Reporting"],
    color: "#714B34",
  },
  {
    name: "CRM",
    icon: "users",
    features: ["Pipeline ventes", "Fidelisation", "Automatisations"],
    color: "#C9A227",
  },
  {
    name: "Purchase",
    icon: "truck",
    features: ["Demandes d achat", "Fournisseurs", "Receptions"],
    color: "#00AEEF",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Audit & analyse",
    description: "Etude approfondie de vos processus equitation, e-commerce et production pour definir la feuille de route Odoo ideale.",
  },
  {
    step: "02",
    title: "Configuration",
    description: "Parametrage des modules e-commerce, fabrication et logistique adaptes a votre activite equestre.",
  },
  {
    step: "03",
    title: "Formation",
    description: "Accompagnement personnalise de vos equipes pour une prise en main rapide et autonome d Odoo.",
  },
  {
    step: "04",
    title: "Optimisation",
    description: "Suivi continu, resolution des incidents et ameliorations pour maximiser votre retour sur investissement.",
  },
];

export const stats = [
  { value: 150, suffix: "+", label: "Projets Odoo livres" },
  { value: 98, suffix: "%", label: "Clients satisfaits" },
  { value: 45, suffix: "j", label: "Delai moyen deploiement" },
  { value: 12, suffix: "", label: "Modules configures en moyenne" },
];

export const salesData = [
  { mois: "Jan", ventes: 4200, commandes: 89 },
  { mois: "Fev", ventes: 5100, commandes: 102 },
  { mois: "Mar", ventes: 4800, commandes: 95 },
  { mois: "Avr", ventes: 6200, commandes: 118 },
  { mois: "Mai", ventes: 7100, commandes: 134 },
  { mois: "Jun", ventes: 8400, commandes: 156 },
];

export const inventoryData = [
  { name: "Sellerie", value: 35, color: "#714B34" },
  { name: "Equipement", value: 28, color: "#002D62" },
  { name: "Alimentation", value: 22, color: "#4CAF50" },
  { name: "Accessoires", value: 15, color: "#FF6F00" },
];

export const dashboardMetrics = [
  { label: "CA mensuel", value: "8 420 EUR", change: "+18%", positive: true },
  { label: "Commandes actives", value: "156", change: "+24%", positive: true },
  { label: "Stock disponible", value: "94%", change: "+6%", positive: true },
  { label: "OF en cours", value: "23", change: "-12%", positive: false },
];

export const footerLinks = {
  services: ["E-commerce Odoo", "Production MRP", "Gestion stocks", "Comptabilite"],
  entreprise: ["A propos", "Equipe", "Carriere", "Blog"],
  legal: ["Mentions legales", "Politique de confidentialite", "CGV", "Cookies"],
};

export const socialLinks = [
  { name: "LinkedIn", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "YouTube", href: "#" },
  { name: "Instagram", href: "#" },
];
