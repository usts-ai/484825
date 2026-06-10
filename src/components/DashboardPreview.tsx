import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  salesData,
  inventoryData,
  dashboardMetrics,
} from "../data/mockData";

const tabs = [
  { id: "ventes", label: "Ventes" },
  { id: "stocks", label: "Stocks" },
  { id: "metriques", label: "Metriques" },
];

const DashboardPreview = () => {
  const [activeTab, setActiveTab] = useState("ventes");

  return (
    <section id="dashboard" className="py-20 sm:py-28 bg-[#FAF3E0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-[#FF6F00] text-sm font-semibold uppercase tracking-widest">
            Apercu en direct
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-3 mb-4">
            Votre tableau de bord Odoo
          </h2>
          <p className="text-[#333333]/70 text-base sm:text-lg max-w-2xl mx-auto">
            Visualisez en un coup d oeil vos ventes, stocks et production.
            Des indicateurs clairs pour piloter votre activite equestre.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl shadow-[#002D62]/10 overflow-hidden border border-[#002D62]/5"
        >
          <div className="bg-[#002D62] px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FF5252]" />
                <span className="w-3 h-3 rounded-full bg-[#FFD700]" />
                <span className="w-3 h-3 rounded-full bg-[#4CAF50]" />
              </div>
              <span className="text-white/80 text-sm font-medium">
                Odoo Dashboard — EquiOdoo Demo
              </span>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "text-white"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white/15 rounded-lg"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              {activeTab === "ventes" && (
                <motion.div
                  key="ventes"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                    {dashboardMetrics.map((metric, i) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-4 sm:p-5 rounded-xl bg-[#FAF3E0] border border-[#002D62]/5"
                      >
                        <p className="text-xs sm:text-sm text-[#333333]/60 mb-1">
                          {metric.label}
                        </p>
                        <p className="text-lg sm:text-2xl font-bold text-[#002D62]">
                          {metric.value}
                        </p>
                        <span
                          className={`text-xs font-semibold ${
                            metric.positive ? "text-[#4CAF50]" : "text-[#E60023]"
                          }`}
                        >
                          {metric.change}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="h-64 sm:h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={salesData}>
                        <defs>
                          <linearGradient id="colorVentes" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FF6F00" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#FF6F00" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#002D62/10" />
                        <XAxis dataKey="mois" tick={{ fill: "#333", fontSize: 12 }} />
                        <YAxis tick={{ fill: "#333", fontSize: 12 }} />
                        <Tooltip
                          contentStyle={{
                            background: "#002D62",
                            border: "none",
                            borderRadius: "12px",
                            color: "#fff",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="ventes"
                          stroke="#FF6F00"
                          strokeWidth={3}
                          fill="url(#colorVentes)"
                          name="Ventes (EUR)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>
              )}

              {activeTab === "stocks" && (
                <motion.div
                  key="stocks"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col lg:flex-row items-center gap-8"
                >
                  <div className="w-full lg:w-1/2 h-64 sm:h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={inventoryData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {inventoryData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: "#002D62",
                            border: "none",
                            borderRadius: "12px",
                            color: "#fff",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="w-full lg:w-1/2 space-y-4">
                    {inventoryData.map((item, i) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-4"
                      >
                        <div
                          className="w-4 h-4 rounded-full flex-shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium text-[#002D62]">
                              {item.name}
                            </span>
                            <span className="text-sm font-bold text-[#002D62]">
                              {item.value}%
                            </span>
                          </div>
                          <div className="h-2 bg-[#002D62]/10 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${item.value}%` }}
                              transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "metriques" && (
                <motion.div
                  key="metriques"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
                >
                  {[
                    {
                      title: "Taux de conversion",
                      value: "4.8%",
                      bar: 48,
                      color: "#4CAF50",
                    },
                    {
                      title: "Delai moyen livraison",
                      value: "2.3 jours",
                      bar: 77,
                      color: "#00AEEF",
                    },
                    {
                      title: "Taux de service stock",
                      value: "96.2%",
                      bar: 96,
                      color: "#FF6F00",
                    },
                    {
                      title: "Efficacite production",
                      value: "89%",
                      bar: 89,
                      color: "#714B34",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="p-6 rounded-2xl bg-gradient-to-br from-[#FAF3E0] to-white border border-[#002D62]/5"
                    >
                      <p className="text-sm text-[#333333]/60 mb-2">{item.title}</p>
                      <p className="text-3xl font-bold text-[#002D62] mb-4">
                        {item.value}
                      </p>
                      <div className="h-3 bg-[#002D62]/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.bar}%` }}
                          transition={{ duration: 1.2, delay: 0.2 + i * 0.1 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;
