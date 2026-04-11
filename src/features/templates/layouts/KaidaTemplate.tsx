'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';
import { Mail, Phone, MapPin, Globe, Share2, Calendar, GraduationCap, Trophy, Star, User, Briefcase, Code, Rocket, Shield, BookOpen, Heart, Cpu, Languages, Smile, Link, Landmark, Quote } from 'lucide-react';

export const KaidaTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => (data?.selectedSections || []).includes(id);

  const renderSection = (id: string, title: string, content: React.ReactNode, isTwoCol: boolean = false) => {
    if (!isSelected(id)) return null;
    return (
      <section className={`flex flex-col gap-6 ${isTwoCol ? '' : 'w-full'}`} data-section-id={id}>
          <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">{title}</h2>
          {content}
      </section>
    );
  };

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#333] p-12 gap-8 rounded-[2.5rem] overflow-hidden">
      
      {/* 🚀 Dynamic Header - (CONTACT INFORMATION - M) */}
      <header className="flex flex-col gap-8 pb-10 border-b border-slate-400">
        <div className="flex flex-col gap-1">
          <h1 className="text-5xl font-black tracking-tight text-slate-900 uppercase">
             {data.personalInfo.fullName || 'OLIVIA WILSON'}
          </h1>
          <p className="text-2xl font-bold text-[#ff7979] tracking-wider leading-none">
             {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
          </p>
          {data.personalInfo.affiliation && (
            <p className="text-2xl font-bold text-[#ff7979] tracking-wider mt-1 opacity-80 leading-none">
               {data.personalInfo.affiliation}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-y-6 gap-x-12 text-[11px] font-black text-slate-500 uppercase tracking-widest">
           <div className="flex items-center gap-4 whitespace-nowrap">
              <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center border border-slate-400 shadow-sm shrink-0"><Mail className="w-4 h-4 text-slate-500" /></div>
              {data.personalInfo.email}
           </div>
           <div className="flex items-center gap-4 whitespace-nowrap">
              <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center border border-slate-400 shadow-sm shrink-0"><Phone className="w-4 h-4 text-slate-500" /></div>
              {data.personalInfo.countryCode} {data.personalInfo.phone}
           </div>
           <div className="flex items-center gap-4 whitespace-nowrap">
              <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center border border-slate-400 shadow-sm shrink-0"><MapPin className="w-4 h-4 text-slate-500" /></div>
              {data.personalInfo.location || 'Indianapolis'}
           </div>
           {data.personalInfo.linkedin && (
             <div className="flex items-center gap-4 whitespace-nowrap">
                <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center border border-slate-400 shadow-sm shrink-0"><Globe className="w-4 h-4 text-slate-500" /></div>
                {data.personalInfo.linkedin}
             </div>
           )}
           {isSelected('portfolio') && data.portfolio.map((p, i) => (
             <div key={i} className="flex items-center gap-4 whitespace-nowrap">
                <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center border border-slate-400 shadow-sm shrink-0"><Link className="w-4 h-4 text-slate-500" /></div>
                {p.name}
             </div>
           ))}
        </div>
      </header>

      {/* 📐 Content Grid */}
      <div className="grid grid-cols-[1.8fr_1fr] gap-16 flex-1">
        
        {/* ⬅️ Left Column: Main Narrative */}
        <main className="flex flex-col gap-12 font-sans">
            {renderSection('summary', 'Profile Narrative', (
              <p className="text-[12px] leading-[1.85] text-slate-600 font-medium whitespace-pre-wrap italic bg-slate-50/50 p-6 rounded-2xl border border-slate-400">
                {data.summary}
              </p>
            ))}

            {renderSection('experience', 'Professional Trajectory', (
              <div className="flex flex-col gap-10">
                 {data.experience.map(exp => (
                  <div key={exp.id} className="flex flex-col gap-4 relative">
                      <div className="flex flex-col gap-1">
                           <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">{exp.jobTitle}</h3>
                           <p className="text-lg font-bold text-[#ff7979] uppercase tracking-wider">{exp.company}</p>
                           <div className="flex items-center gap-8 text-[10px] font-black text-slate-400 mt-2 uppercase tracking-[0.2em]">
                              <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-slate-400" /> {exp.startDate} - {exp.endDate}</div>
                           </div>
                      </div>
                      <div className="flex flex-col gap-2 ml-6 border-l-2 border-slate-400 pl-8 border-dotted">
                        {exp.description.map((point, i) => (
                           <p key={i} className="text-[12px] leading-[1.8] text-slate-600 font-medium">• {point}</p>
                        ))}
                      </div>
                  </div>
                 ))}
              </div>
            ))}

            {renderSection('internships', 'Internships', (
              <div className="flex flex-col gap-8">
                 {data.internships.map(intern => (
                  <div key={intern.id} className="flex flex-col gap-2">
                      <div className="flex justify-between items-baseline">
                         <h3 className="text-xl font-black text-slate-800 uppercase">{intern.role}</h3>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{intern.startDate} - {intern.endDate}</span>
                      </div>
                      <p className="text-md font-bold text-[#ff7979] uppercase italic">{intern.company}</p>
                      {Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] text-slate-500 italic leading-relaxed py-2">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] text-slate-500 italic leading-relaxed py-2">{intern.description}</p>
                      )}
                  </div>
                 ))}
              </div>
            ))}

            {renderSection('projects', 'Key Analytics', (
              <div className="flex flex-col gap-10">
                 {data.projects.map(proj => (
                  <div key={proj.id} className="flex flex-col gap-2 p-6 bg-slate-50/30 rounded-2xl border border-slate-400 font-sans">
                      <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">{proj.name}</h3>
                      {Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[12px] leading-[1.75] text-slate-600 font-medium">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[12px] leading-[1.75] text-slate-600 font-medium">{proj.description}</p>
                      )}
                  </div>
                 ))}
              </div>
            ))}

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
        </main>

        {/* ➡️ Right Column: Expertise & Foundation */}
        <aside className="flex flex-col gap-12 font-sans pt-2">
            {renderSection('skills', 'Expertise', (
              <ul className="flex flex-col gap-4">
                 {data.skills.map((skill, i) => (
                  <li key={i} className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[10px] font-black text-slate-800 uppercase tracking-widest">
                        <span>{skill.name}</span>
                        <span className="text-[#ff7979]">{skill.level}/5</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                        <div className="h-full bg-slate-900 rounded-full transition-all duration-1000" style={{ width: `${(skill.level / 5) * 100}%` }} />
                      </div>
                  </li>
                 ))}
              </ul>
            ))}

            {renderSection('education', 'Foundation', (
              <div className="flex flex-col gap-10 border-l border-slate-400 pl-6">
                 {data.education.map(edu => (
                  <div key={edu.id} className="flex flex-col gap-1.5 relative">
                      <div className="absolute -left-[27px] top-1.5 w-2 h-2 rounded-full bg-[#ff7979] border-2 border-white ring-4 ring-slate-50" />
                      <h3 className="text-sm font-black text-slate-800 uppercase leading-none">{edu.degree}</h3>
                      <p className="text-[11px] font-bold text-[#ff7979] uppercase tracking-widest italic">{edu.school}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase mt-2 tracking-tighter">{edu.graduationDate}</p>
                  </div>
                 ))}
              </div>
            ))}

              <CustomSectionsRenderer data={data} renderSection={(id, title, content) => renderSection(id, title, content, false)} />

            {renderSection('certifications', 'Certification', (
              <ul className="flex flex-col gap-4">
                 {data.certifications.map((cert, i) => (
                  <li key={i} className="text-[10px] font-black text-slate-600 uppercase tracking-widest bg-slate-300 px-4 py-3 rounded-lg border-l-4 border-slate-900 shadow-sm">{cert}</li>
                 ))}
              </ul>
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
              <div className="flex flex-col gap-3 font-black text-[10px] text-slate-700 uppercase tracking-[0.2em] italic">
                 {data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p>{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}
              </div>
            ))}

            {renderSection('interests', 'Attitude', (
              <div className="flex flex-col gap-2 text-[11px] text-slate-400 font-medium italic lowercase">
                 {data.interests.map((int, i) => <p key={i}>● {int}</p>)}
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

            {renderSection('references', 'Endorsements', (
              <div className="flex flex-col gap-8 pb-12 mt-4 font-sans">
                 {data.references.map(ref => (
                  <div key={ref.id} className="flex flex-col gap-0.5 border-r border-slate-400 pr-4 text-right">
                      <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{ref.name}</h4>
                      <p className="text-[9px] font-bold text-slate-400 italic mb-1">{ref.position} / {ref.company}</p>
                      <p className="text-[9px] font-black text-[#ff7979]">{ref.email}</p>
                  </div>
                 ))}
              </div>
            ))}
        </aside>
      </div>
    </div>
  );
};
