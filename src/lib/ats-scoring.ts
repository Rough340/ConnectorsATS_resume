import { ResumeData } from "@/context/ResumeContext";

export interface ScoreBreakdown {
  total: number;
  keywordMatch: number;
  formatting: number;
  completeness: number;
  impact: number;
  readability: number;
  suggestions: string[];
}

export const calculateATSScore = (data: ResumeData, jobDescription?: string): ScoreBreakdown => {
  let score = 0;
  const suggestions: string[] = [];

  // 1. Completeness (20%)
  let completenessScore = 0;
  if (data.personalInfo.fullName && data.personalInfo.email && data.personalInfo.phone) completenessScore += 5;
  if (data.summary) completenessScore += 5;
  if (data.experience.length > 0) completenessScore += 5;
  if (data.education.length > 0) completenessScore += 5;
  if (data.skills.length > 0) completenessScore += 0; // Handled in keywords
  
  if (completenessScore < 20) suggestions.push("Fill out all mandatory sections to improve visibility.");

  // 2. Keyword Matching (30%) - Simulated for now, in a real app we'd use NLP
  let keywordMatchScore = 20; // Default base for skills
  if (data.skills.length > 5) keywordMatchScore += 10;
  if (jobDescription) {
    // In a real implementation, we would extract keywords from JD and compare
    // For this local version, we'll check common tech keywords
    const commonKeywords = ['typescript', 'react', 'node', 'sql', 'nextjs', 'agile'];
    const matches = data.skills.filter(s => commonKeywords.includes(s.toLowerCase()));
    if (matches.length > 3) keywordMatchScore = 30;
  }

  // 3. Impact & Metrics (15%)
  let impactScore = 0;
  const numberRegex = /\d+/;
  const actionVerbRegex = /^(managed|designed|implemented|improved|led|developed|reduced|increased)/i;
  
  data.experience.forEach(exp => {
    if (numberRegex.test(exp.description)) impactScore += 5;
    if (actionVerbRegex.test(exp.description)) impactScore += 5;
  });
  impactScore = Math.min(impactScore, 15);
  
  if (impactScore < 10) suggestions.push("Add quantifiable metrics (numbers, %) to your work experience.");

  // 4. Formatting (20%)
  let formattingScore = 20; // Our templates are ATS compliant by default
  
  // 5. Readability (15%)
  let readabilityScore = 15;
  if (data.summary.length > 400) {
    readabilityScore -= 5;
    suggestions.push("Your summary is a bit long. Keep it under 3-4 sentences.");
  }

  const total = completenessScore + keywordMatchScore + impactScore + formattingScore + readabilityScore;

  return {
    total: Math.min(total, 100),
    keywordMatch: keywordMatchScore,
    formatting: formattingScore,
    completeness: completenessScore,
    impact: impactScore,
    readability: readabilityScore,
    suggestions
  };
};
