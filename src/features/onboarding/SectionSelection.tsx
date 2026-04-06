'use client';

import React from 'react';
import { useResume } from '@/context/ResumeContext';
import { Switch } from '@/components/ui/switch';
import { motion } from 'framer-motion';
import { Lock, User, Briefcase, GraduationCap, Code, Globe, Trophy, Award, BookOpen, Quote } from 'lucide-react';

interface Section {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  mandatory?: boolean;
}

const allSections: Section[] = [
  { id: 'contact', name: 'Contact Info', description: 'Essential communication details', icon: <User className="w-5 h-5 text-blue-500" />, mandatory: true },
  { id: 'summary', name: 'Summary', description: 'Your professional elevator pitch', icon: <SparkleIcon />, mandatory: true },
  { id: 'experience', name: 'Work History', description: 'Previous roles and impact', icon: <Briefcase className="w-5 h-5 text-indigo-500" />, mandatory: true },
  { id: 'education', name: 'Education', description: 'Learning and credentials', icon: <GraduationCap className="w-5 h-5 text-purple-500" />, mandatory: true },
  { id: 'skills', name: 'Core Skills', description: 'Your technical expertise', icon: <Code className="w-5 h-5 text-teal-500" />, mandatory: true },
  { id: 'references', name: 'References', description: 'People who can vouch for you', icon: <Quote className="w-5 h-5 text-amber-500" />, mandatory: false },
  { id: 'projects', name: 'Projects', description: 'Personal or side work', icon: <Globe className="w-5 h-5 text-orange-500" />, mandatory: false },
  { id: 'certifications', name: 'Certs', description: 'Professional qualifications', icon: <Award className="w-5 h-5 text-emerald-500" />, mandatory: false },
  { id: 'languages', name: 'Languages', description: 'Linguistic skills', icon: <BookOpen className="w-5 h-5 text-rose-500" />, mandatory: false },
  { id: 'awards', name: 'Awards', description: 'Notable recognitions', icon: <Trophy className="w-5 h-5 text-yellow-500" />, mandatory: false },
];

function SparkleIcon() {
  return (
    <div className="relative">
      <div className="absolute inset-0 blur-md bg-blue-400 opacity-20" />
      <svg className="w-5 h-5 text-blue-600 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
      </svg>
    </div>
  );
}

export const SectionSelection = ({ onContinue }: { onContinue: () => void }) => {
  const { data, updateData } = useResume();

  const toggleSection = (id: string, mandatory?: boolean) => {
    if (mandatory) return;
    
    const newSections = data.selectedSections.includes(id)
      ? data.selectedSections.filter((s) => s !== id)
      : [...data.selectedSections, id];
    
    updateData({ selectedSections: newSections });
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allSections.map((section, idx) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => toggleSection(section.id, section.mandatory)}
            className={`cursor-pointer group flex flex-col gap-4 p-8 clay transition-all duration-300 active:scale-95 ${
              data.selectedSections.includes(section.id)
                ? 'bg-white opacity-100'
                : 'opacity-50 grayscale hover:grayscale-0 hover:opacity-80'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="p-3 glass rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                {section.icon}
              </div>
              <Switch
                checked={data.selectedSections.includes(section.id)}
                disabled={section.mandatory}
                className="data-[state=checked]:bg-blue-600"
              />
            </div>

            <div className="flex flex-col gap-1 mt-2">
              <div className="flex items-center gap-2">
                <h4 className="font-black text-sm uppercase tracking-wider">{section.name}</h4>
                {section.mandatory && (
                   <Lock className="w-3 h-3 text-slate-300" />
                )}
              </div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{section.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <button 
          onClick={onContinue}
          className="w-full max-w-sm h-16 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs shadow-[0_20px_50px_rgba(37,99,235,0.2)] hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          Customize Flow
        </button>
      </div>
    </div>
  );
};
