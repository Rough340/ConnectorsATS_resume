'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { Phone, Mail, Globe, MapPin, Camera, Coffee, Book, Plane } from 'lucide-react';

export const JohnTemplate = ({ data }: { data: ResumeData }) => {
  const firstName = data.personalInfo.fullName ? data.personalInfo.fullName.split(' ')[0] : 'JOHN';
  const lastName = data.personalInfo.fullName ? data.personalInfo.fullName.split(' ').slice(1).join(' ') : 'GORDGE';

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#444] leading-tight select-none">
      {/* Dynamic SVG ClipPath Definition (Hidden) */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="sideWave" clipPathUnits="objectBoundingBox">
            <path d="M1,0 L1,1 L0.1,1 C0.1,1 0,0.9 0,0.7 C0,0.5 0.2,0.4 0.2,0.25 C0.2,0.1 0.1,0 0.1,0 L1,0 Z" />
          </clipPath>
          <clipPath id="greenWave" clipPathUnits="objectBoundingBox">
            <path d="M1,0 L1,1 L0,1 C0,1 0.1,0.9 0.1,0.7 C0.1,0.5 -0.1,0.4 -0.1,0.25 C-0.1,0.1 0,0 0,0 L1,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Header exactly as Image 2 */}
      <header className="px-12 pt-12 pb-6 flex flex-col gap-1 relative border-b border-slate-50">
         <div className="flex items-baseline gap-4">
            <h1 className="text-6xl font-[900] tracking-[-0.03em] text-slate-800 uppercase leading-none">
                {firstName}
            </h1>
            <h1 className="text-6xl font-[300] italic tracking-[0.05em] uppercase leading-none text-[#84cc16]" 
                style={{ WebkitTextStroke: '1.5px #84cc16', color: 'transparent' }}>
                {lastName}
            </h1>
         </div>
         <div className="flex items-center gap-4 mt-1">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em]">
                {data.personalInfo.jobTitle || 'Web Designer & Developer'}
            </p>
            <div className="h-[1px] flex-1 bg-slate-100 max-w-[300px]" />
         </div>
      </header>

      <div className="flex flex-1 relative">
          {/* Main Column */}
          <main className="flex-[1.6] p-12 pr-24 flex flex-col gap-12 bg-white">
              {/* Experience Section */}
              <section className="flex flex-col gap-6">
                 <div className="flex items-center gap-3">
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] bg-[#84cc16]/5 px-3 py-1 rounded">Work Experience</span>
                 </div>
                 <div className="flex flex-col gap-8">
                    {data.experience.map((exp, i) => (
                      <div key={exp.id} className="flex flex-col gap-3">
                         <div className="flex flex-col gap-1">
                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</span>
                            <div className="flex">
                               <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${i === 0 ? 'bg-[#84cc16] border-[#84cc16] text-white shadow-md' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                                  {exp.jobTitle}
                               </div>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 mt-0.5 ml-2 italic">{exp.company}</span>
                         </div>
                         <p className="text-[11px] leading-[1.6] text-slate-500 font-medium pl-2">
                            {exp.optimizedDescription || exp.description}
                         </p>
                      </div>
                    ))}
                 </div>
              </section>

              {/* Education Section */}
              <section className="flex flex-col gap-6">
                 <div className="flex items-center gap-3">
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] bg-[#84cc16]/5 px-3 py-1 rounded">My Education</span>
                 </div>
                 <div className="flex flex-col gap-0 relative pl-4 border-l border-slate-100 ml-2">
                    {data.education.map(edu => (
                      <div key={edu.id} className="flex flex-col gap-1.5 relative mb-6">
                         <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#84cc16] border-2 border-white ring-2 ring-slate-50" />
                         <div className="flex justify-between items-baseline">
                            <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{edu.degree}</h3>
                            <span className="text-[9px] font-black text-slate-300 uppercase italic">{edu.graduationDate}</span>
                         </div>
                         <p className="text-[10px] font-bold text-slate-400 uppercase italic">{edu.school}</p>
                         <p className="text-[10px] leading-[1.6] text-slate-500 mt-1">
                            Concentrated on digital frameworks and human-computer synthesis.
                         </p>
                      </div>
                    ))}
                 </div>
              </section>

              {/* Hobbies Section */}
              <section className="flex flex-col gap-6">
                 <div className="flex items-center gap-3">
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] bg-[#84cc16]/5 px-3 py-1 rounded">Hobbies & Interests</span>
                 </div>
                 <div className="flex items-center gap-8 pl-4">
                    <MiniCircle label="Watching"><Camera className="w-4 h-4" /></MiniCircle>
                    <MiniCircle label="Tea"><Coffee className="w-4 h-4" /></MiniCircle>
                    <MiniCircle label="Reading"><Book className="w-4 h-4" /></MiniCircle>
                    <MiniCircle label="Traveling"><Plane className="w-4 h-4" /></MiniCircle>
                 </div>
              </section>
          </main>

          {/* Organic Curved Sidebar */}
          <aside className="relative w-[340px] bg-[#1c222d] text-white overflow-visible">
              {/* The Green Curved Border Layer */}
              <div 
                 className="absolute inset-0 bg-[#84cc16] -left-4 z-0" 
                 style={{ clipPath: 'url(#greenWave)' }} 
              />
              {/* The Main Dark Curved Layer */}
              <div 
                 className="absolute inset-0 bg-[#1c222d] z-10" 
                 style={{ clipPath: 'url(#sideWave)' }} 
              />

              <div className="relative z-20 flex flex-col p-12 pt-16 gap-12">
                  {/* Photo centered in bulge */}
                  <div className="flex flex-col items-center -ml-16 mb-4">
                    <div className="w-48 h-48 rounded-full border-[8px] border-[#84cc16] p-1 shadow-2xl bg-[#1c222d]">
                        <div className="w-full h-full rounded-full overflow-hidden bg-slate-800">
                            {data.personalInfo.photoUrl ? (
                                <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover shrink-0" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-500 font-black uppercase text-[10px]">Photo</div>
                            )}
                        </div>
                    </div>
                  </div>

                  <section className="flex flex-col gap-4">
                     <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] border-b border-white/5 pb-2">About Me</h2>
                     <p className="text-[11px] leading-[1.8] text-slate-400 font-medium">
                        {data.summary || 'Expert digital strategist focusing on the intersection of human psychology and clinical interface architecture.'}
                     </p>
                  </section>

                  <section className="flex flex-col gap-6">
                     <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] border-b border-white/5 pb-2">Contact Us</h2>
                     <div className="flex flex-col gap-5">
                        <ContactItem label="Call Me" value={data.personalInfo.phone || '0123 456 789'}>
                            <Phone className="w-3.5 h-3.5 text-[#84cc16]" />
                        </ContactItem>
                        <ContactItem label="Email" value={data.personalInfo.email || 'hello@email.com'}>
                            <Mail className="w-3.5 h-3.5 text-[#84cc16]" />
                        </ContactItem>
                        <ContactItem label="Website" value={data.personalInfo.linkedin || 'linkedin.com/user'}>
                            <Globe className="w-3.5 h-3.5 text-[#84cc16]" />
                        </ContactItem>
                        <ContactItem label="Address" value={data.personalInfo.location || 'Downtown Center'}>
                            <MapPin className="w-3.5 h-3.5 text-[#84cc16]" />
                        </ContactItem>
                     </div>
                  </section>

                  <section className="flex flex-col gap-4">
                     <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] border-b border-white/5 pb-2">Personal Skills</h2>
                     <div className="flex flex-col gap-3">
                        {data.skills.map((skill, i) => (
                           <div key={i} className="flex items-center justify-between group">
                              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider font-sans">{skill.name}</span>
                              <div className="flex gap-1.5">
                                 {[1,2,3,4,5].map(d => (
                                    <div key={d} className={`w-2 h-2 rounded-full ${skill.level >= d ? 'bg-[#84cc16]' : 'bg-slate-700 opacity-30'}`} />
                                 ))}
                              </div>
                           </div>
                        ))}
                     </div>
                  </section>
              </div>
          </aside>
      </div>
    </div>
  );
};

function MiniCircle({ children, label }: { children: React.ReactNode, label: string }) {
    return (
        <div className="flex flex-col items-center gap-1.5">
           <div className="w-11 h-11 rounded-full border border-slate-100 flex items-center justify-center text-[#84cc16] shadow-sm bg-white">
              {children}
           </div>
           <span className="text-[8px] font-black uppercase tracking-widest text-slate-300">{label}</span>
        </div>
    );
}

function ContactItem({ children, label, value }: { children: React.ReactNode, label: string, value: string }) {
    return (
        <div className="flex gap-3.5 items-start">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                {children}
            </div>
            <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-black text-[#84cc16] uppercase tracking-wider">{label}</span>
                <span className="text-[10px] font-medium text-slate-400 leading-tight break-all">{value}</span>
            </div>
        </div>
    );
}
