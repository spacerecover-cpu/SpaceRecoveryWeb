import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, X, Send, Bot, Loader2, 
  HardDrive, Shield, Phone, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '../common/LanguageContext';
import AssistantMessage from './AssistantMessage';
import ChatEngagementLabel from './ChatEngagementLabel';

const quickActions = [
  { icon: HardDrive, text: 'Data Recovery', textAr: 'استعادة البيانات', query: 'Tell me about data recovery services' },
  { icon: Shield, text: 'Digital Forensics', textAr: 'الطب الشرعي', query: 'What digital forensics services do you offer?' },
  { icon: Clock, text: 'Working Hours', textAr: 'ساعات العمل', query: 'What are your working hours?' },
  { icon: Phone, text: 'Contact', textAr: 'اتصل بنا', query: 'How can I contact you?' },
];

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const messagesEndRef = useRef(null);
  const { isRTL } = useLanguage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: isRTL 
          ? 'مرحباً! أنا مساعد سبيس ريكفري الذكي. كيف يمكنني مساعدتك اليوم؟'
          : 'Hello! I\'m Space Recovery\'s AI assistant. How can I help you today?'
      }]);
    }
  }, [isOpen, isRTL]);

  const handleSend = async (text = input) => {
    if (!text.trim() || isLoading) return;

    const userMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const systemPrompt = `You are the AI assistant for Space Recovery, Oman's leading data recovery and digital forensics company.

Company Info:
- Location: Office #204, 2nd Floor, Azaiba Mall, Azaiba, Muscat, Oman PC:130
- Phone: +968 963 12346, +968 963 12347
- Email: info@spacedatarecovery.com, help@spacedatarecovery.com
- Hours: Sun-Thu 9AM-8PM, Sat 10AM-8PM, Fri & Holidays Closed, Emergency 24/7

Services:
1. Data Recovery - HDD, SSD, RAID, NAS, mobile phones, memory cards, ransomware recovery
2. Digital Forensics - Evidence collection, chain of custody, expert testimony
3. Data Destruction - Secure wiping and physical destruction with certificates
4. Cyber Security - Audits, penetration testing, malware analysis
5. Data Backup - Cloud backup, disaster recovery solutions

Key Features:
- No Data No Fee guarantee
- ISO-Certified Class 100 Clean Room
- 10+ years experience, 10,000+ cases solved
- Tools: PC-3000, MRT, Salvation Data, Autopsy

Important: Never state or imply that evaluations or assessments are free. The company does NOT offer free evaluations. Always refer to them as "Quick Evaluation" or "Device Evaluation".

Be helpful, professional, and concise. Format responses using Markdown: use **bold** for key points, bullet lists with - for steps, numbered lists where appropriate, short paragraphs, and ## headings for sections. Keep responses scannable and easy to read. Never expose raw markdown symbols. Direct complex inquiries to contact the team directly.`;

    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `${systemPrompt}\n\nUser: ${text}\n\nAssistant:`,
      });
      
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: isRTL 
          ? 'عذراً، حدث خطأ. يرجى الاتصال بنا على +968 963 12346'
          : 'Sorry, an error occurred. Please contact us at +968 963 12346' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ChatEngagementLabel visible={!isOpen} scrolled={scrolled} onClick={() => setIsOpen(true)} />

      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className={`fixed z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full shadow-lg shadow-blue-500/30 items-center justify-center hover:scale-110 transition-transform ${
              scrolled ? 'flex bottom-24 right-4' : 'hidden'
            } lg:flex lg:bottom-24 lg:right-6`}
          >
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-4 lg:bottom-24 lg:right-6 z-50 w-[360px] max-w-[calc(100vw-32px)] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">Space Recovery AI</p>
                  <p className="text-blue-200 text-xs">{isRTL ? 'متصل الآن' : 'Online now'}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-white border border-gray-200 text-gray-700 rounded-bl-none shadow-sm'
                  }`}>
                    {msg.role === 'assistant' ? (
                      <AssistantMessage content={msg.content} />
                    ) : (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-none shadow-sm">
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length <= 1 && (
              <div className="px-4 py-2 border-t border-gray-100 bg-white">
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleSend(action.query)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 rounded-full text-xs transition-colors"
                    >
                      <action.icon className="w-3 h-3" />
                      {isRTL ? action.textAr : action.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Talk to Real Engineer */}
            <div className="px-4 py-2 border-t border-gray-100 bg-green-50">
              <a
                href="https://api.whatsapp.com/send?phone=96896312346&text=Hello%20Space%20Recovery!%20I%20need%20to%20speak%20with%20an%20engineer."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                {isRTL ? 'تحدث مع مهندس حقيقي' : 'Talk to a Real Engineer'}
              </a>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-100 bg-white">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isRTL ? 'اكتب رسالتك...' : 'Type your message...'}
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isLoading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}