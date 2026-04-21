'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';
import { MapPin, Mail, Phone, Globe, User, Briefcase, GraduationCap, Rocket, Quote, Link, Heart, Award, BookOpen, LayoutGrid } from 'lucide-react';

export const SophieTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSidebarSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-6" data-section-id={id}>
        <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900 flex items-center justify-center gap-3">
          <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
          {title}
          <div className="w-1.5 h-1.5 border-2 border-slate-900 rotate-45 shrink-0" />
        </h2>
        {content}
      </section>
    );
  };

  const renderMainSection = (id: string, title: string, icon: React.ReactNode, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-8" data-section-id={id}>
        <div className="flex items-center gap-4">
          <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center shadow-sm">
            {icon}
          </div>
          <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">{title}</h2>
        </div>
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#333] p-12 rounded-[2.5rem] overflow-hidden">
      {/* Header - (CONTACT INFORMATION - M) */}
      <header className="flex flex-col items-center gap-6 mb-16 pt-4 shrink-0">
        <h1 className="text-[36px] font-light tracking-[0.2em] uppercase text-slate-800 leading-none text-center">
          {data.personalInfo.fullName || 'OLIVIA WILSON'}
        </h1>
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] leading-none">
               {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
            </span>
            {data.personalInfo.affiliation && (
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] leading-none opacity-80">
                 {data.personalInfo.affiliation}
              </span>
            )}
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em]">
             <div className="flex items-center gap-2 whitespace-nowrap"><MapPin className="w-3.5 h-3.5 shrink-0" /> {data.personalInfo.location || 'City, Country'}</div>
             <div className="flex items-center gap-2 whitespace-nowrap"><Phone className="w-3.5 h-3.5 shrink-0" /> {data.personalInfo.countryCode || '+91'} {data.personalInfo.phone || '8340544678'}</div>
             <div className="flex items-center gap-2 whitespace-nowrap"><Mail className="w-3.5 h-3.5 shrink-0" /> {data.personalInfo.email || 'hello@email.com'}</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-[1fr_2.5fr] gap-12 flex-1 relative">
        <div className="absolute left-[28.5%] top-0 bottom-0 w-[1px] bg-slate-300" />
        
        {/* Left Sidebar */}
        <aside className="flex flex-col gap-12 text-center pt-2 shrink-0">
            {renderSidebarSection('skills', 'Skills', (
              <div className="flex flex-col gap-4 px-6 items-center">
                {data.skills.map((skill, i) => (
                  <div key={i} className="flex flex-col gap-2 w-full max-w-[140px]">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-700">{skill.name}</div>
                    <div className="h-[2.5px] w-full bg-slate-900/5 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-900 rounded-full" style={{ width: `${(skill.level / 5) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {renderSidebarSection('tech_proficiency', 'Tech', (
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

            {renderSidebarSection('languages', 'Language', (
              <div className="flex flex-col gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p>{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
              </div>
            ))}

            {renderSidebarSection('interests', 'Passion', (
              <div className="flex flex-col gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {data.interests.map((int, i) => <p key={i}>{int}</p>)}
              </div>
            ))}

            {renderSidebarSection('portfolio', 'Profiles', (
              <div className="flex flex-col gap-4 text-[9px] font-bold">
                {data.portfolio.map((p, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <p className="text-slate-900 uppercase tracking-tighter">{p.name}</p>
                    <p className="text-slate-400 italic lowercase break-all">{p.url}</p>
                  </div>
                ))}
              </div>
            ))}






        </aside>

        {/* Right Main Column */}
        <main className="flex flex-col gap-14 font-sans pl-12 overflow-hidden">
            {renderMainSection('summary', 'Profile', <User size={12} className="text-white" />, (
               <p className="text-[12px] leading-[1.85] text-slate-500 font-bold whitespace-pre-wrap">{data.summary}</p>
            ))}

            {renderMainSection('experience', 'Employment', <Briefcase size={11} className="text-white" />, (
              <div className="flex flex-col gap-12 relative">
                <div className="absolute left-[11.5px] top-4 bottom-0 w-[1px] bg-slate-300" />
                {data.experience.map(exp => (
                  <div key={exp.id} className="flex flex-col gap-6 pl-10 relative">
                    <div className="absolute left-0 top-1 w-6 h-6 flex items-center justify-center bg-white z-10">
                      <div className="w-2.5 h-2.5 rounded-full border border-slate-900 bg-white" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-[12px] font-black text-slate-900 uppercase tracking-wide leading-tight">{exp.jobTitle}</h3>
                      <p className="text-[10px] font-black text-slate-600 mt-1 uppercase tracking-widest italic">{exp.company} • {exp.startDate} — {exp.endDate}</p>
                    </div>
                    <div className="flex flex-col gap-1 pl-4 border-l border-slate-400 ml-1.5 flex-1 pt-1">
                       {exp.description.map((point, i) => (
                          <p key={i} className="text-[11px] leading-[1.6] text-slate-500 font-medium whitespace-pre-wrap">• {point}</p>
                       ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {renderMainSection('projects', 'Projects', <Globe size={11} className="text-white" />, (
              <div className="flex flex-col gap-8 pl-10">
                {data.projects.map(proj => (
                  <div key={proj.id} className="flex flex-col gap-1">
                    <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wide">{proj.name}</h3>
                    {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.75] text-slate-500 font-bold italic opacity-70">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.75] text-slate-500 font-bold italic opacity-70">{proj.description}</p>
                      )}
                  </div>
                ))}
            </div>
            ))}

            {renderMainSection('internships', 'Internship', <Rocket size={11} className="text-white" />, (
              <div className="flex flex-col gap-8 pl-10">
                {data.internships.map(intern => (
                  <div key={intern.id} className="flex flex-col gap-1">
                    {(intern.role || intern.company) && (
                     <h3 className="text-[11px] font-black text-slate-900 uppercase">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                    {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.75] text-slate-500 font-bold">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.75] text-slate-500 font-bold">{intern.description}</p>
                      )}
                  </div>
                ))}
              </div>
            ))}

            {renderMainSection('education', 'Education', <GraduationCap size={12} className="text-white" />, (
              <div className="flex flex-col gap-8 pl-10">
                {data.education.map(edu => (
                  <div key={edu.id} className="flex flex-col gap-1.5">
                    <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-wide">{edu.degree} — {edu.school}</h3>
                    <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest italic">{edu.graduationDate}</p>
                  </div>
                ))}
              </div>
            ))}

            {/* CUSTOM SECTIONS */}
            <CustomSectionsRenderer 
              data={data} 
              renderSection={(id, title, content) => renderMainSection(id, title, <LayoutGrid size={11} className="text-white" />, content)} 
            />

            <div className="grid grid-cols-2 gap-x-12 gap-y-12 pb-12 pl-10">
                {renderMainSection('achievements', 'Honors', <Award size={12} className="text-white" />, (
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
                {renderMainSection('leadership', 'Leader', <Briefcase size={10} className="text-white" />, (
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
                {renderMainSection('publications', 'Research', <BookOpen size={12} className="text-white" />, (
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
                {renderMainSection('volunteering', 'Volunteering', <Heart size={11} className="text-white" />, (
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
                {renderMainSection('affiliations', 'Memberships', <Briefcase size={11} className="text-white" />, (
                  <div className="flex flex-col gap-6 font-sans pl-10">
                    {data.affiliations.map(aff => (
                      <div key={aff.id} className="flex flex-col gap-1">
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wide">{aff.organization}</h3>
                          {(aff.startDate || aff.endDate) && (
                            <span className="text-[9px] font-bold text-slate-400 uppercase">{aff.startDate}{aff.startDate && aff.endDate && ' - '}{aff.endDate}</span>
                          )}
                        </div>
                        <div className="flex flex-col gap-1 ml-4 border-l border-slate-200 pl-4">
                          {aff.description.map((point, i) => (
                            <p key={i} className="text-[11px] leading-[1.6] text-slate-500 font-medium">• {point}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
                {renderSidebarSection('certifications', 'Certification', (
                  <ul className="flex flex-col gap-2 pt-2 items-center">
                    {data.certifications.map((cert, i) => <li key={i} className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-400 w-full pb-1">{cert}</li>)}
                  </ul>
                ))}
                {renderMainSection('references', 'Testimony', <Quote size={11} className="text-white" />, (
                  <div className="flex flex-col gap-8 pb-12 pl-10">
                      {data.references.map(ref => (
                          <div key={ref.id} className="flex flex-col gap-0.5">
                              <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-wide">{ref.name}</h3>
                              <p className="text-[9px] font-bold text-slate-400 italic leading-none">{ref.position} — {ref.company}</p>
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
