'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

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
                      {(intern.role || intern.company) && (
                     <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter leading-none">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                      {(intern.startDate || intern.endDate) && (
                     <p className="text-[9px] font-black text-amber-500 uppercase tracking-widest italic">{intern.startDate}{intern.startDate && intern.endDate && ' - '}{intern.endDate}</p>
                   )}
                      {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[12px] leading-[1.8] text-slate-500 italic border-l-4 border-amber-200 pl-6">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[12px] leading-[1.8] text-slate-500 italic border-l-4 border-amber-200 pl-6">{intern.description}</p>
                      )}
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

        {/* CUSTOM SECTIONS */}
        <CustomSectionsRenderer data={data} renderSection={renderSection} />

            <div className="flex flex-col gap-10">
                {renderSection('certifications', 'Certification', (
                  <ul className="flex flex-col gap-3">
                    {data.certifications.map((cert, i) => <li key={i} className="text-[11px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-4"><div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-200" /> {cert}</li>)}
                  </ul>
                ))}
                
                {renderSection('achievements', 'Honors', (
            <div className="flex flex-col gap-6 font-sans">
              {data.achievements.map(ach => (
                <div key={ach.id} className="flex flex-col gap-1.5">
                  <div className="flex flex-col gap-0.5">
                    <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-tight">
                      {ach.title}
                    </h4>
                    {(ach.date || ach.venue) && (
                      <p className="text-[9px] text-slate-400 italic mb-1 uppercase font-bold">
                        {ach.date}{ach.date && ach.venue && ' | '}{ach.venue}
                      </p>
                    )}
                  </div>
                  {ach.description && (
                    <div className="ml-2 border-l-2 border-slate-100 pl-4">
                      <p className="text-[10px] leading-[1.6] text-slate-500 font-medium whitespace-pre-wrap">{ach.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}

                {renderSection('leadership', 'Leadership', (
            <div className="flex flex-col gap-6 font-sans">
              {data.leadership.map(lead => (
                <div key={lead.id} className="flex flex-col gap-1">
                  {(lead.role || lead.organization) && (
                    <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-wide">
                      {lead.role}{lead.role && lead.organization && ' | '}{lead.organization}
                    </h3>
                  )}
                  <div className="flex flex-col gap-1.5 ml-4">
                    {lead.description.map((point, i) => (
                      <p key={i} className="text-[11px] text-slate-500 font-medium">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}

                {renderSection('publications', 'Research', (
            <div className="flex flex-col gap-6 font-sans">
              {data.publications.map(pub => (
                <div key={pub.id} className="flex flex-col gap-1.5">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest leading-none mb-1 opacity-70">{pub.type}</span>
                    <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-tight">
                      {pub.title}
                    </h4>
                    <p className="text-[9px] text-slate-400 italic mb-1 uppercase font-bold">
                      {pub.publisher}{pub.publisher && pub.date && ' | '}{pub.date}
                    </p>
                    {pub.url && (
                      <a href={pub.url} target="_blank" rel="noopener noreferrer" className="text-[9px] text-blue-500 hover:underline break-all mb-1">
                        {pub.url}
                      </a>
                    )}
                  </div>
                  {pub.description && (
                    <div className="ml-2 border-l-2 border-slate-100 pl-4">
                      <p className="text-[10px] leading-[1.6] text-slate-500 font-medium whitespace-pre-wrap">{pub.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}

                {renderSection('volunteering', 'Causes', (
            <div className="flex flex-col gap-6 font-sans">
              {data.volunteering.map(vol => (
                <div key={vol.id} className="flex flex-col gap-1">
                  {(vol.role || vol.organization) && (
                    <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-tight">
                      {vol.role}{vol.role && vol.organization && ' | '}{vol.organization}
                    </h4>
                  )}
                  {(vol.startDate || vol.endDate) && (
                    <p className="text-[9px] text-slate-400 italic mb-1">
                      {vol.startDate}{vol.startDate && vol.endDate && ' - '}{vol.endDate}
                    </p>
                  )}
                  <div className="flex flex-col gap-1 ml-3">
                    {vol.description.map((point, i) => (
                      <p key={i} className="text-[10px] leading-[1.5] text-slate-500 font-medium">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}

                {renderSection('tech_proficiency', 'Tech Stack', (
                <div className="flex flex-wrap gap-2 mt-2">
                  {data.techProficiency.map((tech, i) => (
                    <div key={i} className="px-2 py-1 bg-white border border-slate-300 rounded text-[9px] font-black text-slate-500 uppercase flex flex-col gap-1 min-w-[80px]">
                      <span>{tech.name}</span>
                      <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-slate-900 rounded-full" 
                          style={{ width: `${(tech.level / 10) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}

                {renderSection('languages', 'Languages', (
                  <div className="flex flex-col gap-3">
                    {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="text-[11px] font-black text-slate-700 uppercase tracking-widest leading-none">{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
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
                <div className="flex flex-col gap-4 mt-2">
                  {data.affiliations.map(aff => (
                    <div key={aff.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-[11px] font-black text-slate-700 uppercase tracking-widest">{aff.organization}</h3>
                        {(aff.startDate || aff.endDate) && (
                          <span className="text-[9px] font-bold text-slate-400 uppercase">{aff.startDate}{aff.startDate && aff.endDate && ' - '}{aff.endDate}</span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1 ml-2">
                        {aff.description.map((point, i) => (
                          <p key={i} className="text-[10px] leading-relaxed text-slate-500 font-medium whitespace-pre-wrap">• {point}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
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
