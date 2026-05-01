import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot as BotIcon, Mic, Loader2, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { cn } from '../../lib/utils';
import { ChatMessage } from '../../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const LANGUAGES = [
  { name: 'English', code: 'en', native: 'English' },
  { name: 'Hindi', code: 'hi', native: 'हिन्दी' },
  { name: 'Tamil', code: 'ta', native: 'தமிழ்' },
  { name: 'Telugu', code: 'te', native: 'తెలుగు' },
  { name: 'Malayalam', code: 'ml', native: 'മലയാളം' },
  { name: 'Kannada', code: 'kn', native: 'ಕನ್ನಡ' },
  { name: 'Bengali', code: 'bn', native: 'বাংলা' },
  { name: 'Marathi', code: 'mr', native: 'मराठी' },
];

export default function Bot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Namaste! I am your MedChain AI assistant. How can I help you today? I support English, Hindi, Tamil and 5 other languages.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const geminiHistory = messages
        .filter((_, i) => i > 0) 
        .map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        }));

      const sysPrompt = `You are the MedChain India AI Pharmacist Assistant. 
      The user's preferred language is ${selectedLang.name} (${selectedLang.native}). 
      ALWAYS respond in ${selectedLang.name} unless the user explicitly asks for another language.
      You support English, Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali, and Marathi.
      Provide helpful, accurate pharmaceutical and order support. 
      If the user asks for expansion insights, act as a business analyst.
      Be empathetic and professional. Keep your responses concise (under 200 words unless detail is requested).`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...geminiHistory, { role: 'user', parts: [{ text: userMsg }] }],
        config: {
          systemInstruction: sysPrompt,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I'm sorry, I couldn't generate a response.";
      setMessages(prev => [...prev, { role: 'assistant', content: replyText }]);
    } catch (error) {
      console.error("Gemini AI error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'I am having some trouble connecting. Please try again later.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-primary-700 transition-all z-50 hover:scale-110 active:scale-95"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[400px] max-w-[calc(100vw-48px)] h-[600px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-100"
          >
            {/* Header */}
            <div className="bg-primary-600 p-4 border-b border-primary-500">
              <div className="flex items-center justify-between text-white mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <BotIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold">MedChain AI</h3>
                    <p className="text-[10px] opacity-80 uppercase tracking-widest font-medium">Multilingual Support</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/20 rounded-lg transition-colors text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* Language Selector */}
              <div className="relative">
                <button 
                  onClick={() => setShowLangMenu(!showLangMenu)}
                  className="w-full flex items-center justify-between px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs text-white transition-all border border-white/10"
                >
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 opacity-80" />
                    <span>Chatting in: <span className="font-bold">{selectedLang.native}</span></span>
                  </div>
                  <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", showLangMenu && "rotate-180")} />
                </button>

                {showLangMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full mt-2 left-0 right-0 bg-white rounded-2xl shadow-2xl z-[60] p-1 border border-gray-100 grid grid-cols-2 gap-1 overflow-hidden"
                  >
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setSelectedLang(lang);
                          setShowLangMenu(false);
                        }}
                        className={cn(
                          "flex flex-col items-start px-3 py-2 rounded-xl text-left transition-colors",
                          selectedLang.code === lang.code 
                            ? "bg-primary-50 text-primary-700" 
                            : "text-gray-600 hover:bg-gray-50"
                        )}
                      >
                        <span className="text-[10px] font-bold uppercase opacity-60">{lang.name}</span>
                        <span className="text-sm font-semibold">{lang.native}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[85%] px-4 py-2.5 rounded-2xl text-sm shadow-sm",
                    msg.role === 'user' ? "bg-primary-600 text-white rounded-br-none" : "bg-white text-gray-800 rounded-bl-none border border-gray-100"
                  )}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white px-4 py-2.5 rounded-2xl rounded-bl-none border border-gray-100 shadow-sm flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-2xl">
                <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Send' || e.key === 'Enter' ? handleSend() : null}
                  placeholder={`Ask in ${selectedLang.name}...`}
                  className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-1 placeholder:text-gray-400"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="p-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
