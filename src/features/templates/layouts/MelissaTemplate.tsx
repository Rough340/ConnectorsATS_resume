'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const MelissaTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSidebarSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-6" data-section-id={id}>
        <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 border-b border-slate-400 pb-3">{title}</h2>
        {content}
      </section>
    );
  };

  const renderMainSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-8" data-section-id={id}>
        <h2 className="text-[13px] font-black uppercase tracking-[0.25em] text-[#5c1e1e] border-b border-slate-400 pb-3">{title}</h2>
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#444] leading-tight rounded-[2.5rem] overflow-hidden relative">
      
      {/* Layered Band Header */}
      <div className="w-full h-44 relative z-10 flex flex-col items-end shrink-0">
          <div 
             className="absolute top-0 right-0 w-full h-16 bg-[#a88e8e] origin-top-right scale-x-110" 
             style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 70%)' }} 
          />
          <div 
             className="absolute top-8 right-0 w-[85%] h-24 bg-[#5c1e1e] origin-top-right shadow-lg" 
             style={{ clipPath: 'polygon(0% 15%, 100% 0%, 100% 100%, 5% 100%)' }} 
          />
          
          <div className="relative z-20 pt-16 pr-16 flex flex-col items-end gap-1 text-right">
             <h1 className="text-4xl font-black tracking-[-0.02em] text-white uppercase leading-none drop-shadow-sm">
                {data.personalInfo.fullName || 'OLIVIA Wilson'}
             </h1>
              <div className="flex flex-col items-end gap-1">
                <p className="text-[13px] font-bold text-white/80 uppercase tracking-[0.3em] mt-1 pr-1 font-sans leading-none">
                   {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
                </p>
                {data.personalInfo.affiliation && (
                  <p className="text-[13px] font-bold text-white/80 uppercase tracking-[0.3em] pr-1 font-sans leading-none opacity-80">
                     {data.personalInfo.affiliation}
                  </p>
                )}
              </div>
          </div>
      </div>

      {/* Photo Section */}
      <div className="absolute top-10 left-10 z-30">
          <div className="w-40 h-40 rounded-full border-[6px] border-white shadow-xl overflow-hidden bg-white p-1">
             <div className="w-full h-full rounded-full overflow-hidden bg-slate-300">
                {data.personalInfo.photoUrl ? (
                    <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 font-black uppercase text-[10px]">Photo</div>
                )}
             </div>
          </div>
      </div>

      <div className="flex flex-1 relative min-h-[900px] -mt-4">
          {/* Sidebar */}
          <aside className="w-72 bg-white p-10 pt-20 flex flex-col gap-12 shrink-0">
             {renderSidebarSection('contact', 'Contact', (
               <div className="flex flex-col gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest break-all">
                  <p className="flex items-center gap-4"><span className="text-[#5c1e1e] opacity-80">📞</span> {data.personalInfo.countryCode} {data.personalInfo.phone}</p>
                  <p className="flex items-center gap-4"><span className="text-[#5c1e1e] opacity-80 text-xs">✉️</span> {data.personalInfo.email}</p>
                  <p className="flex items-center gap-4"><span className="text-[#5c1e1e] opacity-80 text-xs">📍</span> {data.personalInfo.location}</p>
               </div>
             ))}

             {renderSidebarSection('skills', 'Key Skills', (
               <ul className="flex flex-col gap-3">
                  {data.skills.map((skill, i) => (
                   <li key={i} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-500">
                     <div className="w-1.5 h-1.5 bg-[#5c1e1e] rounded-full opacity-60 shadow-sm" />
                     {skill.name}
                   </li>
                  ))}
               </ul>
             ))}

             {renderSidebarSection('tech_proficiency', 'Tech Stack', (
               <div className="flex flex-wrap gap-2 pt-2">
                  {data.techProficiency.map((tech, i) => <span key={i} className="px-2 py-1 bg-slate-300 border border-slate-400 rounded text-[9px] font-bold text-slate-500 uppercase">{tech}</span>)}
               </div>
             ))}

             {renderSidebarSection('languages', 'Languages', (
               <div className="flex flex-col gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  {data.languages.map((lang, i) => <p key={i}>{lang}</p>)}
               </div>
             ))}

             {renderSidebarSection('interests', 'Passions', (
               <div className="flex flex-col gap-2 text-[10px] font-bold text-slate-400 italic lowercase">
                  {data.interests.map((int, i) => <p key={i}>- {int}</p>)}
               </div>
             ))}

             {renderSidebarSection('portfolio', 'Profiles', (
               <div className="flex flex-col gap-3">
                  {data.portfolio.map((p, i) => (
                    <div key={i} className="flex flex-col gap-0.5">
                       <p className="text-[10px] font-black text-slate-800 uppercase leading-none">{p.name}</p>
                       <p className="text-[9px] text-[#a88e8e] break-all">{p.url}</p>
                    </div>
                  ))}
               </div>
             ))}

             {renderSidebarSection('affiliations', 'Memberships', (
               <ul className="flex flex-col gap-1">
                 {data.affiliations.map((aff, i) => <li key={i} className="text-[9px] font-bold text-slate-400 uppercase italic">- {aff}</li>)}
               </ul>
             ))}
          </aside>

          {/* Main Content */}
          <main className="flex-1 bg-[#f9f7f6] p-16 pt-20 flex flex-col gap-14 overflow-hidden">
             {renderMainSection('summary', 'About Me', (
               <p className="text-[11px] leading-[2] text-slate-600 font-medium whitespace-pre-wrap">{data.summary}</p>
             ))}

             {renderMainSection('experience', 'Experience', (
               <div className="flex flex-col gap-12 group">
                  {data.experience.map(exp => (
                    <div key={exp.id} className="flex flex-col gap-3">
                        <div className="flex justify-between items-baseline mb-1">
                           <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{exp.jobTitle}</h3>
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</p>
                        </div>
                        <div className="flex flex-col gap-2 pl-6 border-l border-slate-400 ml-1">
                           {exp.description.map((point, i) => (
                              <p key={i} className="text-[11px] leading-[1.8] text-slate-500 font-medium">• {point}</p>
                           ))}
                        </div>
                    </div>
                  ))}
               </div>
             ))}

             {renderMainSection('internships', 'Internships', (
               <div className="flex flex-col gap-8">
                  {data.internships.map(intern => (
                    <div key={intern.id} className="flex flex-col gap-2">
                        <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{intern.role} / {intern.company}</h3>
                        <p className="text-[11px] leading-[1.8] text-slate-500 font-medium italic mb-2 tracking-tight">"{intern.description}"</p>
                    </div>
                  ))}
               </div>
             ))}

             {renderMainSection('projects', 'Key Projects', (
               <div className="flex flex-col gap-8">
                  {data.projects.map(proj => (
                    <div key={proj.id} className="flex flex-col gap-2">
                        <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-tight">{proj.name}</h3>
                        {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.8] text-slate-500 font-medium">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.8] text-slate-500 font-medium">{proj.description}</p>
                      )}
                    </div>
                  ))}
               </div>
             ))}

             {renderMainSection('education', 'Academic Flow', (
                <div className="flex flex-col gap-8">
                  {data.education.map(edu => (
                    <div key={edu.id} className="flex flex-col gap-1">
                        <p className="text-[11px] font-black text-slate-800 uppercase tracking-widest leading-none">{edu.degree}</p>
                        <p className="text-[10px] font-bold text-slate-400 italic mb-2 uppercase">{edu.school} | {edu.graduationDate}</p>
                    </div>
                  ))}
                </div>
             ))}

             <div className="grid grid-cols-2 gap-x-12 gap-y-12 pb-12">
                {renderMainSection('achievements', 'Honors', (
                  <ul className="flex flex-col gap-3">
                    {data.achievements.map((ach, i) => <li key={i} className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-4"><div className="w-1.5 h-1.5 bg-[#5c1e1e] rounded-full opacity-30" /> {ach}</li>)}
                  </ul>
                ))}
                {renderMainSection('leadership', 'Leadership', (
                  <ul className="flex flex-col gap-3">
                    {data.leadership.map((lead, i) => <li key={i} className="text-[10px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed">• {lead}</li>)}
                  </ul>
                ))}
                {renderMainSection('publications', 'Research', (
                   <ul className="flex flex-col gap-3">
                    {data.publications.map((pub, i) => <li key={i} className="text-[10px] text-slate-500 italic uppercase leading-relaxed">• {pub}</li>)}
                   </ul>
                ))}
                {renderMainSection('volunteering', 'Cause', (
                   <ul className="flex flex-col gap-3">
                    {data.volunteering.map((vol, i) => <li key={i} className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2 italic">• {vol}</li>)}
                   </ul>
                ))}
                {renderMainSection('certifications', 'Certification', (
                   <ul className="flex flex-col gap-3">
                    {data.certifications.map((cert, i) => <li key={i} className="text-[10px] font-bold text-slate-600 uppercase flex items-center gap-4"><div className="w-4 h-4 rounded border border-slate-400 flex items-center justify-center text-[8px] text-[#5c1e1e] bg-white">✓</div> {cert}</li>)}
                   </ul>
                ))}
                {renderMainSection('references', 'Testimony', (
                   <div className="flex flex-col gap-8">
                     {data.references.map(ref => (
                      <div key={ref.id} className="flex flex-col gap-0.5">
                         <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest leading-none">{ref.name}</h4>
                         <p className="text-[10px] font-bold text-slate-400 italic mb-1 uppercase">{ref.position} / {ref.company}</p>
                      </div>
                     ))}
                   </div>
                ))}
             </div>
          </main>
      </div>
    </div>
  );
};
