import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
  '💬 Questions? Ask Our Recovery AI',
  '💬 Need Help? Ask Now',
  '💬 Ask Our AI Expert',
  '💬 Get Instant Recovery Advice',
  '💬 Recovery Consultation',
  '💬 Have Questions? Chat Now',
  '💬 Talk to Our Recovery AI',
  "💬 We're Here to Help",
];

export default function ChatEngagementLabel({ visible, scrolled, onClick }) {
  const [show, setShow] = useState(false);
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * messages.length));

  useEffect(() => {
    if (!visible) {
      setShow(false);
      return;
    }
    const t = setTimeout(() => setShow(true), 4500);
    return () => clearTimeout(t);
  }, [visible]);

  useEffect(() => {
    if (!show) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % messages.length);
    }, 3500);
    return () => clearInterval(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={onClick}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{
            opacity: { duration: 0.3 },
            scale: { duration: 0.3 },
            y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
          }}
          className={`fixed z-40 right-4 lg:right-6 bottom-40 ${scrolled ? 'flex' : 'hidden'} lg:flex items-center`}
          aria-label="Open chat assistant"
        >
          <div className="relative bg-white rounded-full shadow-xl border border-slate-200 px-4 py-2.5">
            <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">
              {messages[idx]}
            </span>
            <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white rotate-45 border-r border-b border-slate-200" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}