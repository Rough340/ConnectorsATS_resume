'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

export const LaurenTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderLeftSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-6 items-end text-right" data-section-id={id}>
          <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#1f4e5f]">{title}</h2>
          <div className="w-12 h-1 bg-[#1f4e5f] rounded-full" />
          {content}
      </section>
    );
  };

  const renderRightSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-8 relative" data-section-id={id}>
          <div className="absolute -left-[2.375rem] top-1 w-3 h-3 rounded-full bg-[#1f4e5f] border-4 border-white z-10" />
          <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#1f4e5f]">{title}</h2>
          <div className="w-12 h-1 bg-[#1f4e5f] rounded-full" />
          {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-serif text-[#333] rounded-[2.5rem] overflow-hidden">
      {/* Deep Teal Curved Header */}
      <header className="bg-[#1f4e5f] h-40 w-full flex items-center justify-center relative overflow-hidden shrink-0">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
        <div className="flex flex-col items-center gap-2 relative z-10 pb-6">
          <h1 className="text-4xl font-light tracking-[0.35em] text-white uppercase italic leading-none">
            {data.personalInfo.fullName || 'OLIVIA Wilson'}
          </h1>
          <div className="flex flex-col items-center gap-2">
            <p className="text-[11px] font-black tracking-[0.45em] text-cyan-300 uppercase leading-none">
              {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
            </p>
            {data.personalInfo.affiliation && (
              <p className="text-[11px] font-black tracking-[0.45em] text-cyan-300 uppercase leading-none opacity-80 mt-1">
                {data.personalInfo.affiliation}
              </p>
            )}
          </div>
        </div>

        {/* Elegant Curve SVG */}
        <div className="absolute bottom-0 left-0 w-full leading-none z-10 translate-y-[1px]">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 fill-white">
                <path d="M600,112.77C268.63,112.77,0,65.52,0,7.23V120H1200V7.23C1200,65.52,931.37,112.77,600,112.77Z"></path>
            </svg>
        </div>
      </header>

      {/* Center Profile Photo Section */}
      <div className="flex justify-center py-10 relative z-30">
          <div className="w-32 h-32 rounded-full border-2 border-slate-300 overflow-hidden shadow-sm bg-slate-300 flex items-center justify-center">
             {data.personalInfo.photoUrl ? (
                <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
             ) : (
                   <div className="w-full h-full flex items-center justify-center text-slate-500 text-[10px] font-black uppercase tracking-tighter">Photo</div>
             )}
          </div>
      </div>

      {/* Main Body */}
      <div className="grid grid-cols-2 px-16 pb-16 gap-16 relative flex-1">
          
        {/* Left Column */}
        <aside className="flex flex-col gap-12 font-sans pt-4">
            {renderLeftSection('summary', 'Summary', (
              <p className="text-[11px] leading-[1.8] text-slate-600 font-medium">{data.summary}</p>
            ))}

            {renderLeftSection('education', 'Education', (
              <div className="flex flex-col gap-6">
                {data.education.map(edu => (
                  <div key={edu.id} className="flex flex-col gap-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{edu.graduationDate}</p>
                      <p className="text-[11px] font-black uppercase text-slate-700">{edu.school}</p>
                      <p className="text-[11px] text-[#1f4e5f] italic">{edu.degree}</p>
                  </div>
                ))}
              </div>
            ))}

            <CustomSectionsRenderer data={data} renderSection={renderLeftSection} />

            {renderLeftSection('skills', 'Skills', (
              <div className="flex flex-col gap-4 w-full">
                {data.skills.map((skill, i) => (
                  <div key={i} className="flex items-center justify-end gap-4">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{skill.name}</span>
                     <div className="h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#1f4e5f] rounded-full transition-all duration-1000" style={{ width: `${(skill.level / 5) * 100}%` }} />
                     </div>
                  </div>
                ))}
              </div>
            ))}

            {renderLeftSection('tech_proficiency', 'Tech Stack', (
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

            {renderLeftSection('achievements', 'Achievements', (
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

            {renderLeftSection('languages', 'Languages', (
              <div className="flex flex-col gap-2">
                {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="text-[11px] font-bold text-slate-700 uppercase">{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
              </div>
            ))}

            {renderLeftSection('interests', 'Interests', (
              <div className="flex flex-col gap-2">
                {data.interests.map((int, i) => <p key={i} className="text-[11px] text-slate-400 italic leading-none">{int}</p>)}
              </div>
            ))}

            {renderLeftSection('affiliations', 'Memberships', (
                <div className="flex flex-col gap-4 mt-2">
                  {data.affiliations.map(aff => (
                    <div key={aff.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{aff.organization}</h3>
                        {(aff.startDate || aff.endDate) && (
                          <span className="text-[9px] font-bold text-slate-400">{aff.startDate}{aff.startDate && aff.endDate && ' - '}{aff.endDate}</span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1 ml-2">
                        {aff.description.map((point, i) => (
                          <p key={i} className="text-[9px] leading-tight text-slate-400 uppercase tracking-tighter">• {point}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
        </aside>

        {/* Vertical Timeline Divider */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-300" />

        {/* Right Column */}
        <main className="flex flex-col gap-12 font-sans pt-4 overflow-hidden">
            <section className="flex flex-col gap-6 relative">
                <div className="absolute -left-[2.375rem] top-1 w-3 h-3 rounded-full bg-[#1f4e5f] border-4 border-white z-10" />
                <h2 className="text-xs font-black uppercase tracking-[0.25em] text-[#1f4e5f]">Contact</h2>
                <div className="w-12 h-1 bg-[#1f4e5f] rounded-full" />
                <div className="grid grid-cols-1 gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    <p className="flex items-center gap-4"><span className="text-slate-400">phone</span> {data.personalInfo.countryCode} {data.personalInfo.phone}</p>
                    <p className="flex items-center gap-4"><span className="text-slate-400">email</span> {data.personalInfo.email}</p>
                    <p className="flex items-center gap-4"><span className="text-slate-400">address</span> {data.personalInfo.location}</p>
                </div>
            </section>

            {renderRightSection('experience', 'Experience', (
              <div className="flex flex-col gap-12">
                {data.experience.map(exp => (
                  <div key={exp.id} className="flex flex-col gap-2 relative">
                       <div className="flex flex-col gap-0.5">
                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</p>
                          <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide leading-none">{exp.jobTitle}</h3>
                          <p className="text-[10px] font-bold text-slate-500 uppercase italic tracking-widest">{exp.company}</p>
                       </div>
                       <div className="flex flex-col gap-2 relative">
                           <div className="absolute -left-[1.85rem] top-1.5 w-2 h-2 rounded-full bg-[#1f4e5f]" />
                           {exp.description.map((point, i) => (
                              <p key={i} className="text-[12px] leading-relaxed text-slate-500 font-medium">• {point}</p>
                           ))}
                        </div>
                  </div>
                ))}
              </div>
            ))}

            {renderRightSection('internships', 'Internships', (
              <div className="flex flex-col gap-8">
                {data.internships.map(intern => (
                  <div key={intern.id} className="flex flex-col gap-1">
                      {(intern.role || intern.company) && (
                     <h3 className="text-sm font-black text-slate-800 uppercase leading-none">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                      {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.8] text-slate-500 font-medium mt-1 italic">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.8] text-slate-500 font-medium mt-1 italic">{intern.description}</p>
                      )}
                  </div>
                ))}
              </div>
            ))}

            {renderRightSection('projects', 'Projects', (
              <div className="flex flex-col gap-8">
                {data.projects.map(proj => (
                  <div key={proj.id} className="flex flex-col gap-1">
                      <h3 className="text-sm font-black text-slate-800 uppercase leading-none">{proj.name}</h3>
                      {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.8] text-slate-500 font-medium mt-1">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.8] text-slate-500 font-medium mt-1">{proj.description}</p>
                      )}
                  </div>
                ))}
              </div>
            ))}

            {renderRightSection('certifications', 'Certification', (
              <ul className="flex flex-col gap-3">
                {data.certifications.map((cert, i) => <li key={i} className="text-[10px] font-black text-slate-700 uppercase tracking-widest flex items-center gap-4"><div className="w-2 h-2 rounded-full bg-[#1f4e5f]" /> {cert}</li>)}
              </ul>
            ))}

            {renderRightSection('leadership', 'Leadership', (
            <div className="flex flex-col gap-6 font-sans">
              {data.leadership.map(lead => (
                <div key={lead.id} className="flex flex-col gap-1">
                  {(lead.role || lead.organization) && (
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide leading-none">
                      {lead.role}{lead.role && lead.organization && ' | '}{lead.organization}
                    </h3>
                  )}
                  <div className="flex flex-col gap-1.5 ml-4">
                    {lead.description.map((point, i) => (
                      <p key={i} className="text-[12px] leading-relaxed text-slate-500 font-medium">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}

            {renderRightSection('publications', 'Publications', (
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

            {renderRightSection('volunteering', 'Volunteering', (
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

            {renderRightSection('portfolio', 'Portfolio', (
               <div className="flex flex-col gap-5">
                 {data.portfolio.map((p, i) => (
                   <div key={i} className="flex flex-col gap-0.5">
                     <p className="text-[11px] font-black text-slate-800 uppercase">{p.name}</p>
                     <p className="text-[10px] text-blue-500 font-bold">{p.url}</p>
                   </div>
                 ))}
               </div>
            ))}

            {renderRightSection('references', 'References', (
              <div className="flex flex-col gap-8 pb-12">
                {data.references.map(ref => (
                  <div key={ref.id} className="flex flex-col gap-1 border-l-2 border-[#1f4e5f]/20 pl-4">
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-wide leading-none">{ref.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 italic mb-1">{ref.position} / {ref.company}</p>
                    <p className="text-[10px] font-black text-[#1f4e5f] break-all">{ref.email}</p>
                  </div>
                ))}
              </div>
            ))}
        </main>
      </div>
    </div>
  );
};
