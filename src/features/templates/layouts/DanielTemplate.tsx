'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';

export const DanielTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-6" data-section-id={id}>
        <div className="flex items-center gap-4">
           <div className="w-1.5 h-6 bg-amber-400 rounded-full" />
           <h2 className="text-xl font-black uppercase tracking-tight text-slate-800">{title}</h2>
        </div>
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-slate-700 p-16 rounded-[2.5rem] overflow-hidden relative">
      {/* 🧬 Organic Background Blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-100 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/4 -z-0" />\r
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-100 rounded-full blur-3xl opacity-60 translate-y-1/2 -translate-x-1/4 -z-0" />

      {/* Header - (CONTACT INFORMATION - M) */}
      <header className="flex flex-col gap-6 relative z-10 mb-16">
        <div className="flex justify-between items-start">
           <div className="flex flex-col gap-2">
              <h1 className="text-6xl font-black tracking-tighter text-slate-900 uppercase italic">
                 {data.personalInfo.fullName || 'OLIVIA Wilson'}
              </h1>
              <div className="h-2 w-32 bg-amber-400 rounded-full mt-2" />
              <p className="text-xl font-bold text-slate-400 uppercase tracking-widest mt-4 leading-none">
                 {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
              </p>
              {data.personalInfo.affiliation && (
                <p className="text-xl font-bold text-slate-400 uppercase tracking-widest mt-2 opacity-80 leading-none">
                   {data.personalInfo.affiliation}
                </p>
              )}
           </div>
           
           <div className="flex flex-col gap-3 text-right text-[11px] font-black uppercase tracking-widest text-slate-400">
              <p className="flex items-center justify-end gap-3"><span className="text-amber-400">●</span> {data.personalInfo.email}</p>
              <p className="flex items-center justify-end gap-3"><span className="text-sky-400">●</span> {data.personalInfo.countryCode} {data.personalInfo.phone}</p>
              <p className="flex items-center justify-end gap-3"><span className="text-slate-400">●</span> {data.personalInfo.location}</p>
           </div>
        </div>

        {isSelected('summary') && (
           <div className="mt-12 bg-slate-900 text-white p-10 rounded-[2rem] shadow-xl relative overflow-hidden group" data-section-id="summary">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <p className="text-[13px] leading-[2] font-medium text-slate-300 relative z-10 italic">
                 "{data.summary}"
              </p>
           </div>
        )}
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-[1.5fr_1fr] gap-16 relative z-10 flex-1">
        
        {/* Left Column */}
        <div className="flex flex-col gap-14">
            {renderSection('experience', 'Professional Experience', (
              <div className="flex flex-col gap-14">
                {data.experience.map(exp => (
                  <div key={exp.id} className="flex flex-col gap-4 relative">
                     <div className="flex justify-between items-baseline mb-1">
                        <h3 className="text-2xl font-black text-slate-800 tracking-tight leading-none uppercase">{exp.jobTitle}</h3>
                        <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</span>
                     </div>
                     <p className="text-sm font-black text-slate-600 uppercase tracking-wider">{exp.company}</p>
                      <div className="flex flex-col gap-2 border-l-2 border-slate-400 pl-6 ml-2">
                        {exp.description.map((point, i) => (
                           <p key={i} className="text-[12px] leading-[1.8] text-slate-500 font-medium whitespace-pre-wrap">• {point}</p>
                        ))}
                      </div>
                  </div>
                ))}
              </div>
            ))}

            {renderSection('projects', 'Key Initiatives', (
              <div className="flex flex-col gap-10">
                {data.projects.map(proj => (
                  <div key={proj.id} className="flex flex-col gap-2">
                      <h3 className="text-lg font-black text-slate-800 uppercase italic tracking-tight leading-none">{proj.name}</h3>
                      {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[12px] leading-[1.8] text-slate-500">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[12px] leading-[1.8] text-slate-500">{proj.description}</p>
                      )}
                  </div>
                ))}
              </div>
            ))}

            {renderSection('internships', 'Internships', (
              <div className="flex flex-col gap-10">
                {data.internships.map(intern => (
                  <div key={intern.id} className="flex flex-col gap-3">
                      <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter leading-none">{intern.role} / {intern.company}</h3>
                      <p className="text-[9px] font-black text-amber-500 uppercase tracking-widest italic">{intern.startDate} - {intern.endDate}</p>
                      <p className="text-[12px] leading-[1.8] text-slate-500 italic border-l-4 border-amber-200 pl-6">{intern.description}</p>
                  </div>
                ))}
              </div>
            ))}
        </div>

        {/* Right Column */}
        <aside className="flex flex-col gap-14">
            {renderSection('skills', 'Skill Map', (
              <div className="flex flex-wrap gap-3">
                {data.skills.map((skill, i) => (
                  <div key={i} className="flex flex-col gap-2 w-full p-4 bg-slate-300 rounded-2xl border border-slate-400">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-600 tracking-widest">
                       <span>{skill.name}</span>
                       <span className="text-sky-500">{skill.level}/5</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-300/50 rounded-full overflow-hidden">
                       <div className="h-full bg-slate-900 rounded-full transition-all duration-1000" style={{ width: `${(skill.level / 5) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {renderSection('education', 'Education', (
              <div className="flex flex-col gap-8 px-2 font-sans">
                {data.education.map(edu => (
                  <div key={edu.id} className="flex flex-col gap-2 relative">
                     <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{edu.graduationDate}</span>
                     <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide leading-none">{edu.degree}</h3>
                     <p className="text-[11px] font-bold text-slate-400 italic mb-2">{edu.school}</p>
                  </div>
                ))}
              </div>
            ))}

            <div className="flex flex-col gap-10">
                {renderSection('certifications', 'Certification', (
                  <ul className="flex flex-col gap-3">
                    {data.certifications.map((cert, i) => <li key={i} className="text-[11px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-4"><div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-200" /> {cert}</li>)}
                  </ul>
                ))}
                
                {renderSection('achievements', 'Honors', (
                   <ul className="flex flex-col gap-3">
                     {data.achievements.map((ach, i) => <li key={i} className="text-[11px] font-bold text-slate-500 italic">• {ach}</li>)}
                   </ul>
                ))}

                {renderSection('leadership', 'Leadership', (
                   <ul className="flex flex-col gap-3">
                     {data.leadership.map((lead, i) => <li key={i} className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">• {lead}</li>)}
                   </ul>
                ))}

                {renderSection('publications', 'Research', (
                   <ul className="flex flex-col gap-3">
                     {data.publications.map((pub, i) => <li key={i} className="text-[11px] text-slate-500 italic leading-relaxed">• {pub}</li>)}
                   </ul>
                ))}

                {renderSection('volunteering', 'Causes', (
                   <ul className="flex flex-col gap-3">
                     {data.volunteering.map((vol, i) => <li key={i} className="text-[11px] text-slate-400 font-bold leading-relaxed">• {vol}</li>)}
                   </ul>
                ))}

                {renderSection('tech_proficiency', 'Tech Stack', (
                   <div className="flex flex-wrap gap-2 pt-1 font-sans">
                      {data.techProficiency.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-sky-100 border border-sky-200 rounded text-[9px] font-black text-sky-700 uppercase italic">{tech}</span>
                      ))}
                   </div>
                ))}

                {renderSection('languages', 'Languages', (
                  <div className="flex flex-col gap-3">
                    {data.languages.map((lang, i) => <p key={i} className="text-[11px] font-black text-slate-700 uppercase tracking-widest leading-none">{lang}</p>)}
                  </div>
                ))}

                {renderSection('interests', 'Passions', (
                  <div className="flex flex-col gap-2">
                    {data.interests.map((int, i) => <p key={i} className="text-[11px] text-slate-400 italic lowercase font-sans">{int}</p>)}
                  </div>
                ))}

                {renderSection('portfolio', 'Profiles', (
                  <div className="flex flex-col gap-6">
                    {data.portfolio.map((p, i) => (
                      <div key={i} className="flex flex-col gap-0.5">
                        <p className="text-[10px] font-black text-slate-800 uppercase">{p.name}</p>
                        <p className="text-[9px] text-sky-500 font-bold break-all">{p.url}</p>
                      </div>
                    ))}
                  </div>
                ))}

                {renderSection('affiliations', 'Memberships', (
                  <ul className="flex flex-col gap-1">
                    {data.affiliations.map((aff, i) => <li key={i} className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter leading-none">- {aff}</li>)}
                  </ul>
                ))}

                {renderSection('references', 'Testimony', (
                  <div className="flex flex-col gap-8 pb-12 mt-2">
                    {data.references.map(ref => (
                      <div key={ref.id} className="flex flex-col gap-1 border-l-4 border-slate-400 pl-6">
                        <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-tight leading-none">{ref.name}</h4>
                        <p className="text-[9px] font-bold text-slate-400 italic tracking-tight">{ref.position} / {ref.company}</p>
                        <p className="text-[9px] font-black text-slate-300 break-all">{ref.email}</p>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
        </aside>
      </div>
    </div>
  );
};
