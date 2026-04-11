'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

export const SebastianTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-4 font-sans" data-section-id={id}>
        <h2 className="text-xs font-black uppercase tracking-[0.25em] text-slate-800">{title}</h2>
        <div className="w-16 h-0.5 bg-slate-900 mb-2" />
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-serif text-[#333] px-16 py-16 rounded-[2.5rem] overflow-hidden">
      {/* Header - (CONTACT INFORMATION - M) */}
      <header className="flex flex-col items-center gap-6 mb-12 border-b border-[#eee] pb-10">
        <h1 className="text-5xl font-black tracking-[-0.04em] text-slate-900 uppercase text-center">
          {data.personalInfo.fullName || 'OLIVIA WILSON'}
        </h1>
        <p className="text-base font-bold text-slate-500 uppercase tracking-[0.2em] italic text-center">
          {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
        </p>
        {data.personalInfo.affiliation && (
          <p className="text-base font-bold text-slate-500 uppercase tracking-[0.2em] italic text-center opacity-80 mt-1">
            {data.personalInfo.affiliation}
          </p>
        )}
        
        <div className="flex flex-wrap justify-center items-center gap-10 mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-slate-400 font-black text-xs">📞</span> {data.personalInfo.countryCode} {data.personalInfo.phone}
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-slate-400 font-black text-xs">✉</span> {data.personalInfo.email}
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-slate-400 font-black text-xs">📍</span> {data.personalInfo.location}
          </div>
        </div>
      </header>

      {/* Full Width Content */}
      <div className="flex flex-col gap-12 max-w-4xl mx-auto w-full flex-1">
        {/* SUMMARY (M) */}
        {renderSection('summary', 'About Me', (
            <p className="text-[11px] leading-[1.8] text-slate-600 font-medium">{data.summary}</p>
        ))}

        {/* EXPERIENCE (M) */}
        {renderSection('experience', 'Experience', (
            <div className="grid grid-cols-1 gap-10">
              {data.experience.map(exp => (
                <div key={exp.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-baseline mb-1">
                     <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide">{exp.jobTitle}</h3>
                     <span className="text-[10px] font-bold text-slate-500">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 uppercase italic mb-2 tracking-widest">{exp.company}</div>
                  <div className="flex flex-col gap-2 ml-4 border-l-2 border-slate-400 pl-6 border-dotted">
                    {exp.description.map((point, i) => (
                      <p key={i} className="text-[11px] leading-[1.7] text-slate-600 font-medium whitespace-pre-wrap">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
        ))}

        {/* INTERNSHIPS (O) */}
        {renderSection('internships', 'Internships', (
            <div className="grid grid-cols-1 gap-8">
              {data.internships.map(intern => (
                <div key={intern.id} className="flex flex-col gap-1">
                  {(intern.role || intern.company) && (
                     <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-wide">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                  {(intern.startDate || intern.endDate) && (
                     <p className="text-[10px] text-slate-500 italic mb-1">{intern.startDate}{intern.startDate && intern.endDate && ' - '}{intern.endDate}</p>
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

        {/* PROJECTS (O) */}
        {renderSection('projects', 'Projects', (
            <div className="grid grid-cols-1 gap-8">
              {data.projects.map(proj => (
                <div key={proj.id} className="flex flex-col gap-1">
                  <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-wide">{proj.name}</h3>
                  {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.7] text-slate-600 italic">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.7] text-slate-600 italic">{proj.description}</p>
                      )}
                </div>
              ))}
            </div>
        ))}

        {/* EDUCATION (M) */}
        {renderSection('education', 'Education', (
            <div className="grid grid-cols-1 gap-8">
              {data.education.map(edu => (
                  <div key={edu.id} className="flex flex-col gap-1">
                     <div className="flex justify-between items-baseline">
                        <span className="text-[11px] font-black uppercase text-slate-800">{edu.school}</span>
                        <span className="text-[10px] font-bold text-slate-500">{edu.graduationDate}</span>
                     </div>
                     <p className="text-[11px] text-slate-500 italic uppercase tracking-tighter">{edu.degree}</p>
                  </div>
              ))}
            </div>
        ))}

        {/* CUSTOM SECTIONS */}
        <CustomSectionsRenderer data={data} renderSection={renderSection} />

        {/* SKILLS (M) */}
        {renderSection('skills', 'Skills', (
            <div className="grid grid-cols-3 gap-y-4 gap-x-12">
              {data.skills.map((skill, i) => (
                <div key={i} className="flex items-center gap-3">
                   <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                   <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{skill.name}</span>
                </div>
              ))}
            </div>
        ))}

        {/* REMAINING OPTIONAL SECTIONS (ACHIEVEMENTS, LEADERSHIP, PUBLICATIONS, VOLUNTEERING, TECH, LANGUAGES, INTERESTS, PORTFOLIO, AFFILIATIONS, REFERENCES) */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-12 pb-12">
            {renderSection('achievements', 'Achievements', (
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
            {renderSection('publications', 'Publications', (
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
            {renderSection('volunteering', 'Volunteering', (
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
            {renderSection('certifications', 'Certification', (
               <ul className="flex flex-col gap-3">
                 {data.certifications.map((cert, i) => <li key={i} className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-4"><div className="w-1.5 h-1.5 bg-slate-900 rounded-full" /> {cert}</li>)}
               </ul>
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
               <div className="flex flex-col gap-2">
                  {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="text-[11px] font-bold text-slate-500 uppercase">{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
               </div>
            ))}
            {renderSection('interests', 'Interests', (
               <div className="flex flex-col gap-2">
                  {data.interests.map((int, i) => <p key={i} className="text-[11px] text-slate-500 italic">{int}</p>)}
               </div>
            ))}
            {renderSection('portfolio', 'Portfolio', (
               <div className="flex flex-col gap-4">
                  {data.portfolio.map((p, i) => (
                    <div key={i} className="flex flex-col gap-0.5">
                       <p className="text-[11px] font-black text-slate-800 uppercase tracking-tight">{p.name}</p>
                       <p className="text-[9px] text-blue-500 font-bold">{p.url}</p>
                    </div>
                  ))}
               </div>
            ))}
            {renderSection('affiliations', 'Affiliations', (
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
            {renderSection('references', 'References', (
               <div className="flex flex-col gap-8">
                  {data.references.map(ref => (
                      <div key={ref.id} className="flex flex-col gap-1 border-l-2 border-slate-400 pl-4">
                          <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-wide">{ref.name}</h4>
                          <p className="text-[9px] font-bold text-slate-400 uppercase italic mb-1">{ref.position} / {ref.company}</p>
                          <p className="text-[10px] font-black text-slate-400">{ref.email}</p>
                      </div>
                  ))}
               </div>
            ))}
        </div>
      </div>
    </div>
  );
};
