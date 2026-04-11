'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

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

             {renderSidebarSection('languages', 'Languages', (
               <div className="flex flex-col gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p>{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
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
                        {(intern.role || intern.company) && (
                     <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                        {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.8] text-slate-500 font-medium italic mb-2 tracking-tight">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>"{desc}"</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.8] text-slate-500 font-medium italic mb-2 tracking-tight">"{intern.description}"</p>
                      )}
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

             <CustomSectionsRenderer data={data} renderSection={renderMainSection} />

             <div className="grid grid-cols-2 gap-x-12 gap-y-12 pb-12">
                {renderMainSection('achievements', 'Honors', (
            <div className="flex flex-col gap-6 font-sans">
              {data.achievements.map(ach => (
                <div key={ach.id} className="flex flex-col gap-1.5">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-wide">
                      {ach.title}
                    </h3>
                    {(ach.date || ach.venue) && (
                      <p className="text-[9px] text-slate-400 italic mb-1 uppercase font-bold">
                        {ach.date}{ach.date && ach.venue && ' | '}{ach.venue}
                      </p>
                    )}
                  </div>
                  {ach.description && (
                    <div className="ml-4 border-l-2 border-slate-100 pl-4">
                      <p className="text-[10px] leading-[1.6] text-slate-500 font-medium whitespace-pre-wrap">{ach.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
                {renderMainSection('leadership', 'Leadership', (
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
                {renderMainSection('publications', 'Research', (
            <div className="flex flex-col gap-6 font-sans">
              {data.publications.map(pub => (
                <div key={pub.id} className="flex flex-col gap-1.5">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest leading-none mb-1 opacity-70">{pub.type}</span>
                    <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-wide">
                      {pub.title}
                    </h3>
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
                    <div className="ml-4 border-l-2 border-slate-100 pl-4">
                      <p className="text-[10px] leading-[1.6] text-slate-500 font-medium whitespace-pre-wrap">{pub.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
                {renderMainSection('volunteering', 'Volunteering', (
            <div className="flex flex-col gap-6 font-sans">
              {data.volunteering.map(vol => (
                <div key={vol.id} className="flex flex-col gap-1">
                  {(vol.role || vol.organization) && (
                    <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-wide">
                      {vol.role}{vol.role && vol.organization && ' | '}{vol.organization}
                    </h3>
                  )}
                  {(vol.startDate || vol.endDate) && (
                    <p className="text-[10px] text-slate-400 italic mb-1">
                      {vol.startDate}{vol.startDate && vol.endDate && ' - '}{vol.endDate}
                    </p>
                  )}
                  <div className="flex flex-col gap-1.5 ml-4">
                    {vol.description.map((point, i) => (
                      <p key={i} className="text-[11px] leading-[1.6] text-slate-600 font-medium">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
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
