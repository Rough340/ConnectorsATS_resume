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
  skills: Skill[];
  references: Reference[];
  achievements: string[];
  hobbies: string[];
  certifications: string[];
  templateId: string;
  selectedSections: string[];
}

interface ResumeContextType {
  data: ResumeData;
  updateData: (newData: Partial<ResumeData>) => void;
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addReference: (ref: Reference) => void;
  updateReference: (id: string, ref: Partial<Reference>) => void;
  removeReference: (id: string) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (name: string, level: number) => void;
  removeSkill: (name: string) => void;
}

const defaultData: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    photoUrl: '',
    jobTitle: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  references: [],
  achobbies: [],
  certifications: [],
  templateId: 'olivia',
  selectedSections: ['contact', 'summary', 'experience', 'education', 'skills'],
} as any;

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
