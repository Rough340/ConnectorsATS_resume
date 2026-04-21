'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Download, ArrowLeft, Sparkles, FileText, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';

interface CompletionPageProps {
  preview: React.ReactNode;
  onBackToEdit: () => void;
}

export const CompletionPage = ({ preview, onBackToEdit }: CompletionPageProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulate a brief loading state for elegance
    setTimeout(() => {
      window.print();
      setIsDownloading(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-[#F7F3EE] z-[100] flex flex-col lg:h-screen lg:max-h-screen overflow-y-auto lg:overflow-y-hidden no-print">
      <div className="relative z-[110]">
        <Navbar />
      </div>
      {/* 🎭 Elegant Background Elements - Truly Fixed */}
      <div className="fixed top-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-100/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-orange-100/30 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex-1 flex flex-col lg:flex-row w-full h-auto min-h-full pt-32 lg:pt-36 p-6 lg:p-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* 📄 Left Panel: Large High-Fidelity Preview */}
        <motion.div 
          initial={{ opacity: 0, x: -50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[45%] h-[108vh] min-h-[720px] lg:h-full lg:max-h-[90vh] flex items-center justify-center p-4 lg:p-8"
        >
          <div className="w-full h-full relative group perspective-2000">
            {/* Architectural Shadow */}
            <div className="absolute inset-0 bg-slate-900/10 blur-3xl transform scale-95 translate-y-12 -z-10 opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
            
            <div className="w-full h-full bg-white rounded-[3rem] shadow-2xl overflow-y-auto custom-scrollbar-preview border-2 border-slate-200/50 hover:shadow-[0_32px_80px_rgba(0,0,0,0.15)] transition-all duration-700 hover:-translate-y-2">
              <div className="p-1 origin-top scale-[1.02]">
                {preview}
              </div>
            </div>

            {/* Floating Interaction Tag */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-6 py-2 rounded-full border-2 border-slate-100 shadow-xl flex items-center gap-2 pointer-events-none z-20">
              <FileText className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-800">Final Masterpiece</span>
            </div>
          </div>
        </motion.div>

        {/* ✨ Right Panel: Success UI */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[45%] flex flex-col items-center lg:items-start gap-10 lg:pl-12 relative"
        >
          {/* Brand Logo Watermark - Centered in Right Panel for Desktop */}
          <motion.img 
            src="/brand-logo.png" 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.2, scale: 1.1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute top-[18%] lg:top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] lg:w-[700px] max-w-none h-auto object-contain pointer-events-none opacity-[0.2] -z-10"
            alt=""
          />
          <div className="flex flex-col items-center lg:items-start gap-4 p-2 relative z-10">
            <motion.div
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               transition={{ type: 'spring', damping: 10, stiffness: 100, delay: 0.5 }}
               className="w-20 h-20 rounded-[2rem] bg-emerald-500 flex items-center justify-center shadow-[0_20px_40px_rgba(16,185,129,0.3)] mb-4"
            >
              <CheckCircle2 className="w-10 h-10 text-white" />
            </motion.div>
            
            <div className="flex flex-col items-center lg:items-start gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                <span className="text-[12px] font-black uppercase tracking-[0.4em] text-blue-600">Achievement Locked</span>
              </div>
              <h1 className="text-6xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.85] text-slate-900 text-center lg:text-left">
                Your Resume<br />is Ready.
              </h1>
            </div>
          </div>

          <p className="text-xl lg:text-2xl font-medium text-slate-500 leading-snug max-w-md text-center lg:text-left tracking-tight">
            We&#39;ve polished every detail. Your professional story is now captured in a high-fidelity visual framework.
          </p>

          {/* Action Center */}
          <div className="flex flex-col gap-6 w-full">
            <div className="relative group w-full lg:w-96 flex-shrink-0">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              <Button 
                onClick={handleDownload}
                className={`w-full h-20 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.25em] text-sm shadow-2xl hover:scale-[1.02] transition-all active:scale-[0.98] relative flex items-center justify-center gap-4 ${isDownloading ? 'opacity-90' : ''}`}
              >
                {isDownloading ? (
                   <motion.div 
                     animate={{ rotate: 360 }} 
                     transition={{ repeat: Infinity, duration: 1 }}
                     className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                   />
                ) : (
                  <>
                    <Download className="w-6 h-6" />
                    Download PDF
                  </>
                )}
              </Button>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">
              <div className="flex flex-col gap-6 w-full lg:w-96">
                <div className="relative group w-full lg:w-96 flex-shrink-0">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                  <Button 
                    onClick={() => window.open('#', '_blank')}
                    className="w-full h-20 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.25em] text-sm shadow-2xl hover:scale-[1.02] transition-all active:scale-[0.98] relative flex items-center justify-center gap-4"
                  >
                    Connect to ConnectorsATS
                  </Button>
                </div>

                {/* Back to Editor - Now above Good Luck on mobile, below Connect on desktop */}
                <button 
                  onClick={onBackToEdit}
                  className="flex items-center justify-center gap-3 text-slate-400 hover:text-slate-900 font-black uppercase tracking-[0.2em] text-[10px] transition-all group self-center lg:self-start w-full mb-12 lg:mb-0"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Back to Editor
                </button>
              </div>

              {/* Footer Encouragement - Now alongside the Connect/Back stack on desktop */}
              <div className="flex items-center gap-4 py-6 px-8 bg-white/50 backdrop-blur-md rounded-3xl border border-white/20 shadow-sm self-center lg:self-start whitespace-nowrap mb-20 lg:mb-0">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <PartyPopper className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-xs font-bold text-slate-600 tracking-tight leading-tight">
                  Good luck with your application!<br />
                  <span className="text-blue-500">You&#39;ve got this.</span>
                </p>
              </div>
            </div>
          </div>

        </motion.div>
      </div>

      <style jsx global>{`
        .perspective-2000 {
          perspective: 2000px;
        }

        .custom-scrollbar-preview::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar-preview::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }

        @media (min-width: 1024px) {
          ::-webkit-scrollbar {
            display: none;
          }
          * {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        }
      `}</style>
    </div>
  );
};
