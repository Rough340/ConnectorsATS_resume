'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const MarianaTemplate = ({ data }: { data: ResumeData }) => {
  return (
    <div className="flex bg-white min-h-full font-serif text-[#333] flex-1">
      {/* Dark Sidebar */}
      <aside className="w-80 bg-[#1e293b] text-white p-12 flex flex-col gap-12 self-stretch">
        <div className="flex flex-col items-center gap-6">
            <div className="w-40 h-40 rounded-full border-4 border-white/20 overflow-hidden bg-slate-700 flex items-center justify-center">
              {data.personalInfo.photoUrl ? (
                <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl font-black text-white opacity-20 uppercase tracking-tighter">Photo</span>
              )}
            </div>
            <div className="w-16 h-1 bg-white/20 rounded-full" />
        </div>

        <section className="flex flex-col gap-6">
            <h2 className="text-sm font-black uppercase tracking-[0.2em] border-b border-white/10 pb-4">Contact</h2>
            <div className="flex flex-col gap-4 text-[11px] font-sans leading-relaxed text-slate-300">
               <div>
                 <p className="font-bold text-white uppercase tracking-widest mb-1">Phone</p>
                 <p>{data.personalInfo.phone || '123-456-7890'}</p>
               </div>
               <div>
                 <p className="font-bold text-white uppercase tracking-widest mb-1">Email</p>
                 <p className="break-all">{data.personalInfo.email || 'hello@email.com'}</p>
               </div>
               <div>
                 <p className="font-bold text-white uppercase tracking-widest mb-1">Address</p>
                 <p>{data.personalInfo.location || 'City, Country'}</p>
               </div>
            </div>
        </section>

        <section className="flex flex-col gap-6 font-sans">
            <h2 className="text-sm font-black uppercase tracking-[0.2em] border-b border-white/10 pb-4">Education</h2>
            <div className="flex flex-col gap-8">
               {data.education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-2">
                   <p className="text-[10px] font-bold text-slate-400">{edu.graduationDate}</p>
                   <p className="text-[11px] font-black uppercase text-white tracking-wide">{edu.degree}</p>
                   <p className="text-[11px] text-slate-400 italic">{edu.school}</p>
                </div>
               ))}
            </div>
        </section>

        <section className="flex flex-col gap-6 font-sans">
            <h2 className="text-sm font-black uppercase tracking-[0.2em] border-b border-white/10 pb-4">Expertise</h2>
            <ul className="flex flex-col gap-2 text-[11px] text-slate-300 list-disc ml-4">
               {data.skills.map((skill, i) => <li key={i}>{skill.name}</li>)}
            </ul>
        </section>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-16 flex flex-col gap-12 bg-white">
        <header className="flex flex-col gap-2 border-b border-slate-100 pb-10">
          <h1 className="text-6xl font-black tracking-tight text-slate-900 uppercase">
             {data.personalInfo.fullName || 'Mariana Anderson'}
          </h1>
          <p className="text-xl font-bold text-slate-400 uppercase tracking-[0.3em] font-sans">
             {data.personalInfo.jobTitle || 'Marketing Manager'}
          </p>
          <p className="mt-8 text-[12px] leading-[1.8] text-slate-600 font-sans max-w-2xl font-medium">
             {data.summary || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'}
          </p>
        </header>

        <section className="flex flex-col gap-8 font-sans">
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Experience</h2>
            <div className="flex flex-col gap-12">
               {data.experience.map(exp => (
                <div key={exp.id} className="flex flex-col gap-2 relative pl-8 border-l border-slate-100">
                    <div className="absolute top-2 -left-1.5 w-3 h-3 rounded-full border-2 border-slate-200 bg-white" />
                    <div className="flex justify-between items-baseline mb-2">
                       <span className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-[11px] font-bold text-slate-400 uppercase italic tracking-widest">{exp.company}</p>
                      <h3 className="text-lg font-black text-slate-800 uppercase tracking-wide">{exp.jobTitle}</h3>
                    </div>
                    <p className="text-[11px] leading-[1.8] text-slate-500 font-medium mt-3 ml-2">
                      {exp.optimizedDescription || exp.description}
                    </p>
                </div>
               ))}
            </div>
        </section>

        {data.references.length > 0 && (
          <section className="flex flex-col gap-8 font-sans mt-8">
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Reference</h2>
            <div className="grid grid-cols-2 gap-10">
               {data.references.map(ref => (
                <div key={ref.id} className="flex flex-col gap-1">
                   <h4 className="text-sm font-black text-slate-800 uppercase tracking-wide">{ref.name}</h4>
                   <p className="text-[10px] font-bold text-slate-400 uppercase italic">{ref.position} / {ref.company}</p>
                   <div className="flex flex-col gap-0.5 mt-2 text-[10px] text-slate-500">
                      <p>Phone: {ref.phone}</p>
                      <p>Email: {ref.email}</p>
                   </div>
                </div>
               ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
