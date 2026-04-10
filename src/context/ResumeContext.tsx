'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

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
  achievements: string[];
  certifications: string[];
  leadership: string[];
  publications: string[];
  volunteering: string[];
  techProficiency: string[];
  languages: string[];
  interests: string[];
  portfolio: { name: string; url: string }[];
  affiliations: string[];
  templateId: string;
  selectedSections: string[];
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
  addReference: (ref: Reference) => void;
  updateReference: (id: string, ref: Partial<Reference>) => void;
  removeReference: (id: string) => void;
  addProject: (proj: Project) => void;
  updateProject: (id: string, proj: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addInternship: (intern: Internship) => void;
  updateInternship: (id: string, intern: Partial<Internship>) => void;
  removeInternship: (id: string) => void;
  addPortfolio: (port: { name: string; url: string }) => void;
  updatePortfolio: (index: number, port: Partial<{ name: string; url: string }>) => void;
  removePortfolio: (index: number) => void;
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
  templateId: 'olivia',
  selectedSections: ['contact', 'summary', 'skills', 'experience', 'education'],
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
    setData((prev) => ({ ...prev, references: [...prev.references, ref] }));
  };

  const updateReference = (id: string, ref: Partial<Reference>) => {
    setData((prev) => ({
      ...prev,
      references: prev.references.map((r) => (r.id === id ? { ...r, ...ref } : r)),
    }));
  };

  const removeReference = (id: string) => {
    setData((prev) => ({
      ...prev,
      references: prev.references.filter((r) => r.id !== id),
    }));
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

  return (
    <ResumeContext.Provider
      value={{
        data,
        updateData,
        updatePersonalInfo,
        addExperience,
        updateExperience,
        removeExperience,
        addEducation,
        updateEducation,
        removeEducation,
        addReference,
        updateReference,
        removeReference,
        addSkill,
        updateSkill,
        removeSkill,
        addProject,
        updateProject,
        removeProject,
        addInternship,
        updateInternship,
        removeInternship,
        addPortfolio,
        updatePortfolio,
        removePortfolio,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) throw new Error('useResume must be used within ResumeProvider');
  return context;
};
