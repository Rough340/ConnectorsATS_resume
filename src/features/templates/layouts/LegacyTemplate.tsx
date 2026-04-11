'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

export const LegacyTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-3" data-section-id={id}>
        <h2 className="text-[11px] font-[900] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-0.5">{title}</h2>
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#111] p-10 leading-tight rounded-[2.5rem] overflow-hidden">
      {/* Header - (CONTACT INFORMATION - M) */}
      <header className="flex flex-col gap-1 mb-8 relative pb-4">
        <div className="absolute top-0 right-0 w-48 h-48 opacity-25 pointer-events-none translate-x-20 -translate-y-20 overflow-hidden">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full scale-150 rotate-12">
                <path fill="#474747" d="M40,-60C50,-50,60,-40,60,-30C60,-20,50,-10,40,0C30,10,20,20,10,30C0,40,-10,50,-20,50C-30,50,-40,40,-50,30C-60,20,-70,10,-70,0C-70,-10,-60,-20,-50,-30C-40,-40,-30,-50,-20,-60C-10,-70,0,-80,10,-80C20,-80,30,-70,40,-60Z" transform="translate(100 100)" />
            </svg>
        </div>
        
        <h1 className="text-4xl font-[900] tracking-[-0.02em] text-slate-900 uppercase leading-none">
          {data.personalInfo.fullName || 'OLIVIA WILSON'}
        </h1>
        <p className="text-[12px] font-extrabold text-blue-500 uppercase tracking-tight mt-1 leading-none">
          {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
        </p>
        {data.personalInfo.affiliation && (
          <p className="text-[12px] font-extrabold text-blue-500 uppercase tracking-tight mt-1.5 opacity-80 leading-none">
            {data.personalInfo.affiliation}
          </p>
        )}
        
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-[10px] font-bold text-slate-500">
           <div className="flex items-center gap-1.5 whitespace-nowrap"><span className="text-blue-500 text-sm">@</span> {data.personalInfo.email}</div>
           <div className="flex items-center gap-1.5 whitespace-nowrap"><span className="text-blue-500 text-sm font-serif">📍</span> {data.personalInfo.location || 'Indianapolis, Indiana'}</div>
           <div className="flex items-center gap-1.5 whitespace-nowrap"><span className="text-blue-500 text-sm">📞</span> {data.personalInfo.countryCode} {data.personalInfo.phone}</div>
        </div>
      </header>

      <div className="grid grid-cols-[1.5fr_1fr] gap-10 flex-1">
        {/* Main Content Area */}
        <div className="flex flex-col gap-8">
          {renderSection('summary', 'Summary', (
            <p className="text-[10px] leading-[1.6] text-slate-700 font-medium">{data.summary}</p>
          ))}

          {renderSection('experience', 'Experience', (
            <div className="flex flex-col gap-8">
              {data.experience.map((exp, idx) => (
                <div key={exp.id} className="flex flex-col gap-0.5">
                  <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{exp.jobTitle}</h3>
                  <div className="text-[10px] font-black text-blue-500 uppercase tracking-tight">{exp.company}</div>
                  <div className="flex items-center gap-3 text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5 mb-1.5">
                    <span>📅 {exp.startDate} - {exp.endDate}</span>
                  </div>
                  <div className="flex flex-col gap-1 ml-4 border-l border-slate-400 pl-4">
                    {exp.description.map((point, i) => (
                      <p key={i} className="text-[11px] leading-[1.6] text-slate-500">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}

          {renderSection('internships', 'Internships', (
            <div className="flex flex-col gap-8">
              {data.internships.map(intern => (
                <div key={intern.id} className="flex flex-col gap-1">
                  {(intern.role || intern.company) && (
                     <h3 className="text-[11px] font-black text-slate-900 uppercase">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                  {(intern.startDate || intern.endDate) && (
                     <p className="text-[9px] font-bold text-slate-400 uppercase italic mb-1">{intern.startDate}{intern.startDate && intern.endDate && ' - '}{intern.endDate}</p>
                   )}
                  {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[10px] leading-[1.5] text-slate-600 italic">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[10px] leading-[1.5] text-slate-600 italic">{intern.description}</p>
                      )}
                </div>
              ))}
            </div>
          ))}

          {renderSection('projects', 'Projects', (
            <div className="flex flex-col gap-6">
              {data.projects.map(proj => (
                <div key={proj.id} className="flex flex-col gap-1">
                  <h3 className="text-[11px] font-black text-slate-900 uppercase leading-none">{proj.name}</h3>
                  {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[10px] leading-[1.5] text-slate-600 font-medium">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[10px] leading-[1.5] text-slate-600 font-medium">{proj.description}</p>
                      )}
                </div>
              ))}
            </div>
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

          {renderSection('volunteering', 'Cause', (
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
        </div>

        {/* Right Sidebar Area */}
        <div className="flex flex-col gap-8">
          {renderSection('skills', 'Skills', (
            <div className="grid grid-cols-1 gap-y-2 pt-1">
               {data.skills.map(s => (
                <div key={s.name} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center pr-2">
                     <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">{s.name}</span>
                     <div className="flex gap-1">
                        {[1,2,3,4,5].map(v => <div key={v} className={`w-1.5 h-1.5 rounded-full ${s.level >= v ? 'bg-blue-500' : 'bg-slate-300'}`} />)}
                     </div>
                  </div>
                </div>
               ))}
            </div>
          ))}

          {renderSection('education', 'Education', (
            <div className="flex flex-col gap-4 mt-1">
               {data.education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-0.5">
                   <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-tight">{edu.degree}</h4>
                   <p className="text-[9px] font-black text-blue-500 uppercase">{edu.school}</p>
                   <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">📅 {edu.graduationDate}</p>
                </div>
               ))}
            </div>
          ))}

        {/* CUSTOM SECTIONS */}
        <CustomSectionsRenderer data={data} renderSection={renderSection} />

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

          {renderSection('certifications', 'Certification', (
             <ul className="flex flex-col gap-2 mt-1">
                {data.certifications.map((cert, i) => <li key={i} className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-2 tracking-tight">• {cert}</li>)}
             </ul>
          ))}
          {renderSection('languages', 'Languages', (
            <div className="flex flex-col gap-3">
                {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
            </div>
          ))}

          {renderSection('interests', 'Passions', (
            <div className="flex flex-col gap-2">
                {data.interests.map((int, i) => <p key={i} className="text-[9px] text-slate-400 font-semibold leading-relaxed italic">{int}</p>)}
            </div>
          ))}

          {renderSection('portfolio', 'Profiles', (
            <div className="flex flex-col gap-3">
              {data.portfolio.map((p, i) => <div key={i} className="flex flex-col gap-0.5"><p className="text-[10px] font-black text-slate-900 uppercase leading-none">{p.name}</p><p className="text-[9px] text-blue-500 break-all">{p.url}</p></div>)}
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
            <div className="flex flex-col gap-6 pb-12">
                {data.references.map(ref => (
                    <div key={ref.id} className="flex flex-col gap-0.5 border-l-2 border-slate-400 pl-4">
                        <h3 className="text-[10px] font-black text-slate-900 uppercase leading-none">{ref.name}</h3>
                        <p className="text-[9px] font-bold text-slate-400 italic mb-1">{ref.position} / {ref.company}</p>
                    </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
