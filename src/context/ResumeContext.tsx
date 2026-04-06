'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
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
  description: string;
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
}

const defaultData: ResumeData = {
  personalInfo: {
    fullName: 'OLIVIA WILSON',
    email: 'hello@email.com',
    phone: '+123-456-7890',
    location: 'City, Country',
    linkedin: 'linkedin.com/in/user',
    photoUrl: '',
    jobTitle: 'MARKETING MANAGER',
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
      description: 'Led strategic marketing campaigns that increased user acquisition by 45%.\nManaged a cross-functional team of 12 designers and copywriters.\nDirected $2M+ annual performance marketing budget.',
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
  projects: [
    {
      id: '1',
      name: 'Global Rebranding Initiative',
      description: 'Spearheaded full visual identity overhaul across 4 continents.\nAchieved 30% increase in brand recognition metrics.',
    }
  ],
  internships: [
    {
      id: '1',
      role: 'Junior Analyst',
      company: 'Innovation Labs',
      location: 'San Francisco, CA',
      startDate: 'Jun 2018',
      endDate: 'Aug 2018',
      description: 'Assisted in market research and data analysis for early-stage fintech projects.',
    }
  ],
  skills: [
    { name: 'Strategic Planning', level: 5 },
    { name: 'Data Analytics', level: 4 },
    { name: 'Team Leadership', level: 5 },
    { name: 'Digital Transformation', level: 4 }
  ],
  references: [
    {
      id: '1',
      name: 'James Rodriguez',
      position: 'VP of Marketing',
      company: 'Universal Tech',
      phone: '555-0199',
      email: 'j.rodriguez@tech.com',
    }
  ],
  achievements: ['Won the 2023 Digital Excellence Award', 'Keynote speaker at Global Marketing Summit'],
  certifications: ['Google Ads Professional', 'HubSpot Inbound Certification'],
  leadership: ['Chair of the Marketing Ethics Committee', 'Mentor at Women in Tech Network'],
  publications: ['The Future of Programmatic Advertising (2022)'],
  volunteering: ['Volunteer at United Way', 'Pro-bono marketing for local NGOs'],
  techProficiency: ['Salesforce', 'SQL', 'Adobe Creative Suite', 'Google Analytics'],
  languages: ['English (Native)', 'Spanish (Professional)', 'French (Conversational)'],
  interests: ['Marathon Running', 'Architecture Photography', 'Sustainable Farming'],
  portfolio: [{ name: 'Personal Website', url: 'wilsonmarketing.com' }],
  affiliations: ['American Marketing Association', 'Digital Leaders Club'],
  templateId: 'olivia',
  selectedSections: ['contact', 'summary', 'skills', 'experience', 'education'],
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<ResumeData>(defaultData);

  const updateData = (newData: Partial<ResumeData>) => {
    setData((prev) => ({ ...prev, ...newData }));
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
