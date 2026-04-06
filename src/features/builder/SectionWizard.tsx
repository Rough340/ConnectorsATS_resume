'use client';

import React, { useState, useRef } from 'react';
import { useResume, Experience, Reference, Skill } from '@/context/ResumeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronRight, ChevronLeft, Sparkles, Plus, Trash2, MapPin, Mail, Phone, User, Camera, Quote, Trophy, Star, BookOpen, Heart } from 'lucide-react';
import { optimizeBullet } from '@/lib/ai/local-ai';

export const SectionWizard = () => {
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
        updateData
    } = useResume();
    const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
    const [isOptimizing, setIsOptimizing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const activeSections = data.selectedSections;
    const currentSectionId = activeSections[currentSectionIndex];
    const progress = ((currentSectionIndex + 1) / activeSections.length) * 100;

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

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <FloatingInput label="Full Name" value={data.personalInfo.fullName} icon={<User className="w-4 h-4 text-slate-400" />} onChange={(val) => updatePersonalInfo({ fullName: val })} placeholder="Melissa Anderson" />
                            <FloatingInput label="Professional Title" value={data.personalInfo.jobTitle} icon={<Sparkles className="w-4 h-4 text-slate-400" />} onChange={(val) => updatePersonalInfo({ jobTitle: val })} placeholder="Senior Sales Account Executive" />
                            <FloatingInput label="Email Address" value={data.personalInfo.email} icon={<Mail className="w-4 h-4 text-slate-400" />} onChange={(val) => updatePersonalInfo({ email: val })} placeholder="email@example.com" />
                            <FloatingInput label="Phone Number" value={data.personalInfo.phone} icon={<Phone className="w-4 h-4 text-slate-400" />} onChange={(val) => updatePersonalInfo({ phone: val })} placeholder="(123) 456-7890" />
                            <FloatingInput label="Location" value={data.personalInfo.location} icon={<MapPin className="w-4 h-4 text-slate-400" />} onChange={(val) => updatePersonalInfo({ location: val })} placeholder="Miami, FL" />
                        </div>
                    </div>
                );
            case 'experience':
                return (
                    <div className="flex flex-col gap-8">
                        {data.experience.map((exp) => (
                            <div key={exp.id} className="p-8 clay bg-white/50 relative border border-white/50">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <FloatingInput label="Job Title" value={exp.jobTitle} onChange={(val) => updateExperience(exp.id, { jobTitle: val })} placeholder="Account Executive" />
                                    <FloatingInput label="Company" value={exp.company} onChange={(val) => updateExperience(exp.id, { company: val })} placeholder="Procter & Gamble" />
                                </div>
                                <Textarea 
                                    className="min-h-[120px] bg-white/40 border-none glass rounded-3xl p-6 text-sm focus-visible:ring-blue-100 placeholder:text-slate-200"
                                    value={exp.description}
                                    placeholder="Describe your achievements..."
                                    onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                                />
                                <div className="flex justify-between items-center mt-6">
                                    <button onClick={() => removeExperience(exp.id)} className="text-[9px] font-black uppercase text-slate-300 hover:text-red-400 transition-colors flex items-center gap-1.5">
                                        <Trash2 className="w-3 h-3" /> Remove
                                    </button>
                                    <button 
                                        onClick={async () => {
                                            setIsOptimizing(true);
                                            const optimized = await optimizeBullet(exp.description);
                                            updateExperience(exp.id, { optimizedDescription: optimized });
                                            setIsOptimizing(false);
                                        }}
                                        className="h-10 px-6 glass rounded-full flex items-center gap-2 text-[10px] font-black uppercase text-blue-600 border-blue-100"
                                    >
                                        <Sparkles className={`w-3 h-3 ${isOptimizing ? 'animate-spin' : ''}`} /> Optimize AI
                                    </button>
                                </div>
                            </div>
                        ))}
                        <button onClick={() => addExperience({ id: Date.now().toString(), jobTitle: '', company: '', location: '', startDate: '', endDate: '', description: '' })} className="w-full h-20 border-2 border-dashed border-slate-100 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-300 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Experience
                        </button>
                    </div>
                );
            case 'skills':
                return (
                    <div className="flex flex-col gap-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.skills.map((skill) => (
                                <div key={skill.name} className="p-6 clay bg-white/50 flex flex-col gap-4">
                                    <div className="flex justify-between items-center">
                                       <span className="text-[11px] font-black uppercase text-slate-700 tracking-widest">{skill.name}</span>
                                       <button onClick={() => removeSkill(skill.name)}><Trash2 className="w-3 h-3 text-slate-200 hover:text-red-400" /></button>
                                    </div>
                                    <div className="flex items-center gap-2">
                                       {[1, 2, 3, 4, 5].map((level) => (
                                          <button 
                                            key={level} 
                                            onClick={() => updateSkill(skill.name, level)}
                                            className={`w-6 h-6 rounded-full border border-slate-100 flex items-center justify-center transition-all ${skill.level >= level ? 'bg-blue-600 border-blue-600 text-white scale-110 shadow-sm' : 'bg-white text-slate-200'}`}
                                          >
                                             <Star className="w-3 h-3 fill-current" />
                                          </button>
                                       ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-4">
                             <Input 
                                id="new-skill"
                                className="flex-1 h-16 glass bg-white/40 border-none rounded-3xl px-8 text-sm font-bold placeholder:text-slate-200" 
                                placeholder="Add skill (e.g. Photoshop)" 
                                onKeyDown={(e: any) => {
                                    if (e.key === 'Enter' && e.target.value) {
                                        addSkill({ name: e.target.value, level: 3 });
                                        e.target.value = '';
                                    }
                                }}
                             />
                        </div>
                    </div>
                );
            case 'certifications':
                return (
                    <div className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 gap-4">
                            {data.certifications.map((cert, i) => (
                                <div key={i} className="flex items-center justify-between p-6 glass rounded-3xl bg-white/40">
                                    <span className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">{cert}</span>
                                    <button onClick={() => {
                                        const next = [...data.certifications];
                                        next.splice(i, 1);
                                        updateData({ certifications: next });
                                    }}><Trash2 className="w-3 h-3 text-slate-200" /></button>
                                </div>
                            ))}
                        </div>
                        <Input 
                            className="h-16 glass bg-white/40 border-none rounded-3xl px-8 text-sm font-bold placeholder:text-slate-200"
                            placeholder="Add Certification (e.g. CSM)"
                            onKeyDown={(e: any) => {
                                if (e.key === 'Enter' && e.target.value) {
                                    updateData({ certifications: [...data.certifications, e.target.value] });
                                    e.target.value = '';
                                }
                            }}
                        />
                    </div>
                );
            case 'references':
                return (
                    <div className="flex flex-col gap-8">
                        {data.references.map((ref) => (
                            <div key={ref.id} className="p-8 clay bg-white/50 relative border border-white/50">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                    <FloatingInput label="Full Name" value={ref.name} onChange={(v) => updateReference(ref.id, { name: v })} placeholder="Leonardo Da Vinci" />
                                    <FloatingInput label="Position" value={ref.position} onChange={(v) => updateReference(ref.id, { position: v })} placeholder="CEO" />
                                    <FloatingInput label="Company" value={ref.company} onChange={(v) => updateReference(ref.id, { company: v })} placeholder="Renaissance Inc." />
                                    <FloatingInput label="Phone/Email" value={ref.phone} onChange={(v) => updateReference(ref.id, { phone: v })} placeholder="+39 123 456 789" />
                                </div>
                                <button onClick={() => removeReference(ref.id)} className="text-[9px] font-black uppercase text-slate-300 hover:text-red-400 flex items-center gap-1.5 ml-2">
                                    <Trash2 className="w-3 h-3" /> Remove
                                </button>
                            </div>
                        ))}
                        <button onClick={() => addReference({ id: Date.now().toString(), name: '', position: '', company: '', phone: '', email: '' })} className="w-full h-20 border-2 border-dashed border-slate-100 rounded-[2.5rem] flex items-center justify-center gap-3 text-slate-300 text-[10px] uppercase font-black tracking-widest">
                            <Plus className="w-4 h-4" /> Add Reference
                        </button>
                    </div>
                );
            default:
                return (
                    <div className="flex flex-col items-center justify-center py-24 glass rounded-[3rem] border-dashed">
                        <Sparkles className="w-8 h-8 text-slate-200 mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Section setup in progress</p>
                    </div>
                );
        }
    };

    return (
        <div className="flex flex-col h-full w-full max-w-3xl overflow-hidden">
            {/* 🏷️ Static Header Section */}
            <div className="flex flex-col gap-4 mb-8 shrink-0">
                <div className="flex justify-between items-end px-2">
                    <h2 className="text-4xl font-black tracking-tighter uppercase">{currentSectionId}</h2>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{Math.round(progress)}% Complete</span>
                </div>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.3)]" />
                </div>
            </div>

            {/* 📜 Scrollable Form Content */}
            <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar-wizard pb-10">
                <AnimatePresence mode="wait">
                    <motion.div key={currentSectionId} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
                        {renderSectionInput()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* 🧊 Fixed Bottom Navigation Section */}
            <div className="mt-auto pt-8 flex items-center justify-between border-t border-slate-100/50 bg-[#F7F3EE] backdrop-blur-sm -mx-6 px-6 pb-6 shrink-0">
                <button onClick={handleBack} disabled={currentSectionIndex === 0} className="h-14 px-10 glass rounded-full text-[10px] font-black uppercase disabled:opacity-0 transition-opacity">Prev Step</button>
                <button onClick={handleNext} className="h-16 px-14 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all">
                    {currentSectionIndex === activeSections.length - 1 ? 'Finalize' : 'Continue'}
                </button>
            </div>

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

function FloatingInput({ label, value, onChange, placeholder, icon }: any) {
    return (
        <div className="flex flex-col gap-2 group">
            <div className="flex items-center gap-1.5 ml-2">
                {icon}
                <label className="text-[10px] font-black uppercase text-slate-400 group-focus-within:text-blue-500 transition-colors uppercase tracking-widest">{label}</label>
            </div>
            <Input 
                className="h-14 glass bg-white/40 border-none rounded-3xl px-6 text-sm font-bold focus-visible:ring-blue-100 transition-all placeholder:text-slate-200"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
        </div>
    );
}
