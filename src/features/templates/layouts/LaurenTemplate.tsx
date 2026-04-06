'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const LaurenTemplate = ({ data }: { data: ResumeData }) => {
  return (
    <div className="flex flex-col bg-white min-h-full font-serif text-[#333]">
      {/* Deep Teal Curved Header */}
      <header className="bg-[#1f4e5f] h-40 w-full flex items-center justify-center relative overflow-hidden shrink-0">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
        <div className="flex flex-col items-center gap-2 relative z-10 pb-6">
          <h1 className="text-4xl font-light tracking-[0.35em] text-white uppercase italic leading-none">
            {data.personalInfo.fullName || 'Lauren Chen'}
          </h1>
          <p className="text-[11px] font-black tracking-[0.45em] text-cyan-300 uppercase leading-none">
            {data.personalInfo.jobTitle || 'Digital Marketing Specialist'}
          </p>
        </div>

        {/* 🎨 The Elegant Curve SVG */}
        <div className="absolute bottom-0 left-0 w-full leading-none z-10 translate-y-[1px]">
            <svg 
              viewBox="0 0 1200 120" 
              preserveAspectRatio="none" 
              className="relative block w-full h-12 fill-white"
            >
                <path d="M600,112.77C268.63,112.77,0,65.52,0,7.23V120H1200V7.23C1200,65.52,931.37,112.77,600,112.77Z"></path>
            </svg>
        </div>
      </header>

      {/* Center Profile Photo Section (Pure white-space flow) */}
      <div className="flex justify-center py-10 relative z-30">
          <div className="w-32 h-32 rounded-full border-2 border-slate-100 overflow-hidden shadow-sm bg-slate-50">
              {data.personalInfo.photoUrl ? (
                  <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300 text-[10px] font-black uppercase tracking-tighter">Photo</div>
              )}
          </div>
      </div>

      {/* Main Body */}
      <div className="grid grid-cols-2 px-16 pb-16 gap-16 relative flex-1">
          
        {/* Left Column: Summary, Education, Relevant Skills */}
        <aside className="flex flex-col gap-12 font-sans pt-4">
            
            <section className="flex flex-col gap-6 items-end text-right">
                <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#1f4e5f]">Summary</h2>
                <div className="w-12 h-1 bg-[#1f4e5f] rounded-full" />
                <p className="text-[11px] leading-[1.8] text-slate-600 font-medium">
                  {data.summary || 'Digital Marketing Specialist with 6+ years of experience in online marketing, branding, and business strategy...'}
                </p>
            </section>

            <section className="flex flex-col gap-6 items-end text-right">
                <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#1f4e5f]">Education</h2>
                <div className="w-12 h-1 bg-[#1f4e5f] rounded-full" />
                <div className="flex flex-col gap-6">
                   {data.education.map(edu => (
                    <div key={edu.id} className="flex flex-col gap-1">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{edu.graduationDate}</p>
                        <p className="text-[11px] font-black uppercase text-slate-700">{edu.school}</p>
                        <p className="text-[11px] text-[#1f4e5f] italic">{edu.degree}</p>
                    </div>
                   ))}
                </div>
            </section>

            <section className="flex flex-col gap-6 items-end text-right">
                <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#1f4e5f]">Relevant Skills</h2>
                <div className="w-12 h-1 bg-[#1f4e5f] rounded-full" />
                <div className="flex flex-col gap-4 w-full">
                  {data.skills.map((skill, i) => (
                    <div key={i} className="flex items-center justify-end gap-4">
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{skill.name}</span>
                       <div className="h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#1f4e5f] rounded-full" style={{ width: `${(skill.level / 5) * 100}%` }} />
                       </div>
                    </div>
                  ))}
                </div>
            </section>
        </aside>

        {/* Vertical Timeline Divider */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-100" />

        {/* Right Column: Contact, Professional Experience */}
        <main className="flex flex-col gap-12 font-sans pt-4">
            <section className="flex flex-col gap-6 relative">
                <div className="absolute -left-[2.375rem] top-1 w-3 h-3 rounded-full bg-[#1f4e5f] border-4 border-white z-10" />
                <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#1f4e5f]">Contact</h2>
                <div className="w-12 h-1 bg-[#1f4e5f] rounded-full" />
                <div className="grid grid-cols-1 gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-4"><span className="text-slate-300">phone</span> {data.personalInfo.phone || '(123) 456-7890'}</div>
                    <div className="flex items-center gap-4"><span className="text-slate-300">email</span> {data.personalInfo.email || 'lauren.chen@mail.com'}</div>
                    <div className="flex items-center gap-4"><span className="text-slate-300">address</span> {data.personalInfo.location || '47 W 13th St, New York, NY 10011'}</div>
                    <div className="flex items-center gap-4"><span className="text-slate-300">website</span> {data.personalInfo.linkedin || 'laurenchen.com'}</div>
                </div>
            </section>

            <section className="flex flex-col gap-8 relative">
                <div className="absolute -left-[2.375rem] top-1 w-3 h-3 rounded-full bg-[#1f4e5f] border-4 border-white z-10" />
                <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#1f4e5f]">Professional Experience</h2>
                <div className="w-12 h-1 bg-[#1f4e5f] rounded-full" />
                <div className="flex flex-col gap-12">
                    {data.experience.map(exp => (
                        <div key={exp.id} className="flex flex-col gap-2 relative">
                             <div className="flex flex-col gap-0.5">
                                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</p>
                                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide leading-none">{exp.jobTitle}</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase italic tracking-widest">{exp.company}</p>
                             </div>
                             <p className="text-[11px] leading-[1.8] text-slate-500 font-medium ml-4 mt-2">
                                {exp.optimizedDescription || exp.description}
                             </p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
      </div>
    </div>
  );
};
