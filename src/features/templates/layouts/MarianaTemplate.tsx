'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';

export const MarianaTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSidebarSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-6 font-sans" data-section-id={id}>
        <h2 className="text-sm font-black uppercase tracking-[0.2em] border-b border-white/10 pb-4">{title}</h2>
        {content}
      </section>
    );
  };

  const renderMainSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-8 font-sans" data-section-id={id}>
        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{title}</h2>
        {content}
      </section>
    );
  };

  return (
    <div className="flex bg-white min-h-full font-serif text-[#333] flex-1 rounded-[2.5rem] overflow-hidden">
      {/* Dark Sidebar */}
      <aside className="w-80 bg-[#1e293b] text-white p-12 flex flex-col gap-12 self-stretch shrink-0">
        <div className="flex flex-col items-center gap-6">
            <div className="w-40 h-40 rounded-full border-4 border-white/20 overflow-hidden bg-slate-700 flex items-center justify-center">
              {data.personalInfo.photoUrl ? (
                <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl font-black text-white opacity-20 uppercase tracking-tighter">Photo</span>
              )}
            </div>
            <div className="w-16 h-1 bg-white/20 rounded-full" />
        </div>

        {isSelected('contact') && (
          <section className="flex flex-col gap-6">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] border-b border-white/10 pb-4">Contact</h2>
              <div className="flex flex-col gap-4 text-[11px] font-sans leading-relaxed text-slate-300">
                 <div>
                   <p className="font-bold text-white uppercase tracking-widest mb-1">Phone</p>
                   <p>{data.personalInfo.countryCode} {data.personalInfo.phone}</p>
                 </div>
                 <div>
                   <p className="font-bold text-white uppercase tracking-widest mb-1">Email</p>
                   <p className="break-all">{data.personalInfo.email}</p>
                 </div>
                 <div>
                   <p className="font-bold text-white uppercase tracking-widest mb-1">Address</p>
                   <p>{data.personalInfo.location}</p>
                 </div>
              </div>
          </section>
        )}

        {renderSidebarSection('education', 'Education', (
          <div className="flex flex-col gap-8">
             {data.education.map(edu => (
              <div key={edu.id} className="flex flex-col gap-2">
                 <p className="text-[10px] font-bold text-slate-400">{edu.graduationDate}</p>
                 <p className="text-[11px] font-black uppercase text-white tracking-wide">{edu.degree}</p>
                 <p className="text-[11px] text-slate-400 italic">{edu.school}</p>
              </div>
             ))}
          </div>
        ))}

        {renderSidebarSection('skills', 'Expertise', (
          <ul className="flex flex-col gap-2 text-[11px] text-slate-300 list-disc ml-4">
             {data.skills.map((skill, i) => <li key={i} className="">{skill.name}</li>)}
          </ul>
        ))}

        {renderSidebarSection('tech_proficiency', 'Tech Stack', (
                <div className="flex flex-wrap gap-2 mt-2">
                  {data.techProficiency.map((tech, i) => (
                    <div key={i} className="px-2 py-1 bg-white border border-slate-300 rounded text-[9px] font-black text-slate-500 uppercase flex flex-col gap-1 min-w-[80px]">
                      <span>{tech.name}</span>
                      <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-600 rounded-full" 
                          style={{ width: `${(tech.level / 10) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}

        {renderSidebarSection('languages', 'Languages', (
          <div className="flex flex-col gap-2 text-[11px] text-slate-300">
             {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="font-bold uppercase text-white">{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
          </div>
        ))}

        {renderSidebarSection('interests', 'Interests', (
          <div className="flex flex-col gap-2 text-[11px] text-slate-400 italic">
             {data.interests.map((int, i) => <li key={i} className="list-none">• {int}</li>)}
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
      <main className="flex-1 p-16 flex flex-col gap-12 bg-white min-h-full overflow-hidden">
        <header className="flex flex-col gap-2 border-b border-slate-400 pb-10">
          <h1 className="text-6xl font-black tracking-tight text-slate-900 uppercase">
             {data.personalInfo.fullName || 'OLIVIA Wilson'}
          </h1>
          <p className="text-xl font-bold text-slate-400 uppercase tracking-[0.3em] font-sans leading-none">
             {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
          </p>
          {data.personalInfo.affiliation && (
            <p className="text-xl font-bold text-slate-400 uppercase tracking-[0.3em] font-sans leading-none mt-2 opacity-80">
               {data.personalInfo.affiliation}
            </p>
          )}
          {isSelected('summary') && (
            <p className="mt-8 text-[12px] leading-[1.8] text-slate-600 font-sans max-w-2xl font-medium">
               {data.summary}
            </p>
          )}
        </header>

        {renderMainSection('experience', 'Experience', (
          <div className="flex flex-col gap-12">
             {data.experience.map(exp => (
              <div key={exp.id} className="flex flex-col gap-2 relative pl-8 border-l border-slate-400">
                  <div className="absolute top-2 -left-1.5 w-3 h-3 rounded-full border-2 border-slate-400 bg-white" />
                  <div className="flex justify-between items-baseline mb-2">
                     <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em]">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-[11px] font-bold text-slate-500 uppercase italic tracking-widest">{exp.company}</p>
                    <h3 className="text-lg font-black text-slate-800 uppercase tracking-wide">{exp.jobTitle}</h3>
                  </div>
                  <div className="flex flex-col gap-2 ml-4 border-l-2 border-slate-400 pl-6 border-dotted">
                     {exp.description.map((point, i) => (
                        <p key={i} className="text-[11px] leading-[1.7] text-slate-500 font-medium">• {point}</p>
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
                     <h3 className="text-lg font-black text-slate-800 uppercase tracking-wide">{intern.role}{intern.role && intern.company && ' / '}{intern.company}</h3>
                   )}
                  {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.8] text-slate-500 italic uppercase">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.8] text-slate-500 italic uppercase">{intern.description}</p>
                      )}
              </div>
             ))}
          </div>
        ))}

             {renderMainSection('projects', 'Projects', (
               <div className="flex flex-col gap-8">
                  {data.projects.map(proj => (
                   <div key={proj.id} className="flex flex-col gap-1">
                       <h3 className="text-lg font-black text-slate-800 uppercase tracking-wide">{proj.name}</h3>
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

             <CustomSectionsRenderer data={data} renderSection={renderMainSection} />


        <div className="grid grid-cols-2 gap-x-12 gap-y-12 pb-12">
            {renderMainSection('achievements', 'Achievements', (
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
                      <p key={i} className="text-[11px] text-slate-600 font-medium">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
            {renderMainSection('publications', 'Publications', (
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
              <ul className="flex flex-col gap-2 mt-2">
                {data.certifications.map((cert, i) => <li key={i} className="text-[11px] text-slate-500 font-black uppercase tracking-widest">• {cert}</li>)}
              </ul>
            ))}
            {renderMainSection('references', 'Reference', (
              <div className="flex flex-row flex-wrap gap-10 mt-2">
                 {data.references.map(ref => (
                  <div key={ref.id} className="flex flex-col gap-1">
                     <h4 className="text-sm font-black text-slate-800 uppercase tracking-wide">{ref.name}</h4>
                     <p className="text-[10px] font-bold text-slate-400 uppercase italic">{ref.position} / {ref.company}</p>
                     <p className="text-[10px] text-slate-500 mt-1">{ref.email}</p>
                  </div>
                 ))}
              </div>
            ))}
        </div>
      </main>
    </div>
  );
};
