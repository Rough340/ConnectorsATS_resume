'use client';

import React, { ReactNode } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { motion, AnimatePresence } from 'framer-motion';

interface WorkspaceLayoutProps {
  children: ReactNode;
  preview: ReactNode;
  hideSidebarScroll?: boolean;
}

export const WorkspaceLayout = ({ children, preview, hideSidebarScroll }: WorkspaceLayoutProps) => {
  return (
    <div className="min-h-screen bg-[#F7F3EE] text-slate-900 selection:bg-orange-50">
      <Navbar />
      
      <main className="pt-24 pb-12 px-8 h-screen flex flex-col items-center">
        <div className="w-full h-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-start overflow-hidden">
          
          {/* Left Panel: Input Tray (Glassmorphic) */}
          <div className={`h-full pr-6 custom-scrollbar flex flex-col gap-8 ${
            hideSidebarScroll ? 'overflow-hidden' : 'overflow-y-auto pb-32'
          }`}>
            <AnimatePresence mode="wait">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Panel: Naked Floating Preview (Strict A4 + Internal Scroll) */}
          <div className="hidden lg:flex h-full items-start justify-center relative perspective-2000 p-8">
             {/* Ambient Background Glow behind the document */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-100/10 blur-[120px] rounded-full pointer-events-none" />
             
             <motion.div 
               initial={{ opacity: 0, scale: 0.98, rotateX: 2 }}
               animate={{ opacity: 1, scale: 1, rotateX: 0 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="relative w-full max-w-[820px] aspect-[210/297] bg-white floating-shadow rounded-[2.5rem] isolate overflow-y-auto overflow-x-hidden custom-scrollbar-preview border border-slate-100/50 max-h-[calc(100vh-180px)]"
             >
                {preview}
             </motion.div>
          </div>
          
        </div>
      </main>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        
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
      `}</style>
    </div>
  );
};
