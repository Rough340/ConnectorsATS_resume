'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const MelissaTemplate = ({ data }: { data: ResumeData }) => {
  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#444] leading-tight select-none relative overflow-hidden">
      
      {/* 🍱 Layered Band Header matching Image 2 */}
      <div className="w-full h-44 relative z-10 flex flex-col items-end">
          {/* Band 1: Top Light Pinkish-Grey */}
          <div 
             className="absolute top-0 right-0 w-full h-16 bg-[#a88e8e] origin-top-right scale-x-110" 
             style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 70%)' }} 
          />
          {/* Band 2: Middle Maroon Band */}
          <div 
             className="absolute top-8 right-0 w-[85%] h-24 bg-[#5c1e1e] origin-top-right shadow-lg" 
             style={{ clipPath: 'polygon(0% 15%, 100% 0%, 100% 100%, 5% 100%)' }} 
          />
          
          {/* Identity Text positioned precisely on Band 2 */}
          <div className="relative z-20 pt-16 pr-16 flex flex-col items-end gap-1 text-right">
             <h1 className="text-4xl font-black tracking-[-0.02em] text-white uppercase leading-none drop-shadow-sm">
                {data.personalInfo.fullName || 'MELISSA ANDERSON'}
             </h1>
             <p className="text-[13px] font-bold text-white/80 uppercase tracking-[0.3em] mt-1 pr-1 font-sans">
                {data.personalInfo.jobTitle || 'Sales Account Executive'}
             </p>
          </div>
      </div>

      {/* 🖼️ Repositioned Photo (Smaller, Left-Overlap) */}
      <div className="absolute top-10 left-10 z-30">
          <div className="w-40 h-40 rounded-full border-[6px] border-white shadow-xl overflow-hidden bg-white p-1">
             <div className="w-full h-full rounded-full overflow-hidden bg-slate-100">
                {data.personalInfo.photoUrl ? (
                    <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 font-black uppercase text-[10px]">Photo</div>
                )}
             </div>
          </div>
      </div>

      <div className="flex flex-1 relative min-h-[900px] -mt-4">
          {/* Sidebar Area (Left - Pure White) */}
          <aside className="w-[280px] bg-white p-10 pt-20 flex flex-col gap-12">
             <section className="flex flex-col gap-6">
                <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 border-b border-slate-100 pb-3">Contact Information</h2>
                <div className="flex flex-col gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest break-all">
                   <div className="flex items-center gap-4">
                      <span className="text-[#5c1e1e] opacity-40">📞</span>
                      {data.personalInfo.phone || '(123) 456-7890'}
                   </div>
                   <div className="flex items-center gap-4">
                      <span className="text-[#5c1e1e] opacity-40 text-xs">✉️</span>
                      {data.personalInfo.email || 'email@example.com'}
                   </div>
                   <div className="flex items-center gap-4">
                      <span className="text-[#5c1e1e] opacity-40 text-xs">📍</span>
                      {data.personalInfo.location || 'Miami, FL'}
                   </div>
                </div>
             </section>

             <section className="flex flex-col gap-6">
                <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 border-b border-slate-100 pb-3">Key Skills</h2>
                <ul className="flex flex-col gap-3">
                   {data.skills.map((skill, i) => (
                    <li key={i} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-500">
                      <div className="w-1.5 h-1.5 bg-[#5c1e1e] rounded-full opacity-30" />
                      {skill.name}
                    </li>
                   ))}
                </ul>
             </section>
          </aside>

          {/* Main Body Area (Right - Blush Off-White) */}
          <main className="flex-1 bg-[#f9f7f6] p-16 pt-20 flex flex-col gap-14">
             <section className="flex flex-col gap-6">
                <h2 className="text-[13px] font-black uppercase tracking-[0.25em] text-[#5c1e1e] border-b border-slate-200 pb-3">About Me</h2>
                <p className="text-[11px] leading-[2] text-slate-600 font-medium font-sans">
                    {data.summary || 'Strategic sales executive with a documented history of multi-million dollar portfolio growth and clinical client retention. Focused on creating architectural sales cycles.'}
                </p>
             </section>

             <section className="flex flex-col gap-8">
                <h2 className="text-[13px] font-black uppercase tracking-[0.25em] text-[#5c1e1e] border-b border-slate-200 pb-3">Professional Experience</h2>
                <div className="flex flex-col gap-10">
                   {data.experience.map(exp => (
                    <div key={exp.id} className="flex flex-col gap-3">
                        <div className="flex justify-between items-baseline">
                           <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{exp.jobTitle}</h3>
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</p>
                        </div>
                        <p className="text-[9px] font-bold text-slate-400 -mt-1 uppercase tracking-tight italic opacity-70 px-1 border-l border-slate-200 ml-1">{exp.company}</p>
                        <div className="text-[11px] leading-[1.8] text-slate-500 font-medium font-sans pl-2 list-item ml-4">
                           {exp.optimizedDescription || exp.description}
                        </div>
                    </div>
                   ))}
                </div>
             </section>

             <div className="grid grid-cols-1 gap-12">
                <section className="flex flex-col gap-8">
                    <h2 className="text-[13px] font-black uppercase tracking-[0.25em] text-[#5c1e1e] border-b border-slate-200 pb-3">Education History</h2>
                    <div className="flex flex-col gap-6">
                       {data.education.map(edu => (
                        <div key={edu.id} className="flex flex-col gap-1">
                            <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest">{edu.degree}</p>
                            <div className="flex gap-2 items-center">
                                <p className="text-[9px] font-bold text-slate-400 italic">{edu.school}</p>
                                <span className="text-slate-100">|</span>
                                <p className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">{edu.graduationDate}</p>
                            </div>
                        </div>
                       ))}
                    </div>
                </section>

                {data.certifications.length > 0 && (
                   <section className="flex flex-col gap-8">
                       <h2 className="text-[13px] font-black uppercase tracking-[0.25em] text-[#5c1e1e] border-b border-slate-200 pb-3">Professional Development</h2>
                       <ul className="flex flex-col gap-3">
                           {data.certifications.map((cert, i) => (
                               <li key={i} className="text-[10px] font-bold text-slate-600 uppercase tracking-widest flex items-center gap-4 group">
                                   <div className="w-5 h-5 rounded border border-slate-200 flex items-center justify-center text-[8px] text-[#5c1e1e] bg-white shadow-sm">✓</div>
                                   {cert}
                               </li>
                           ))}
                       </ul>
                   </section>
                )}
             </div>
          </main>
      </div>
    </div>
  );
};
