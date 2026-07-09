import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Major storage device brands with logo URLs
const brandLogos = [
  { name: 'Seagate', logo: 'https://logo.clearbit.com/seagate.com' },
  { name: 'Western Digital', logo: 'https://logo.clearbit.com/westerndigital.com' },
  { name: 'Samsung', logo: 'https://logo.clearbit.com/samsung.com' },
  { name: 'Toshiba', logo: 'https://logo.clearbit.com/toshiba.com' },
  { name: 'Kingston', logo: 'https://logo.clearbit.com/kingston.com' },
  { name: 'SanDisk', logo: 'https://logo.clearbit.com/sandisk.com' },
  { name: 'Crucial', logo: 'https://logo.clearbit.com/crucial.com' },
  { name: 'Intel', logo: 'https://logo.clearbit.com/intel.com' },
  { name: 'ADATA', logo: 'https://logo.clearbit.com/adata.com' },
  { name: 'Transcend', logo: 'https://logo.clearbit.com/transcend-info.com' },
  { name: 'LaCie', logo: 'https://logo.clearbit.com/lacie.com' },
  { name: 'Buffalo', logo: 'https://logo.clearbit.com/buffalo.jp' },
  { name: 'Sony', logo: 'https://logo.clearbit.com/sony.com' },
  { name: 'Lexar', logo: 'https://logo.clearbit.com/lexar.com' },
  { name: 'PNY', logo: 'https://logo.clearbit.com/pny.com' },
  { name: 'G.Skill', logo: 'https://logo.clearbit.com/gskill.com' },
  { name: 'Corsair', logo: 'https://logo.clearbit.com/corsair.com' },
  { name: 'Silicon Power', logo: 'https://logo.clearbit.com/silicon-power.com' },
  { name: 'Team Group', logo: 'https://logo.clearbit.com/teamgroupinc.com' },
  { name: 'Patriot', logo: 'https://logo.clearbit.com/patriotmemory.com' },
  { name: 'Mushkin', logo: 'https://logo.clearbit.com/mushkin.com' },
  { name: 'Fujitsu', logo: 'https://logo.clearbit.com/fujitsu.com' },
  { name: 'Hitachi', logo: 'https://logo.clearbit.com/hitachi.com' },
  { name: 'NEC', logo: 'https://logo.clearbit.com/nec.com' },
];

export default function BrandsCarousel() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const containerRef = React.useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const contentWidth = brandLogos.length * 160; // 140px + 20px gap
      setMaxScroll(Math.max(0, contentWidth - containerWidth));
    }
  }, []);

  const scrollLeft = () => {
    if (containerRef.current) {
      const newPosition = Math.max(0, scrollPosition - 300);
      setScrollPosition(newPosition);
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      const newPosition = Math.min(maxScroll, scrollPosition + 300);
      setScrollPosition(newPosition);
    }
  };

  return (
    <div className="relative py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Supported Brands
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            We recover data from all major storage device manufacturers worldwide
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={scrollLeft}
            disabled={scrollPosition === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={scrollRight}
            disabled={scrollPosition >= maxScroll}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Brands Grid */}
          <div
            ref={containerRef}
            className="overflow-hidden"
          >
            <motion.div
              className="flex gap-5"
              animate={{ x: -scrollPosition }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {brandLogos.map((brand, index) => (
                <motion.div
                  key={brand.name}
                  className="flex-shrink-0 w-[140px] h-[100px] bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-4 hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="max-w-full max-h-full object-contain"
                    style={{ filter: 'grayscale(100%) opacity(0.7)', transition: 'filter 0.3s ease' }}
                    onMouseEnter={(e) => e.target.style.filter = 'grayscale(0%) opacity(1)'}
                    onMouseLeave={(e) => e.target.style.filter = 'grayscale(100%) opacity(0.7)'}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Info Text */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Don't see your brand? We recover data from virtually all storage devices.
          </p>
        </div>
      </div>
    </div>
  );
}