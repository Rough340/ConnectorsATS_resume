'use client';

import React from 'react';
import { Mail } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="w-full bg-slate-950 relative mt-auto border-t border-slate-800">
            <div className="max-w-[1400px] mx-auto px-8 py-8 md:py-10 lg:py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
                    
                    {/* Brand Section */}
                    <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                                <span className="font-black italic text-xl">R</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg font-black tracking-tighter uppercase text-white leading-none">
                                    ResumeAI<span className="text-blue-500">.</span>
                                </span>
                                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">
                                    by ConnectorsATS
                                </span>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-4 mt-2">
                             <img 
                                src="/brand-logo.png?v=2" 
                                alt="ConnectorsATS Logo" 
                                className="h-10 w-auto object-contain"
                            />
                             <div className="h-6 w-[1px] bg-slate-800" />
                             <p className="text-slate-400 font-medium text-sm max-w-xs leading-relaxed">
                                Connecting companies with reliable talent.
                             </p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-6">
                        <h4 className="text-white font-bold text-sm uppercase tracking-widest">Platform</h4>
                        <ul className="flex flex-col gap-4">
                            <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm font-medium">About us</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm font-medium">Contact us</a></li>
                        </ul>
                    </div>

                    {/* Support Section */}
                    <div className="flex flex-col gap-6">
                        <h4 className="text-white font-bold text-sm uppercase tracking-widest">Support</h4>
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Email Support</span>
                                <a href="mailto:connectors.ast@gmail.com" className="text-slate-200 hover:text-blue-400 transition-colors text-sm font-medium flex items-center gap-2">
                                    <Mail className="w-3.5 h-3.5" />
                                    connectors.ast@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-4 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest">
                        © 2026 ConnectorsATS. All rights reserved.
                    </p>
                    <div className="flex items-center gap-8">
                        <a href="#" className="text-slate-600 hover:text-slate-400 transition-colors text-[10px] font-bold uppercase tracking-widest">Privacy Policy</a>
                        <a href="#" className="text-slate-600 hover:text-slate-400 transition-colors text-[10px] font-bold uppercase tracking-widest">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
