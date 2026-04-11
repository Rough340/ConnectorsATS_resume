'use client';

import React, { useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, Search, Sparkles, ChevronRight, ArrowUp, Rocket, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';

const JOB_ROLES = [
  'Software Developer / Engineer',
  'Data Analyst',
  'Business Analyst',
  'Project Manager',
  'Human Resources (HR) Specialist',
  'Marketing Executive / Manager',
  'Sales Executive / Manager',
  'Accountant',
  'Financial Analyst',
  'Operations Manager',
  'Web Developer',
  'Mobile App Developer',
  'UI/UX Designer',
  'Cybersecurity Analyst',
  'Cloud Engineer',
  'Nurse',
  'Pharmacist',
  'Lab Technician',
  'Teacher / Lecturer',
  'Content Writer / Copywriter',
];

const INTERNSHIP_ROLES = [
  'Marketing Intern',
  'Sales Intern',
  'Human Resources (HR) Intern',
  'Business Development Intern',
  'Operations Intern',
  'Software Development Intern',
  'Web Development Intern',
  'Mobile App Development Intern',
  'Data Analyst Intern',
  'Cybersecurity Intern',
  'Content Writing Intern',
  'Graphic Design Intern',
  'UI/UX Design Intern',
  'Social Media Intern',
  'Video Editing Intern',
  'Finance Intern',
  'Accounting Intern',
  'Investment Banking Intern',
  'Research Intern',
  'Teaching Assistant Intern',
];

const GENERAL_ROLES = [
  'Student',
  'Professional',
];

export const RoleSelection = ({ onContinueAction }: { onContinueAction: () => void }) => {
  const { data, updateData } = useResume();
  const [activeTab, setActiveTab] = useState<'general' | 'job' | 'internship'>('general');
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [customRole, setCustomRole] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedGeneralRoles, setAddedGeneralRoles] = useState<string[]>([]);
  const [addedJobRoles, setAddedJobRoles] = useState<string[]>([]);
  const [addedInternshipRoles, setAddedInternshipRoles] = useState<string[]>([]);

  const currentRoles = [
    ...(activeTab === 'general' ? GENERAL_ROLES : activeTab === 'job' ? JOB_ROLES : INTERNSHIP_ROLES),
    ...(activeTab === 'general' ? addedGeneralRoles : activeTab === 'job' ? addedJobRoles : addedInternshipRoles)
  ];
  const filteredRoles = searchQuery
    ? currentRoles.filter(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
    : currentRoles;

  const handleSelectRole = (role: string) => {
    setShowOtherInput(false);
    const isCurrentlySelected = data.targetRole === role;
    updateData({ 
      targetRole: isCurrentlySelected ? '' : role, 
      targetRoleType: activeTab 
    });
  };

  const handleSelectOther = () => {
    const nextShow = !showOtherInput;
    setShowOtherInput(nextShow);
    if (nextShow) {
      updateData({ targetRole: customRole, targetRoleType: activeTab });
    } else {
      updateData({ targetRole: '', targetRoleType: activeTab });
    }
  };

  const handleCustomRoleChange = (value: string) => {
    setCustomRole(value);
  };

  const handleAddCustomRole = () => {
    if (!customRole.trim()) return;
    
    const roleToAdd = customRole.trim();
    if (activeTab === 'general') {
      if (!GENERAL_ROLES.includes(roleToAdd) && !addedGeneralRoles.includes(roleToAdd)) {
        setAddedGeneralRoles(prev => [...prev, roleToAdd]);
      }
    } else if (activeTab === 'job') {
      if (!JOB_ROLES.includes(roleToAdd) && !addedJobRoles.includes(roleToAdd)) {
        setAddedJobRoles(prev => [...prev, roleToAdd]);
      }
    } else {
      if (!INTERNSHIP_ROLES.includes(roleToAdd) && !addedInternshipRoles.includes(roleToAdd)) {
        setAddedInternshipRoles(prev => [...prev, roleToAdd]);
      }
    }
    
    handleSelectRole(roleToAdd);
    setCustomRole('');
    setShowOtherInput(false);
  };

  const handleContinue = () => {
    if (data.targetRole) {
      onContinueAction();
    }
  };

  return (
    <div className="flex flex-col gap-8 flex-1 min-h-0">
      {/* Tab Switcher */}
      <div className="flex gap-3">
        <button
          onClick={() => { setActiveTab('general'); setSearchQuery(''); setShowOtherInput(false); }}
          className={`flex items-center gap-2.5 px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
            activeTab === 'general'
              ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 scale-105'
              : 'bg-white/60 text-slate-400 border-2 border-slate-200 hover:border-slate-300'
          }`}
        >
          <Rocket className="w-4 h-4" />
          General
        </button>
        <button
          onClick={() => { setActiveTab('job'); setSearchQuery(''); setShowOtherInput(false); }}
          className={`flex items-center gap-2.5 px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
            activeTab === 'job'
              ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 scale-105'
              : 'bg-white/60 text-slate-400 border-2 border-slate-200 hover:border-slate-300'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          Job Roles
        </button>
        <button
          onClick={() => { setActiveTab('internship'); setSearchQuery(''); setShowOtherInput(false); }}
          className={`flex items-center gap-2.5 px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
            activeTab === 'internship'
              ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 scale-105'
              : 'bg-white/60 text-slate-400 border-2 border-slate-200 hover:border-slate-300'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          Internship Roles
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Search ${activeTab === 'general' ? 'general' : activeTab === 'job' ? 'job' : 'internship'} roles...`}
          className="h-14 bg-white/60 border-2 border-slate-200 rounded-2xl pl-12 pr-6 text-sm font-bold placeholder:text-slate-300 focus:border-slate-900 focus:bg-white transition-all"
        />
      </div>

      {/* Role Grid */}
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar-wizard pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 gap-3"
          >
            {filteredRoles.map((role, idx) => {
              const isSelected = data.targetRole === role && !showOtherInput;
              return (
                <motion.button
                  key={role}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.02 }}
                  onClick={() => handleSelectRole(role)}
                  className={`relative p-5 rounded-3xl text-left transition-all duration-300 group overflow-hidden border-2 shadow-sm ${
                    isSelected
                      ? 'bg-[#1e40af] border-[#fbbf24] text-white shadow-[0_20px_50px_rgba(30,58,138,0.25)] scale-[1.02]'
                      : 'bg-white/70 text-slate-600 border-slate-200 hover:border-slate-400 hover:shadow-md hover:scale-[1.01]'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-0 right-0 w-16 h-16 -mr-4 -mt-4 bg-white opacity-10 rounded-full blur-2xl" />
                  )}
                  <span className={`text-[11px] font-black uppercase tracking-wide leading-snug relative z-10 ${
                    isSelected ? 'text-white' : 'text-slate-600 group-hover:text-slate-900'
                  }`}>
                    {role}
                  </span>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-3 right-3 w-5 h-5 bg-[#fbbf24] rounded-full flex items-center justify-center shadow-lg"
                    >
                      <Check className="w-3.5 h-3.5 text-[#1e40af] stroke-[4]" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}

            {/* Other Option */}
            {!searchQuery && (
              <div className="col-span-2 flex justify-center py-4">
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: filteredRoles.length * 0.02 }}
                  onClick={handleSelectOther}
                  className={`relative px-10 py-5 rounded-full text-center transition-all duration-300 group overflow-hidden border-2 ${
                    showOtherInput
                      ? 'bg-white text-slate-900 shadow-xl border-slate-200 scale-105'
                      : 'bg-white/70 text-slate-500 border-dashed border-slate-300 hover:border-slate-900 hover:text-slate-900 hover:shadow-lg hover:scale-105'
                  }`}
                >
                  <span className="text-[11px] font-black uppercase tracking-[0.1em] relative z-10 flex items-center gap-2">
                    <Sparkles className={`w-3.5 h-3.5 ${showOtherInput ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-900'}`} />
                    Other {activeTab === 'general' ? 'General' : activeTab === 'job' ? 'Job' : 'Internship'} Role
                  </span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Custom Role Input Area */}
        <AnimatePresence>
          {showOtherInput && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-6 flex flex-col gap-4"
            >
              <div className="flex flex-col gap-3 group">
                <div className="flex items-center gap-2 ml-2">
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                  <label className="text-[10px] font-black uppercase text-slate-400 group-focus-within:text-blue-600 transition-colors tracking-[0.15em] leading-none">
                    Specify Your Unique Role
                  </label>
                </div>
                
                <div className="relative flex items-center">
                  <Input
                    value={customRole}
                    onChange={(e) => handleCustomRoleChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddCustomRole();
                    }}
                    placeholder="Enter role title (e.g. AI Product Lead)..."
                    autoFocus
                    className="h-14 bg-white/80 border-2 border-slate-400 rounded-3xl px-6 text-sm font-bold focus:border-slate-400 focus-visible:ring-0 transition-all placeholder:text-slate-300 shadow-sm flex-1"
                  />
                  {customRole && (
                    <button 
                      onClick={handleAddCustomRole}
                      className="absolute right-4 w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center shadow-lg shadow-slate-900/20 hover:scale-110 active:scale-95 transition-all"
                    >
                      <ArrowUp className="w-4 h-4 text-white" />
                    </button>
                  )}
                </div>
                <p className="ml-4 text-[10px] text-slate-400 font-medium italic">
                  Tip: Standardized titles help clear ATS filters more effectively.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 🧊 Fixed Bottom Action Section */}
      <div className="mt-auto pt-8 flex flex-col items-center justify-center border-t border-slate-300 bg-[#F7F3EE] backdrop-blur-sm -mx-6 px-6 pb-6 shrink-0 relative z-20">
        <button
          onClick={handleContinue}
          disabled={!data.targetRole}
          className="w-full max-w-sm h-16 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          Continue to Builder <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
