'use client';

import React from 'react';
import { ResumeData } from '@/context/ResumeContext';
import { Mail, Phone, MapPin, Globe, Share2, Calendar, GraduationCap, Trophy, Star, User, Briefcase, Code, Rocket, Shield, BookOpen, Heart, Cpu, Languages, Smile, Link, Landmark, Quote } from 'lucide-react';

export const KaidaTemplate = ({ data }: { data: ResumeData }) => {
  const isSelected = (id: string) => data.selectedSections.includes(id);

  return (
    <div className="flex flex-col bg-white min-h-full font-sans text-[#333] p-12 gap-8 rounded-[2.5rem] overflow-hidden">
      
      {/* 🚀 Dynamic Header - (CONTACT INFORMATION - M) */}
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-5xl font-black tracking-tight text-slate-900 uppercase">
             {data.personalInfo.fullName || 'OLIVIA WILSON'}
          </h1>
          <p className="text-2xl font-bold text-[#ff7979]">
             {data.personalInfo.jobTitle || 'MARKETING MANAGER'}
          </p>
        </div>

        {/* 🧼 Bubble Icon Shortcuts */}
        <div className="grid grid-cols-3 gap-y-4 gap-x-8 text-[11px] font-bold text-slate-500">
           <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm"><Mail className="w-3 h-3 text-slate-300" /></div>
              {data.personalInfo.email || 'hello@email.com'}
           </div>
           <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm"><Phone className="w-3 h-3 text-slate-300" /></div>
              {data.personalInfo.phone || '+123-456-7890'}
           </div>
           <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm"><MapPin className="w-3 h-3 text-slate-300" /></div>
              {data.personalInfo.location || 'City, Country'}
           </div>
           {data.personalInfo.linkedin && (
             <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm"><Globe className="w-3 h-3 text-slate-300" /></div>
                {data.personalInfo.linkedin}
             </div>
           )}
           {isSelected('portfolio') && data.portfolio.map((p, i) => (
             <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm"><Link className="w-3 h-3 text-slate-300" /></div>
                {p.name}
             </div>
           ))}
        </div>
      </header>

      {/* 📐 Content Grid */}
      <div className="grid grid-cols-[1.8fr_1fr] gap-12 flex-1">
        
        {/* ⬅️ Left Column: Main Narrative */}
        <main className="flex flex-col gap-10">
            {/* PROFESSIONAL SUMMARY (M) */}
            {isSelected('summary') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Profile Summary</h2>
                  <p className="text-[11px] leading-[1.7] text-slate-600 font-medium italic">
                    {data.summary || 'Professional elevator pitch placeholder text...'}
                  </p>
              </section>
            )}

            {/* WORK EXPERIENCE (M) */}
            {isSelected('experience') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Work Experience</h2>
                  <div className="flex flex-col gap-10">
                     {data.experience.map(exp => (
                      <div key={exp.id} className="flex flex-col gap-3">
                          <div className="flex flex-col gap-1">
                               <h3 className="text-xl font-bold text-slate-800">{exp.jobTitle}</h3>
                               <p className="text-lg font-bold text-[#ff7979]">{exp.company}</p>
                               <div className="flex items-center gap-6 text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">
                                  <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> {exp.startDate} - {exp.endDate}</div>
                                  <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> {exp.location}</div>
                               </div>
                          </div>
                          <ul className="flex flex-col gap-2.5 ml-4">
                             {exp.description.split('\n').filter(l => l.trim()).map((line, idx) => (
                               <li key={idx} className="text-[11px] leading-[1.65] text-slate-600 list-disc marker:text-slate-300">
                                  {line.startsWith('•') ? line.substring(1).trim() : line.trim()}
                               </li>
                             ))}
                          </ul>
                      </div>
                     ))}
                  </div>
              </section>
            )}

            {/* PROJECTS (O) */}
            {isSelected('projects') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Projects</h2>
                  <div className="flex flex-col gap-8">
                     {data.projects.map(proj => (
                      <div key={proj.id} className="flex flex-col gap-2">
                          <h3 className="text-lg font-bold text-slate-800">{proj.name}</h3>
                          <ul className="flex flex-col gap-2.5 ml-4">
                             {proj.description.split('\n').filter(l => l.trim()).map((line, idx) => (
                               <li key={idx} className="text-[11px] leading-[1.65] text-slate-600 list-disc marker:text-slate-300">
                                  {line}
                               </li>
                             ))}
                          </ul>
                      </div>
                     ))}
                  </div>
              </section>
            )}

            {/* INTERNSHIPS (O) */}
            {isSelected('internships') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Internships</h2>
                  <div className="flex flex-col gap-8">
                     {data.internships.map(intern => (
                      <div key={intern.id} className="flex flex-col gap-3">
                          <div className="flex justify-between items-baseline">
                             <h3 className="text-lg font-bold text-slate-800">{intern.role}</h3>
                             <span className="text-[10px] font-bold text-slate-400 uppercase">{intern.startDate} - {intern.endDate}</span>
                          </div>
                          <p className="text-sm font-bold text-[#ff7979]">{intern.company}</p>
                          <p className="text-[11px] text-slate-600 italic leading-relaxed">{intern.description}</p>
                      </div>
                     ))}
                  </div>
              </section>
            )}

            {/* PUBLICATIONS (O) */}
            {isSelected('publications') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Publications</h2>
                  <ul className="flex flex-col gap-3 ml-4">
                     {data.publications.map((pub, i) => (
                      <li key={i} className="text-[11px] text-slate-600 list-disc marker:text-slate-300">{pub}</li>
                     ))}
                  </ul>
              </section>
            )}

            {/* VOLUNTEERING (O) */}
            {isSelected('volunteering') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Volunteering</h2>
                  <ul className="flex flex-col gap-3 ml-4">
                     {data.volunteering.map((vol, i) => (
                      <li key={i} className="text-[11px] text-slate-600 list-disc marker:text-slate-300">{vol}</li>
                     ))}
                  </ul>
              </section>
            )}
        </main>

        {/* ➡️ Right Column: Skills, Education, Achievements */}
        <aside className="flex flex-col gap-10">
            {/* SKILLS (M) */}
            {isSelected('skills') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Skills</h2>
                  <ul className="flex flex-col gap-3 ml-4">
                     {data.skills.map((skill, i) => (
                      <li key={i} className="text-[11px] font-bold text-slate-700 list-disc marker:text-slate-300">
                          {skill.name}
                      </li>
                     ))}
                  </ul>
              </section>
            )}

            {/* EDUCATION (M) */}
            {isSelected('education') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Education</h2>
                  <div className="flex flex-col gap-8">
                     {data.education.map(edu => (
                      <div key={edu.id} className="flex flex-col gap-1">
                          <h3 className="text-sm font-black text-slate-800 leading-tight">{edu.degree}</h3>
                          <p className="text-xs font-bold text-[#ff7979] mt-0.5">{edu.school}</p>
                          <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">{edu.graduationDate} • {edu.location}</p>
                      </div>
                     ))}
                  </div>
              </section>
            )}

            {/* CERTIFICATIONS (O) */}
            {isSelected('certifications') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Certs</h2>
                  <ul className="flex flex-col gap-3 ml-4">
                     {data.certifications.map((cert, i) => (
                      <li key={i} className="text-[11px] font-bold text-slate-600 list-disc marker:text-slate-300">{cert}</li>
                     ))}
                  </ul>
              </section>
            )}

            {/* ACHIEVEMENTS (O) */}
            {isSelected('achievements') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Honors</h2>
                  <ul className="flex flex-col gap-3 ml-4">
                     {data.achievements.map((ach, i) => (
                      <li key={i} className="text-[11px] font-bold text-slate-600 list-disc marker:text-slate-300">{ach}</li>
                     ))}
                  </ul>
              </section>
            )}

            {/* LEADERSHIP (O) */}
            {isSelected('leadership') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Leadership</h2>
                  <ul className="flex flex-col gap-3 ml-4">
                     {data.leadership.map((lead, i) => (
                      <li key={i} className="text-[11px] font-bold text-slate-600 list-disc marker:text-slate-300">{lead}</li>
                     ))}
                  </ul>
              </section>
            )}

            {/* TECH PROFICIENCY (O) */}
            {isSelected('tech_proficiency') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Tech Stack</h2>
                  <div className="flex flex-wrap gap-2 pt-2">
                     {data.techProficiency.map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-slate-100 rounded text-[9px] font-bold text-slate-600 uppercase tracking-tighter">{tech}</span>
                     ))}
                  </div>
              </section>
            )}

            {/* LANGUAGES (O) */}
            {isSelected('languages') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Languages</h2>
                  <ul className="flex flex-col gap-2 ml-4">
                     {data.languages.map((lang, i) => (
                      <li key={i} className="text-[11px] font-bold text-slate-600 list-disc marker:text-slate-300">{lang}</li>
                     ))}
                  </ul>
              </section>
            )}

            {/* INTERESTS (O) */}
            {isSelected('interests') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Interests</h2>
                  <ul className="flex flex-col gap-2 ml-4">
                     {data.interests.map((int, i) => (
                      <li key={i} className="text-[11px] font-bold text-slate-600 list-disc marker:text-slate-300">{int}</li>
                     ))}
                  </ul>
              </section>
            )}

            {/* AFFILIATIONS (O) */}
            {isSelected('affiliations') && (
              <section className="flex flex-col gap-4">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">Affiliations</h2>
                  <ul className="flex flex-col gap-2 ml-4">
                     {data.affiliations.map((aff, i) => (
                      <li key={i} className="text-[11px] font-bold text-slate-600 list-disc marker:text-slate-300">{aff}</li>
                     ))}
                  </ul>
              </section>
            )}

            {/* REFERENCES (O) */}
            {isSelected('references') && (
              <section className="flex flex-col gap-6">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 border-b-4 border-slate-900 pb-2">References</h2>
                  <div className="flex flex-col gap-4">
                     {data.references.map(ref => (
                      <div key={ref.id} className="flex flex-col gap-0.5">
                          <h3 className="text-[11px] font-black text-slate-800">{ref.name}</h3>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{ref.position} • {ref.company}</p>
                          <p className="text-[9px] font-medium text-[#ff7979] mt-0.5">{ref.email}</p>
                      </div>
                     ))}
                  </div>
              </section>
            )}
        </aside>
      </div>
    </div>
  );
};
