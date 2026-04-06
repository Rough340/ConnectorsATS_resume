'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { Mail, Phone, Globe, MapPin, Calendar, Briefcase, GraduationCap, Code, Rocket, Award, Trophy, Shield, BookOpen, Heart, Cpu, Languages, Smile, Link, Landmark, Quote, User } from 'lucide-react';

export const RobertTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => data.selectedSections.includes(id);

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#1a1a1a] relative overflow-hidden rounded-[2.5rem]">
      
      {/* 🌿 Decorative Mint Washes */}
      <div className="absolute top-0 left-0 w-48 h-96 bg-[#f0faf5] rounded-full -translate-x-1/2 -translate-y-1/4 -z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-[#f0faf5] rounded-full opacity-60 blur-3xl -z-0" />
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-[#f0faf5] rounded-full opacity-40 blur-2xl -z-0" />

      {/* 📐 Main Container */}
      <div className="relative z-10 flex flex-col p-16 gap-12">
        
        {/* 🚀 Header Section - (CONTACT INFORMATION - M) */}
        <header className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
             <div className="flex justify-end items-end">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">
                    {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
                </span>
             </div>
             <div className="h-[1.5px] w-full bg-[#1a1a1a]" />
          </div>

          <div className="flex flex-col gap-8">
             <h1 className="text-6xl font-black tracking-[-0.03em] text-[#1a1a1a] uppercase leading-[0.9]">
                {data.personalInfo.fullName || 'OLIVIA WILSON'}
             </h1>
             
             {/* PROFESSIONAL SUMMARY (M) */}
             {isSelected('summary') && (
               <p className="text-[12px] leading-[1.7] text-slate-700 font-medium max-w-[90%] whitespace-pre-wrap">
                  {data.summary || 'Strategic marketing leader with a proven track record...'}
               </p>
             )}

             <div className="grid grid-cols-3 gap-12 pt-2 border-t border-slate-100/50 mt-2">
                <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-black uppercase text-slate-300 tracking-[0.2em]">Email</span>
                    <span className="text-[11px] font-bold text-[#1a1a1a] lowercase">{data.personalInfo.email || 'hello@email.com'}</span>
                </div>
                <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-black uppercase text-slate-300 tracking-[0.2em]">Phone</span>
                    <span className="text-[11px] font-bold text-[#1a1a1a]">{data.personalInfo.phone || '+123-456-7890'}</span>
                </div>
                <div className="flex flex-col gap-1.5 overflow-hidden">
                    <span className="text-[9px] font-black uppercase text-slate-300 tracking-[0.2em]">Location</span>
                    <span className="text-[11px] font-bold text-[#1a1a1a] truncate">{data.personalInfo.location || 'City, Country'}</span>
                </div>
             </div>
          </div>
        </header>

        {/* 📝 Sections */}
        <div className="flex flex-col gap-14 mt-4">
            
            {/* WORK HISTORY (M) */}
            {isSelected('experience') && (
              <section className="flex flex-col gap-8">
                  <div className="flex items-center gap-4">
                     <div className="w-2.5 h-2.5 bg-[#1a1a1a] shrink-0" />
                     <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#1a1a1a]">WORK HISTORY</h2>
                  </div>
                  
                  <div className="flex flex-col gap-12 relative">
                      <div className="absolute left-[4.5px] top-6 bottom-0 w-[1px] bg-slate-200" />
                      {data.experience.map(exp => (
                          <div key={exp.id} className="grid grid-cols-[1fr_auto] gap-x-12 relative pl-8">
                              <div className="absolute left-0 top-1 w-2.5 h-2.5 bg-[#1a1a1a] z-10" />
                              <div className="flex flex-col gap-1.5">
                                  <h3 className="text-[14px] font-black text-[#1a1a1a] uppercase tracking-wide leading-tight">{exp.jobTitle}</h3>
                                  <p className="text-[11px] font-bold text-[#ff7979] uppercase tracking-widest">{exp.company}, {exp.location}</p>
                                  <ul className="flex flex-col gap-3 mt-4">
                                      {exp.description.split('\n').filter(l => l.trim()).map((line, idx) => (
                                          <li key={idx} className="text-[11px] leading-[1.75] text-slate-600 font-medium flex items-start gap-4">
                                              <span className="mt-[7px] w-1 h-1 rounded-full bg-slate-300 shrink-0" />
                                              {line.replace(/^•/, '').trim()}
                                          </li>
                                      ))}
                                  </ul>
                              </div>
                              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest pt-1">{exp.startDate} — {exp.endDate}</div>
                          </div>
                      ))}
                  </div>
              </section>
            )}

            {/* PROJECTS (O) */}
            {isSelected('projects') && (
              <section className="flex flex-col gap-8">
                  <div className="flex items-center gap-4">
                     <div className="w-2.5 h-2.5 bg-[#1a1a1a] shrink-0" />
                     <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#1a1a1a]">PROJECTS</h2>
                  </div>
                  <div className="flex flex-col gap-10 relative">
                      <div className="absolute left-[4.5px] top-6 bottom-0 w-[1px] bg-slate-200" />
                      {data.projects.map(proj => (
                          <div key={proj.id} className="flex flex-col gap-2 relative pl-8">
                               <div className="absolute left-0 top-1 w-2.5 h-2.5 bg-[#ff7979] z-10" />
                               <h3 className="text-[13px] font-black text-[#1a1a1a] uppercase">{proj.name}</h3>
                               <p className="text-[11px] text-slate-600 leading-relaxed max-w-[90%]">{proj.description}</p>
                          </div>
                      ))}
                  </div>
              </section>
            )}

            {/* SPLIT SECTIONS (Education / Certs) */}
            <div className="grid grid-cols-2 gap-x-20">
                {isSelected('education') && (
                  <section className="flex flex-col gap-8">
                      <div className="flex items-center gap-4">
                         <div className="w-2.5 h-2.5 bg-[#1a1a1a] shrink-0" />
                         <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#1a1a1a]">EDUCATION</h2>
                      </div>
                      <div className="flex flex-col gap-8 pl-8 relative">
                          <div className="absolute left-[4.5px] top-6 bottom-0 w-[1px] bg-slate-200" />
                          {data.education.map(edu => (
                              <div key={edu.id} className="flex flex-col gap-2 relative">
                                  <div className="absolute -left-8 top-1 w-2.5 h-2.5 border border-[#1a1a1a] bg-white" />
                                  <h3 className="text-[11px] font-black text-[#1a1a1a] uppercase leading-tight">{edu.degree}</h3>
                                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{edu.school}</p>
                              </div>
                          ))}
                      </div>
                  </section>
                )}

                {isSelected('certifications') && (
                  <section className="flex flex-col gap-8">
                      <div className="flex items-center gap-4">
                         <div className="w-2.5 h-2.5 bg-[#1a1a1a] shrink-0" />
                         <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#1a1a1a]">CERTS</h2>
                      </div>
                      <div className="flex flex-col gap-3 pl-8">
                         {data.certifications.map((cert, i) => (
                           <div key={i} className="text-[11px] font-bold text-slate-600 flex items-center gap-3">
                              <span className="w-1.5 h-1.5 bg-[#ff7979] rounded-full" />
                              {cert}
                           </div>
                         ))}
                      </div>
                  </section>
                )}
            </div>

            {/* SKILLS & TECH (M + O) */}
            <div className="grid grid-cols-2 gap-x-20">
              {isSelected('skills') && (
                <section className="flex flex-col gap-8">
                    <div className="flex items-center gap-4">
                       <div className="w-2.5 h-2.5 bg-[#1a1a1a] shrink-0" />
                       <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#1a1a1a]">SKILLS</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-y-3 pl-8">
                       {data.skills.map((skill, i) => (
                        <div key={i} className="flex flex-col gap-1.5">
                            <span className="text-[10px] font-black text-slate-700 uppercase tracking-[0.1em]">{skill.name}</span>
                            <div className="h-[2px] w-full bg-slate-100 relative">
                                <div className="absolute top-0 left-0 h-full bg-[#1a1a1a]" style={{ width: `${skill.level * 20}%` }} />
                            </div>
                        </div>
                       ))}
                    </div>
                </section>
              )}

              {isSelected('tech_proficiency') && (
                <section className="flex flex-col gap-8">
                    <div className="flex items-center gap-4">
                       <div className="w-2.5 h-2.5 bg-[#1a1a1a] shrink-0" />
                       <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#1a1a1a]">TECH</h2>
                    </div>
                    <div className="flex flex-wrap gap-2 pl-8">
                       {data.techProficiency.map((tech, i) => (
                         <span key={i} className="px-2 py-1 bg-[#f0faf5] rounded text-[9px] font-black text-slate-600 uppercase tracking-tighter">{tech}</span>
                       ))}
                    </div>
                </section>
              )}
            </div>

            {/* REFERENCES (O) */}
            {isSelected('references') && (
              <section className="flex flex-col gap-8 pb-12">
                  <div className="flex items-center gap-4">
                     <div className="w-2.5 h-2.5 bg-[#1a1a1a] shrink-0" />
                     <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#1a1a1a]">REFERENCES</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-10 pl-8">
                     {data.references.map(ref => (
                      <div key={ref.id} className="flex flex-col gap-1 border-l-2 border-[#1a1a1a] pl-4">
                          <h3 className="text-[12px] font-black text-[#1a1a1a] uppercase">{ref.name}</h3>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{ref.position} • {ref.company}</p>
                          <p className="text-[10px] font-bold text-[#ff7979] mt-1 italic">{ref.email}</p>
                      </div>
                     ))}
                  </div>
              </section>
            )}
        </div>
      </div>
    </div>
  );
};
