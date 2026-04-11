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

// Role-specific keyword maps for ATS matching
const ROLE_KEYWORDS: Record<string, string[]> = {
  // Job Roles
  'Software Developer / Engineer': ['software', 'development', 'programming', 'code', 'api', 'testing', 'agile', 'scrum', 'git', 'debug', 'architecture', 'database', 'frontend', 'backend', 'fullstack', 'devops', 'ci/cd', 'algorithms', 'data structures', 'microservices'],
  'Data Analyst': ['data', 'analysis', 'sql', 'excel', 'tableau', 'power bi', 'statistics', 'python', 'analytics', 'visualization', 'dashboard', 'reporting', 'insights', 'metrics', 'kpi', 'modeling', 'etl', 'data mining', 'trend', 'forecast'],
  'Business Analyst': ['business', 'requirements', 'stakeholder', 'analysis', 'process', 'documentation', 'strategy', 'workflow', 'optimization', 'reporting', 'agile', 'jira', 'user stories', 'gap analysis', 'roi', 'feasibility', 'brd', 'uml', 'erp', 'crm'],
  'Project Manager': ['project', 'management', 'planning', 'budget', 'timeline', 'stakeholder', 'risk', 'agile', 'scrum', 'kanban', 'deliverables', 'milestone', 'resource', 'coordination', 'pmp', 'gantt', 'sprint', 'scope', 'cross-functional', 'leadership'],
  'Human Resources (HR) Specialist': ['hr', 'human resources', 'recruitment', 'onboarding', 'payroll', 'compliance', 'employee', 'performance', 'training', 'benefits', 'talent', 'retention', 'culture', 'diversity', 'labor law', 'hris', 'engagement', 'workforce', 'compensation', 'policy'],
  'Marketing Executive / Manager': ['marketing', 'campaign', 'brand', 'digital', 'seo', 'sem', 'content', 'social media', 'analytics', 'strategy', 'roi', 'engagement', 'lead generation', 'market research', 'advertising', 'crm', 'email marketing', 'conversion', 'kpi', 'growth'],
  'Sales Executive / Manager': ['sales', 'revenue', 'pipeline', 'crm', 'negotiation', 'client', 'target', 'quota', 'lead', 'closing', 'prospecting', 'b2b', 'b2c', 'account', 'relationship', 'presentation', 'cold calling', 'upselling', 'forecast', 'territory'],
  'Accountant': ['accounting', 'audit', 'financial', 'tax', 'gaap', 'reconciliation', 'ledger', 'bookkeeping', 'accounts payable', 'accounts receivable', 'budget', 'compliance', 'reporting', 'invoice', 'quickbooks', 'excel', 'journal entries', 'balance sheet', 'profit', 'cpa'],
  'Financial Analyst': ['financial', 'analysis', 'modeling', 'forecasting', 'valuation', 'budget', 'excel', 'investment', 'reporting', 'revenue', 'variance', 'dcf', 'roi', 'portfolio', 'risk', 'market', 'equity', 'debt', 'p&l', 'cash flow'],
  'Operations Manager': ['operations', 'management', 'efficiency', 'process', 'supply chain', 'logistics', 'quality', 'inventory', 'lean', 'six sigma', 'kpi', 'optimization', 'vendor', 'compliance', 'safety', 'budget', 'scheduling', 'workflow', 'productivity', 'sop'],
  'Web Developer': ['web', 'html', 'css', 'javascript', 'react', 'angular', 'vue', 'node', 'responsive', 'frontend', 'backend', 'api', 'database', 'ui', 'ux', 'wordpress', 'seo', 'performance', 'deploy', 'git'],
  'Mobile App Developer': ['mobile', 'ios', 'android', 'react native', 'flutter', 'swift', 'kotlin', 'app', 'ui', 'ux', 'api', 'performance', 'testing', 'deployment', 'firebase', 'push notifications', 'responsive', 'cross-platform', 'native', 'sdk'],
  'UI/UX Designer': ['design', 'ui', 'ux', 'figma', 'sketch', 'wireframe', 'prototype', 'user research', 'usability', 'interaction', 'visual', 'typography', 'color', 'layout', 'responsive', 'accessibility', 'user flow', 'persona', 'adobe', 'motion'],
  'Cybersecurity Analyst': ['security', 'cyber', 'threat', 'firewall', 'vulnerability', 'penetration', 'encryption', 'compliance', 'incident', 'siem', 'network', 'malware', 'audit', 'risk', 'iam', 'ids', 'soc', 'forensics', 'iso', 'nist'],
  'Cloud Engineer': ['cloud', 'aws', 'azure', 'gcp', 'infrastructure', 'devops', 'kubernetes', 'docker', 'terraform', 'ci/cd', 'serverless', 'scalability', 'migration', 'monitoring', 'networking', 'security', 'iac', 'load balancing', 'microservices', 'automation'],
  'Nurse': ['nursing', 'patient', 'care', 'clinical', 'assessment', 'medication', 'treatment', 'documentation', 'vital signs', 'iv', 'cpr', 'emergency', 'icu', 'surgical', 'pediatric', 'charting', 'hipaa', 'discharge', 'wound', 'infection'],
  'Pharmacist': ['pharmacy', 'medication', 'prescription', 'dispensing', 'drug', 'patient', 'counseling', 'clinical', 'pharmacology', 'dosage', 'interaction', 'compounding', 'inventory', 'compliance', 'fda', 'insurance', 'formulary', 'otc', 'adverse', 'safety'],
  'Lab Technician': ['laboratory', 'testing', 'sample', 'analysis', 'equipment', 'calibration', 'quality', 'protocol', 'safety', 'data', 'report', 'specimen', 'microscopy', 'reagent', 'documentation', 'gmp', 'sterile', 'research', 'diagnostic', 'procedure'],
  'Teacher / Lecturer': ['teaching', 'education', 'curriculum', 'lesson', 'assessment', 'student', 'classroom', 'learning', 'instruction', 'grading', 'mentoring', 'pedagogy', 'engagement', 'differentiation', 'academic', 'workshop', 'tutoring', 'exam', 'syllabus', 'feedback'],
  'Content Writer / Copywriter': ['writing', 'content', 'copy', 'seo', 'blog', 'article', 'editing', 'proofreading', 'creative', 'storytelling', 'brand', 'social media', 'headline', 'engagement', 'research', 'tone', 'audience', 'cms', 'deadline', 'publication'],

  // Internship Roles
  'Marketing Intern': ['marketing', 'social media', 'content', 'campaign', 'analytics', 'research', 'brand', 'email', 'seo', 'engagement', 'creative', 'outreach', 'strategy', 'digital', 'growth'],
  'Sales Intern': ['sales', 'lead', 'client', 'outreach', 'crm', 'pipeline', 'cold calling', 'prospecting', 'presentation', 'negotiation', 'target', 'revenue', 'communication', 'follow-up', 'quota'],
  'Human Resources (HR) Intern': ['hr', 'recruitment', 'onboarding', 'screening', 'interview', 'employee', 'database', 'scheduling', 'training', 'policy', 'compliance', 'talent', 'resume', 'orientation', 'filing'],
  'Business Development Intern': ['business', 'development', 'lead', 'market research', 'outreach', 'partnership', 'strategy', 'client', 'pitch', 'networking', 'crm', 'proposal', 'analysis', 'growth', 'competitive'],
  'Operations Intern': ['operations', 'process', 'logistics', 'inventory', 'efficiency', 'coordination', 'scheduling', 'data entry', 'vendor', 'reporting', 'quality', 'documentation', 'procurement', 'shipping', 'optimization'],
  'Software Development Intern': ['software', 'coding', 'programming', 'development', 'testing', 'debugging', 'git', 'api', 'database', 'agile', 'code review', 'documentation', 'algorithm', 'frontend', 'backend'],
  'Web Development Intern': ['web', 'html', 'css', 'javascript', 'react', 'responsive', 'frontend', 'backend', 'api', 'git', 'design', 'development', 'node', 'testing', 'deployment'],
  'Mobile App Development Intern': ['mobile', 'app', 'android', 'ios', 'flutter', 'react native', 'ui', 'testing', 'api', 'development', 'swift', 'kotlin', 'firebase', 'debugging', 'deployment'],
  'Data Analyst Intern': ['data', 'analysis', 'excel', 'sql', 'python', 'visualization', 'reporting', 'dashboard', 'statistics', 'cleaning', 'research', 'insights', 'metrics', 'tableau', 'modeling'],
  'Cybersecurity Intern': ['security', 'cyber', 'network', 'vulnerability', 'threat', 'firewall', 'monitoring', 'audit', 'compliance', 'incident', 'penetration', 'risk', 'encryption', 'siem', 'documentation'],
  'Content Writing Intern': ['writing', 'content', 'blog', 'seo', 'editing', 'research', 'proofreading', 'article', 'social media', 'creative', 'headline', 'audience', 'draft', 'cms', 'deadline'],
  'Graphic Design Intern': ['design', 'graphic', 'adobe', 'photoshop', 'illustrator', 'canva', 'branding', 'layout', 'typography', 'creative', 'visual', 'logo', 'color', 'poster', 'print'],
  'UI/UX Design Intern': ['ui', 'ux', 'design', 'figma', 'wireframe', 'prototype', 'user research', 'usability', 'interface', 'interaction', 'responsive', 'accessibility', 'persona', 'flow', 'mockup'],
  'Social Media Intern': ['social media', 'content', 'engagement', 'posting', 'analytics', 'instagram', 'linkedin', 'twitter', 'facebook', 'strategy', 'creative', 'scheduling', 'hashtag', 'community', 'campaign'],
  'Video Editing Intern': ['video', 'editing', 'premiere', 'after effects', 'final cut', 'motion graphics', 'color grading', 'audio', 'animation', 'storytelling', 'footage', 'rendering', 'storyboard', 'creative', 'production'],
  'Finance Intern': ['finance', 'financial', 'analysis', 'excel', 'reporting', 'budget', 'accounting', 'data', 'modeling', 'investment', 'reconciliation', 'research', 'valuation', 'audit', 'compliance'],
  'Accounting Intern': ['accounting', 'bookkeeping', 'reconciliation', 'invoice', 'ledger', 'tax', 'audit', 'excel', 'accounts payable', 'accounts receivable', 'financial', 'reporting', 'data entry', 'compliance', 'journal'],
  'Investment Banking Intern': ['investment', 'banking', 'financial', 'modeling', 'valuation', 'dcf', 'pitchbook', 'analysis', 'excel', 'research', 'market', 'equity', 'debt', 'merger', 'due diligence'],
  'Research Intern': ['research', 'analysis', 'data', 'literature review', 'methodology', 'report', 'documentation', 'survey', 'statistical', 'qualitative', 'quantitative', 'findings', 'publication', 'academic', 'experiment'],
  'Teaching Assistant Intern': ['teaching', 'education', 'student', 'grading', 'tutoring', 'lesson', 'classroom', 'assessment', 'curriculum', 'mentoring', 'feedback', 'instruction', 'workshop', 'support', 'academic'],
};

// Extract all text content from resume for keyword matching
const extractResumeText = (data: ResumeData): string => {
  const parts: string[] = [];

  // Summary
  if (data.summary) parts.push(data.summary);

  // Skills
  data.skills.forEach(s => parts.push(typeof s === 'string' ? s : s.name));

  // Tech Proficiency
  data.techProficiency.forEach(t => parts.push(t.name));

  // Experience
  data.experience.forEach(exp => {
    if (exp.jobTitle) parts.push(exp.jobTitle);
    if (exp.company) parts.push(exp.company);
    if (Array.isArray(exp.description)) {
      exp.description.forEach(d => parts.push(d));
    } else if (exp.description) {
      parts.push(exp.description);
    }
  });

  // Education
  data.education.forEach(edu => {
    if (edu.degree) parts.push(edu.degree);
    if (edu.school) parts.push(edu.school);
  });

  // Projects
  data.projects.forEach(p => {
    if (p.name) parts.push(p.name);
    if (Array.isArray(p.description)) {
      p.description.forEach(d => parts.push(d));
    } else if (p.description) {
      parts.push(p.description);
    }
  });

  // Internships
  data.internships.forEach(i => {
    if (i.role) parts.push(i.role);
    if (i.company) parts.push(i.company);
    if (Array.isArray(i.description)) {
      i.description.forEach(d => parts.push(d));
    } else if (i.description) {
      parts.push(i.description);
    }
  });

  // Certifications
  data.certifications.forEach(c => parts.push(c));

  // Leadership
  data.leadership.forEach(l => {
    if (l.role) parts.push(l.role);
    if (l.organization) parts.push(l.organization);
    l.description.forEach(d => parts.push(d));
  });

  // Achievements
  data.achievements.forEach(a => {
    if (a.title) parts.push(a.title);
    if (a.description) parts.push(a.description);
  });

  // Affiliations
  data.affiliations.forEach(a => {
    if (a.organization) parts.push(a.organization);
    a.description.forEach(d => parts.push(d));
  });

  return parts.join(' ').toLowerCase();
};

export const calculateATSScore = (data: ResumeData): ScoreBreakdown => {
  let score = 0;
  const suggestions: string[] = [];

  // 1. Completeness (20%)
  let completenessScore = 0;
  if (data.personalInfo.fullName && data.personalInfo.email && data.personalInfo.phone) completenessScore += 5;
  if (data.summary) completenessScore += 5;
  if (data.experience.length > 0) completenessScore += 5;
  if (data.education.length > 0) completenessScore += 5;
  
  if (completenessScore < 20) suggestions.push("Fill out all mandatory sections to improve visibility.");

  // 2. Keyword Matching (30%) - Role-specific
  let keywordMatchScore = 0;
  const targetRole = data.targetRole;

  if (targetRole) {
    const keywords = ROLE_KEYWORDS[targetRole] || [];
    const resumeText = extractResumeText(data);

    if (keywords.length > 0) {
      const matched = keywords.filter(kw => resumeText.includes(kw.toLowerCase()));
      const matchRatio = matched.length / keywords.length;
      keywordMatchScore = Math.round(matchRatio * 30);

      if (matchRatio < 0.3) {
        suggestions.push(`Add more ${targetRole}-related keywords to your resume.`);
      } else if (matchRatio < 0.6) {
        suggestions.push(`Good keyword coverage. Consider adding more specifics for "${targetRole}".`);
      }
    } else {
      // Custom role with no predefined keywords - base score on content richness
      const resumeText = extractResumeText(data);
      const wordCount = resumeText.split(/\s+/).length;
      keywordMatchScore = Math.min(Math.round((wordCount / 200) * 30), 30);
    }
  } else {
    // No role selected - give a base score
    keywordMatchScore = 10;
    if (data.skills.length > 5) keywordMatchScore += 5;
    suggestions.push("Select a target role to get role-specific ATS optimization.");
  }

  // 3. Impact & Metrics (15%)
  let impactScore = 0;
  const numberRegex = /\d+/;
  const actionVerbRegex = /^(managed|designed|implemented|improved|led|developed|reduced|increased|created|built|launched|optimized|delivered|analyzed|coordinated|executed|spearheaded|architected|streamlined|mentored)/i;
  
  data.experience.forEach(exp => {
    const descriptions = Array.isArray(exp.description) ? exp.description : [exp.description];
    descriptions.forEach(desc => {
      if (numberRegex.test(desc)) impactScore += 3;
      if (actionVerbRegex.test(desc)) impactScore += 2;
    });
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
