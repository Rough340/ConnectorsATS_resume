'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const OliviaTemplate = ({ data }: { data: ResumeData }) => {
  const monogram = data.personalInfo.fullName ? data.personalInfo.fullName.split(' ').map(n => n[0]).join('') : 'OW';

  return (
    <div className="flex flex-col bg-white min-h-full font-serif text-[#444]">
      {/* Monogram Header */}
      <header className="relative py-16 flex flex-col items-center justify-center border-b border-slate-100 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
          <span className="text-[20rem] font-bold italic transform -rotate-12 translate-y-8">{monogram}</span>
        </div>
        
        <h1 className="text-5xl font-light tracking-[0.2em] uppercase text-slate-800 mb-2 relative z-10">
          {data.personalInfo.fullName || 'Olivia Wilson'}
        </h1>
        <p className="text-sm font-medium tracking-[0.4em] uppercase text-slate-400 relative z-10">
          {data.personalInfo.jobTitle || 'Marketing Manager'}
        </p>
      </header>

      <div className="grid grid-cols-[1fr_2fr] flex-1">
        {/* Sidebar */}
        <aside className="border-r border-slate-100 p-10 flex flex-col gap-12">
          <section className="flex flex-col gap-6">
            <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-800">
              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">C</span>
              Contact
            </h2>
            <div className="flex flex-col gap-3 text-[11px] text-slate-500 leading-relaxed font-sans">
              <p>{data.personalInfo.phone || '+123-456-7890'}</p>
              <p>{data.personalInfo.email || 'hello@email.com'}</p>
              <p>{data.personalInfo.location || 'City, Country'}</p>
              <p>{data.personalInfo.linkedin || 'linkedin.com/in/user'}</p>
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-800">
              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">E</span>
              Education
            </h2>
            <div className="flex flex-col gap-8 font-sans">
              {data.education.length > 0 ? data.education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-400">{edu.graduationDate}</span>
                  <span className="text-[11px] font-black uppercase text-slate-700">{edu.school}</span>
                  <p className="text-[11px] text-slate-500 italic">{edu.degree}</p>
                </div>
              )) : (
                <div className="text-[11px] text-slate-300 italic">No education listed</div>
              )}
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-800">
              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">S</span>
              Skills
            </h2>
            <ul className="flex flex-col gap-2 text-[11px] text-slate-500 font-sans list-disc ml-4">
              {data.skills.map((skill, i) => <li key={i}>{skill.name}</li>)}
            </ul>
          </section>
        </aside>

        {/* Main Content */}
        <main className="p-10 flex flex-col gap-12">
          <section className="flex flex-col gap-6">
             <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-800">
              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">P</span>
              Profile Summary
            </h2>
            <p className="text-[12px] leading-[1.8] text-slate-600 font-sans">
              {data.summary || 'Experienced and results-driven professional with a proven track record...'}
            </p>
          </section>

          <section className="flex flex-col gap-8">
            <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-800">
              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">W</span>
              Work Experience
            </h2>
            <div className="flex flex-col gap-10 font-sans">
               {data.experience.map(exp => (
                 <div key={exp.id} className="flex flex-col gap-2">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-[13px] font-black uppercase text-slate-800">{exp.company}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 italic mb-2">{exp.jobTitle}</span>
                    <p className="text-[11px] leading-[1.7] text-slate-600">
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
