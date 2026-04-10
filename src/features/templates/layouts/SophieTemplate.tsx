'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { MapPin, Mail, Phone, Globe, User, Briefcase, GraduationCap, Rocket, Quote, Link } from 'lucide-react';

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
              <div className="flex flex-wrap justify-center gap-2 px-4">
                {data.techProficiency.map((tech, i) => <span key={i} className="px-2 py-0.5 border border-slate-400 rounded text-[8.5px] font-bold text-slate-500 uppercase tracking-tighter">{tech}</span>)}
              </div>
            ))}

            {renderSidebarSection('languages', 'Language', (
              <div className="flex flex-col gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                {data.languages.map((lang, i) => <p key={i}>{lang}</p>)}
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

            {renderSidebarSection('affiliations', 'Members', (
              <div className="flex flex-col gap-2 text-[9px] font-black text-slate-400 uppercase tracking-tighter leading-none">
                {data.affiliations.map((aff, i) => <p key={i}>{aff}</p>)}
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
                    <h3 className="text-[11px] font-black text-slate-900 uppercase">{intern.role} / {intern.company}</h3>
                    <p className="text-[11px] leading-[1.75] text-slate-500 font-bold">{intern.description}</p>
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

            <div className="grid grid-cols-2 gap-x-12 gap-y-12 pb-12 pl-10">
                {renderMainSection('achievements', 'Honors', <Quote size={10} className="text-white" />, (
                  <ul className="flex flex-col gap-2 mt-2">
                    {data.achievements.map((ach, i) => <li key={i} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">• {ach}</li>)}
                  </ul>
                ))}
                {renderMainSection('leadership', 'Leader', <Briefcase size={10} className="text-white" />, (
                  <ul className="flex flex-col gap-2 mt-2">
                    {data.leadership.map((lead, i) => <li key={i} className="text-[10px] font-bold text-slate-400 uppercase">• {lead}</li>)}
                  </ul>
                ))}
                {renderMainSection('publications', 'Research', <Link size={10} className="text-white" />, (
                  <ul className="flex flex-col gap-2 mt-2">
                    {data.publications.map((pub, i) => <li key={i} className="text-[10px] text-slate-400 italic uppercase">• {pub}</li>)}
                  </ul>
                ))}
                {renderMainSection('volunteering', 'Causes', <User size={10} className="text-white" />, (
                  <ul className="flex flex-col gap-2 mt-2">
                    {data.volunteering.map((vol, i) => <li key={i} className="text-[10px] font-black text-slate-400 italic">• {vol}</li>)}
                  </ul>
                ))}
                {renderSidebarSection('certifications', 'Certification', (
                  <ul className="flex flex-col gap-2 pt-2 items-center">
                    {data.certifications.map((cert, i) => <li key={i} className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-400 w-full pb-1">{cert}</li>)}
                  </ul>
                ))}
                {renderMainSection('references', 'Testimony', <Quote size={11} className="text-white" />, (
                  <div className="flex flex-col gap-8 pb-12">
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
