'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

export const RobertTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-8" data-section-id={id}>
        <div className="flex items-center gap-4">
           <div className="w-2.5 h-2.5 bg-[#1a1a1a] shrink-0 shadow-sm" />
           <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#1a1a1a]">{title}</h2>
        </div>
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#1a1a1a] relative overflow-hidden rounded-[2.5rem] border border-slate-400 shadow-md">
      
      {/* 🌿 Decorative Mint Washes */}
      <div className="absolute top-0 left-0 w-48 h-96 bg-[#c6f6d5] rounded-full -translate-x-1/2 -translate-y-1/4 z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-[#c6f6d5] rounded-full opacity-40 blur-3xl z-0" />
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-[#c6f6d5] rounded-full opacity-30 blur-2xl z-0" />

      {/* 📐 Main Container */}
      <div className="relative z-10 flex flex-col p-16 gap-12 flex-1">
        
        {/* Header - (CONTACT INFORMATION - M) */}
        <header className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 leading-none">
                    {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
                </span>
                {data.personalInfo.affiliation && (
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-2 opacity-80 leading-none">
                      {data.personalInfo.affiliation}
                  </span>
                )}
              </div>
             <div className="h-[1.5px] w-full bg-[#1a1a1a]" />
          </div>

          <div className="flex flex-col gap-8">
             <h1 className="text-6xl font-black tracking-[-0.03em] text-[#1a1a1a] uppercase leading-[0.9]">
                {data.personalInfo.fullName || 'OLIVIA Wilson'}
             </h1>
             
             {isSelected('summary') && (
               <p className="text-[12px] leading-[1.7] text-slate-700 font-medium max-w-[90%] whitespace-pre-wrap italic">
                  {data.summary}
               </p>
             )}

             <div className="flex flex-wrap items-center gap-x-12 gap-y-6 pt-2 border-t border-slate-400 mt-2">
                <div className="flex flex-col gap-1.5 whitespace-nowrap">
                    <span className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Email</span>
                    <span className="text-[11px] font-bold text-[#1a1a1a] lowercase">{data.personalInfo.email}</span>
                </div>
                <div className="flex flex-col gap-1.5 whitespace-nowrap">
                    <span className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Phone</span>
                    <span className="text-[11px] font-bold text-[#1a1a1a]">{data.personalInfo.countryCode} {data.personalInfo.phone}</span>
                </div>
                <div className="flex flex-col gap-1.5 whitespace-nowrap overflow-hidden">
                    <span className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Location</span>
                    <span className="text-[11px] font-bold text-[#1a1a1a]">{data.personalInfo.location || 'Indianapolis'}</span>
                </div>
             </div>
          </div>
        </header>

        {/* 📝 Sections Distribution */}
        <div className="flex flex-col gap-14 mt-4">
            
            {renderSection('experience', 'Professional Footprint', (
              <div className="flex flex-col gap-12 relative pl-8 border-l border-slate-400 ml-1">
                {data.experience.map(exp => (
                  <div key={exp.id} className="grid grid-cols-[1fr_auto] gap-x-12 relative">
                      <div className="absolute -left-[35px] top-1 w-2.5 h-2.5 bg-[#1a1a1a] z-10 shadow-sm" />
                      <div className="flex flex-col gap-1.5">
                          <h3 className="text-[14px] font-black text-[#1a1a1a] uppercase tracking-wide leading-tight">{exp.jobTitle}</h3>
                          <p className="text-[11px] font-bold text-[#ff7979] uppercase tracking-widest leading-none">{exp.company}</p>
                          <div className="flex flex-col gap-2 pl-3 relative border-l-2 border-slate-400 ml-4">
                            {exp.description.map((point, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <span className="text-slate-400 pt-1.5 text-[10px]">•</span>
                                <p className="text-[12px] leading-[1.7] text-slate-500 font-medium whitespace-pre-wrap flex-1">{point}</p>
                              </div>
                            ))}
                          </div>
                      </div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest pt-1">{exp.startDate} - {exp.endDate}</div>
                  </div>
                ))}
              </div>
            ))}

            {renderSection('projects', 'Key Analytics', (
              <div className="flex flex-col gap-10 pl-8">
                 {data.projects.map(proj => (
                  <div key={proj.id} className="flex flex-col gap-2 border-b border-slate-300 pb-6">
                    <h3 className="text-[12px] font-black text-[#1a1a1a] uppercase italic tracking-widest">{proj.name}</h3>
                    {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600 leading-[1.7] max-w-2xl">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] text-slate-600 leading-[1.7] max-w-2xl">{proj.description}</p>
                      )}
                  </div>
                 ))}
              </div>
            ))}

            <div className="grid grid-cols-2 gap-x-20 gap-y-12 pb-12">
                {renderSection('education', 'Academic Path', (
                   <div className="flex flex-col gap-8 pl-8">
                      {data.education.map(edu => (
                        <div key={edu.id} className="flex flex-col gap-1">
                            <h3 className="text-[11px] font-black text-[#1a1a1a] uppercase leading-tight leading-none">{edu.degree}</h3>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic">{edu.school} | {edu.graduationDate}</p>
                        </div>
                      ))}
                   </div>
                ))}

              <CustomSectionsRenderer data={data} renderSection={renderSection} />
                {renderSection('skills', 'Expertise Map', (
                   <div className="flex flex-col gap-4 pl-8">
                      {data.skills.map((skill, i) => (
                        <div key={i} className="flex flex-col gap-1.5">
                           <div className="flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-widest">
                               <span>{skill.name}</span>
                               <span className="text-[#ff7979]">{skill.level}/5</span>
                           </div>
                           <div className="h-[2px] w-full bg-slate-200 relative rounded-full overflow-hidden">
                               <div className="absolute top-0 left-0 h-full bg-[#1a1a1a] rounded-full shadow-sm" style={{ width: `${(skill.level / 5) * 100}%` }} />
                           </div>
                        </div>
                      ))}
                   </div>
                ))}
                {renderSection('certifications', 'Certification', (
                    <ul className="flex flex-col gap-3 pl-8">
                        {data.certifications.map((cert, i) => <li key={i} className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3"><span className="w-1.5 h-1.5 bg-[#ff7979] rounded-full" /> {cert}</li>)}
                    </ul>
                ))}
                {renderSection('internships', 'Milestones', (
                    <div className="flex flex-col gap-6 pl-8">
                        {data.internships.map(intern => (
                          <div key={intern.id} className="flex flex-col gap-0.5">
                            {(intern.role || intern.company) && (
                     <h3 className="text-[10px] font-black text-[#1a1a1a] uppercase leading-none">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                            {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[9px] text-slate-400 italic mt-1 leading-relaxed">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>"{desc}"</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[9px] text-slate-400 italic mt-1 leading-relaxed">"{intern.description}"</p>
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
                {renderSection('leadership', 'Leader', (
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
                {renderSection('tech_proficiency', 'Stack', (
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
                {renderSection('languages', 'Speak', (
                    <div className="flex flex-col gap-2 pl-8">
                        {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="text-[11px] font-black text-[#1a1a1a] uppercase tracking-widest leading-none">{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
                    </div>
                ))}
                {renderSection('interests', 'Attitude', (
                    <div className="flex flex-col gap-2 pl-8">
                        {data.interests.map((int, i) => <p key={i} className="text-[10px] text-slate-400 font-black uppercase tracking-tighter italic leading-relaxed"># {int}</p>)}
                    </div>
                ))}
                {renderSection('portfolio', 'Profiles', (
                    <div className="flex flex-col gap-4 pl-8 font-sans">
                        {data.portfolio.map((p, i) => (
                          <div key={i} className="flex flex-col gap-0.5">
                            <p className="text-[9px] font-black text-slate-900 uppercase leading-none">{p.name}</p>
                            <p className="text-[8px] text-blue-400 break-all">{p.url}</p>
                          </div>
                        ))}
                    </div>
                ))}
                {renderSection('affiliations', 'Members', (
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
                    <div className="flex flex-col gap-8 pl-8 font-sans">
                        {data.references.map(ref => (
                          <div key={ref.id} className="flex flex-col gap-0.5 border-l-2 border-slate-400 pl-4">
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-wide leading-none">{ref.name}</h4>
                            <p className="text-[9px] font-bold text-slate-400 italic mb-1 uppercase">{ref.position} / {ref.company}</p>
                          </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
