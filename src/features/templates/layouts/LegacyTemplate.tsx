'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const LegacyTemplate = ({ data }: { data: ResumeData }) => {
  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#111] p-10 leading-tight flex-1">
      {/* Precision Header with Wavy Pattern Right-Aligned */}
      <header className="flex flex-col gap-1 mb-8 relative pb-4">
        {/* Wavy Background Graphic (Top Right) */}
        <div className="absolute top-0 right-0 w-48 h-48 opacity-10 pointer-events-none translate-x-20 -translate-y-20 overflow-hidden">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full scale-150 rotate-12">
                <path fill="#474747" d="M40,-60C50,-50,60,-40,60,-30C60,-20,50,-10,40,0C30,10,20,20,10,30C0,40,-10,50,-20,50C-30,50,-40,40,-50,30C-60,20,-70,10,-70,0C-70,-10,-60,-20,-50,-30C-40,-40,-30,-50,-20,-60C-10,-70,0,-80,10,-80C20,-80,30,-70,40,-60Z" transform="translate(100 100)" />
            </svg>
        </div>
        
        <h1 className="text-4xl font-[900] tracking-[-0.02em] text-slate-900 uppercase">
          {data.personalInfo.fullName || 'ETHAN SMITH'}
        </h1>
        <p className="text-[12px] font-extrabold text-blue-500 uppercase tracking-tight mt-1">
          {data.personalInfo.jobTitle || 'CHIEF EXPERIENCE OFFICER | CUSTOMER-CENTRIC STRATEGIES | DIGITAL TRANSFORMATION'}
        </p>
        
        <div className="flex flex-wrap items-center gap-x-5 mt-4 text-[10px] font-bold text-slate-500">
           <div className="flex items-center gap-1.5"><span className="text-blue-500 text-sm">@</span> {data.personalInfo.email || 'e.smith@enhancv.com'}</div>
           <div className="flex items-center gap-1.5"><span className="text-blue-500 text-sm">🔗</span> LinkedIn</div>
           <div className="flex items-center gap-1.5"><span className="text-blue-500 text-sm font-serif">📍</span> {data.personalInfo.location || 'Indianapolis, Indiana'}</div>
        </div>
      </header>

      <div className="grid grid-cols-[1.5fr_1fr] gap-10">
        {/* Main Content Area */}
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-2.5">
            <h2 className="text-[11px] font-[900] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-0.5">Summary</h2>
            <p className="text-[10px] leading-[1.6] text-slate-700 font-medium">
                {data.summary || 'With over 15 years in customer experience management, I excel in creating impactful strategies that enhance journeys. Proven record includes achieving a 30% increase in customer satisfaction through innovative initiatives, all backed by strong analytical skills and leadership in dynamic environments.'}
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-[11px] font-[900] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-0.5">Experience</h2>
            <div className="flex flex-col gap-6">
              {data.experience.map((exp, idx) => (
                <div key={exp.id} className="flex flex-col gap-0.5">
                  <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{exp.jobTitle}</h3>
                  <div className="text-[10px] font-black text-blue-500 uppercase tracking-tight">
                    {exp.company}
                  </div>
                  <div className="flex items-center gap-3 text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5 mb-1.5">
                    <span className="flex items-center gap-1">📅 {exp.startDate} - {exp.endDate}</span>
                    <span className="flex items-center gap-1">📍 {exp.location || 'Indianapolis, IN'}</span>
                  </div>
                  <ul className="flex flex-col gap-1.5 list-none">
                    {(exp.optimizedDescription || exp.description).split('\n').filter(l => l.trim()).map((line, i) => (
                      <li key={i} className="text-[10px] leading-[1.5] text-slate-600 flex gap-2.5 relative pl-3.5 italic font-medium">
                        <span className="absolute left-0 top-1.5 w-1 h-1 rounded-full bg-slate-300 shrink-0" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  {idx < data.experience.length - 1 && (
                    <div className="w-full border-b border-dotted border-slate-200 mt-6" />
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-[11px] font-[900] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-0.5">Languages</h2>
            <div className="grid grid-cols-2 gap-8 mt-1">
               <div className="flex flex-col gap-1.5">
                 <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-700 pr-4">
                    <span>English</span>
                    <span className="text-slate-300 italic font-bold">Native</span>
                 </div>
                 <div className="grid grid-cols-5 gap-1 w-24">
                    {[1,2,3,4,5].map(i => <div key={i} className="h-3.5 bg-blue-500 rounded-[2px]" />)}
                 </div>
               </div>
               <div className="flex flex-col gap-1.5">
                 <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-700 pr-4">
                    <span>Spanish</span>
                    <span className="text-slate-300 italic font-bold">Advanced</span>
                 </div>
                 <div className="grid grid-cols-5 gap-1 w-24">
                    {[1,2,3,4].map(i => <div key={i} className="h-3.5 bg-blue-500 rounded-[2px]" />)}
                    <div className="h-3.5 bg-slate-100 rounded-[2px]" />
                 </div>
               </div>
            </div>
          </section>
        </div>

        {/* Right Column / Sidebar */}
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h2 className="text-[11px] font-[900] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-0.5">Key Achievements</h2>
            <div className="flex flex-col gap-5 mt-1">
               <div className="flex flex-col gap-1">
                  <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-tight">Revamped Customer Feedback System</h4>
                  <p className="text-[9px] text-slate-500 leading-relaxed italic border-l border-slate-100 pl-3">Introduced an innovative feedback system at TechForward Solutions that enhanced response rates by 50% leads to actionable insights...</p>
               </div>
               <div className="border-b border-dotted border-slate-100" />
               <div className="flex flex-col gap-1">
                  <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-tight">Increased Customer Retention</h4>
                  <p className="text-[9px] text-slate-500 leading-relaxed italic border-l border-slate-100 pl-3">Successfully designed a customer loyalty program at VisionaryTech Innovations that increased retention by 20%...</p>
               </div>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-[11px] font-[900] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-0.5">Skills</h2>
            <div className="flex flex-wrap gap-x-2 gap-y-1.5 pt-1">
               {data.skills.map(s => (
                <span key={s.name} className="px-1.5 py-0.5 text-[8.5px] font-bold text-slate-600 border-b border-slate-100 tracking-tight">
                  {s.name}
                </span>
               ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-[11px] font-[900] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-0.5">Education</h2>
            <div className="flex flex-col gap-4 mt-1">
               {data.education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-0.5">
                   <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-tight">{edu.degree}</h4>
                   <p className="text-[9px] font-black text-blue-500 uppercase">{edu.school}</p>
                   <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                      📅 {edu.graduationDate} <span className="text-slate-100 italic">|</span> 📍 {edu.location || 'Chicago, IL'}
                   </p>
                </div>
               ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-[11px] font-[900] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-0.5">Interests</h2>
            <div className="flex flex-col gap-3 mt-1">
                <div className="flex flex-col gap-1">
                  <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-tight">Enhancing Customer Journeys</h4>
                  <p className="text-[8.5px] text-slate-400 font-semibold leading-relaxed">I have a deep passion for transforming customer journeys through technology and strategic insight focusing on improving user experience.</p>
               </div>
            </div>
          </section>
        </div>
      </div>

      <footer className="mt-auto pt-8 flex justify-between items-center text-[7.5px] font-black text-slate-300 uppercase tracking-[0.3em]">
         {/* Clean Footer */}
      </footer>
    </div>
  );
};
