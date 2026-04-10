'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useResume, Experience, Reference, Skill } from '@/context/ResumeContext';
import { allSections } from '@/features/onboarding/SectionSelection';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronRight, ChevronLeft, Sparkles, Plus, Minus, Trash2, MapPin, Mail, Phone, User, Camera, Quote, Trophy, Star, BookOpen, Heart, ArrowLeft, Globe, Briefcase, ArrowUp } from 'lucide-react';
import { optimizeBullet } from '@/lib/ai/local-ai';
import { BackButton } from '@/components/ui/BackButton';
 
const COUNTRY_CODES = [
  { code: '+91', name: 'India' },
  { code: '+1', name: 'USA' },
  { code: '+44', name: 'United Kingdom' },
  { code: '+61', name: 'Australia' },
  { code: '+1', name: 'Canada' },
  { code: '+49', name: 'Germany' },
  { code: '+33', name: 'France' },
  { code: '+81', name: 'Japan' },
  { code: '+86', name: 'China' },
  { code: '+7', name: 'Russia' },
  { code: '+55', name: 'Brazil' },
  { code: '+27', name: 'South Africa' },
  { code: '+971', name: 'UAE' },
  { code: '+65', name: 'Singapore' },
  { code: '+31', name: 'Netherlands' },
  { code: '+34', name: 'Spain' },
  { code: '+39', name: 'Italy' },
  { code: '+41', name: 'Switzerland' },
];

const PHOTO_SUPPORTED_TEMPLATES = ['john', 'lauren', 'mariana', 'melissa'];

export const SectionWizard = ({ onBackToSectionsAction }: { onBackToSectionsAction?: () => void }) => {
    const { 
        data, 
        updatePersonalInfo, 
        addExperience, 
        updateExperience, 
        removeExperience,
        addReference,
        updateReference,
        removeReference,
        addSkill,
        updateSkill,
        removeSkill,
        addEducation,
        updateEducation,
        removeEducation,
        addProject,
        updateProject,
        removeProject,
        addInternship,
        updateInternship,
        removeInternship,
        addPortfolio,
        updatePortfolio,
        removePortfolio,
        updateData
    } = useResume();
    const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [hoveredSectionId, setHoveredSectionId] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const activeSections = data.selectedSections;
    const currentSectionId = activeSections[currentSectionIndex];
    const currentGlobalIndex = allSections.findIndex(s => s.id === currentSectionId);
    
    const progress = ((currentSectionIndex + 1) / activeSections.length) * 100;

    const navToTimelineSection = (id: string) => {
        if (!activeSections.includes(id)) return;
        const idx = activeSections.indexOf(id);
        setCurrentSectionIndex(idx);
    };

    const toggleTimelineSection = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const sectionDef = allSections.find(s => s.id === id);
        if (sectionDef?.mandatory) return;

        let newActiveSections = [...activeSections];
        if (newActiveSections.includes(id)) {
            newActiveSections = newActiveSections.filter(s => s !== id);
        } else {
            newActiveSections.push(id);
            // Re-sort based on allSections original order
            newActiveSections.sort((a, b) => 
                allSections.findIndex(s => s.id === a) - allSections.findIndex(s => s.id === b)
            );
        }

        updateData({ selectedSections: newActiveSections });

        // Fix the currentSectionIndex if needed
        if (id === currentSectionId && activeSections.includes(id)) {
            // we removed the active section, fall back
            setCurrentSectionIndex(Math.max(0, currentSectionIndex - 1));
        } else {
            // find where the current section ended up in the new array
            const newIndex = newActiveSections.indexOf(currentSectionId);
            if (newIndex !== -1) {
                setCurrentSectionIndex(newIndex);
            }
        }
    };

    // Log to debug indexing if needed
    // console.log('Current Step:', currentSectionIndex, 'Id:', currentSectionId);

    const handleNext = () => currentSectionIndex < activeSections.length - 1 && setCurrentSectionIndex(currentSectionIndex + 1);
    const handleBack = () => currentSectionIndex > 0 && setCurrentSectionIndex(currentSectionIndex - 1);

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updatePersonalInfo({ photoUrl: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    const renderSectionInput = () => {
        switch (currentSectionId) {
            case 'contact':
                return (
                    <div className="flex flex-col gap-12">
                        {PHOTO_SUPPORTED_TEMPLATES.includes(data.templateId) && (
                            <div className="flex flex-col items-center gap-4">
                                <div 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-32 h-32 rounded-full clay bg-white/50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer hover:border-blue-300 transition-all group overflow-hidden relative"
                                >
                                    {data.personalInfo.photoUrl ? (
                                        <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="flex flex-col items-center gap-1">
                                            <Camera className="w-6 h-6 text-slate-300 group-hover:text-blue-400 transition-colors" />
                                            <span className="text-[8px] font-black uppercase text-slate-300">Upload Photo</span>
                                        </div>
                                    )}
                                    <input type="file" ref={fileInputRef} onChange={handlePhotoUpload} accept="image/*" className="hidden" />
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <FloatingInput label="Full Name" value={data.personalInfo.fullName} icon={<User className="w-4 h-4 text-slate-400" />} onChange={(val: string) => updatePersonalInfo({ fullName: val })} placeholder="Melissa Anderson" />
                            <FloatingInput label="Title/Designation" value={data.personalInfo.jobTitle} icon={<Sparkles className="w-4 h-4 text-slate-400" />} onChange={(val: string) => updatePersonalInfo({ jobTitle: val })} placeholder="Senior Sales Account Executive" />
                            <FloatingInput label="Email Address" value={data.personalInfo.email} icon={<Mail className="w-4 h-4 text-slate-400" />} onChange={(val: any) => updatePersonalInfo({ email: val })} placeholder="email@example.com" />
                            <FloatingInput 
                                label="Phone Number" 
                                value={data.personalInfo.phone || ''} 
                                icon={<Phone className="w-4 h-4 text-slate-400" />} 
                                onChange={(val: any) => {
                                    const digitsOnly = val.replace(/\D/g, '');
                                    if (digitsOnly.length <= 10) {
                                        updatePersonalInfo({ phone: digitsOnly });
                                    }
                                }} 
                                placeholder="1234567890"
                                prefix={
                                    <div className="relative">
                                        <select 
                                            className="h-14 glass bg-white/40 border-none rounded-3xl pl-4 pr-8 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer appearance-none min-w-[70px] w-auto"
                                            value={data.personalInfo.countryCode || '+91'}
                                            onChange={(e: any) => updatePersonalInfo({ countryCode: e.target.value })}
                                        >
                                            {COUNTRY_CODES.map(c => <option key={c.code + c.name} value={c.code} className="bg-slate-800 text-white">{c.code}</option>)}
                                        </select>
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</div>
                                    </div>
                                }
                            />
                            <FloatingInput label="Location" value={data.personalInfo.location} icon={<MapPin className="w-4 h-4 text-slate-400" />} onChange={(val: string) => updatePersonalInfo({ location: val })} placeholder="Miami, FL" />
                            <FloatingInput label="LinkedIn Profile" value={data.personalInfo.linkedin} icon={<Globe className="w-4 h-4 text-slate-400" />} onChange={(val: string) => updatePersonalInfo({ linkedin: val })} placeholder="linkedin.com/in/username" />
                            <FloatingInput label="Affiliation" value={data.personalInfo.affiliation} icon={<Briefcase className="w-4 h-4 text-slate-400" />} onChange={(val: string) => updatePersonalInfo({ affiliation: val })} placeholder="University or Company" />
                        </div>
                    </div>
                );
            case 'summary':
                return (
                    <div className="flex flex-col gap-8">
                        <div className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400 flex flex-col gap-6">
                            <div className="flex items-center gap-1.5 ml-2">
                                <Quote className="w-4 h-4 text-slate-400" />
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Professional Narrative</label>
                            </div>
                            <Textarea 
                                className="min-h-[250px] bg-white/40 border-2 border-slate-400 glass rounded-[2rem] p-8 text-sm focus-visible:ring-slate-400 placeholder:text-slate-400 leading-relaxed font-bold shadow-inner"
                                value={data.summary}
                                placeholder="Write a compelling summary of your professional journey..."
                                onChange={(e) => updateData({ summary: e.target.value })}
                            />
                            <div className="flex justify-end">
                                <button 
                                    onClick={async () => {
                                        setIsOptimizing(true);
                                        const optimized = await optimizeBullet(data.summary);
                                        updateData({ summary: optimized });
                                        setIsOptimizing(false);
                                    }}
                                    disabled={!data.summary || isOptimizing}
                                    className="h-12 px-8 glass rounded-full flex items-center gap-3 text-[10px] font-black uppercase text-blue-600 border-blue-100 hover:scale-105 transition-all disabled:opacity-50"
                                >
                                    <Sparkles className={`w-4 h-4 ${isOptimizing ? 'animate-spin' : ''}`} /> Optimize Summary with AI
                                </button>
                            </div>
                        </div>
                    </div>
                );
            case 'experience':
                return (
                    <div className="flex flex-col gap-8">
                        {data.experience.map((exp) => (
                            <div key={exp.id} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <FloatingInput label="Job Title" value={exp.jobTitle} onChange={(val: any) => updateExperience(exp.id, { jobTitle: val })} placeholder="Account Executive" />
                                    <FloatingInput label="Company" value={exp.company} onChange={(val: any) => updateExperience(exp.id, { company: val })} placeholder="Procter & Gamble" />
                                    <MonthYearInput label="Start Date" value={exp.startDate} onChange={(val: any) => updateExperience(exp.id, { startDate: val })} placeholder="January 2021" />
                                    <MonthYearInput label="End Date" value={exp.endDate} onChange={(val: any) => updateExperience(exp.id, { endDate: val })} placeholder="Present" allowPresent />
                                </div>
                                <div className="flex flex-col gap-4 mt-6">
                                    <div className="flex items-center gap-1.5 ml-2">
                                        <Quote className="w-4 h-4 text-slate-400" />
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Description/Role/Work done</label>
                                    </div>
                                    
                                    <div className="flex flex-col gap-3">
                                        {exp.description.map((point, idx) => (
                                            <div key={idx} className="flex items-start justify-between p-4 glass rounded-[1.5rem] bg-white/40 group/point">
                                                <div className="flex gap-3">
                                                    <span className="text-blue-500 font-black pt-1">•</span>
                                                    <span className="text-sm font-medium text-slate-600 leading-relaxed">{point}</span>
                                                </div>
                                                <button 
                                                    onClick={() => {
                                                        const nextPoints = [...exp.description];
                                                        nextPoints.splice(idx, 1);
                                                        updateExperience(exp.id, { description: nextPoints });
                                                    }}
                                                    className="opacity-0 group-hover/point:opacity-100 transition-opacity p-1 hover:text-red-500"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="relative group">
                                        <Input 
                                            id={`achievement-input-${exp.id}`}
                                            className="h-16 bg-white/80 border-2 border-slate-400 rounded-[2rem] pl-8 pr-16 text-sm font-bold placeholder:text-slate-400 focus-visible:ring-slate-400 shadow-sm w-full"
                                            placeholder="Add an achievement (e.g. Optimized team workflow...)"
                                            onKeyDown={(e: any) => {
                                                if (e.key === 'Enter' && e.target.value) {
                                                    e.preventDefault();
                                                    updateExperience(exp.id, { 
                                                        description: [...exp.description, e.target.value] 
                                                    });
                                                    e.target.value = '';
                                                }
                                            }}
                                        />
                                        <button 
                                            onClick={() => {
                                                const input = document.getElementById(`achievement-input-${exp.id}`) as HTMLInputElement;
                                                if (input && input.value) {
                                                    updateExperience(exp.id, { 
                                                        description: [...exp.description, input.value] 
                                                    });
                                                    input.value = '';
                                                }
                                            }}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg active:scale-95 group-focus-within:ring-2 ring-slate-400"
                                        >
                                            <ArrowUp className="w-6 h-6 text-white" />
                                        </button>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-6">
                                    <button onClick={() => removeExperience(exp.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5">
                                        <Trash2 className="w-4 h-4" /> Remove
                                    </button>
                                    <button 
                                        onClick={async () => {
                                            setIsOptimizing(true);
                                            // Handle optimization for list of points (combine, optimize, and re-split or just join)
                                            const combined = exp.description.join('\n');
                                            const optimized = await optimizeBullet(combined);
                                            updateExperience(exp.id, { description: optimized.split('\n').filter(Boolean) });
                                            setIsOptimizing(false);
                                        }}
                                        className="h-10 px-6 glass rounded-full flex items-center gap-2 text-[10px] font-black uppercase text-blue-600 border-blue-100"
                                    >
                                        <Sparkles className={`w-3 h-3 ${isOptimizing ? 'animate-spin' : ''}`} /> Optimize AI
                                    </button>
                                </div>
                            </div>
                        ))}
                        <button onClick={() => addExperience({ id: Date.now().toString(), jobTitle: '', company: '', location: '', startDate: '', endDate: '', description: [] })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[11px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Experience
                        </button>
                    </div>
                );
            case 'skills':
                return (
                    <div className="flex flex-col gap-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.skills.map((skill) => (
                                <div key={skill.name} className="p-6 bg-white border-2 border-slate-400 shadow-md rounded-3xl flex flex-col gap-4">
                                    <div className="flex justify-between items-center">
                                       <span className="text-[11px] font-black uppercase text-slate-700 tracking-widest">{skill.name}</span>
                                       <button onClick={() => removeSkill(skill.name)}><Trash2 className="w-4 h-4 text-slate-900 hover:text-red-400 transition-colors" /></button>
                                    </div>
                                    <div className="flex items-center gap-2">
                                       {[1, 2, 3, 4, 5].map((level) => (
                                          <button 
                                            key={level} 
                                            onClick={() => updateSkill(skill.name, level)}
                                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${skill.level >= level ? 'bg-blue-600 border-blue-600 text-white scale-110 shadow-sm' : 'bg-white border-slate-400 text-slate-400'}`}
                                          >
                                             <Star className="w-3 h-3 fill-current" />
                                          </button>
                                       ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-4 w-full">
                             <div className="relative group flex-1">
                                <Input 
                                    id="new-skill"
                                    className="w-full h-16 bg-white/80 border-2 border-slate-400 rounded-3xl pl-8 pr-16 text-sm font-bold placeholder:text-slate-400 shadow-sm" 
                                    placeholder="Add skill (e.g. Photoshop)" 
                                    onKeyDown={(e: any) => {
                                        if (e.key === 'Enter' && e.target.value) {
                                            addSkill({ name: e.target.value, level: 3 });
                                            e.target.value = '';
                                        }
                                    }}
                                />
                                <button 
                                    onClick={() => {
                                        const input = document.getElementById('new-skill') as HTMLInputElement;
                                        if (input && input.value) {
                                            addSkill({ name: input.value, level: 3 });
                                            input.value = '';
                                        }
                                    }}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                                >
                                    <ArrowUp className="w-6 h-6 text-white" />
                                </button>
                             </div>
                        </div>
                    </div>
                );
            case 'certifications':
                return (
                    <div className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 gap-4">
                            {data.certifications.map((cert, i) => (
                                <div key={i} className="flex items-center justify-between p-6 bg-white shadow-md rounded-3xl border-2 border-slate-400">
                                    <p className="text-[12px] leading-[1.7] text-slate-500 font-medium whitespace-pre-wrap flex items-start gap-2">
                                        <span className="text-slate-300 pt-1">•</span>
                                        <span>{cert}</span>
                                    </p>
                                    <button onClick={() => {
                                        const next = [...data.certifications];
                                        next.splice(i, 1);
                                        updateData({ certifications: next });
                                    }}><Trash2 className="w-4 h-4 text-slate-900 hover:text-red-400 transition-colors" /></button>
                                </div>
                            ))}
                        </div>
                        <div className="relative group">
                            <Input 
                                id="new-cert"
                                className="h-16 bg-white/80 border-2 border-slate-400 rounded-3xl pl-8 pr-16 text-sm font-bold placeholder:text-slate-400 shadow-sm w-full"
                                placeholder="Add Certification (e.g. CSM)"
                                onKeyDown={(e: any) => {
                                    if (e.key === 'Enter' && e.target.value) {
                                        updateData({ certifications: [...data.certifications, e.target.value] });
                                        e.target.value = '';
                                    }
                                }}
                            />
                            <button 
                                onClick={() => {
                                    const input = document.getElementById('new-cert') as HTMLInputElement;
                                    if (input && input.value) {
                                        updateData({ certifications: [...data.certifications, input.value] });
                                        input.value = '';
                                    }
                                }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                            >
                                <ArrowUp className="w-6 h-6 text-white" />
                            </button>
                        </div>
                    </div>
                );
            case 'education':
                return (
                    <div className="flex flex-col gap-8">
                        {data.education.map((edu) => (
                            <div key={edu.id} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <FloatingInput label="Degree / Field of Study" value={edu.degree} onChange={(v: any) => updateEducation(edu.id, { degree: v })} placeholder="Bachelor of Science in UX Design" />
                                    <FloatingInput label="School / University" value={edu.school} onChange={(v: any) => updateEducation(edu.id, { school: v })} placeholder="Stanford University" />
                                    <FloatingInput label="Location" value={edu.location} onChange={(v: any) => updateEducation(edu.id, { location: v })} placeholder="Stanford, CA" />
                                    <MonthYearInput label="Graduation Date" value={edu.graduationDate} onChange={(v: any) => updateEducation(edu.id, { graduationDate: v })} placeholder="May 2024" allowPresent />
                                </div>
                                <button onClick={() => removeEducation(edu.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2">
                                    <Trash2 className="w-4 h-4" /> Remove Education
                                </button>
                            </div>
                        ))}
                        <button onClick={() => addEducation({ id: Date.now().toString(), degree: '', school: '', location: '', graduationDate: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Education
                        </button>
                    </div>
                );
            case 'references':
                return (
                    <div className="flex flex-col gap-8">
                        {data.references.map((ref) => (
                            <div key={ref.id} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                    <FloatingInput label="Full Name" value={ref.name} onChange={(v: string) => updateReference(ref.id, { name: v })} placeholder="Leonardo Da Vinci" />
                                    <FloatingInput label="Position" value={ref.position} onChange={(v: string) => updateReference(ref.id, { position: v })} placeholder="CEO" />
                                    <FloatingInput label="Company" value={ref.company} onChange={(v: string) => updateReference(ref.id, { company: v })} placeholder="Renaissance Inc." />
                                    <FloatingInput label="Phone/Email" value={ref.phone} onChange={(v: string) => updateReference(ref.id, { phone: v })} placeholder="+39 123 456 789" />
                                </div>
                                <button onClick={() => removeReference(ref.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2">
                                    <Trash2 className="w-4 h-4" /> Remove
                                </button>
                            </div>
                        ))}
                        <button onClick={() => addReference({ id: Date.now().toString(), name: '', position: '', company: '', phone: '', email: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Reference
                        </button>
                    </div>
                );
            case 'projects':
                return (
                    <div className="flex flex-col gap-8">
                        {data.projects.map((proj) => (
                            <div key={proj.id} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                    <FloatingInput label="Project Name" value={proj.name} onChange={(v: string) => updateProject(proj.id, { name: v })} placeholder="AI Recommendation Engine" />
                                    <FloatingInput label="Live Link" value={proj.link} onChange={(v: string) => updateProject(proj.id, { link: v })} placeholder="https://github.com/..." />
                                </div>
                                <div className="flex flex-col gap-2 relative mt-4">
                                    <div className="flex items-center gap-1.5 ml-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Description</label>
                                    </div>
                                    <div className="flex flex-col gap-3 mt-4">
                                        {proj.description.map((point, idx) => (
                                            <div key={idx} className="flex items-start justify-between p-4 glass rounded-[1.5rem] bg-white/40 group/point">
                                                <div className="flex gap-3">
                                                    <span className="text-blue-500 font-black pt-1">•</span>
                                                    <span className="text-sm font-medium text-slate-600 leading-relaxed">{point}</span>
                                                </div>
                                                <button 
                                                    onClick={() => {
                                                        const nextPoints = [...proj.description];
                                                        nextPoints.splice(idx, 1);
                                                        updateProject(proj.id, { description: nextPoints });
                                                    }}
                                                    className="opacity-0 group-hover/point:opacity-100 transition-opacity p-1 hover:text-red-500"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="relative group mt-2">
                                        <Input 
                                            id={`project-description-input-${proj.id}`}
                                            className="h-16 bg-white/80 border-2 border-slate-400 rounded-[2rem] pl-8 pr-16 text-sm font-bold placeholder:text-slate-400 focus-visible:ring-slate-400 shadow-sm w-full"
                                            placeholder="Add a project detail (e.g. Developed a React frontend...)"
                                            onKeyDown={(e: any) => {
                                                if (e.key === 'Enter' && e.target.value) {
                                                    e.preventDefault();
                                                    updateProject(proj.id, { 
                                                        description: [...proj.description, e.target.value] 
                                                    });
                                                    e.target.value = '';
                                                }
                                            }}
                                        />
                                        <button 
                                            onClick={() => {
                                                const input = document.getElementById(`project-description-input-${proj.id}`) as HTMLInputElement;
                                                if (input && input.value) {
                                                    updateProject(proj.id, { 
                                                        description: [...proj.description, input.value] 
                                                    });
                                                    input.value = '';
                                                }
                                            }}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                                        >
                                            <ArrowUp className="w-6 h-6 text-white" />
                                        </button>
                                    </div>
                                </div>
                                <button onClick={() => removeProject(proj.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2 mt-4 mt-6">
                                    <Trash2 className="w-4 h-4" /> Remove Project
                                </button>
                            </div>
                        ))}
                        <button onClick={() => addProject({ id: Date.now().toString(), name: '', description: [], link: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Project
                        </button>
                    </div>
                );
            case 'internships':
                return (
                    <div className="flex flex-col gap-8">
                        {data.internships.map((intern) => (
                            <div key={intern.id} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <FloatingInput label="Role" value={intern.role} onChange={(v: string) => updateInternship(intern.id, { role: v })} placeholder="Software Engineering Intern" />
                                    <FloatingInput label="Company" value={intern.company} onChange={(v: string) => updateInternship(intern.id, { company: v })} placeholder="Google" />
                                    <MonthYearInput label="Start Date" value={intern.startDate} onChange={(v: any) => updateInternship(intern.id, { startDate: v })} placeholder="May 2022" />
                                    <MonthYearInput label="End Date" value={intern.endDate} onChange={(v: any) => updateInternship(intern.id, { endDate: v })} placeholder="August 2022" allowPresent />
                                </div>
                                <div className="flex flex-col gap-2 relative">
                                    <div className="flex items-center gap-1.5 ml-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Description & Impact</label>
                                    </div>
                                    <Textarea 
                                        className="min-h-[100px] bg-white/40 border-2 border-slate-400 rounded-3xl p-6 text-sm focus-visible:ring-slate-400 placeholder:text-slate-400 shadow-sm"
                                        value={intern.description}
                                        placeholder="What did you achieve during this internship?"
                                        onChange={(e) => updateInternship(intern.id, { description: e.target.value })}
                                    />
                                </div>
                                <button onClick={() => removeInternship(intern.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2 mt-6">
                                    <Trash2 className="w-4 h-4" /> Remove Internship
                                </button>
                            </div>
                        ))}
                        <button onClick={() => addInternship({ id: Date.now().toString(), role: '', company: '', location: '', startDate: '', endDate: '', description: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Internship
                        </button>
                    </div>
                );
            case 'portfolio':
                return (
                    <div className="flex flex-col gap-8">
                        {data.portfolio.map((port, i) => (
                            <div key={i} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                    <FloatingInput label="Platform / Label" value={port.name} onChange={(v: string) => updatePortfolio(i, { name: v })} placeholder="GitHub" />
                                    <FloatingInput label="Profile URL" value={port.url} onChange={(v: string) => updatePortfolio(i, { url: v })} placeholder="github.com/..." />
                                </div>
                                <button onClick={() => removePortfolio(i)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2">
                                    <Trash2 className="w-4 h-4" /> Remove Link
                                </button>
                            </div>
                        ))}
                        <button onClick={() => addPortfolio({ name: '', url: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Link
                        </button>
                    </div>
                );
            case 'achievements':
            case 'leadership':
            case 'publications':
            case 'volunteering':
            case 'affiliations':
            case 'tech_proficiency':
            case 'languages':
            case 'interests': {
                const arr = currentSectionId === 'tech_proficiency' ? data.techProficiency : (data as any)[currentSectionId] as string[];
                return (
                    <div className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 gap-4">
                            {arr.map((item: string, i: number) => (
                                <div key={i} className="flex items-center justify-between p-6 bg-white shadow-md rounded-3xl border-2 border-slate-400">
                                    <p className="text-[12px] leading-[1.7] text-slate-500 font-medium whitespace-pre-wrap flex items-start gap-2">
                                        <span className="text-slate-300 pt-1">•</span>
                                        <span>{item}</span>
                                    </p>
                                    <button onClick={() => {
                                        const next = [...arr];
                                        next.splice(i, 1);
                                        currentSectionId === 'tech_proficiency' 
                                          ? updateData({ techProficiency: next }) 
                                          : updateData({ [currentSectionId]: next });
                                    }}><Trash2 className="w-4 h-4 text-slate-900 hover:text-red-400 transition-colors" /></button>
                                </div>
                            ))}
                        </div>
                        <div className="relative group">
                            <Input 
                                id={`new-${currentSectionId}`}
                                className="h-16 bg-white/80 border-2 border-slate-400 rounded-3xl pl-8 pr-16 text-sm font-bold placeholder:text-slate-400 shadow-sm w-full"
                                placeholder={`Add ${currentSectionId.replace('_', ' ')}...`}
                                onKeyDown={(e: any) => {
                                    if (e.key === 'Enter' && e.target.value) {
                                        currentSectionId === 'tech_proficiency' 
                                          ? updateData({ techProficiency: [...data.techProficiency, e.target.value] }) 
                                          : updateData({ [currentSectionId]: [...arr, e.target.value] });
                                        e.target.value = '';
                                    }
                                }}
                            />
                            <button 
                                onClick={() => {
                                    const input = document.getElementById(`new-${currentSectionId}`) as HTMLInputElement;
                                    if (input && input.value) {
                                        currentSectionId === 'tech_proficiency' 
                                          ? updateData({ techProficiency: [...data.techProficiency, input.value] }) 
                                          : updateData({ [currentSectionId]: [...arr, input.value] });
                                        input.value = '';
                                    }
                                }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                            >
                                <ArrowUp className="w-6 h-6 text-white" />
                            </button>
                        </div>
                    </div>
                );
            }
            default:
                return (
                    <div className="flex flex-col items-center justify-center py-24 glass rounded-[3rem] border-dashed border-slate-200">
                        <Sparkles className="w-8 h-8 text-slate-200 mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Section setup in progress</p>
                    </div>
                );
        }
    };

    return (
        <div className="flex flex-col h-full w-full max-w-3xl overflow-hidden">
            {/* 🏷️ Back Button (stays outside AnimatePresence) */}
            <div className="flex items-center gap-4 mb-4 shrink-0">
                {currentSectionIndex === 0 && onBackToSectionsAction && (
                    <BackButton onClick={onBackToSectionsAction} />
                )}
            </div>

            {/* 📜 Scrollable Form Content */}
            <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar-wizard pb-10">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div 
                        key={currentSectionId || currentSectionIndex} 
                        initial={{ opacity: 0, x: 20 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: -20 }} 
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="flex flex-col gap-10"
                    >
                        {/* 🏷️ Section Header (Moved inside to sync with content) */}
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-4">
                                <h2 className="text-5xl font-black tracking-tighter uppercase text-slate-900">{currentSectionId}</h2>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-slate-900 rounded-full" />
                            </div>
                        </div>

                        <div className="flex-1">
                            {renderSectionInput()}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* 🧊 Fixed Bottom Navigation Section */}
            <div className="mt-auto pt-8 flex items-center justify-between border-t border-slate-300 bg-[#F7F3EE] backdrop-blur-sm -mx-6 px-6 pb-6 shrink-0">
                <button onClick={handleBack} disabled={currentSectionIndex === 0} className="h-14 px-10 glass rounded-full text-[10px] font-black uppercase disabled:opacity-0 transition-opacity">Prev Step</button>
                <button onClick={handleNext} className="h-16 px-14 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all">
                    {currentSectionIndex === activeSections.length - 1 ? 'Finalize' : 'Continue'}
                </button>
            </div>

            {/* 📍 Right-Hand Floating Timeline HUD (Rendered outside to escape layout bounds) */}
            {mounted && createPortal(
                <div className="fixed right-6 lg:right-8 xl:right-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-[100] xl:flex hidden pointer-events-auto max-h-[85vh] overflow-y-auto custom-scrollbar-wizard px-16 py-4 group/timeline">
                    {/* The elegant connecting line */}
                    <div className="absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[2.5px] bg-slate-200 -z-10" />
                    
                    {/* 🏷️ Central Vertical Section Name (Vertical Center of Line) */}
                    {(hoveredSectionId !== null || currentSectionId) && (
                        <div className="absolute left-[70%] top-1/2 -translate-y-1/2 whitespace-nowrap [writing-mode:vertical-rl] [text-orientation:upright] pointer-events-none drop-shadow-sm select-none">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={hoveredSectionId || currentSectionId}
                                    initial={{ opacity: 0, scale: 0.9, x: 10 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 1.1, x: -10 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className={`text-2xl font-black uppercase tracking-[0.4em] ${
                                        hoveredSectionId !== null ? 'text-slate-400' : 'text-blue-600'
                                    }`}
                                >
                                    {(hoveredSectionId || currentSectionId).replace('_', ' ')}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    )}

                    {allSections.map((section, idx) => {
                        const isSelected = activeSections.includes(section.id);
                        const isActive = section.id === currentSectionId;
                        const isCompleted = isSelected && activeSections.indexOf(section.id) < currentSectionIndex;
                        const isHovered = hoveredSectionId === section.id;
                        
                        return (
                            <div 
                                key={section.id} 
                                onMouseEnter={() => setHoveredSectionId(section.id)}
                                onMouseLeave={() => setHoveredSectionId(null)}
                                className="relative flex items-center justify-center h-10 w-10 shrink-0 group"
                            >
                                {/* Invisible Hover Bridge (prevents mouseLeave when moving to button) */}
                                <div className="absolute right-0 w-24 h-full z-0" />

                                <button 
                                    onClick={() => navToTimelineSection(section.id)}
                                    className={`relative z-10 flex items-center justify-center outline-none h-full w-full ${!isSelected ? 'cursor-default' : 'cursor-pointer'}`}
                                >
                                    {/* Circle Node */}
                                    <div className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-full flex items-center justify-center ${
                                        isActive 
                                            ? 'w-10 h-10 bg-[#F7F3EE] border-[3px] border-blue-600 shadow-[0_0_30px_rgba(37,99,235,0.2)] z-10' 
                                            : isSelected
                                                ? isCompleted 
                                                    ? 'w-6 h-6 bg-[#F7F3EE] border-[2px] border-green-500 hover:bg-green-50 hover:scale-110' 
                                                    : 'w-6 h-6 bg-[#F7F3EE] border-[2px] border-green-500 hover:bg-green-50 hover:scale-110'
                                                : 'w-6 h-6 bg-transparent border-[2px] border-slate-800 hover:scale-110'
                                    }`}>
                                        {/* Inner target dot for active state */}
                                        {isActive && (
                                            <div className="w-3 h-3 bg-blue-600 rounded-full" />
                                        )}
                                    </div>
                                </button>

                                {/* Dynamic Hover Add/Remove Button */}
                                {!section.mandatory && isHovered && (
                                    <div className="absolute right-[3rem] z-20 flex items-center justify-center cursor-pointer" onClick={(e) => toggleTimelineSection(section.id, e)}>
                                        <motion.button 
                                            initial={{ opacity: 0, scale: 0.5, x: 10 }}
                                            animate={{ opacity: 1, scale: 1, x: 0 }}
                                            exit={{ opacity: 0, scale: 0.5, x: 10 }}
                                            className={`flex items-center justify-center w-6 h-6 rounded-full text-white shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer ${
                                                isSelected ? 'bg-red-500 shadow-red-500/20' : 'bg-blue-600 shadow-blue-600/20'
                                            }`}
                                        >
                                            {isSelected ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                                        </motion.button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>,
                document.body
            )}

            <style jsx global>{`
                .custom-scrollbar-wizard::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar-wizard::-webkit-scrollbar-thumb {
                    background: rgba(0, 0, 0, 0.05);
                    border-radius: 10px;
                }
            `}</style>
        </div>
    );
};

function FloatingInput({ label, value, onChange, placeholder, icon, prefix }: any) {
    return (
        <div className="flex flex-col gap-2 group">
            <div className="flex items-center gap-1.5 ml-2">
                {icon}
                <label className="text-[10px] font-black uppercase text-slate-400 group-focus-within:text-blue-500 transition-colors uppercase tracking-widest leading-none">{label}</label>
            </div>
            <div className="flex gap-2">
                {prefix}
                <Input 
                    className="h-14 bg-white/80 border-2 border-slate-400 rounded-3xl px-6 text-sm font-bold focus-visible:ring-slate-400 transition-all placeholder:text-slate-400 flex-1 shadow-sm"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                />
            </div>
        </div>
    );
}

function MonthYearInput({ label, value, onChange, placeholder, icon, allowPresent }: any) {
    const isPresent = value === 'Present';
    let month = '';
    let year = '';

    if (!isPresent && value) {
        const parts = value.split(' ');
        if (parts.length === 2) {
            month = parts[0];
            year = parts[1];
        } else {
            year = value;
        }
    }

    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 50 }, (_, i) => (currentYear + 5 - i).toString());

    return (
        <div className="flex flex-col gap-2 group relative">
            <div className="flex items-center gap-1.5 ml-2 justify-between">
                <div className="flex items-center gap-1.5">
                    {icon}
                    <label className="text-[10px] font-black uppercase text-slate-400 group-focus-within:text-slate-500 transition-colors tracking-widest leading-none">{label}</label>
                </div>
                {allowPresent && (
                    <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={isPresent} onChange={(e) => {
                            if (e.target.checked) onChange('Present');
                            else onChange('');
                        }} className="w-3 h-3 accent-slate-800" />
                        <span className="text-[10px] font-bold text-slate-400 hover:text-slate-600 transition-colors tracking-widest uppercase">Present</span>
                    </label>
                )}
            </div>
            
            <div className="flex gap-2 relative">
                <div className={`flex-1 flex bg-white/80 border-2 border-slate-400 rounded-3xl overflow-hidden focus-within:ring-2 focus-within:ring-slate-400 transition-all shadow-sm h-14 ${isPresent ? 'opacity-50 pointer-events-none' : ''}`}>
                    {isPresent ? (
                       <div className="flex-1 flex items-center px-6 text-sm font-bold text-slate-400 select-none cursor-not-allowed">Present</div>
                    ) : (
                       <>
                        <select 
                            className="flex-1 bg-transparent px-4 py-2 outline-none font-bold text-sm text-slate-900 border-r-2 border-slate-200 cursor-pointer appearance-none"
                            value={month}
                            onChange={(e) => {
                                onChange(`${e.target.value} ${year || currentYear}`);
                            }}
                        >
                            <option value="" disabled>Month</option>
                            {months.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                        <select 
                            className="flex-1 bg-transparent pl-4 pr-8 py-2 outline-none font-bold text-sm text-slate-900 cursor-pointer appearance-none"
                            value={year}
                            onChange={(e) => {
                                onChange(`${month || 'January'} ${e.target.value}`);
                            }}
                        >
                            <option value="" disabled>Year</option>
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</div>
                       </>
                    )}
                </div>
            </div>
        </div>
    );
}
