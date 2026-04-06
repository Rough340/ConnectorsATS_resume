'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const EthanTemplate = ({ data }: { data: ResumeData }) => {
  return (
    <div className="flex flex-col bg-white min-h-full font-serif text-[#333]">
      {/* Header Block */}
      <header className="p-16 border-b-8 border-slate-900 bg-white">
        <div className="flex flex-col gap-2">
            <h1 className="text-6xl font-black tracking-[-0.05em] text-slate-900 uppercase">
                {data.personalInfo.fullName || 'Ethan Smith'}
            </h1>
            <p className="text-lg font-black text-blue-600 uppercase tracking-widest font-sans italic">
                {data.personalInfo.jobTitle || 'Chief Experience Officer | Specialist'}
            </p>
            <div className="flex items-center gap-6 mt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">
                <div className="flex items-center gap-1.5"><span className="text-blue-500">@</span> {data.personalInfo.email || 'hello@reallygreatsite.com'}</div>
                <div className="flex items-center gap-1.5"><span className="text-blue-500">🔗</span> {data.personalInfo.linkedin || 'LinkedIn'}</div>
                <div className="flex items-center gap-1.5"><span className="text-blue-500">📍</span> {data.personalInfo.location || 'Indianapolis, Indiana'}</div>
                <div className="flex items-center gap-1.5"><span className="text-blue-500">📞</span> {data.personalInfo.phone || '+123-456-7890'}</div>
            </div>
        </div>
      </header>

      {/* Two Column Grid */}
      <div className="grid grid-cols-[1.5fr_1fr] flex-1">
          {/* Main Column */}
          <main className="p-16 border-r border-slate-100 flex flex-col gap-12">
            <section className="flex flex-col gap-4 font-sans">
              <h2 className="text-sm font-black border-none uppercase tracking-[0.25em] text-slate-900">Summary</h2>
              <div className="w-16 h-1 bg-slate-900 mb-2" />
              <p className="text-[12px] leading-[1.8] text-slate-600 font-medium">
                  {data.summary || 'With over 15 years in customer experience management, I excel in creating impactful strategies...'}
              </p>
            </section>

            <section className="flex flex-col gap-8 font-sans">
              <h2 className="text-sm font-black uppercase tracking-[0.25em] text-slate-900">Experience</h2>
              <div className="w-16 h-1 bg-slate-900 mb-2" />
              <div className="flex flex-col gap-12">
                  {data.experience.map(exp => (
                    <div key={exp.id} className="flex flex-col gap-2">
                        <div className="flex justify-between items-baseline mb-1">
                           <h3 className="text-[15px] font-black text-slate-900 uppercase tracking-wide">{exp.jobTitle}</h3>
                        </div>
                        <div className="flex items-center gap-4 text-[11px] font-bold text-blue-600 uppercase italic mb-2 tracking-widest">
                           <p>{exp.company}</p>
                           <span className="text-slate-200">|</span>
                           <p className="text-slate-400">{exp.startDate} - {exp.endDate}</p>
                        </div>
                        <p className="text-[11px] leading-[1.8] text-slate-500 font-medium ml-4 border-l-2 border-slate-50 pl-6 border-dashed">
                          {exp.optimizedDescription || exp.description}
                        </p>
                    </div>
                  ))}
              </div>
            </section>

            <section className="flex flex-col gap-6 font-sans">
              <h2 className="text-sm font-black uppercase tracking-[0.25em] text-slate-900">Education</h2>
              <div className="w-16 h-1 bg-slate-900 mb-2" />
              {data.education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-1 italic">
                    <p className="text-sm font-black uppercase text-slate-800 tracking-wide">{edu.degree}</p>
                    <p className="text-[11px] font-bold text-blue-600 uppercase tracking-widest">{edu.school}</p>
                    <p className="text-[10px] font-bold text-slate-400 mt-1">{edu.graduationDate}</p>
                </div>
              ))}
            </section>
          </main>

          {/* Sidebar Column */}
          <aside className="p-16 flex flex-col gap-12 bg-slate-50/20">
             <section className="flex flex-col gap-4 font-sans">
                <h2 className="text-sm font-black uppercase tracking-[0.25em] text-slate-900">Key Achievements</h2>
                <div className="w-16 h-1 bg-slate-900 mb-2" />
                <div className="flex flex-col gap-6">
                   <div className="flex flex-col gap-2">
                      <p className="text-[11px] font-black uppercase text-slate-800 tracking-wide">Revamped Feedback System</p>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Introduced an innovative feedback system at TechForward... resulting in a 50% increase in response rates.</p>
                   </div>
                   <div className="flex flex-col gap-2">
                      <p className="text-[11px] font-black uppercase text-slate-800 tracking-wide">Increased Retention</p>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Successfully designed a customer loyalty program... improving overall profitability by 20%.</p>
                   </div>
                </div>
             </section>

             <section className="flex flex-col gap-4 font-sans">
                <h2 className="text-sm font-black uppercase tracking-[0.25em] text-slate-900">Skills</h2>
                <div className="w-16 h-1 bg-slate-900 mb-4" />
                 <div className="grid grid-cols-1 gap-2">
                   {data.skills.map((skill, i) => (
                     <div key={i} className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-600">
                           <span>{skill.name}</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                           <div className="h-full bg-blue-600 rounded-full" style={{ width: `${(skill.level / 5) * 100}%` }} />
                        </div>
                     </div>
                   ))}
                 </div>
             </section>

             <section className="flex flex-col gap-4 font-sans">
                <h2 className="text-sm font-black uppercase tracking-[0.25em] text-slate-900">Languages</h2>
                <div className="w-16 h-1 bg-slate-900 mb-4" />
                <div className="flex flex-col gap-4">
                   <div className="flex items-center justify-between">
                      <p className="text-[11px] font-black uppercase text-slate-800 tracking-wide">English</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase italic tracking-widest">Native</p>
                   </div>
                </div>
             </section>
          </aside>
      </div>
    </div>
  );
};
