'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { Phone, Mail, MapPin, Globe, User, Briefcase, GraduationCap, Rocket, Quote, Link, Award, Trophy, Shield, BookOpen, Heart, Cpu, Languages, Smile, Landmark } from 'lucide-react';

export const JohnTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const firstName = data.personalInfo.fullName ? data.personalInfo.fullName.split(' ')[0] : 'OLIVIA';
  const lastName = data.personalInfo.fullName ? data.personalInfo.fullName.split(' ').slice(1).join(' ') : 'WILSON';

  const renderSidebarSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-4" data-section-id={id}>
        <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] border-b border-white/5 pb-2">{title}</h2>
        {content}
      </section>
    );
  };

  const renderMainSection = (id: string, title: string, content: React.ReactNode) => {
    if (!isSelected(id)) return null;
    return (
      <section className="flex flex-col gap-6" data-section-id={id}>
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] bg-[#84cc16]/5 px-3 py-1 rounded">{title}</span>
        </div>
        {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#444] leading-tight select-none rounded-[2.5rem] overflow-hidden">
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="sideWave" clipPathUnits="objectBoundingBox">
            <path d="M1,0 L1,1 L0.1,1 C0.1,1 0,0.9 0,0.7 C0,0.5 0.2,0.4 0.2,0.25 C0.2,0.1 0.1,0 0.1,0 L1,0 Z" />
          </clipPath>
          <clipPath id="greenWave" clipPathUnits="objectBoundingBox">
            <path d="M1,0 L1,1 L0,1 C0,1 0.1,0.9 0.1,0.7 C0.1,0.5 -0.1,0.4 -0.1,0.25 C-0.1,0.1 0,0 0,0 L1,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <header className="px-12 pt-12 pb-6 flex flex-col gap-1 relative border-b border-slate-400">
         <div className="flex items-baseline gap-4">
            <h1 className="text-6xl font-[900] tracking-[-0.03em] text-slate-800 uppercase leading-none">{firstName}</h1>
            <h1 className="text-6xl font-[300] italic tracking-[0.05em] uppercase leading-none text-[#84cc16]" 
                style={{ WebkitTextStroke: '1.5px #84cc16', color: 'transparent' }}>{lastName}</h1>
         </div>
         <div className="flex flex-col gap-2 mt-1">
           <div className="flex items-center gap-4">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] leading-none">{data.personalInfo.jobTitle || 'MARKETING MANAGER'}</p>
              <div className="h-[1px] flex-1 bg-slate-300 max-w-[300px]" />
           </div>
           {data.personalInfo.affiliation && (
             <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] leading-none opacity-80">{data.personalInfo.affiliation}</p>
           )}
         </div>
      </header>

      <div className="flex flex-1 relative min-h-[900px]">
          <main className="flex-[1.6] p-12 pr-24 flex flex-col gap-12 bg-white">
              {renderMainSection('experience', 'Experience', (
                <div className="flex flex-col gap-8">
                   {data.experience.map((exp, i) => (
                    <div key={exp.id} className="flex flex-col gap-3">
                       <div className="flex flex-col gap-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{exp.startDate} - {exp.endDate}</span>
                          <div className="flex">
                             <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${i === 0 ? 'bg-[#84cc16] border-[#84cc16] text-white' : 'bg-slate-300 border-slate-400 text-slate-500'}`}>
                                {exp.jobTitle}
                             </div>
                          </div>
                          <span className="text-[10px] font-bold text-slate-500 mt-0.5 ml-2 italic">{exp.company}</span>
                       </div>
                        <div className="flex flex-col gap-2 pl-2">
                           {exp.description.map((point, i) => (
                              <p key={i} className="text-[11px] leading-[1.6] text-slate-500 font-medium">• {point}</p>
                           ))}
                        </div>
                    </div>
                   ))}
                </div>
              ))}

              {renderMainSection('internships', 'Internships', (
                <div className="flex flex-col gap-6">
                   {data.internships.map(intern => (
                    <div key={intern.id} className="flex flex-col gap-1">
                       <h3 className="text-[11px] font-black text-slate-800 uppercase">{intern.role} / {intern.company}</h3>
                       <p className="text-[10px] leading-[1.6] text-slate-500 italic">{intern.description}</p>
                    </div>
                   ))}
                </div>
              ))}

              {renderMainSection('projects', 'Projects', (
                <div className="flex flex-col gap-6">
                   {data.projects.map(proj => (
                    <div key={proj.id} className="flex flex-col gap-1">
                       <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{proj.name}</h3>
                       {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] leading-[1.6] text-slate-500">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] leading-[1.6] text-slate-500">{proj.description}</p>
                      )}
                    </div>
                   ))}
                </div>
              ))}

              {renderMainSection('education', 'Education', (
                <div className="flex flex-col gap-0 relative pl-4 border-l border-slate-400 ml-2">
                  {data.education.map(edu => (
                    <div key={edu.id} className="flex flex-col gap-1.5 relative mb-6">
                       <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#84cc16] border-2 border-white ring-2 ring-slate-50" />
                       <div className="flex justify-between items-baseline">
                          <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{edu.degree}</h3>
                          <span className="text-[9px] font-black text-slate-400 uppercase italic">{edu.graduationDate}</span>
                       </div>
                       <p className="text-[10px] font-bold text-slate-400 uppercase italic">{edu.school}</p>
                    </div>
                  ))}
                </div>
              ))}

              <div className="grid grid-cols-2 gap-y-10 gap-x-12 pb-12">
                {renderMainSection('achievements', 'Honors', (
                  <ul className="flex flex-col gap-2">
                    {data.achievements.map((ach, i) => <li key={i} className="text-[11px] text-slate-500 leading-relaxed">• {ach}</li>)}
                  </ul>
                ))}
                {renderMainSection('leadership', 'Leadership', (
                  <ul className="flex flex-col gap-2">
                    {data.leadership.map((lead, i) => <li key={i} className="text-[11px] text-slate-500 leading-relaxed">• {lead}</li>)}
                  </ul>
                ))}
                {renderMainSection('publications', 'Research', (
                   <ul className="flex flex-col gap-2">
                    {data.publications.map((pub, i) => <li key={i} className="text-[11px] text-slate-500 italic">• {pub}</li>)}
                   </ul>
                ))}
                {renderMainSection('volunteering', 'Cause', (
                   <ul className="flex flex-col gap-2">
                    {data.volunteering.map((vol, i) => <li key={i} className="text-[11px] text-slate-500 leading-relaxed">• {vol}</li>)}
                   </ul>
                ))}
                {renderMainSection('certifications', 'Certification', (
                   <ul className="flex flex-col gap-2">
                    {data.certifications.map((cert, i) => <li key={i} className="text-[11px] text-slate-500 leading-relaxed flex items-center gap-2">• {cert}</li>)}
                   </ul>
                ))}
                {renderMainSection('affiliations', 'Members', (
                   <ul className="flex flex-col gap-2">
                    {data.affiliations.map((aff, i) => <li key={i} className="text-[11px] text-slate-500 uppercase tracking-tighter">- {aff}</li>)}
                   </ul>
                ))}
              </div>
          </main>

          <aside className="relative w-[340px] bg-[#1c222d] text-white">
              <div className="absolute inset-0 bg-[#84cc16] -left-4 z-0" style={{ clipPath: 'url(#greenWave)' }} />
              <div className="absolute inset-0 bg-[#1c222d] z-10" style={{ clipPath: 'url(#sideWave)' }} />

              <div className="relative z-20 flex flex-col p-12 pt-16 gap-12">
                  <div className="flex flex-col items-center -ml-16 mb-4">
                    <div className="w-48 h-48 rounded-full border-[8px] border-[#84cc16] p-1 bg-[#1c222d]">
                        <div className="w-full h-full rounded-full overflow-hidden bg-slate-800 flex items-center justify-center">
                            {data.personalInfo.photoUrl ? (
                                <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover shrink-0" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-500 font-black uppercase text-[10px]">Photo</div>
                            )}
                        </div>
                    </div>
                  </div>

                  {renderSidebarSection('summary', 'Profile', (
                    <p className="text-[11px] leading-[1.8] text-slate-400 font-medium">{data.summary}</p>
                  ))}

                  <section className="flex flex-col gap-6">
                     <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#84cc16] border-b border-white/5 pb-2">Contact</h2>
                     <div className="flex flex-col gap-5">
                        <ContactItem label="Ph" value={`${data.personalInfo.countryCode} ${data.personalInfo.phone}`}><Phone className="w-3.5 h-3.5 text-[#84cc16]" /></ContactItem>
                        <ContactItem label="Em" value={data.personalInfo.email}><Mail className="w-3.5 h-3.5 text-[#84cc16]" /></ContactItem>
                        <ContactItem label="Loc" value={data.personalInfo.location}><MapPin className="w-3.5 h-3.5 text-[#84cc16]" /></ContactItem>
                     </div>
                  </section>

                  {renderSidebarSection('skills', 'Skills', (
                    <div className="flex flex-col gap-3">
                       {data.skills.map((skill, i) => (
                          <div key={i} className="flex items-center justify-between group">
                             <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider font-sans">{skill.name}</span>
                             <div className="flex gap-1.5">
                                {[1,2,3,4,5].map(d => (
                                   <div key={d} className={`w-2 h-2 rounded-full ${skill.level >= d ? 'bg-[#84cc16]' : 'bg-slate-700 opacity-30'}`} />
                                ))}
                             </div>
                          </div>
                       ))}
                    </div>
                  ))}

                  {renderSidebarSection('tech_proficiency', 'Tech', (
                    <div className="flex flex-wrap gap-2">
                       {data.techProficiency.map((tech, i) => <span key={i} className="px-2 py-1 bg-white/5 rounded text-[9px] font-bold text-slate-300 uppercase">{tech}</span>)}
                    </div>
                  ))}

                  {renderSidebarSection('languages', 'Languages', (
                    <div className="flex flex-col gap-3">
                       {data.languages.map((lang, i) => <p key={i} className="text-[11px] font-bold uppercase text-slate-400 tracking-widest">{lang}</p>)}
                    </div>
                  ))}

                  {renderSidebarSection('interests', 'Attitude', (
                    <div className="flex flex-col gap-3">
                       {data.interests.map((int, i) => <p key={i} className="text-[11px] text-slate-500 italic lowercase">{int}</p>)}
                    </div>
                  ))}

                  {renderSidebarSection('portfolio', 'Profiles', (
                    <div className="flex flex-col gap-3">
                       {data.portfolio.map((p, i) => (
                        <div key={i} className="flex flex-col gap-0.5">
                           <p className="text-[10px] font-black text-slate-300 uppercase">{p.name}</p>
                           <p className="text-[9px] text-[#84cc16] break-all">{p.url}</p>
                        </div>
                       ))}
                    </div>
                  ))}

                  {renderSidebarSection('references', 'Testimony', (
                    <div className="flex flex-col gap-6">
                       {data.references.map(ref => (
                        <div key={ref.id} className="flex flex-col gap-0.5">
                           <h4 className="text-[10px] font-black text-slate-300 uppercase">{ref.name}</h4>
                           <p className="text-[9px] font-bold text-slate-500 italic">{ref.position} / {ref.company}</p>
                        </div>
                       ))}
                    </div>
                  ))}
              </div>
          </aside>
      </div>
    </div>
  );
};

function ContactItem({ children, label, value }: { children: React.ReactNode, label: string, value: string }) {
    return (
        <div className="flex gap-3.5 items-start">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">{children}</div>
            <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-black text-[#84cc16] uppercase tracking-wider">{label}</span>
                <span className="text-[10px] font-medium text-slate-400 leading-tight break-all">{value}</span>
            </div>
        </div>
    );
}
