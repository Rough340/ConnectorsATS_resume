'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const DanielTemplate = ({ data }: { data: ResumeData }) => {
  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#444] leading-tight select-none relative overflow-hidden p-12">
      
      {/* 🎭 Organic Background Blobs exactly as Image 2 */}
      <svg className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none select-none z-0" viewBox="0 0 500 500">
         <path 
           d="M350,50 C400,100 480,120 480,220 C480,320 420,400 320,420 C220,440 100,380 80,280 C60,180 150,80 250,60 C300,50 320,40 350,50 Z" 
           fill="#f3f4f6" 
         />
         <path 
           d="M480,200 C500,300 450,400 350,420 C250,440 150,380 120,280 C100,180 150,100 250,80 C350,60 450,100 480,200 Z" 
           fill="#1e3a8a" 
           opacity="0.03"
         />
      </svg>

      <svg className="absolute bottom-0 left-1/2 w-[600px] h-[300px] pointer-events-none select-none z-0 translate-y-20 -translate-x-1/4" viewBox="0 0 600 300">
         <path 
           d="M0,150 C50,100 150,50 300,80 C450,110 550,200 600,250 L600,300 L0,300 Z" 
           fill="#1e3a8a" 
           opacity="0.08"
         />
         <path 
           d="M100,200 C180,150 280,180 400,220 C520,260 580,220 600,200 L600,300 L100,300 Z" 
           fill="#1e3a8a" 
           opacity="0.05"
         />
      </svg>

      {/* SVG Mask Definition (Hidden) */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="organicMask" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0.05 C0.7,0.02 0.9,0.1 0.95,0.3 C1,0.5 0.9,0.7 0.75,0.85 C0.6,1 0.4,1 0.25,0.85 C0.1,0.7 0,0.5 0.05,0.3 C0.1,0.1 0.3,0.08 0.5,0.05 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="grid grid-cols-[1.6fr_1fr] flex-1 relative z-10">
          {/* Main Area (Left) */}
          <main className="flex flex-col gap-12 pr-12 min-h-full">
             <header className="flex flex-col gap-2 mt-8">
                <h1 className="text-6xl font-[900] tracking-[-0.03em] text-[#1e3a8a] leading-tight">
                    {data.personalInfo.fullName || 'Daniel Jones'}
                </h1>
                <p className="text-2xl font-bold text-[#3b82f6] tracking-tight">
                    {data.personalInfo.jobTitle || 'Photographer'}
                </p>
                <p className="text-[11px] leading-[1.8] text-slate-500 font-medium max-w-xl mt-6">
                    {data.summary || 'Strategic and innovative Photographer specializing in architectural synthesis and high-performance digital narratives.'}
                </p>
             </header>

             <section className="flex flex-col gap-6">
                <h2 className="text-[15px] font-black text-slate-800 tracking-tight border-b-2 border-slate-50 pb-2">Employment History</h2>
                <div className="flex flex-col gap-10">
                   {data.experience.map(exp => (
                    <div key={exp.id} className="flex flex-col gap-2 group">
                        <div className="flex flex-col gap-1">
                           <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-wide group-hover:text-[#3b82f6] transition-colors">{exp.jobTitle} at {exp.company}</h3>
                           <p className="text-[10px] font-bold text-slate-400 italic">{exp.startDate} - {exp.endDate}</p>
                        </div>
                        <p className="text-[11px] leading-[1.8] text-slate-500 font-medium pl-2 list-item ml-4">
                           {exp.optimizedDescription || exp.description}
                        </p>
                    </div>
                   ))}
                </div>
             </section>

             <section className="flex flex-col gap-6">
                <h2 className="text-[15px] font-black text-slate-800 tracking-tight border-b-2 border-slate-50 pb-2">Education</h2>
                <div className="flex flex-col gap-6">
                   {data.education.map(edu => (
                    <div key={edu.id} className="flex flex-col gap-1">
                        <p className="text-[12px] font-black text-slate-800 uppercase tracking-wide">{edu.degree} at {edu.school}</p>
                        <p className="text-[10px] font-bold text-slate-400 italic">{edu.graduationDate}</p>
                    </div>
                   ))}
                </div>
             </section>
          </main>

          {/* Sidebar Area (Right) */}
          <aside className="pl-12 flex flex-col gap-12 border-l border-slate-100">
             {/* The organic masked photo in top-right corner bulge */}
             <div className="flex flex-col items-center relative h-64">
                <div className="w-56 h-56 transition-transform duration-700 hover:scale-105">
                    {data.personalInfo.photoUrl ? (
                         <img 
                           src={data.personalInfo.photoUrl} 
                           alt="Profile" 
                           className="w-full h-full object-cover" 
                           style={{ clipPath: 'url(#organicMask)' }}
                         />
                    ) : (
                        <div 
                          className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300 font-black uppercase text-[10px]"
                          style={{ clipPath: 'url(#organicMask)' }}
                        >
                          Photo
                        </div>
                    )}
                </div>
                {/* Accent Blob behind Photo */}
                <div className="absolute top-4 right-4 w-40 h-40 bg-[#3b82f6]/10 rounded-full blur-3xl -z-10" />
             </div>

             <section className="flex flex-col gap-6">
                <h2 className="text-[13px] font-black uppercase tracking-widest text-[#1e3a8a]">Details</h2>
                <div className="flex flex-col gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                   <p className="flex flex-col gap-1"><span className="text-slate-300">Email</span> {data.personalInfo.email || 'hello@email.com'}</p>
                   <p className="flex flex-col gap-1"><span className="text-slate-300">Phone</span> {data.personalInfo.phone || '(607) 898-8493'}</p>
                   <p className="flex flex-col gap-1"><span className="text-slate-300">Location</span> {data.personalInfo.location || 'Miami, FL'}</p>
                </div>
             </section>

             <section className="flex flex-col gap-6">
                <h2 className="text-[13px] font-black uppercase tracking-widest text-[#1e3a8a]">Skills</h2>
                <ul className="flex flex-col gap-4">
                   {data.skills.map((skill, i) => (
                    <li key={i} className="flex flex-col gap-2 border-b border-slate-100 pb-2 group">
                        <span className="text-[10px] font-black uppercase text-slate-700 tracking-widest group-hover:text-[#3b82f6] transition-colors">{skill.name}</span>
                        <div className="h-1 w-full bg-slate-50 rounded-full overflow-hidden">
                           <div className="h-full bg-[#3b82f6] rounded-full transition-all duration-1000" style={{ width: `${(skill.level / 5) * 100}%` }} />
                        </div>
                    </li>
                   ))}
                </ul>
             </section>

             {data.references.length > 0 && (
                <section className="flex flex-col gap-6">
                    <h2 className="text-[13px] font-black uppercase tracking-widest text-[#1e3a8a]">References</h2>
                    <div className="flex flex-col gap-8">
                       {data.references.map(ref => (
                        <div key={ref.id} className="flex flex-col gap-1">
                           <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-wide">{ref.name}</h4>
                           <p className="text-[9px] font-bold text-slate-400 uppercase italic leading-tight">{ref.position} / {ref.company}</p>
                           <p className="text-[9px] text-[#3b82f6] mt-2 font-black">{ref.email}</p>
                        </div>
                       ))}
                    </div>
                </section>
             )}
          </aside>
      </div>

      {/* Decorative Blob in Bottom-Right */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-slate-50 rounded-full blur-[100px] z-0" />
    </div>
  );
};
