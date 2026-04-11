'use client';

import React from 'react';
import { useResume, Section } from '@/context/ResumeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Code, Briefcase, GraduationCap, Globe, Award, 
  Rocket, Trophy, Shield, BookOpen, Heart, Cpu, 
  Languages, Smile, Link, Landmark, Quote, Plus, 
  Sparkles, ArrowUp, Lock, LayoutGrid, LucideIcon 
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';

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
  const { data, updateData, addCustomSection } = useResume();
  const [showCustomInput, setShowCustomInput] = React.useState(false);
  const [customName, setCustomName] = React.useState('');

  const mandatory = allSections.filter(s => s.mandatory);
  const optional = allSections.filter(s => !s.mandatory);
  const mergedSections = [...mandatory, ...data.customSections, ...optional];

  const toggleSection = (id: string, mandatory?: boolean) => {
    if (mandatory) return;
    
    const newSections = data.selectedSections.includes(id)
      ? data.selectedSections.filter((s) => s !== id)
      : [...data.selectedSections, id];
    
    // Always sort sections based on the priority order defined in mergedSections
    newSections.sort((a, b) => 
      mergedSections.findIndex(s => s.id === a) - mergedSections.findIndex(s => s.id === b)
    );
    
    updateData({ selectedSections: newSections });
  };

  const handleAddCustomSection = () => {
    if (!customName.trim()) return;
    
    // Normalize name to check for name-based duplicates (case insensitive)
    const normalizedNewName = customName.trim().toLowerCase();
    const id = customName.toLowerCase().replace(/\s+/g, '_');

    // Check if a section with this name OR ID already exists
    const exists = mergedSections.find(s => 
      s.id === id || s.name.toLowerCase() === normalizedNewName
    );

    if (exists) {
      if (!data.selectedSections.includes(exists.id)) {
        toggleSection(exists.id);
      }
      setCustomName('');
      setShowCustomInput(false);
      return;
    }

    const newSection: Section = {
      id,
      name: customName.trim(),
      description: 'Custom Section',
      icon: LayoutGrid,
      color: 'text-slate-500'
    };

    addCustomSection(newSection);
    
    // Auto-select the newly added section
    const nextSections = [...data.selectedSections, id];
    // Re-calculate order with the new section included
    const updatedMerged = [...mandatory, ...data.customSections, newSection, ...optional];
    nextSections.sort((a, b) => 
      updatedMerged.findIndex(s => s.id === a) - updatedMerged.findIndex(s => s.id === b)
    );
    
    updateData({ selectedSections: nextSections });
    setCustomName('');
    setShowCustomInput(false);
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
      {/* 📜 Scrollable Section Grid */}
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar-sections pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-1">
          {mergedSections.map((section, idx) => {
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

          {/* Add Custom Section Button Track */}
          <div className="col-span-1 md:col-span-2 flex flex-col items-center gap-6 py-6">
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: mergedSections.length * 0.02 }}
              onClick={() => setShowCustomInput(!showCustomInput)}
              className={`relative px-10 py-5 rounded-full text-center transition-all duration-300 group overflow-hidden border-2 flex items-center gap-3 ${
                showCustomInput
                  ? 'bg-white text-slate-900 shadow-xl border-slate-200 scale-105'
                  : 'bg-white/70 text-slate-500 border-dashed border-slate-300 hover:border-slate-900 hover:text-slate-900 hover:shadow-lg hover:scale-105'
              }`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors shadow-sm ${
                showCustomInput ? 'bg-blue-600' : 'bg-slate-900'
              }`}>
                <Plus className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.1em] relative z-10">
                Add Custom Section
              </span>
            </motion.button>

            <AnimatePresence>
              {showCustomInput && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  className="w-full max-w-sm flex flex-col gap-4 bg-white/50 backdrop-blur-md p-6 rounded-[2rem] border-2 border-slate-200 shadow-xl"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 ml-2">
                      <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.15em] transition-colors leading-none">
                        Define Section Title
                      </label>
                    </div>
                    
                    <div className="relative flex items-center">
                      <Input
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddCustomSection();
                        }}
                        placeholder="e.g. Research Papers..."
                        autoFocus
                        className="h-14 bg-white border-2 border-slate-300 rounded-2xl px-6 text-sm font-bold focus:border-blue-600 focus-visible:ring-0 transition-all placeholder:text-slate-300 shadow-inner flex-1"
                      />
                      {customName && (
                        <button 
                          onClick={handleAddCustomSection}
                          className="absolute right-4 w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                        >
                          <ArrowUp className="w-4 h-4 text-white" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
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
