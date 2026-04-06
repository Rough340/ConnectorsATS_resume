'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const SebastianTemplate = ({ data }: { data: ResumeData }) => {
  return (
    <div className="flex flex-col bg-white min-h-full font-serif text-[#333] px-16 py-16">
      {/* Centered Header */}
      <header className="flex flex-col items-center gap-6 mb-12 border-b border-[#eee] pb-10">
        <h1 className="text-5xl font-black tracking-[-0.04em] text-slate-900 uppercase">
          {data.personalInfo.fullName || 'Sebastian Bennett'}
        </h1>
        <p className="text-base font-bold text-slate-500 uppercase tracking-[0.2em] italic">
          {data.personalInfo.jobTitle || 'Professional Accountant'}
        </p>
        
        {/* Contact Icon Bar */}
        <div className="flex items-center gap-10 mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
          <div className="flex items-center gap-2">
            <span className="text-slate-200">📞</span> {data.personalInfo.phone || '+123-456-7890'}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-200">✉️</span> {data.personalInfo.email || 'hello@email.com'}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-200">📍</span> {data.personalInfo.location || 'City, Country'}
          </div>
        </div>
      </header>

      {/* Full Width Content */}
      <div className="flex flex-col gap-12 max-w-4xl mx-auto w-full">
        <section className="flex flex-col gap-4 font-sans">
          <h2 className="text-sm font-black border-none uppercase tracking-[0.25em] text-slate-800">About Me</h2>
          <div className="w-16 h-0.5 bg-slate-900 mb-2" />
          <p className="text-[12px] leading-[1.8] text-slate-600 font-medium">
             {data.summary || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'}
          </p>
        </section>

        <section className="flex flex-col gap-6 font-sans">
          <h2 className="text-sm font-black uppercase tracking-[0.25em] text-slate-800">Work Experience</h2>
          <div className="w-16 h-0.5 bg-slate-900 mb-2" />
          <div className="grid grid-cols-1 gap-10">
            {data.experience.map(exp => (
              <div key={exp.id} className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline mb-1">
                   <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide">{exp.jobTitle}</h3>
                   <span className="text-[10px] font-bold text-slate-400">{exp.startDate} - {exp.endDate}</span>
                </div>
                <div className="text-[11px] font-bold text-slate-400 uppercase italic mb-3 tracking-widest">{exp.company}</div>
                <p className="text-[11px] leading-[1.7] text-slate-600 ml-4 border-l-2 border-slate-50 pl-6">
                  {exp.optimizedDescription || exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6 font-sans">
          <h2 className="text-sm font-black uppercase tracking-[0.25em] text-slate-800">Education</h2>
          <div className="w-16 h-0.5 bg-slate-900 mb-2" />
          <div className="grid grid-cols-1 gap-8">
            {data.education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-1">
                   <div className="flex justify-between items-baseline">
                      <span className="text-[11px] font-black uppercase text-slate-800">{edu.school}</span>
                      <span className="text-[10px] font-bold text-slate-400">{edu.graduationDate}</span>
                   </div>
                   <p className="text-[11px] text-slate-500 italic">{edu.degree}</p>
                </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6 font-sans">
          <h2 className="text-sm font-black uppercase tracking-[0.25em] text-slate-800">Skills</h2>
          <div className="w-16 h-0.5 bg-slate-900 mb-4" />
          <div className="grid grid-cols-3 gap-y-4 gap-x-12">
            {data.skills.map((skill, i) => (
              <div key={i} className="flex items-center gap-3">
                 <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                 <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
