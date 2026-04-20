'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useResume, Experience, Reference, Skill } from '@/context/ResumeContext';
import { allSections } from '@/features/onboarding/SectionSelection';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronRight, ChevronLeft, Sparkles, Plus, Minus, Trash2, MapPin, Mail, Phone, User, Camera, Quote, Trophy, Star, BookOpen, Heart, ArrowLeft, Globe, Briefcase, ArrowUp, Calendar, Code, GripVertical } from 'lucide-react';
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

export const SectionWizard = ({ onBackToSectionsAction, onFinalizeAction }: { onBackToSectionsAction?: () => void, onFinalizeAction?: () => void }) => {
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
        addVolunteering,
        updateVolunteering,
        removeVolunteering,
        addPublication,
        updatePublication,
        removePublication,
        addAchievement,
        updateAchievement,
        removeAchievement,
        addPortfolio,
        updatePortfolio,
        removePortfolio,
        addLanguage,
        updateLanguage,
        removeLanguage,
        addLeadership,
        updateLeadership,
        removeLeadership,
        addCertification,
        updateCertification,
        removeCertification,
        addTechProficiency,
        updateTechProficiency,
        removeTechProficiency,
        addAffiliation,
        updateAffiliation,
        removeAffiliation,
        updateCustomSectionContent,
        removeCustomSection,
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

    const mandatory = allSections.filter(s => s.mandatory);
    const optional = allSections.filter(s => !s.mandatory);
    const mergedAllSections = [...mandatory, ...data.customSections, ...optional];

    const activeSections = [...data.selectedSections].sort((a, b) => 
        mergedAllSections.findIndex(s => s.id === a) - mergedAllSections.findIndex(s => s.id === b)
    );
    const currentSectionId = activeSections[currentSectionIndex];
    const currentGlobalIndex = mergedAllSections.findIndex(s => s.id === currentSectionId);
    
    const progress = ((currentSectionIndex + 1) / activeSections.length) * 100;

    const navToTimelineSection = (id: string) => {
        if (!activeSections.includes(id)) return;
        const idx = activeSections.indexOf(id);
        setCurrentSectionIndex(idx);
    };

    const toggleTimelineSection = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const sectionDef = mergedAllSections.find(s => s.id === id);
        if (sectionDef?.mandatory) return;

        let newActiveSections = [...activeSections];
        if (newActiveSections.includes(id)) {
            newActiveSections = newActiveSections.filter(s => s !== id);
        } else {
            newActiveSections.push(id);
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

    const handleNext = () => {
        if (currentSectionIndex < activeSections.length - 1) {
            setCurrentSectionIndex(currentSectionIndex + 1);
        } else if (onFinalizeAction) {
            onFinalizeAction();
        }
    };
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
                        <Reorder.Group axis="y" values={data.experience} onReorder={(newOrder) => updateData({ experience: newOrder })} className="flex flex-col gap-8">
                            {data.experience.map((exp) => (
                                <Reorder.Item key={exp.id} value={exp} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="pl-4">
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
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addExperience({ id: Date.now().toString(), jobTitle: '', company: '', location: '', startDate: '', endDate: '', description: [] })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[11px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Experience
                        </button>
                    </div>
                );
            case 'skills':
                return (
                    <div className="flex flex-col gap-8">
                        <Reorder.Group axis="y" values={data.skills} onReorder={(newOrder) => updateData({ skills: newOrder })} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.skills.map((skill) => (
                                <Reorder.Item key={skill.name} value={skill} className="p-6 bg-white border-2 border-slate-400 shadow-md rounded-3xl flex flex-col gap-4 relative">
                                    <div className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-4 h-4" />
                                    </div>
                                    <div className="pl-4">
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
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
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
                        <Reorder.Group axis="y" values={data.certifications} onReorder={(newOrder) => updateData({ certifications: newOrder })} className="grid grid-cols-1 gap-4">
                            {data.certifications.map((cert, i) => (
                                <Reorder.Item key={cert} value={cert} className="flex items-center justify-between p-6 bg-white shadow-md rounded-3xl border-2 border-slate-400 relative">
                                    <div className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-4 h-4" />
                                    </div>
                                    <div className="flex items-center justify-between w-full pl-6">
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
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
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
                        <Reorder.Group axis="y" values={data.education} onReorder={(newOrder) => updateData({ education: newOrder })} className="flex flex-col gap-8">
                            {data.education.map((edu) => (
                                <Reorder.Item key={edu.id} value={edu} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="pl-4">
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
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addEducation({ id: Date.now().toString(), degree: '', school: '', location: '', graduationDate: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Education
                        </button>
                    </div>
                );
            case 'references':
                return (
                    <div className="flex flex-col gap-8">
                        <Reorder.Group axis="y" values={data.references} onReorder={(newOrder) => updateData({ references: newOrder })} className="flex flex-col gap-8">
                            {data.references.map((ref) => (
                                <Reorder.Item key={ref.id} value={ref} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="pl-6">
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
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addReference({ id: Date.now().toString(), name: '', position: '', company: '', phone: '', email: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Reference
                        </button>
                    </div>
                );
            case 'projects':
                return (
                    <div className="flex flex-col gap-8">
                        <Reorder.Group axis="y" values={data.projects} onReorder={(newOrder) => updateData({ projects: newOrder })} className="flex flex-col gap-8">
                            {data.projects.map((proj) => (
                                <Reorder.Item key={proj.id} value={proj} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="pl-4">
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
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addProject({ id: Date.now().toString(), name: '', description: [], link: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Project
                        </button>
                    </div>
                );
            case 'achievements':
                return (
                    <div className="flex flex-col gap-14">
                        <Reorder.Group axis="y" values={data.achievements} onReorder={(newOrder) => updateData({ achievements: newOrder })} className="flex flex-col gap-14">
                            {data.achievements.map((ach) => (
                                <Reorder.Item key={ach.id} value={ach} className="flex flex-col gap-8 p-10 bg-white shadow-2xl rounded-[3rem] border-2 border-slate-400 relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-6 h-6" />
                                    </div>
                                    <div className="pl-6">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ring-offset-2">
                                            <div className="md:col-span-1">
                                                <FloatingInput label="Achievement Name/Title" value={ach.title} onChange={(v: string) => updateAchievement(ach.id, { title: v })} placeholder="e.g. Employee of the Month" icon={<Trophy className="w-3.5 h-3.5 text-slate-400" />} />
                                            </div>
                                            <FloatingInput label="Date" value={ach.date} onChange={(v: string) => updateAchievement(ach.id, { date: v })} placeholder="e.g. Dec 2023" icon={<Calendar className="w-3.5 h-3.5 text-slate-400" />} />
                                            <FloatingInput label="Venue" value={ach.venue} onChange={(v: string) => updateAchievement(ach.id, { venue: v })} placeholder="e.g. New York, NY" icon={<MapPin className="w-3.5 h-3.5 text-slate-400" />} />
                                        </div>
        
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center justify-between ml-2">
                                                <div className="flex items-center gap-1.5 focus-within:text-blue-500 transition-colors">
                                                    <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Description</label>
                                                </div>
                                            </div>
                                            <Textarea 
                                                value={ach.description}
                                                onChange={(e) => updateAchievement(ach.id, { description: e.target.value })}
                                                placeholder="Describe your achievement. Use Enter for new paragraphs."
                                                className="min-h-32 py-5 px-8 bg-slate-50 border-2 border-slate-200 rounded-[2rem] text-sm font-medium focus:border-blue-500 focus:bg-white transition-all shadow-inner resize-none overflow-hidden"
                                                onInput={(e: any) => {
                                                    e.target.style.height = 'auto';
                                                    e.target.style.height = e.target.scrollHeight + 'px';
                                                }}
                                            />
                                        </div>
        
                                        <button onClick={() => removeAchievement(ach.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2 mt-2">
                                            <Trash2 className="w-4 h-4" /> Remove Achievement
                                        </button>
                                    </div>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addAchievement({ id: Date.now().toString(), title: '', date: '', venue: '', description: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Achievement
                        </button>
                    </div>
                );
            case 'internships':
                return (
                    <div className="flex flex-col gap-8">
                        <Reorder.Group axis="y" values={data.internships} onReorder={(newOrder) => updateData({ internships: newOrder })} className="flex flex-col gap-8">
                            {data.internships.map((intern) => (
                                <Reorder.Item key={intern.id} value={intern} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="pl-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                            <FloatingInput label="Role" value={intern.role} onChange={(v: string) => updateInternship(intern.id, { role: v })} placeholder="Software Engineering Intern" />
                                            <FloatingInput label="Company" value={intern.company} onChange={(v: string) => updateInternship(intern.id, { company: v })} placeholder="Google" />
                                            <MonthYearInput label="Start Date" value={intern.startDate} onChange={(v: any) => updateInternship(intern.id, { startDate: v })} placeholder="May 2022" />
                                            <MonthYearInput label="End Date" value={intern.endDate} onChange={(v: any) => updateInternship(intern.id, { endDate: v })} placeholder="August 2022" allowPresent />
                                        </div>
                                        <div className="flex flex-col gap-4 mt-6">
                                            <div className="flex items-center gap-1.5 ml-2">
                                                <Quote className="w-4 h-4 text-slate-400" />
                                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Description & Impact</label>
                                            </div>
                                            
                                            <div className="flex flex-col gap-3">
                                                {Array.isArray(intern.description) && intern.description.map((point, idx) => (
                                                    <div key={idx} className="flex items-start justify-between p-4 glass rounded-[1.5rem] bg-white/40 group/point">
                                                        <div className="flex gap-3">
                                                            <span className="text-blue-500 font-black pt-1">•</span>
                                                            <span className="text-sm font-medium text-slate-600 leading-relaxed">{point}</span>
                                                        </div>
                                                        <button 
                                                            onClick={() => {
                                                                const nextPoints = [...intern.description];
                                                                nextPoints.splice(idx, 1);
                                                                updateInternship(intern.id, { description: nextPoints });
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
                                                    id={`internship-description-input-${intern.id}`}
                                                    className="h-16 bg-white/80 border-2 border-slate-400 rounded-[2rem] pl-8 pr-16 text-sm font-bold placeholder:text-slate-400 focus-visible:ring-slate-400 shadow-sm w-full"
                                                    placeholder="Add an achievement (e.g. Led a team of 5...)"
                                                    onKeyDown={(e: any) => {
                                                        if (e.key === 'Enter' && e.target.value) {
                                                            e.preventDefault();
                                                            updateInternship(intern.id, { 
                                                                description: [...(Array.isArray(intern.description) ? intern.description : []), e.target.value] 
                                                            });
                                                            e.target.value = '';
                                                        }
                                                    }}
                                                />
                                                <button 
                                                    onClick={() => {
                                                        const input = document.getElementById(`internship-description-input-${intern.id}`) as HTMLInputElement;
                                                        if (input && input.value) {
                                                            updateInternship(intern.id, { 
                                                                description: [...(Array.isArray(intern.description) ? intern.description : []), input.value] 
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
                                        <button onClick={() => removeInternship(intern.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2 mt-6">
                                            <Trash2 className="w-4 h-4" /> Remove Internship
                                        </button>
                                    </div>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addInternship({ id: Date.now().toString(), role: '', company: '', location: '', startDate: '', endDate: '', description: [] })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Internship
                        </button>
                    </div>
                );
            case 'portfolio':
                return (
                    <div className="flex flex-col gap-8">
                        <Reorder.Group axis="y" values={data.portfolio} onReorder={(newOrder) => updateData({ portfolio: newOrder })} className="flex flex-col gap-8">
                            {data.portfolio.map((port, i) => (
                                <Reorder.Item key={port.name || i} value={port} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="pl-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                            <FloatingInput label="Platform / Label" value={port.name} onChange={(v: string) => updatePortfolio(i, { name: v })} placeholder="GitHub" />
                                            <FloatingInput label="Profile URL" value={port.url} onChange={(v: string) => updatePortfolio(i, { url: v })} placeholder="github.com/..." />
                                        </div>
                                        <button onClick={() => removePortfolio(i)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2">
                                            <Trash2 className="w-4 h-4" /> Remove Link
                                        </button>
                                    </div>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addPortfolio({ name: '', url: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Link
                        </button>
                    </div>
                );
            case 'languages':
                return (
                    <div className="flex flex-col gap-8">
                        <Reorder.Group axis="y" values={data.languages} onReorder={(newOrder) => updateData({ languages: newOrder })} className="flex flex-col gap-8">
                            {data.languages.map((lang, i) => (
                                <Reorder.Item key={lang.name || i} value={lang} className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400 group/lang">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="pl-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                            <FloatingInput 
                                                label="Language" 
                                                value={lang.name} 
                                                onChange={(v: string) => updateLanguage(i, { name: v })} 
                                                placeholder="e.g. English" 
                                                icon={<Globe className="w-3.5 h-3.5" />}
                                            />
                                            <div className="flex flex-col gap-2 group">
                                                <div className="flex items-center gap-1.5 ml-2">
                                                    <Star className="w-3.5 h-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                                    <label className="text-[10px] font-black uppercase text-slate-400 group-focus-within:text-blue-500 transition-colors tracking-widest leading-none">Proficiency</label>
                                                </div>
                                                <div className="relative">
                                                    <select 
                                                        value={lang.level} 
                                                        onChange={(e) => updateLanguage(i, { level: e.target.value })}
                                                        className="w-full h-16 bg-white/80 border-2 border-slate-400 rounded-3xl px-8 text-sm font-bold shadow-sm outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer pr-12"
                                                    >
                                                        <option value="Native">Native</option>
                                                        <option value="Fluent">Fluent</option>
                                                        <option value="Professional">Professional</option>
                                                        <option value="Conversational">Conversational</option>
                                                        <option value="Basic">Basic</option>
                                                    </select>
                                                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                                        <Plus className="w-4 h-4 rotate-45" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <button onClick={() => removeLanguage(i)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2">
                                            <Trash2 className="w-4 h-4" /> Remove Language
                                        </button>
                                    </div>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button 
                            onClick={() => addLanguage({ name: '', level: 'Native' })} 
                            className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest hover:bg-white/50 transition-colors"
                        >
                            <Plus className="w-4 h-4" /> Add Language
                        </button>
                    </div>
                );
            case 'volunteering':
                return (
                    <div className="flex flex-col gap-14">
                        <Reorder.Group axis="y" values={data.volunteering} onReorder={(newOrder) => updateData({ volunteering: newOrder })} className="flex flex-col gap-14">
                            {data.volunteering.map((vol) => (
                                <Reorder.Item key={vol.id} value={vol} className="flex flex-col gap-8 p-10 bg-white shadow-2xl rounded-[3rem] border-2 border-slate-400 relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-6 h-6" />
                                    </div>
                                    <div className="pl-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ring-offset-2">
                                            <FloatingInput label="Role" value={vol.role} onChange={(v: string) => updateVolunteering(vol.id, { role: v })} placeholder="e.g. Volunteer Coordinator" icon={<User className="w-3.5 h-3.5" />} />
                                            <FloatingInput label="Organization" value={vol.organization} onChange={(v: string) => updateVolunteering(vol.id, { organization: v })} placeholder="e.g. Red Cross" icon={<Briefcase className="w-3.5 h-3.5" />} />
                                        </div>
        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                                            <FloatingInput label="Start Date" value={vol.startDate} onChange={(v: string) => updateVolunteering(vol.id, { startDate: v })} placeholder="Jan 2023" />
                                            <div className="flex flex-col gap-4">
                                                <FloatingInput label="End Date" value={vol.endDate} onChange={(v: string) => updateVolunteering(vol.id, { endDate: v })} placeholder="Present" />
                                                <label className="flex items-center gap-3 cursor-pointer group/present ml-2">
                                                    <input 
                                                        type="checkbox" 
                                                        checked={vol.endDate === "Present"}
                                                        onChange={(e) => updateVolunteering(vol.id, { endDate: e.target.checked ? "Present" : "" })}
                                                        className="w-5 h-5 rounded-lg border-2 border-slate-300 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer"
                                                    />
                                                    <span className="text-[10px] font-black uppercase text-slate-400 group-hover:text-slate-600 transition-colors tracking-widest">I currently volunteer here</span>
                                                </label>
                                            </div>
                                        </div>
        
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center justify-between ml-2">
                                                <div className="flex items-center gap-1.5 focus-within:text-blue-500 transition-colors">
                                                    <Quote className="w-3.5 h-3.5 text-slate-400" />
                                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Your Contributions</label>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-4">
                                                {vol.description.map((point, i) => (
                                                    <div key={i} className="group relative">
                                                        <div className="relative">
                                                            <Textarea 
                                                                value={point}
                                                                onChange={(e) => {
                                                                    const next = [...vol.description];
                                                                    next[i] = e.target.value;
                                                                    updateVolunteering(vol.id, { description: next });
                                                                }}
                                                                placeholder="Managed a team of 10..."
                                                                className="min-h-24 py-5 pl-12 pr-16 bg-slate-50 border-2 border-slate-200 rounded-3xl text-sm font-medium focus:border-blue-500 focus:bg-white transition-all shadow-inner resize-none overflow-hidden"
                                                                onInput={(e: any) => {
                                                                    e.target.style.height = 'auto';
                                                                    e.target.style.height = e.target.scrollHeight + 'px';
                                                                }}
                                                            />
                                                            <span className="absolute left-5 top-6 text-slate-300 font-bold">•</span>
                                                            <div className="absolute right-3 top-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <button 
                                                                    onClick={async () => {
                                                                        setIsOptimizing(true);
                                                                        const optimized = await optimizeBullet(point);
                                                                        if (optimized) {
                                                                            const next = [...vol.description];
                                                                            next[i] = optimized;
                                                                            updateVolunteering(vol.id, { description: next });
                                                                        }
                                                                        setIsOptimizing(false);
                                                                    }}
                                                            className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-700 shadow-lg active:scale-95 transition-all"
                                                            title="AI Optimize"
                                                        >
                                                            <Sparkles className={`w-3.5 h-3.5 ${isOptimizing ? 'animate-spin' : ''}`} />
                                                        </button>
                                                        <button 
                                                            onClick={() => {
                                                                const next = [...vol.description];
                                                                next.splice(i, 1);
                                                                updateVolunteering(vol.id, { description: next });
                                                            }}
                                                            className="w-8 h-8 bg-white border-2 border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-100 shadow-sm active:scale-95 transition-all"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <button 
                                            onClick={() => {
                                                const next = [...vol.description, ''];
                                                updateVolunteering(vol.id, { description: next });
                                            }}
                                            className="h-14 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center gap-3 text-slate-400 text-[10px] uppercase font-bold tracking-widest hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/30 transition-all"
                                        >
                                            <Plus className="w-3.5 h-3.5" /> Add New Point
                                        </button>
                                    </div>
                                </div>

                                    <button onClick={() => removeVolunteering(vol.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2 mt-6">
                                        <Trash2 className="w-4 h-4" /> Remove Volunteering
                                    </button>
                                </div>
                            </Reorder.Item>
                        ))}
                    </Reorder.Group>
                        <button onClick={() => addVolunteering({ id: Date.now().toString(), role: '', organization: '', startDate: '', endDate: '', description: [] })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Volunteering
                        </button>
                    </div>
                );
            case 'publications':
                return (
                    <div className="flex flex-col gap-14">
                        <Reorder.Group axis="y" values={data.publications} onReorder={(newOrder) => updateData({ publications: newOrder })} className="flex flex-col gap-14">
                            {data.publications.map((pub) => (
                                <Reorder.Item key={pub.id} value={pub} className="flex flex-col gap-8 p-10 bg-white shadow-2xl rounded-[3rem] border-2 border-slate-400 relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-6 h-6" />
                                    </div>
                                    <div className="pl-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ring-offset-2">
                                            <div className="flex flex-col gap-2 group">
                                                <div className="flex items-center gap-1.5 ml-2">
                                                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                                                    <label className="text-[10px] font-black uppercase text-slate-400 group-focus-within:text-blue-500 transition-colors tracking-widest leading-none">Publication Type</label>
                                                </div>
                                                <select 
                                                    className="h-14 bg-white/80 border-2 border-slate-400 rounded-3xl px-6 text-sm font-bold focus:ring-2 focus:ring-slate-400 outline-none transition-all shadow-sm"
                                                    value={pub.type}
                                                    onChange={(e) => updatePublication(pub.id, { type: e.target.value })}
                                                >
                                                    <option value="Research Paper">Research Paper</option>
                                                    <option value="Book">Book</option>
                                                    <option value="Journal">Journal</option>
                                                    <option value="Other">Other Publication</option>
                                                </select>
                                            </div>
                                            <FloatingInput label="Title" value={pub.title} onChange={(v: string) => updatePublication(pub.id, { title: v })} placeholder="e.g. Effect of climate change on..." icon={<Quote className="w-3.5 h-3.5 text-slate-400" />} />
                                        </div>
        
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                            <FloatingInput label="Publisher" value={pub.publisher} onChange={(v: string) => updatePublication(pub.id, { publisher: v })} placeholder="e.g. Nature" icon={<Briefcase className="w-3.5 h-3.5 text-slate-400" />} />
                                            <FloatingInput label="Date" value={pub.date} onChange={(v: string) => updatePublication(pub.id, { date: v })} placeholder="March 2024" icon={<MapPin className="w-3.5 h-3.5 text-slate-400" />} />
                                            <FloatingInput label="URL / DOI" value={pub.url} onChange={(v: string) => updatePublication(pub.id, { url: v })} placeholder="https://doi.org/..." icon={<Globe className="w-3.5 h-3.5 text-slate-400" />} />
                                        </div>
        
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center justify-between ml-2">
                                                <div className="flex items-center gap-1.5 focus-within:text-blue-500 transition-colors">
                                                    <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Description</label>
                                                </div>
                                            </div>
                                            <Textarea 
                                                value={pub.description}
                                                onChange={(e) => updatePublication(pub.id, { description: e.target.value })}
                                                placeholder="Provide a summary of your publication. Use Enter for new paragraphs."
                                                className="min-h-32 py-5 px-8 bg-slate-50 border-2 border-slate-200 rounded-[2rem] text-sm font-medium focus:border-blue-500 focus:bg-white transition-all shadow-inner resize-none overflow-hidden"
                                                onInput={(e: any) => {
                                                    e.target.style.height = 'auto';
                                                    e.target.style.height = e.target.scrollHeight + 'px';
                                                }}
                                            />
                                        </div>
        
                                        <button onClick={() => removePublication(pub.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2 mt-2">
                                            <Trash2 className="w-4 h-4" /> Remove Publication
                                        </button>
                                    </div>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addPublication({ id: Date.now().toString(), type: 'Research Paper', title: '', publisher: '', date: '', description: '' })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Publication
                        </button>
                    </div>
                );
            case 'leadership':
                return (
                    <div className="flex flex-col gap-14">
                        <Reorder.Group axis="y" values={data.leadership} onReorder={(newOrder) => updateData({ leadership: newOrder })} className="flex flex-col gap-14">
                            {data.leadership.map((lead) => (
                                <Reorder.Item key={lead.id} value={lead} className="flex flex-col gap-8 p-10 bg-white shadow-2xl rounded-[3rem] border-2 border-slate-400 relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-6 h-6" />
                                    </div>
                                    <div className="pl-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ring-offset-2">
                                            <FloatingInput label="Role" value={lead.role} onChange={(v: string) => updateLeadership(lead.id, { role: v })} placeholder="e.g. President / Captain" icon={<User className="w-3.5 h-3.5 text-slate-400" />} />
                                            <FloatingInput label="Organization" value={lead.organization} onChange={(v: string) => updateLeadership(lead.id, { organization: v })} placeholder="e.g. Student Council / Sports Club" icon={<Briefcase className="w-3.5 h-3.5 text-slate-400" />} />
                                        </div>
        
                                        <div className="flex flex-col gap-6 pt-4 border-t border-slate-100">
                                            <div className="flex items-center justify-between ml-2">
                                                <div className="flex items-center gap-1.5 focus-within:text-blue-500 transition-colors">
                                                    <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Key Accomplishments</label>
                                                </div>
                                                <button 
                                                    onClick={async () => {
                                                        setIsOptimizing(true);
                                                        const consolidated = lead.description.join(' ');
                                                        const optimized = await optimizeBullet(consolidated);
                                                        if (optimized) {
                                                            // Simple heuristic: split back into bullets if AI returned a list
                                                            const points = optimized.split('\n').filter((p: string) => p.trim()).map((p: string) => p.replace(/^[•\-\*]\s*/, '').trim());
                                                            updateLeadership(lead.id, { description: points });
                                                        }
                                                        setIsOptimizing(false);
                                                    }}
                                                    className="px-4 py-2 glass rounded-full text-[9px] font-black uppercase text-blue-600 border border-blue-100 flex items-center gap-2 hover:bg-blue-50 transition-all shadow-sm active:scale-95 disabled:opacity-50"
                                                    disabled={isOptimizing}
                                                >
                                                    {isOptimizing ? 'Optimizing...' : <><Sparkles className="w-3 h-3" /> AI Summarize</>}
                                                </button>
                                            </div>
                                            
                                            <div className="flex flex-col gap-3">
                                                {lead.description.map((point, i) => (
                                                    <div key={i} className="flex flex-col gap-2">
                                                        <div className="flex gap-3 group/item items-start">
                                                            <div className="mt-6 w-1.5 h-1.5 rounded-full bg-slate-300" />
                                                            <div className="flex-1 relative">
                                                                <Input 
                                                                    value={point}
                                                                    onChange={(e) => {
                                                                        const next = [...lead.description];
                                                                        next[i] = e.target.value;
                                                                        updateLeadership(lead.id, { description: next });
                                                                    }}
                                                                    placeholder="Add a leadership achievement..."
                                                                    className="h-14 bg-white border-2 border-slate-200 rounded-2xl px-6 text-sm font-medium focus:ring-0 focus:border-blue-500 transition-all shadow-sm"
                                                                />
                                                                <button 
                                                                    onClick={async () => {
                                                                        setIsOptimizing(true);
                                                                        const optimized = await optimizeBullet(point);
                                                                        if (optimized) {
                                                                            const next = [...lead.description];
                                                                            next[i] = optimized;
                                                                            updateLeadership(lead.id, { description: next });
                                                                        }
                                                                        setIsOptimizing(false);
                                                                    }}
                                                                    className="absolute right-12 top-1/2 -translate-y-1/2 p-2 hover:bg-blue-50 rounded-lg text-blue-500 opacity-0 group-hover/item:opacity-100 transition-all"
                                                                >
                                                                    <Sparkles className="w-3.5 h-3.5" />
                                                                </button>
                                                                <button 
                                                                    onClick={() => {
                                                                        const next = [...lead.description];
                                                                        next.splice(i, 1);
                                                                        updateLeadership(lead.id, { description: next });
                                                                    }}
                                                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-red-50 rounded-lg text-red-500 opacity-0 group-hover/item:opacity-100 transition-all"
                                                                >
                                                                    <Trash2 className="w-3.5 h-3.5" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                                <button 
                                                    onClick={() => {
                                                        const next = [...lead.description, ''];
                                                        updateLeadership(lead.id, { description: next });
                                                    }}
                                                    className="h-14 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center gap-3 text-slate-400 text-[10px] uppercase font-bold tracking-widest hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/30 transition-all"
                                                >
                                                    <Plus className="w-3.5 h-3.5" /> Add New Point
                                                </button>
                                            </div>
                                        </div>
        
                                        <button onClick={() => removeLeadership(lead.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2 mt-2">
                                            <Trash2 className="w-4 h-4" /> Remove Leadership Role
                                        </button>
                                    </div>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addLeadership({ id: Date.now().toString(), role: '', organization: '', description: [] })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Leadership Role
                        </button>
                    </div>
                );
            case 'tech_proficiency':
                return (
                    <div className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 gap-4">
                        <Reorder.Group axis="y" values={data.techProficiency} onReorder={(newOrder) => updateData({ techProficiency: newOrder })} className="grid grid-cols-1 gap-4">
                            {data.techProficiency.map((tech, i) => (
                                <Reorder.Item key={tech.name} value={tech} className="flex items-center gap-6 p-6 bg-white shadow-md rounded-3xl border-2 border-slate-400 relative">
                                    <div className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 pl-6">
                                        <div className="flex items-center gap-1.5 ml-2 mb-2">
                                            <Code className="w-3.5 h-3.5 text-slate-400" />
                                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Skill / Technology</label>
                                        </div>
                                        <Input 
                                            value={tech.name}
                                            onChange={(e) => updateTechProficiency(i, { name: e.target.value })}
                                            placeholder="e.g. React / TypeScript"
                                            className="h-12 bg-slate-50 border-2 border-slate-200 rounded-2xl px-5 text-sm font-bold focus:border-blue-500 focus:bg-white transition-all shadow-inner"
                                        />
                                    </div>
                                    <div className="w-32">
                                        <div className="flex items-center gap-1.5 ml-2 mb-2">
                                            <Star className="w-3.5 h-3.5 text-slate-400" />
                                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Level</label>
                                        </div>
                                        <select 
                                            value={tech.level}
                                            onChange={(e) => updateTechProficiency(i, { level: parseInt(e.target.value) })}
                                            className="w-full h-12 bg-slate-50 border-2 border-slate-200 rounded-2xl px-4 text-sm font-bold focus:border-blue-500 focus:bg-white transition-all shadow-inner outline-none cursor-pointer"
                                        >
                                            {[...Array(10)].map((_, idx) => (
                                                <option key={idx + 1} value={idx + 1}>{idx + 1}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <button onClick={() => removeTechProficiency(i)} className="p-3 hover:bg-red-50 rounded-2xl text-red-400 transition-all active:scale-95 mt-4">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        </div>
                        <button 
                            onClick={() => addTechProficiency({ name: '', level: 5 })}
                            className="w-full h-16 border-2 border-dashed border-slate-400 rounded-[2rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/30 transition-all"
                        >
                            <Plus className="w-4 h-4" /> Add Tech Proficiency
                        </button>
                    </div>
                );
            case 'affiliations':
                return (
                    <div className="flex flex-col gap-10">
                        <Reorder.Group axis="y" values={data.affiliations} onReorder={(newOrder) => updateData({ affiliations: newOrder })} className="flex flex-col gap-10">
                            {data.affiliations.map((aff) => (
                                <Reorder.Item key={aff.id} value={aff} className="p-8 bg-white shadow-xl rounded-[2.5rem] border-2 border-slate-100 flex flex-col gap-6 relative group overflow-hidden">
                                    <div className="absolute top-0 left-0 w-2 h-full bg-slate-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-200 hover:text-slate-400 transition-colors">
                                        <GripVertical className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col gap-4 pl-6">
                                        <div className="grid grid-cols-1 gap-4">
                                            <div className="flex flex-col gap-1.5 ml-2">
                                                <div className="flex items-center gap-1.5">
                                                    <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Organization Name</label>
                                                </div>
                                                <Input 
                                                    value={aff.organization}
                                                    onChange={(e) => updateAffiliation(aff.id, { organization: e.target.value })}
                                                    placeholder="e.g. IEEE / Local Tech Club"
                                                    className="h-14 bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 text-sm font-bold focus:border-slate-900 focus:bg-white transition-all"
                                                />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="flex flex-col gap-1.5 ml-2">
                                                    <div className="flex items-center gap-1.5">
                                                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Start Date</label>
                                                    </div>
                                                    <Input 
                                                        value={aff.startDate}
                                                        onChange={(e) => updateAffiliation(aff.id, { startDate: e.target.value })}
                                                        placeholder="e.g. Jan 2020"
                                                        className="h-14 bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 text-sm font-bold focus:border-slate-900 focus:bg-white transition-all"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1.5 ml-2">
                                                    <div className="flex items-center gap-1.5">
                                                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">End Date</label>
                                                    </div>
                                                    <Input 
                                                        value={aff.endDate}
                                                        onChange={(e) => updateAffiliation(aff.id, { endDate: e.target.value })}
                                                        placeholder="e.g. Present"
                                                        className="h-14 bg-slate-50 border-2 border-slate-200 rounded-2xl px-6 text-sm font-bold focus:border-slate-900 focus:bg-white transition-all"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Bullet Points */}
                                        <div className="flex flex-col gap-4 mt-2">
                                            <div className="flex items-center gap-1.5 ml-2">
                                                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Achievements & Details</label>
                                            </div>
                                            {aff.description.map((point, index) => (
                                                <div key={index} className="flex gap-3 items-start group/point">
                                                    <div className="flex-1 relative">
                                                        <Textarea 
                                                            value={point}
                                                            onChange={(e) => {
                                                                const next = [...aff.description];
                                                                next[index] = e.target.value;
                                                                updateAffiliation(aff.id, { description: next });
                                                            }}
                                                            placeholder="Describe your impact or contribution..."
                                                            className="min-h-[80px] bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-xs font-medium leading-relaxed resize-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
                                                        />
                                                        <div className="absolute right-2 bottom-2 flex gap-1 opacity-0 group-hover/point:opacity-100 transition-opacity">
                                                            <button 
                                                                onClick={async () => {
                                                                    setIsOptimizing(true);
                                                                    const optimized = await optimizeBullet(point);
                                                                    const next = [...aff.description];
                                                                    next[index] = optimized;
                                                                    updateAffiliation(aff.id, { description: next });
                                                                    setIsOptimizing(false);
                                                                }}
                                                                disabled={!point || isOptimizing}
                                                                className="p-2 hover:bg-blue-50 text-blue-500 rounded-xl transition-colors disabled:opacity-30"
                                                                title="AI Optimize"
                                                            >
                                                                <Sparkles className="w-3.5 h-3.5" />
                                                            </button>
                                                            <button 
                                                                onClick={() => {
                                                                    const next = aff.description.filter((_, i) => i !== index);
                                                                    updateAffiliation(aff.id, { description: next });
                                                                }}
                                                                className="p-2 hover:bg-red-50 text-red-400 rounded-xl transition-colors"
                                                                title="Remove Point"
                                                            >
                                                                <Minus className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            <button 
                                                onClick={() => {
                                                    const next = [...aff.description, ''];
                                                    updateAffiliation(aff.id, { description: next });
                                                }}
                                                className="h-14 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center gap-3 text-slate-400 text-[10px] uppercase font-bold tracking-widest hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/30 transition-all"
                                            >
                                                <Plus className="w-3.5 h-3.5" /> Add New Point
                                            </button>
                                        </div>

                                        <button onClick={() => removeAffiliation(aff.id)} className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5 ml-2 mt-2">
                                            <Trash2 className="w-4 h-4" /> Remove Affiliation
                                        </button>
                                    </div>
                            </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <button onClick={() => addAffiliation({ id: Date.now().toString(), organization: '', startDate: '', endDate: '', description: [''] })} className="w-full h-20 border-2 border-dashed border-slate-400 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-500 text-[10px] uppercase font-black tracking-widest hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/30 transition-all">
                            <Plus className="w-4 h-4" /> Add Affiliation
                        </button>
                    </div>
                );
            case 'interests': {
                const arr = data.interests;
                return (
                    <div className="flex flex-col gap-6">
                        <Reorder.Group axis="y" values={arr} onReorder={(newOrder) => updateData({ interests: newOrder })} className="grid grid-cols-1 gap-4">
                            {arr.map((item, i) => (
                                <Reorder.Item key={item} value={item} className="flex items-center justify-between p-6 bg-white shadow-md rounded-3xl border-2 border-slate-400 relative">
                                    <div className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                        <GripVertical className="w-4 h-4" />
                                    </div>
                                    <div className="flex items-center justify-between w-full pl-6">
                                        <p className="text-[12px] leading-[1.7] text-slate-500 font-medium whitespace-pre-wrap flex items-start gap-2">
                                            <span className="text-slate-300 pt-1">•</span>
                                            <span>{item}</span>
                                        </p>
                                        <button onClick={() => {
                                            const next = [...arr];
                                            next.splice(i, 1);
                                            updateData({ interests: next });
                                        }}><Trash2 className="w-4 h-4 text-slate-900 hover:text-red-400 transition-colors" /></button>
                                    </div>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <div className="relative group">
                            <Input 
                                id="new-interest"
                                className="h-16 bg-white/80 border-2 border-slate-400 rounded-3xl pl-8 pr-16 text-sm font-bold placeholder:text-slate-400 shadow-sm w-full"
                                placeholder="Add interest (e.g. Hiking)..."
                                onKeyDown={(e: any) => {
                                    if (e.key === 'Enter' && e.target.value) {
                                        updateData({ interests: [...arr, e.target.value] });
                                        e.target.value = '';
                                    }
                                }}
                            />
                            <button 
                                onClick={() => {
                                    const input = document.getElementById('new-interest') as HTMLInputElement;
                                    if (input && input.value) {
                                        updateData({ interests: [...arr, input.value] });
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
            default: {
                // Handle Custom Sections using a generic Bullet Point Editor
                const isCustom = data.customSections.some(s => s.id === currentSectionId);
                if (isCustom) {
                    const bullets = data.customSectionData[currentSectionId] || [''];
                    return (
                        <div className="flex flex-col gap-8">
                            <div className="p-8 bg-white shadow-md rounded-3xl relative border-2 border-slate-400">
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-1.5 ml-2">
                                        <Quote className="w-4 h-4 text-slate-400" />
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Content / Achievements</label>
                                    </div>
                                    
                                    <Reorder.Group axis="y" values={bullets} onReorder={(newOrder) => updateCustomSectionContent(currentSectionId, newOrder)} className="flex flex-col gap-3">
                                        {bullets.map((point, idx) => (
                                            <Reorder.Item key={idx} value={point} className="flex items-start justify-between p-4 glass rounded-[1.5rem] bg-white/40 group/point relative">
                                                <div className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors">
                                                    <GripVertical className="w-4 h-4" />
                                                </div>
                                                <div className="flex gap-3 flex-1 pl-6">
                                                    <span className="text-blue-500 font-black pt-1">•</span>
                                                    <Textarea 
                                                        className="flex-1 min-h-[40px] bg-transparent border-none p-0 text-sm font-medium text-slate-600 leading-relaxed shadow-none focus-visible:ring-0 resize-none"
                                                        value={point}
                                                        onChange={(e) => {
                                                            const next = [...bullets];
                                                            next[idx] = e.target.value;
                                                            updateCustomSectionContent(currentSectionId, next);
                                                        }}
                                                        onInput={(e: any) => {
                                                            e.target.style.height = 'auto';
                                                            e.target.style.height = e.target.scrollHeight + 'px';
                                                        }}
                                                    />
                                                </div>
                                                <button 
                                                    onClick={() => {
                                                        const next = [...bullets];
                                                        next.splice(idx, 1);
                                                        updateCustomSectionContent(currentSectionId, next);
                                                    }}
                                                    className="opacity-0 group-hover/point:opacity-100 transition-opacity p-1 hover:text-red-500"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </Reorder.Item>
                                        ))}
                                    </Reorder.Group>

                                    <div className="relative group">
                                        <Input 
                                            id={`custom-input-${currentSectionId}`}
                                            className="h-16 bg-white/80 border-2 border-slate-400 rounded-[2rem] pl-8 pr-16 text-sm font-bold placeholder:text-slate-400 focus-visible:ring-slate-400 shadow-sm w-full"
                                            placeholder="Add a detail..."
                                            onKeyDown={(e: any) => {
                                                if (e.key === 'Enter' && e.target.value) {
                                                    e.preventDefault();
                                                    updateCustomSectionContent(currentSectionId, [...bullets, e.target.value]);
                                                    e.target.value = '';
                                                }
                                            }}
                                        />
                                        <button 
                                            onClick={() => {
                                                const input = document.getElementById(`custom-input-${currentSectionId}`) as HTMLInputElement;
                                                if (input && input.value) {
                                                    updateCustomSectionContent(currentSectionId, [...bullets, input.value]);
                                                    input.value = '';
                                                }
                                            }}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                                        >
                                            <ArrowUp className="w-6 h-6 text-white" />
                                        </button>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-6">
                                    <button 
                                        onClick={() => removeCustomSection(currentSectionId)} 
                                        className="text-[10px] font-black uppercase text-slate-900 hover:text-red-400 transition-colors flex items-center gap-1.5"
                                    >
                                        <Trash2 className="w-4 h-4" /> Remove Section
                                    </button>
                                    <button 
                                        onClick={async () => {
                                            setIsOptimizing(true);
                                            const combined = bullets.join('\n');
                                            const optimized = await optimizeBullet(combined);
                                            updateCustomSectionContent(currentSectionId, optimized.split('\n').filter(Boolean));
                                            setIsOptimizing(false);
                                        }}
                                        className="h-10 px-6 glass rounded-full flex items-center gap-2 text-[10px] font-black uppercase text-blue-600 border-blue-100"
                                    >
                                        <Sparkles className={`w-3 h-3 ${isOptimizing ? 'animate-spin' : ''}`} /> Optimize AI
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                }

                return (
                    <div className="flex flex-col items-center justify-center py-24 glass rounded-[3rem] border-dashed border-slate-200">
                        <Sparkles className="w-8 h-8 text-slate-200 mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Section setup in progress</p>
                    </div>
                );
            }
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
                                <h2 className="text-5xl font-black tracking-tighter uppercase text-slate-900">{currentSectionId.replace(/_/g, ' ')}</h2>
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

                    {mergedAllSections.map((section, idx) => {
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
