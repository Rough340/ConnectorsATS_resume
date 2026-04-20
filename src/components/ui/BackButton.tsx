 'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface BackButtonProps {
    onClick: () => void;
    className?: string;
}

export const BackButton = ({ onClick, className = '' }: BackButtonProps) => {
    return (
        <motion.button
            whileHover={{ scale: 1.1, x: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClick}
            className={`w-12 h-12 rounded-full glass bg-white/60 backdrop-blur-xl border border-slate-300 flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_44px_rgba(0,0,0,0.08)] transition-all group ${className}`}
        >
            <ArrowLeft className="w-5 h-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
        </motion.button>
    );
};
