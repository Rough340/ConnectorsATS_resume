'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Section {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  mandatory?: boolean;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  optimizedDescription?: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  graduationDate: string;
  gpa?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string[];
  link?: string;
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface Volunteering {
  id: string;
  role: string;
  organization: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface Publication {
  id: string;
  type: string;
  title: string;
  publisher: string;
  date: string;
  url?: string;
  description: string;
}

export interface Leadership {
  id: string;
  role: string;
  organization: string;
  description: string[];
}

export interface Affiliation {
  id: string;
  organization: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface TechProficiency {
  name: string;
  level: number;
}

export interface Achievement {
  id: string;
  title: string;
  date: string;
  venue: string;
  description: string;
}

export interface Reference {
  id: string;
  name: string;
  position: string;
  company: string;
  phone: string;
  email: string;
}

export interface Skill {
  name: string;
  level: number; // 1-5
}

export interface Language {
  name: string;
  level: string; // Native, Fluent, etc.
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    photoUrl?: string;
    jobTitle?: string;
    affiliation?: string;
    countryCode?: string;
  };
  summary: string;
  optimizedSummary?: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  internships: Internship[];
  skills: Skill[];
  references: Reference[];
  certifications: string[];
  leadership: Leadership[];
  publications: Publication[];
  achievements: Achievement[];
  volunteering: Volunteering[];
  techProficiency: TechProficiency[];
  languages: Language[];
  interests: string[];
  portfolio: { name: string; url: string }[];
  affiliations: Affiliation[];
  targetRole: string;
  targetRoleType: 'job' | 'internship' | 'general' | '';
  templateId: string;
  selectedSections: string[];
  customSections: Section[];
  customSectionData: Record<string, string[]>;
}

interface ResumeContextType {
  data: ResumeData;
  updateData: (newData: Partial<ResumeData>) => void;
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  // Standard array operations for key sections
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (name: string, level: number) => void;
  removeSkill: (name: string) => void;
  addLanguage: (lang: Language) => void;
  updateLanguage: (index: number, lang: Partial<Language>) => void;
  removeLanguage: (index: number) => void;
  addReference: (ref: Reference) => void;
  updateReference: (id: string, ref: Partial<Reference>) => void;
  removeReference: (id: string) => void;
  addLeadership: (lead: Leadership) => void;
  updateLeadership: (id: string, lead: Partial<Leadership>) => void;
  removeLeadership: (id: string) => void;
  addTechProficiency: (tech: TechProficiency) => void;
  updateTechProficiency: (index: number, tech: Partial<TechProficiency>) => void;
  removeTechProficiency: (index: number) => void;
  addAffiliation: (aff: Affiliation) => void;
  updateAffiliation: (id: string, aff: Partial<Affiliation>) => void;
  removeAffiliation: (id: string) => void;
  addCertification: (cert: string) => void;
  updateCertification: (index: number, cert: string) => void;
  removeCertification: (index: number) => void;
  addProject: (proj: Project) => void;
  updateProject: (id: string, proj: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addInternship: (intern: Internship) => void;
  updateInternship: (id: string, intern: Partial<Internship>) => void;
  removeInternship: (id: string) => void;
  addVolunteering: (vol: Volunteering) => void;
  updateVolunteering: (id: string, vol: Partial<Volunteering>) => void;
  removeVolunteering: (id: string) => void;
  addPublication: (pub: Publication) => void;
  updatePublication: (id: string, pub: Partial<Publication>) => void;
  removePublication: (id: string) => void;
  addAchievement: (ach: Achievement) => void;
  updateAchievement: (id: string, ach: Partial<Achievement>) => void;
  removeAchievement: (id: string) => void;
  addPortfolio: (port: { name: string; url: string }) => void;
  updatePortfolio: (index: number, port: Partial<{ name: string; url: string }>) => void;
  removePortfolio: (index: number) => void;
  // Custom Sections
  addCustomSection: (section: Section) => void;
  updateCustomSectionContent: (id: string, bullets: string[]) => void;
  removeCustomSection: (id: string) => void;
}

const defaultData: ResumeData = {
  personalInfo: {
    fullName: 'OLIVIA WILSON',
    email: 'hello@email.com',
    phone: '1234567890',
    location: 'City, Country',
    linkedin: 'linkedin.com/in/user',
    photoUrl: '',
    jobTitle: 'MARKETING MANAGER',
    affiliation: 'Growth Digital Solutions',
    countryCode: '+91',
  },
  summary: 'Experienced and results-driven professional with a proven track record of delivering high-quality solutions and leading impactful initiatives in cross-functional environments.',
  experience: [
    {
      id: '1',
      jobTitle: 'Senior Marketing Lead',
      company: 'Growth Digital',
      location: 'New York, NY',
      startDate: 'Jan 2021',
      endDate: 'Present',
      description: [
        'Led strategic marketing campaigns that increased user acquisition by 45%.',
        'Managed a cross-functional team of 12 designers and copywriters.',
        'Directed $2M+ annual performance marketing budget.'
      ],
    }
  ],
  education: [
    {
      id: '1',
      degree: 'M.S. in Strategic Marketing',
      school: 'Stanford University',
      location: 'Stanford, CA',
      graduationDate: 'May 2020',
    }
  ],
  projects: [],
  internships: [],
  skills: [
    { name: 'Strategic Planning', level: 5 },
    { name: 'Data Analytics', level: 4 },
    { name: 'Team Leadership', level: 5 },
    { name: 'Digital Transformation', level: 4 }
  ],
  references: [],
  achievements: [],
  certifications: [],
  leadership: [],
  publications: [],
  volunteering: [],
  techProficiency: [],
  languages: [],
  interests: [],
  portfolio: [],
  affiliations: [],
  targetRole: '',
  targetRoleType: '',
  templateId: 'olivia',
  selectedSections: ['contact', 'summary', 'skills', 'experience', 'education'],
  customSections: [],
  customSectionData: {},
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<ResumeData>(defaultData);
  

  const updateData = (newData: Partial<ResumeData>) => {
    setData((prev) => {
      const next = { ...prev, ...newData };
      return next;
    });
  };

  const updatePersonalInfo = (info: Partial<ResumeData['personalInfo']>) => {
    setData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info },
    }));
  };

  const addExperience = (exp: Experience) => {
    setData((prev) => ({ ...prev, experience: [...prev.experience, exp] }));
  };

  const updateExperience = (id: string, exp: Partial<Experience>) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? { ...e, ...exp } : e)),
    }));
  };

  const removeExperience = (id: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((e) => e.id !== id),
    }));
  };

  const addEducation = (edu: Education) => {
    setData((prev) => ({ ...prev, education: [...prev.education, edu] }));
  };

  const updateEducation = (id: string, edu: Partial<Education>) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...edu } : e)),
    }));
  };

  const removeEducation = (id: string) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  };

  const addReference = (ref: Reference) => {
    updateData({ references: [...data.references, ref] });
  };

  const updateReference = (id: string, ref: Partial<Reference>) => {
    updateData({
      references: data.references.map((r) => (r.id === id ? { ...r, ...ref } : r)),
    });
  };

  const removeReference = (id: string) => {
    updateData({ references: data.references.filter((r) => r.id !== id) });
  };

  const addLeadership = (lead: Leadership) => {
    updateData({ leadership: [...data.leadership, lead] });
  };

  const updateLeadership = (id: string, lead: Partial<Leadership>) => {
    updateData({
      leadership: data.leadership.map((l) => (l.id === id ? { ...l, ...lead } : l)),
    });
  };

  const removeLeadership = (id: string) => {
    updateData({ leadership: data.leadership.filter((l) => l.id !== id) });
  };

  const addTechProficiency = (tech: TechProficiency) => {
    updateData({ techProficiency: [...data.techProficiency, tech] });
  };

  const updateTechProficiency = (index: number, tech: Partial<TechProficiency>) => {
    const next = [...data.techProficiency];
    next[index] = { ...next[index], ...tech };
    updateData({ techProficiency: next });
  };

  const removeTechProficiency = (index: number) => {
    const next = [...data.techProficiency];
    next.splice(index, 1);
    updateData({ techProficiency: next });
  };

  const addAffiliation = (aff: Affiliation) => {
    updateData({ affiliations: [...data.affiliations, aff] });
  };

  const updateAffiliation = (id: string, aff: Partial<Affiliation>) => {
    updateData({
      affiliations: data.affiliations.map((a) => (a.id === id ? { ...a, ...aff } : a)),
    });
  };

  const removeAffiliation = (id: string) => {
    updateData({ affiliations: data.affiliations.filter((a) => a.id !== id) });
  };

  const addCertification = (cert: string) => {
    updateData({ certifications: [...data.certifications, cert] });
  };

  const updateCertification = (index: number, cert: string) => {
    const next = [...data.certifications];
    next[index] = cert;
    updateData({ certifications: next });
  };

  const removeCertification = (index: number) => {
    const next = [...data.certifications];
    next.splice(index, 1);
    updateData({ certifications: next });
  };

  const addSkill = (skill: Skill) => {
    setData((prev) => ({ ...prev, skills: [...prev.skills, skill] }));
  };

  const updateSkill = (name: string, level: number) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.name === name ? { ...s, level } : s)),
    }));
  };

  const removeSkill = (name: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.name !== name),
    }));
  };

  const addProject = (proj: Project) => {
    setData((prev) => ({ ...prev, projects: [...prev.projects, proj] }));
  };

  const updateProject = (id: string, proj: Partial<Project>) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...proj } : p)),
    }));
  };

  const removeProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const addInternship = (intern: Internship) => {
    setData((prev) => ({ ...prev, internships: [...prev.internships, intern] }));
  };

  const updateInternship = (id: string, intern: Partial<Internship>) => {
    setData((prev) => ({
      ...prev,
      internships: prev.internships.map((i) => (i.id === id ? { ...i, ...intern } : i)),
    }));
  };

  const removeInternship = (id: string) => {
    setData((prev) => ({
      ...prev,
      internships: prev.internships.filter((i) => i.id !== id),
    }));
  };

  const addVolunteering = (vol: Volunteering) => {
    setData((prev) => ({
      ...prev,
      volunteering: [...prev.volunteering, vol],
    }));
  };

  const updateVolunteering = (id: string, vol: Partial<Volunteering>) => {
    setData((prev) => ({
      ...prev,
      volunteering: prev.volunteering.map((v) => (v.id === id ? { ...v, ...vol } : v)),
    }));
  };

  const removeVolunteering = (id: string) => {
    setData((prev) => ({
      ...prev,
      volunteering: prev.volunteering.filter((v) => v.id !== id),
    }));
  };

  const addPublication = (pub: Publication) => {
    setData((prev) => ({
      ...prev,
      publications: [...prev.publications, pub],
    }));
  };

  const updatePublication = (id: string, pub: Partial<Publication>) => {
    setData((prev) => ({
      ...prev,
      publications: prev.publications.map((p) => (p.id === id ? { ...p, ...pub } : p)),
    }));
  };

  const removePublication = (id: string) => {
    setData((prev) => ({
      ...prev,
      publications: prev.publications.filter((p) => p.id !== id),
    }));
  };

  const addAchievement = (ach: Achievement) => {
    setData((prev) => ({
      ...prev,
      achievements: [...prev.achievements, ach],
    }));
  };

  const updateAchievement = (id: string, ach: Partial<Achievement>) => {
    setData((prev) => ({
      ...prev,
      achievements: prev.achievements.map((a) => (a.id === id ? { ...a, ...ach } : a)),
    }));
  };

  const removeAchievement = (id: string) => {
    setData((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  };

  const addPortfolio = (port: { name: string; url: string }) => {
    setData((prev) => ({ ...prev, portfolio: [...prev.portfolio, port] }));
  };

  const updatePortfolio = (index: number, port: Partial<{ name: string; url: string }>) => {
    setData((prev) => {
      const nextPortfolio = [...prev.portfolio];
      nextPortfolio[index] = { ...nextPortfolio[index], ...port };
      return { ...prev, portfolio: nextPortfolio };
    });
  };

  const removePortfolio = (index: number) => {
    setData((prev) => {
      const nextPortfolio = [...prev.portfolio];
      nextPortfolio.splice(index, 1);
      return { ...prev, portfolio: nextPortfolio };
    });
  };

  const addLanguage = (lang: Language) => {
    updateData({ languages: [...data.languages, lang] });
  };

  const updateLanguage = (index: number, lang: Partial<Language>) => {
    const next = [...data.languages];
    next[index] = { ...next[index], ...lang };
    updateData({ languages: next });
  };

  const removeLanguage = (index: number) => {
    const next = [...data.languages];
    next.splice(index, 1);
    updateData({ languages: next });
  };

  return (
    <ResumeContext.Provider value={{ 
      data, 
      updateData, 
      updatePersonalInfo,
      addExperience, updateExperience, removeExperience,
      addEducation, updateEducation, removeEducation,
      addProject, updateProject, removeProject,
      addInternship, updateInternship, removeInternship,
      addVolunteering, updateVolunteering, removeVolunteering,
      addPublication, updatePublication, removePublication,
      addAchievement, updateAchievement, removeAchievement,
      addReference,
      updateReference,
      removeReference,
      addLeadership,
      updateLeadership,
      removeLeadership,
      addTechProficiency,
      updateTechProficiency,
      removeTechProficiency,
      addAffiliation,
      updateAffiliation,
      removeAffiliation,
      addCertification,
      updateCertification,
      removeCertification,
      removePortfolio,
      addPortfolio,
      updatePortfolio,
      addSkill,
      updateSkill,
      removeSkill,
      addLanguage, updateLanguage, removeLanguage,
      addCustomSection: (section: Section) => {
        setData(prev => ({
          ...prev,
          customSections: [...prev.customSections, section],
          customSectionData: { ...prev.customSectionData, [section.id]: [''] }
        }));
      },
      updateCustomSectionContent: (id: string, bullets: string[]) => {
        setData(prev => ({
          ...prev,
          customSectionData: { ...prev.customSectionData, [id]: bullets }
        }));
      },
      removeCustomSection: (id: string) => {
        setData(prev => {
          const { [id]: removed, ...restData } = prev.customSectionData;
          return {
            ...prev,
            customSections: prev.customSections.filter(s => s.id !== id),
            customSectionData: restData
          };
        });
      }
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) throw new Error('useResume must be used within ResumeProvider');
  return context;
};
