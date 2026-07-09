import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Zap, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../common/LanguageContext';
import DiagnosticWizardModal from '../common/DiagnosticWizardModal';

export default function HDDFinalCTA() {
  const { isRTL } = useLanguage();
  const [showDiag, setShowDiag] = useState(false);
  return null;
}