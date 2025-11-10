export interface SchoolStudentInput {
  interests: string[];
  skills: string[];
}

export interface CollegeStudentInput {
  degree: string;
  specialization: string;
  skills: string[];
  internships: string[];
  careerGoal: string;
}

export interface CareerRecommendation {
  title: string;
  description: string;
  rationale: string;
  score: number;
  demandLevel: 'high' | 'medium' | 'low';
  demandPercentage?: number;
  nextSteps: string[];
  requiredSkills?: string[];
  missingSkills?: string[];
}

export interface SchoolRecommendation extends CareerRecommendation {
  degreeType: string;
  specialization: string;
}

export interface CollegeRecommendation extends CareerRecommendation {
  jobRole: string;
  certifications: string[];
}
