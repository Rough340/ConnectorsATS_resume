'use client';

import React from 'react';
import { useResume } from '@/context/ResumeContext';
import { Switch } from '@/components/ui/switch';
import { motion } from 'framer-motion';
import { Lock, User, Briefcase, GraduationCap, Code, Globe, Trophy, Award, BookOpen, Quote, LucideIcon, Rocket, Shield, Heart, Cpu, Languages, Smile, Link, Landmark } from 'lucide-react';

export interface Section {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  mandatory?: boolean;
}

export const allSections: Section[] = [
  { id: 'contact', name: 'Contact Information', description: 'Essential communication details', icon: User, color: 'text-blue-500', mandatory: true },
  { id: 'summary', name: 'Professional Summary', description: 'Your professional elevator pitch', icon: () => <SparkleIcon />, color: 'text-blue-600', mandatory: true },
  { id: 'skills', name: 'Skills', description: 'Your technical expertise', icon: Code, color: 'text-teal-500', mandatory: true },
  { id: 'experience', name: 'Work Experience', description: 'Previous professional roles', icon: Briefcase, color: 'text-indigo-500', mandatory: false },
  { id: 'education', name: 'Education', description: 'Academic background & credentials', icon: GraduationCap, color: 'text-purple-500', mandatory: true },
  { id: 'projects', name: 'Projects', description: 'Key initiatives & personal work', icon: Globe, color: 'text-sky-500', mandatory: false },
  { id: 'certifications', name: 'Certifications', description: 'Professional qualifications', icon: Award, color: 'text-emerald-500', mandatory: false },
  { id: 'internships', name: 'Internships', description: 'Early professional experiences', icon: Rocket, color: 'text-cyan-500', mandatory: false },
  { id: 'achievements', name: 'Achievements', description: 'Notable honors & milestones', icon: Trophy, color: 'text-yellow-500', mandatory: false },
  { id: 'leadership', name: 'Leadership / Positions', description: 'Roles of responsibility', icon: Shield, color: 'text-orange-500', mandatory: false },
  { id: 'publications', name: 'Publications', description: 'Research & written work', icon: BookOpen, color: 'text-rose-500', mandatory: false },
  { id: 'volunteering', name: 'Volunteering', description: 'Community impact & service', icon: Heart, color: 'text-pink-500', mandatory: false },
  { id: 'tech_proficiency', name: 'Technical Proficiency', description: 'Software & tool expertise', icon: Cpu, color: 'text-slate-500', mandatory: false },
  { id: 'languages', name: 'Languages', description: 'Linguistic capabilities', icon: Languages, color: 'text-violet-500', mandatory: false },
  { id: 'interests', name: 'Interests', description: 'Personal hobbies & passions', icon: Smile, color: 'text-amber-500', mandatory: false },
  { id: 'portfolio', name: 'Portfolio / Profiles', description: 'Digital presence & links', icon: Link, color: 'text-blue-400', mandatory: false },
  { id: 'affiliations', name: 'Professional Affiliations', description: 'Industry memberships', icon: Landmark, color: 'text-zinc-500', mandatory: false },
  { id: 'references', name: 'References', description: 'Professional recommendations', icon: Quote, color: 'text-slate-400', mandatory: false },
];

function SparkleIcon({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="relative">
      <div className={`absolute inset-0 blur-md ${isSelected ? 'bg-white opacity-40' : 'bg-blue-400 opacity-20'}`} />
      <svg className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-blue-600'} relative z-10 transition-colors`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
      </svg>
    </div>
  );
}

export const SectionSelection = ({ onContinueAction }: { onContinueAction: () => void }) => {
  const { data, updateData } = useResume();

  const toggleSection = (id: string, mandatory?: boolean) => {
    if (mandatory) return;
    
    const newSections = data.selectedSections.includes(id)
      ? data.selectedSections.filter((s) => s !== id)
      : [...data.selectedSections, id];
    
    // Always sort sections based on the order in allSections
    newSections.sort((a, b) => 
      allSections.findIndex(s => s.id === a) - allSections.findIndex(s => s.id === b)
    );
    
    updateData({ selectedSections: newSections });
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
      {/* 📜 Scrollable Section Grid */}
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar-sections pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-1">
          {allSections.map((section, idx) => {
            const isSelected = data.selectedSections.includes(section.id);
            const Icon = section.icon;

            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => toggleSection(section.id, section.mandatory)}
                className={`cursor-pointer group flex flex-col gap-4 p-8 rounded-[2.5rem] transition-all duration-300 active:scale-95 border-2 ${
                  isSelected
                    ? 'bg-[#1e40af] border-[#fbbf24] text-white shadow-[0_20px_50px_rgba(30,58,138,0.25)] scale-[1.02]'
                    : 'bg-white/40 clay border-transparent opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-2xl shadow-sm group-hover:scale-110 transition-transform ${isSelected ? 'bg-white/15' : 'glass'}`}>
                    {section.id === 'summary' ? (
                      <SparkleIcon isSelected={isSelected} />
                    ) : (
                      (() => {
                        const Icon = section.icon as LucideIcon;
                        return <Icon className={`w-5 h-5 transition-colors ${isSelected ? 'text-white' : section.color}`} />;
                      })()
                    )}
                  </div>
                  <Switch
                    checked={isSelected}
                    disabled={section.mandatory}
                    onCheckedChange={() => toggleSection(section.id, section.mandatory)}
                    className={`transition-all ${isSelected ? 'bg-[#fbbf24] data-[state=checked]:bg-[#fbbf24]' : 'data-[state=checked]:bg-blue-600'}`}
                  />
                </div>

                <div className="flex flex-col gap-1 mt-2">
                  <div className="flex items-center gap-2">
                    <h4 className={`font-black text-sm uppercase tracking-wider ${isSelected ? 'text-white' : 'text-slate-800'}`}>{section.name}</h4>
                    {section.mandatory && (
                      <Lock className={`w-3 h-3 ${isSelected ? 'text-white/40' : 'text-slate-300'}`} />
                    )}
                  </div>
                  <p className={`text-[11px] font-bold uppercase tracking-widest ${isSelected ? 'text-white/70' : 'text-slate-400'}`}>{section.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 🧊 Fixed Bottom Action Section */}
      <div className="mt-auto pt-8 flex flex-col items-center justify-center border-t border-slate-300 bg-[#F7F3EE] backdrop-blur-sm -mx-6 px-6 pb-6">
        <button 
          onClick={onContinueAction}
          className="w-full max-w-sm h-16 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs shadow-[0_20px_50px_rgba(37,99,235,0.2)] hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          Customize Flow
        </button>
      </div>

      <style jsx global>{`
        .custom-scrollbar-sections::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar-sections::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};
