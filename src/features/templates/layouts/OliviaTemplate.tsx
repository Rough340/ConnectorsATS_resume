'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

export const OliviaTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);
  const monogram = data.personalInfo.fullName ? data.personalInfo.fullName.split(' ').map(n => n[0]).join('') : 'OW';

  const renderSidebarSection = (id: string, title: string, char: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-6" data-section-id={id}>
        <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-800">
          <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">{char}</span>
          {title}
        </h2>
        {content}
      </section>
    );
  };

  const renderMainSection = (id: string, title: string, char: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-8" data-section-id={id}>
        <h2 className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-800">
          <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">{char}</span>
          {title}
        </h2>
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-serif text-[#444] rounded-[2.5rem] overflow-hidden">
      {/* Monogram Header */}
      <header className="relative py-16 flex flex-col items-center justify-center border-b border-slate-400 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
          <span className="text-[20rem] font-bold italic transform -rotate-12 translate-y-8 text-slate-300">{monogram}</span>
        </div>
        <h1 className="text-5xl font-light tracking-[0.2em] uppercase text-slate-800 mb-2 relative z-10 text-center">
          {data.personalInfo.fullName || 'OLIVIA WILSON'}
        </h1>
        <div className="flex flex-col items-center gap-1 relative z-10">
          <p className="text-sm font-medium tracking-[0.4em] uppercase text-slate-400 leading-none text-center">
            {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
          </p>
          {data.personalInfo.affiliation && (
            <p className="text-sm font-medium tracking-[0.4em] uppercase text-slate-400 leading-none text-center mt-2 opacity-80">
              {data.personalInfo.affiliation}
            </p>
          )}
        </div>
      </header>

      <div className="grid grid-cols-[1.2fr_2fr] flex-1">
        {/* Sidebar */}
        <aside className="border-r border-slate-400 p-10 flex flex-col gap-12 shrink-0">
          {renderSidebarSection('contact', 'Contact', 'C', (
            <div className="flex flex-col gap-3 text-[11px] text-slate-500 leading-relaxed font-sans">
              <p>{data.personalInfo.countryCode} {data.personalInfo.phone}</p>
              <p>{data.personalInfo.email}</p>
              <p>{data.personalInfo.location}</p>
            </div>
          ))}

          {renderSidebarSection('education', 'Education', 'E', (
            <div className="flex flex-col gap-8 font-sans">
              {data.education.map(edu => (
                <div key={edu.id} className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-400">{edu.graduationDate}</span>
                  <span className="text-[11px] font-black uppercase text-slate-700">{edu.school}</span>
                  <p className="text-[11px] text-slate-500 italic">{edu.degree}</p>
                </div>
              ))}
            </div>
          ))}

          {renderSidebarSection('skills', 'Skills', 'S', (
            <ul className="flex flex-col gap-2 text-[11px] text-slate-500 font-sans list-disc ml-4">
              {data.skills.map((skill, i) => <li key={i} className="">{skill.name}</li>)}
            </ul>
          ))}

          {renderSidebarSection('tech_proficiency', 'Tech', 'T', (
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

          {renderSidebarSection('languages', 'Languages', 'L', (
            <div className="flex flex-col gap-2 text-[11px] text-slate-500 font-sans">
              {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="uppercase tracking-widest font-bold">{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
            </div>
          ))}

          {renderSidebarSection('interests', 'Interests', 'I', (
            <div className="flex flex-col gap-2 text-[11px] text-slate-500 font-sans italic">
              {data.interests.map((int, i) => <p key={i}>{int}</p>)}
            </div>
          ))}

          {renderSidebarSection('portfolio', 'Portfolio', 'P', (
            <div className="flex flex-col gap-3 text-[10px] font-sans">
              {data.portfolio.map((p, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="font-black text-slate-700 uppercase">{p.name}</p>
                  <p className="text-blue-400 break-all">{p.url}</p>
                </div>
              ))}
            </div>
          ))}
        </aside>

        {/* Main Content */}
        <main className="p-10 flex flex-col gap-12 overflow-hidden">
          {renderMainSection('summary', 'Profile', 'P', (
            <p className="text-[12px] leading-[1.8] text-slate-600 font-sans">{data.summary}</p>
          ))}

          {renderMainSection('experience', 'Experience', 'W', (
            <div className="flex flex-col gap-10 font-sans">
               {data.experience.map(exp => (
                 <div key={exp.id} className="flex flex-col gap-2 relative">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-[13px] font-black uppercase text-slate-800">{exp.company}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 italic mb-2">{exp.jobTitle}</span>
                    <div className="flex flex-col gap-2 pl-4">
                      {exp.description.map((point, i) => (
                        <p key={i} className="text-[11px] leading-[1.7] text-slate-500 font-medium whitespace-pre-wrap">• {point}</p>
                      ))}
                    </div>
                 </div>
               ))}
            </div>
          ))}

          {renderMainSection('projects', 'Projects', 'R', (
            <div className="flex flex-col gap-8 font-sans">
               {data.projects.map(proj => (
                 <div key={proj.id} className="flex flex-col gap-1">
                    <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-wide">{proj.name}</h3>
                    {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.7] text-slate-600">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.7] text-slate-600">{proj.description}</p>
                      )}
                 </div>
               ))}
            </div>
          ))}

          {renderMainSection('internships', 'Internships', 'I', (
            <div className="flex flex-col gap-8 font-sans">
               {data.internships.map(intern => (
                <div key={intern.id} className="flex flex-col gap-1">
                  {(intern.role || intern.company) && (
                     <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-wide">
                       {intern.role}{intern.role && intern.company && ' / '}{intern.company}
                     </h3>
                   )}
                  {(intern.startDate || intern.endDate) && (
                     <p className="text-[10px] text-slate-400 italic mb-2">
                       {intern.startDate}{intern.startDate && intern.endDate && ' - '}{intern.endDate}
                     </p>
                   )}
                  {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.7] text-slate-600">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.7] text-slate-600">{intern.description}</p>
                      )}
                </div>
               ))}
            </div>
          ))}

          {/* CUSTOM SECTIONS */}
          <CustomSectionsRenderer 
            data={data} 
            renderSection={(id, title, content) => renderMainSection(id, title, title.charAt(0).toUpperCase(), content)} 
          />

          {(() => {
            const bottomSections = ['certifications', 'achievements', 'leadership', 'publications', 'volunteering', 'affiliations', 'references'];
            const activeBottomCount = bottomSections.filter(id => isSelected(id)).length;
            
            if (activeBottomCount === 0) return null;

            return (
              <div className={`grid ${activeBottomCount === 1 ? 'grid-cols-1' : 'grid-cols-2'} gap-x-12 gap-y-12 pb-12`}>
            {renderMainSection('certifications', 'Certification', 'C', (
              <ul className="flex flex-col gap-2 list-disc ml-4 font-sans text-slate-500">
                {data.certifications.map((cert, i) => <li key={i} className="text-[11px] leading-[1.7] text-slate-600">{cert}</li>)}
              </ul>
            ))}
            {renderMainSection('achievements', 'Achievements', 'A', (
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
            {renderMainSection('leadership', 'Leadership', 'L', (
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
                      <p key={i} className="text-[11px] text-slate-600 font-medium">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
            {renderMainSection('publications', 'Publications', 'P', (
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
            {renderMainSection('volunteering', 'Volunteering', 'V', (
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
            {renderMainSection('affiliations', 'Affiliations', 'M', (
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
            {renderMainSection('references', 'References', 'Q', (
              <div className="flex flex-col gap-6 font-sans">
                {data.references.map(ref => (
                  <div key={ref.id} className="flex flex-col gap-0.5">
                    <h4 className="text-[12px] font-black text-slate-800 uppercase leading-none">{ref.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 italic mb-1">{ref.position} / {ref.company}</p>
                    <p className="text-[10px] font-black text-slate-400">{ref.email}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
            );
          })()}
        </main>
      </div>
    </div>
  );
};
