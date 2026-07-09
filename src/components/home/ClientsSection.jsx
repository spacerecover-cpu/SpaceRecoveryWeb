import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../common/LanguageContext';

const clients = [
  { name: "Central Bank of Oman", shortName: "CBO", color: "from-emerald-600 to-emerald-800" },
  { name: "Royal Court Affairs", shortName: "RCA", color: "from-amber-600 to-amber-800" },
  { name: "Opera Gallery", shortName: "Opera Gallery", color: "from-purple-600 to-purple-800" },
  { name: "Oman Arab Bank", shortName: "OAB", color: "from-blue-600 to-blue-800" },
  { name: "Bank Dhofar", shortName: "Bank Dhofar", color: "from-red-600 to-red-800" },
  { name: "Bahwan Engineering Company", shortName: "BEC", color: "from-sky-600 to-sky-800" },
  { name: "STS", shortName: "STS", color: "from-indigo-600 to-indigo-800" },
  { name: "SUMITOMO Corporation", shortName: "SUMITOMO", color: "from-rose-600 to-rose-800" },
  { name: "Environmental Authority", shortName: "EA", color: "from-green-600 to-green-800" },
  { name: "Ibra College", shortName: "Ibra College", color: "from-teal-600 to-teal-800" },
  { name: "UTAS", shortName: "UTAS", color: "from-orange-600 to-orange-800" },
  { name: "German University of Technology", shortName: "GUtech", color: "from-slate-600 to-slate-800" },
  { name: "Oman Infocus", shortName: "Oman Infocus", color: "from-cyan-600 to-cyan-800" },
  { name: "Bella Luna Production", shortName: "Bella Luna", color: "from-pink-600 to-pink-800" },
];

function ClientLogo({ client }) {
  return (
    <div className="flex-shrink-0 group">
      <div className="relative w-40 h-20 bg-white rounded-xl shadow-md border border-gray-100 flex items-center justify-center px-4 transition-all duration-300 group-hover:shadow-xl group-hover:scale-105 group-hover:border-blue-200">
        {/* Gradient Background on Hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${client.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300`} />
        
        {/* Logo Placeholder with Initials */}
        <div className="flex flex-col items-center justify-center text-center relative z-10">
          <span className={`text-lg font-bold bg-gradient-to-br ${client.color} bg-clip-text text-transparent`}>
            {client.shortName}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ClientsSection() {
  const { isRTL } = useLanguage();

  // Double the clients array for seamless infinite scroll
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 mb-10">
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            {isRTL ? "عملاؤنا" : "Our Clients"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? "موثوق من قبل المؤسسات الرائدة" : "Trusted by Leading Organizations"}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {isRTL 
              ? "نفتخر بخدمة أفضل المؤسسات في عُمان والمنطقة"
              : "We're proud to serve some of the most prestigious organizations in Oman and the region"}
          </p>
        </motion.div>
      </div>

      {/* Auto-scrolling Logo Marquee */}
      <div className="relative">
        {/* Fade Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

        {/* First Row - Scrolling Left */}
        <div className="flex gap-6 mb-6">
          <motion.div
            className="flex gap-6"
            animate={{ x: isRTL ? ['0%', '50%'] : ['0%', '-50%'] }}
            transition={{
              x: {
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {duplicatedClients.map((client, index) => (
              <ClientLogo key={`row1-${index}`} client={client} />
            ))}
          </motion.div>
        </div>

        {/* Second Row - Scrolling Right */}
        <div className="flex gap-6">
          <motion.div
            className="flex gap-6"
            animate={{ x: isRTL ? ['-50%', '0%'] : ['-50%', '0%'] }}
            transition={{
              x: {
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {[...duplicatedClients].reverse().map((client, index) => (
              <ClientLogo key={`row2-${index}`} client={client} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <motion.div
        className="container mx-auto px-4 mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-center">
          {[
            { value: "3000+", label: isRTL ? "شركات" : "Companies" },
            { value: "15+", label: isRTL ? "قطاعات مختلفة" : "Different Sectors" },
            { value: "10+", label: isRTL ? "سنوات من الثقة" : "Years of Trust" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-blue-600">{stat.value}</span>
              <span className="text-gray-600 text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}