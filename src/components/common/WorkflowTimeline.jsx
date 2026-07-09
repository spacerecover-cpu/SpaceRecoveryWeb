import React from 'react';
import { motion } from 'framer-motion';
import {
  Search, Settings, FileCheck, Download, CheckCircle,
  ClipboardList, Wrench, Shield, Package
} from 'lucide-react';
import { useLanguage } from './LanguageContext';

const stepIcons = [Search, ClipboardList, FileCheck, Wrench, Shield, Download, CheckCircle, Package];

export default function WorkflowTimeline({ steps, color = 'blue' }) {
  const { isRTL } = useLanguage();

  const colorVariants = {
    blue: {
      gradient: 'from-blue-500 to-blue-600',
      bg: 'bg-blue-500',
      ring: 'ring-blue-100',
      line: 'bg-gradient-to-b from-blue-500 to-blue-300',
      glow: 'shadow-blue-500/30'
    },
    purple: {
      gradient: 'from-purple-500 to-purple-600',
      bg: 'bg-purple-500',
      ring: 'ring-purple-100',
      line: 'bg-gradient-to-b from-purple-500 to-purple-300',
      glow: 'shadow-purple-500/30'
    },
    green: {
      gradient: 'from-green-500 to-green-600',
      bg: 'bg-green-500',
      ring: 'ring-green-100',
      line: 'bg-gradient-to-b from-green-500 to-green-300',
      glow: 'shadow-green-500/30'
    },
    red: {
      gradient: 'from-red-500 to-red-600',
      bg: 'bg-red-500',
      ring: 'ring-red-100',
      line: 'bg-gradient-to-b from-red-500 to-red-300',
      glow: 'shadow-red-500/30'
    },
    orange: {
      gradient: 'from-orange-500 to-orange-600',
      bg: 'bg-orange-500',
      ring: 'ring-orange-100',
      line: 'bg-gradient-to-b from-orange-500 to-orange-300',
      glow: 'shadow-orange-500/30'
    },
  };

  const colors = colorVariants[color] || colorVariants.blue;

  return (
    <div className="relative max-w-5xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Desktop Timeline */}
      <div className="hidden md:block">
        {steps.map((step, index) => {
          const Icon = stepIcons[index % stepIcons.length];
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={index}
              className="relative flex items-center mb-8 last:mb-0"
              initial={{ opacity: 0, x: isEven ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Left Content */}
              <div className={`w-5/12 ${isEven ? 'text-right pr-8' : 'order-3 text-left pl-8'} ${isRTL ? (isEven ? 'text-left pl-8 pr-0' : 'text-right pr-8 pl-0') : ''}`}>
                {isEven && (
                  <motion.div
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${colors.gradient} text-white text-xs font-medium mb-3`}>
                      {isRTL ? `الخطوة ${index + 1}` : `Step ${index + 1}`}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {typeof step === 'string' ? step : (isRTL ? step.titleAr : step.title)}
                    </h3>
                    {typeof step !== 'string' && step.description && (
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Center Timeline */}
              <div className="w-2/12 flex flex-col items-center relative z-10">
                <motion.div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${colors.gradient} flex items-center justify-center text-white shadow-lg ${colors.glow} ring-4 ${colors.ring}`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.2, type: 'spring' }}
                >
                  <Icon className="w-7 h-7" />
                </motion.div>
                {index < steps.length - 1 && (
                  <motion.div
                    className={`w-1 h-24 ${colors.line} rounded-full mt-2`}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                    style={{ transformOrigin: 'top' }}
                  />
                )}
              </div>

              {/* Right Content */}
              <div className={`w-5/12 ${!isEven ? 'text-left pl-8' : 'order-1 text-right pr-8 opacity-0 pointer-events-none'} ${isRTL ? (!isEven ? 'text-right pr-8 pl-0' : 'text-left pl-8 pr-0') : ''}`}>
                {!isEven && (
                  <motion.div
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${colors.gradient} text-white text-xs font-medium mb-3`}>
                      {isRTL ? `الخطوة ${index + 1}` : `Step ${index + 1}`}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {typeof step === 'string' ? step : (isRTL ? step.titleAr : step.title)}
                    </h3>
                    {typeof step !== 'string' && step.description && (
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Timeline */}
      <div className="md:hidden relative">
        <div className={`absolute ${isRTL ? 'right-8' : 'left-8'} top-0 bottom-0 w-1 ${colors.line} rounded-full`} />

        {steps.map((step, index) => {
          const Icon = stepIcons[index % stepIcons.length];

          return (
            <motion.div
              key={index}
              className={`relative flex items-start gap-6 mb-8 last:mb-0 ${isRTL ? 'flex-row-reverse' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Icon */}
              <motion.div
                className={`relative z-10 w-16 h-16 rounded-full bg-gradient-to-br ${colors.gradient} flex items-center justify-center text-white shadow-lg ${colors.glow} ring-4 ${colors.ring} flex-shrink-0`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.2, type: 'spring' }}
              >
                <Icon className="w-7 h-7" />
              </motion.div>

              {/* Content */}
              <div className="flex-1 bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${colors.gradient} text-white text-xs font-medium mb-3`}>
                  {isRTL ? `الخطوة ${index + 1}` : `Step ${index + 1}`}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {typeof step === 'string' ? step : (isRTL ? step.titleAr : step.title)}
                </h3>
                {typeof step !== 'string' && step.description && (
                  <p className="text-gray-600 text-sm">{step.description}</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}