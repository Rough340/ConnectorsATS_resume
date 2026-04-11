'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

export const EthanTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-6" data-section-id={id}>
        <h2 className="text-xl font-serif font-black uppercase tracking-tight text-slate-800 border-b-2 border-slate-900 pb-2 italic">{title}</h2>
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-slate-200 min-h-full font-serif text-[#111] p-16 rounded-[2.5rem] overflow-hidden">
      {/* High-Fidelity Serif Header - (CONTACT INFORMATION - M) */}
      <header className="flex flex-col gap-4 border-b-4 border-slate-900 pb-12 mb-12">
        <h1 className="text-7xl font-serif font-black tracking-tighter text-slate-900 uppercase italic leading-none">
          {data.personalInfo.fullName || 'OLIVIA Wilson'}
        </h1>
        <div className="flex flex-col gap-2 mt-2">
          <div className="flex items-center gap-10 text-[11px] font-sans font-black uppercase tracking-[0.3em] text-slate-400">
             <span>{data.personalInfo.jobTitle || 'MARKETING MANAGER'}</span>
             <div className="h-1 w-1 bg-slate-200 rounded-full" />
             <span>{data.personalInfo.location || 'Indianapolis'}</span>
          </div>
          {data.personalInfo.affiliation && (
            <div className="text-[11px] font-sans font-black uppercase tracking-[0.3em] text-slate-400 opacity-80">
               {data.personalInfo.affiliation}
            </div>
          )}
        </div>
        
        <div className="flex flex-wrap items-center gap-x-16 gap-y-4 mt-8 pt-8 border-t border-slate-300">
           <div className="flex flex-col gap-1 whitespace-nowrap">
              <span className="text-[9px] font-sans font-black uppercase text-slate-400 tracking-widest">Email</span>
              <span className="text-[12px] font-bold text-slate-800 lowercase">{data.personalInfo.email}</span>
           </div>
           <div className="flex flex-col gap-1 whitespace-nowrap">
              <span className="text-[9px] font-sans font-black uppercase text-slate-400 tracking-widest">Phone</span>
              <span className="text-[12px] font-bold text-slate-800">{data.personalInfo.countryCode} {data.personalInfo.phone}</span>
           </div>
        </div>
      </header>

      {/* Main Narrative Flow */}
      <div className="flex flex-col gap-14 max-w-3xl mx-auto w-full flex-1">
        
        {renderSection('summary', 'The Narrative', (
          <p className="text-[13px] leading-[1.8] text-slate-700 font-serif italic mb-2 tracking-tight">
            {data.summary}
          </p>
        ))}

        {renderSection('experience', 'Professional Trajectory', (
          <div className="flex flex-col gap-14 group">
            {data.experience.map(exp => (
              <div key={exp.id} className="flex flex-col gap-3 relative pl-8 border-l-2 border-slate-400">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-900 border-4 border-white shadow-sm" />
                <div className="flex justify-between items-baseline mb-1">
                   <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight italic">{exp.jobTitle}</h3>
                   <span className="text-[10px] font-sans font-black text-slate-400 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</span>
                </div>
                <p className="text-sm font-sans font-black text-blue-600 uppercase tracking-wider mb-2">{exp.company}</p>
                  <div className="flex flex-col gap-2 ml-4">
                    {exp.description.map((point, i) => (
                      <p key={i} className="text-[11px] leading-[1.8] text-slate-600 font-medium">• {point}</p>
                    ))}
                  </div>
              </div>
            ))}
          </div>
        ))}

        {renderSection('internships', 'Early Milestones', (
          <div className="flex flex-col gap-10">
            {data.internships.map(intern => (
              <div key={intern.id} className="flex flex-col gap-2">
                 {(intern.role || intern.company) && (
                     <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight italic">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                 {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[12px] leading-[1.7] text-slate-500 font-serif italic border-l-4 border-slate-400 pl-6">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[12px] leading-[1.7] text-slate-500 font-serif italic border-l-4 border-slate-400 pl-6">{intern.description}</p>
                      )}
              </div>
            ))}
          </div>
        ))}

        {renderSection('projects', 'Key Initiatives', (
          <div className="flex flex-col gap-10">
            {data.projects.map(proj => (
              <div key={proj.id} className="flex flex-col gap-2 relative">
                 <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight italic">{proj.name}</h3>
                 {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[13px] leading-[1.7] text-slate-600 font-serif">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[13px] leading-[1.7] text-slate-600 font-serif">{proj.description}</p>
                      )}
              </div>
            ))}
          </div>
        ))}

        {renderSection('education', 'Academic Foundation', (
          <div className="grid grid-cols-2 gap-10">
             {data.education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-1">
                   <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-widest leading-none mb-1">{edu.degree}</h3>
                   <p className="text-[11px] font-serif font-black text-slate-400 uppercase tracking-tighter italic">{edu.school}</p>
                   <p className="text-[9px] font-sans font-black text-slate-400 uppercase mt-2">Class of {edu.graduationDate}</p>
                </div>
             ))}
          </div>
        ))}

              <CustomSectionsRenderer data={data} renderSection={(id, title, content) => renderSection(id, title, content, false)} />

        {renderSection('skills', 'Core Competencies', (
          <div className="grid grid-cols-2 gap-x-20 gap-y-6 pt-2 font-sans">
             {data.skills.map((skill, i) => (
              <div key={i} className="flex items-center justify-between border-b border-slate-400 pb-2">
                 <span className="text-[11px] font-black uppercase text-slate-500 tracking-widest">{skill.name}</span>
                 <span className="text-[10px] font-black text-blue-500">{skill.level}/5</span>
              </div>
             ))}
          </div>
        ))}

        <div className="grid grid-cols-2 gap-x-16 gap-y-12 pb-12 font-sans">
            {renderSection('certifications', 'Certification', (
              <ul className="flex flex-col gap-2 mt-2">
                {data.certifications.map((cert, i) => <li key={i} className="text-[11px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-3"><div className="w-1.5 h-1.5 border border-slate-400 rotate-45" /> {cert}</li>)}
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
                    <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-tight">
                      {lead.role}{lead.role && lead.organization && ' | '}{lead.organization}
                    </h3>
                  )}
                  <div className="flex flex-col gap-1.5 ml-4">
                    {lead.description.map((point, i) => (
                      <p key={i} className="text-[10px] text-slate-500 font-medium">• {point}</p>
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
                          className="h-full bg-blue-600 rounded-full" 
                          style={{ width: `${(tech.level / 10) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            {renderSection('languages', 'Languages', (
               <div className="flex flex-col gap-3 mt-2">
                 {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="text-[11px] font-black text-slate-700 uppercase tracking-widest">{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
               </div>
            ))}
            {renderSection('interests', 'Passions', (
               <div className="flex flex-col gap-2 mt-2">
                 {data.interests.map((int, i) => <p key={i} className="text-[11px] text-slate-400 italic lowercase font-serif italic">{int}</p>)}
               </div>
            ))}
            {renderSection('portfolio', 'Profiles', (
               <div className="flex flex-col gap-5 mt-2">
                 {data.portfolio.map((p, i) => (
                   <div key={i} className="flex flex-col gap-0.5">
                     <p className="text-[10px] font-black text-slate-800 uppercase">{p.name}</p>
                     <p className="text-[9px] text-blue-500 font-bold break-all">{p.url}</p>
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
                   <div key={ref.id} className="flex flex-col gap-0.5 border-l-4 border-slate-400 pl-4">
                     <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-wide leading-none">{ref.name}</h4>
                     <p className="text-[9px] font-bold text-slate-400 mb-1 italic tracking-tight">{ref.position} / {ref.company}</p>
                     <p className="text-[9px] font-black text-slate-400">{ref.email}</p>
                   </div>
                 ))}
               </div>
            ))}
        </div>
      </div>
    </div>
  );
};
