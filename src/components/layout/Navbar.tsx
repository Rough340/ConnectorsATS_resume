'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layout, ChevronRight, User } from 'lucide-react';

export const Navbar = () => {
    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-8 pointer-events-none">
            <nav className="w-full max-w-[1400px] h-24 glass rounded-full flex items-center justify-between px-8 pointer-events-auto backdrop-blur-3xl shadow-sm border border-slate-300">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg">
                        <span className="font-black italic">R</span>
                    </div>
                    <span className="text-sm font-black tracking-tighter uppercase">ResumeAI<span className="text-blue-500">.</span></span>
                </div>
 
                <div className="hidden md:flex items-center gap-8">
                    {['Templates', 'Optimize', 'Analytics', 'Settings'].map((item) => (
                        <button key={item} className="text-[11px] font-bold uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">
                            {item}
                        </button>
                    ))}
                </div>
 
                <div className="flex items-center gap-4">
                    <div className="flex items-center">
                        <img 
                            src="/brand-logo.png" 
                            alt="Connectors Logo" 
                            className="h-[84px] w-auto object-contain"
                        />
                    </div>
                    <div className="h-6 w-[1px] bg-slate-100" />
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-bold shadow-xl hover:scale-105 transition-all active:scale-95">
                        <User className="w-3.5 h-3.5" />
                        Account
                    </button>
                </div>
            </nav>
        </div>
    );
};
