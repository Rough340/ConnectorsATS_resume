'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { MapPin, Mail, Phone, Globe, Circle, User, Briefcase, GraduationCap, Trophy, Award, Rocket, Shield, BookOpen, Heart, Cpu, Languages, Smile, Link, Landmark, Quote } from 'lucide-react';

export const SophieTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => data.selectedSections.includes(id);

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#333] p-12 rounded-[2.5rem] overflow-hidden">
      {/* 🏷️ Refined Sophie Header - (CONTACT INFORMATION - M) */}
      <header className="flex flex-col items-center gap-6 mb-16 pt-4">
        <h1 className="text-[36px] font-light tracking-[0.2em] uppercase text-slate-800 leading-none text-center">
          {data.personalInfo.fullName || 'OLIVIA WILSON'}
        </h1>
        <div className="flex flex-wrap justify-center items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em]">
           <span>{data.personalInfo.jobTitle || 'MARKETING MANAGER'}</span>
           <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 opacity-40 shrink-0" /> {data.personalInfo.location || 'City, Country'}</div>
           <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 opacity-40 shrink-0" /> {data.personalInfo.phone || '+123-456-7890'}</div>
           <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 opacity-40 shrink-0" /> {data.personalInfo.email || 'hello@email.com'}</div>
        </div>
      </header>

      {/* 📐 Symmetric Split Layout */}
      <div className="grid grid-cols-[1fr_2fr] gap-12 flex-1">
        
        {/* ⬅️ Left Sidebar: Meta Sections */}
        <aside className="flex flex-col gap-12 text-center pt-2">
            
            {/* SKILLS (M) */}
            {isSelected('skills') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900 flex items-center justify-center gap-3">
                     <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
                     SKILLS
                     <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
                  </h2>
                  <div className="flex flex-col gap-4 px-6 items-center">
                     {data.skills.map((skill, i) => (
                      <div key={i} className="flex flex-col gap-2 w-full max-w-[140px]">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-700">{skill.name}</div>
                          <div className="h-[2px] w-full bg-slate-900" />
                      </div>
                     ))}
                  </div>
              </section>
            )}

            {/* TECHNICAL PROFICIENCY (O) */}
            {isSelected('tech_proficiency') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900 flex items-center justify-center gap-3">
                     <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
                     TECH STACK
                     <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
                  </h2>
                  <div className="flex flex-wrap justify-center gap-2 px-4">
                     {data.techProficiency.map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 border border-slate-200 rounded text-[8px] font-bold text-slate-500 uppercase tracking-tighter">{tech}</span>
                     ))}
                  </div>
              </section>
            )}

            {/* LANGUAGES (O) */}
            {isSelected('languages') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900 flex items-center justify-center gap-3">
                     <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
                     LANGUAGES
                     <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
                  </h2>
                  <div className="flex flex-col gap-2 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                     {data.languages.map((lang, i) => (
                      <p key={i}>{lang}</p>
                     ))}
                  </div>
              </section>
            )}

            {/* INTERESTS (O) */}
            {isSelected('interests') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900 flex items-center justify-center gap-3">
                     <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
                     INTERESTS
                     <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
                  </h2>
                  <div className="flex flex-col gap-2 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                     {data.interests.map((int, i) => (
                      <p key={i}>{int}</p>
                     ))}
                  </div>
              </section>
            )}
        </aside>

        {/* ➡️ Right Column: Chronological Narrative */}
        <main className="flex flex-col gap-12 font-sans pl-12 border-l border-slate-50">
            
            {/* PROFESSIONAL SUMMARY (M) */}
            {isSelected('summary') && (
              <section className="flex flex-col gap-4 relative">
                  <div className="flex items-center gap-4">
                     <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center shadow-sm">
                         <User size={12} className="text-white" />
                     </div>
                     <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">PROFILE</h2>
                  </div>
                  <p className="text-[11px] leading-[1.85] text-slate-500 font-bold whitespace-pre-wrap">
                    {data.summary || 'Strategic marketing leader with a decade of experience...'}
                  </p>
              </section>
            )}

            {/* WORK EXPERIENCE (M) */}
            {isSelected('experience') && (
              <section className="flex flex-col gap-8">
                  <div className="flex items-center gap-4">
                     <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center shadow-sm">
                         <Briefcase size={11} className="text-white" />
                     </div>
                     <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">EMPLOYMENT HISTORY</h2>
                  </div>
                  
                  <div className="flex flex-col gap-10 relative">
                      <div className="absolute left-[11.5px] top-4 bottom-0 w-[1px] bg-slate-200" />
                      {data.experience.map(exp => (
                          <div key={exp.id} className="flex flex-col gap-6 pl-10 relative">
                               <div className="absolute left-0 top-1 w-6 h-6 flex items-center justify-center bg-white z-10">
                                   <div className="w-2.5 h-2.5 rounded-full border border-slate-900 bg-white" />
                               </div>
                               <div className="flex flex-col gap-1">
                                  <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wide leading-tight">{exp.jobTitle} at {exp.company}</h3>
                                  <p className="text-[9px] font-black text-slate-400 mt-1 uppercase tracking-widest">{exp.startDate} — {exp.endDate} • {exp.location}</p>
                               </div>
                               <ul className="flex flex-col gap-3">
                                  {exp.description.split('\n').filter(l => l.trim()).map((line, idx) => (
                                      <li key={idx} className="text-[10px] leading-[1.7] text-slate-500 font-bold flex items-start gap-3">
                                          <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-300 shrink-0" />
                                          {line.replace(/^•/, '').trim()}
                                      </li>
                                  ))}
                               </ul>
                          </div>
                      ))}
                  </div>
              </section>
            )}

            {/* PROJECTS (O) */}
            {isSelected('projects') && (
              <section className="flex flex-col gap-8">
                  <div className="flex items-center gap-4">
                     <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center shadow-sm">
                         <Globe size={11} className="text-white" />
                     </div>
                     <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">PROJECTS</h2>
                  </div>
                  <div className="flex flex-col gap-8 relative pl-10">
                     <div className="absolute left-[11.5px] top-4 bottom-0 w-[1px] bg-slate-200" />
                     {data.projects.map(proj => (
                      <div key={proj.id} className="flex flex-col gap-2 relative">
                          <h3 className="text-[10px] font-black text-slate-800 uppercase tracking-wide">{proj.name}</h3>
                          <p className="text-[10px] leading-[1.6] text-slate-500 font-bold">{proj.description}</p>
                      </div>
                     ))}
                  </div>
              </section>
            )}

            {/* INTERNSHIPS (O) */}
            {isSelected('internships') && (
              <section className="flex flex-col gap-8">
                  <div className="flex items-center gap-4">
                     <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center shadow-sm">
                         <Rocket size={11} className="text-white" />
                     </div>
                     <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">INTERNSHIPS</h2>
                  </div>
                  <div className="flex flex-col gap-8 relative pl-10">
                     <div className="absolute left-[11.5px] top-4 bottom-0 w-[1px] bg-slate-200" />
                     {data.internships.map(intern => (
                      <div key={intern.id} className="flex flex-col gap-2 relative">
                          <h3 className="text-[11px] font-black text-slate-800 uppercase">{intern.role} at {intern.company}</h3>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{intern.startDate} — {intern.endDate}</p>
                          <p className="text-[10px] leading-[1.6] text-slate-500 font-bold italic">{intern.description}</p>
                      </div>
                     ))}
                  </div>
              </section>
            )}

            {/* EDUCATION (M) */}
            {isSelected('education') && (
              <section className="flex flex-col gap-10">
                  <div className="flex items-center gap-4">
                     <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center shadow-sm">
                         <GraduationCap size={12} className="text-white" />
                     </div>
                     <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">EDUCATION</h2>
                  </div>
                  <div className="flex flex-col gap-8 relative pl-10">
                     <div className="absolute left-[11.5px] top-4 bottom-0 w-[1px] bg-slate-200" />
                     {data.education.map(edu => (
                      <div key={edu.id} className="flex flex-col gap-1 relative">
                          <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-wide">{edu.degree} — {edu.school}</h3>
                          <p className="text-[9px] font-black text-slate-400 mt-1 uppercase tracking-widest">{edu.graduationDate}</p>
                      </div>
                     ))}
                  </div>
              </section>
            )}

            {/* CERTIFICATIONS (O) */}
            {isSelected('certifications') && (
               <section className="flex flex-col gap-4 pl-10">
                  <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-700">CERTIFICATIONS</h2>
                  <ul className="flex flex-col gap-2">
                     {data.certifications.map((cert, i) => (
                      <li key={i} className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">• {cert}</li>
                     ))}
                  </ul>
               </section>
            )}

            {/* REFERENCES (O) */}
            {isSelected('references') && (
              <section className="flex flex-col gap-8">
                  <div className="flex items-center gap-4">
                     <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center shadow-sm">
                         <Quote size={11} className="text-white" />
                     </div>
                     <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">REFERENCES</h2>
                  </div>
                  <div className="flex flex-col gap-6 relative pl-10">
                      <div className="absolute left-[11.5px] top-4 bottom-0 w-[1px] bg-slate-200" />
                      {data.references.map(ref => (
                          <div key={ref.id} className="flex flex-col gap-0.5 relative">
                              <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-wide">{ref.name}</h3>
                              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{ref.position} — {ref.company}</p>
                              <p className="text-[9px] font-medium text-slate-400 lowercase">{ref.email}</p>
                          </div>
                      ))}
                  </div>
              </section>
            )}
        </main>
      </div>
    </div>
  );
};
