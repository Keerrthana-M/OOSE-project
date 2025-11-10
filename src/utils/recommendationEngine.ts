import type { 
  SchoolStudentInput, 
  CollegeStudentInput, 
  SchoolRecommendation, 
  CollegeRecommendation 
} from '@/types/career';

// School Student Recommendation Engine
export const generateSchoolRecommendations = (input: SchoolStudentInput): SchoolRecommendation[] => {
  const recommendations: SchoolRecommendation[] = [];
  const { interests, skills } = input;

  // B.Tech in Computer Science - AI/ML
  if (
    (interests.includes('programming') || interests.includes('technology')) &&
    (skills.includes('problem-solving') || skills.includes('logical-thinking'))
  ) {
    recommendations.push({
      title: 'B.Tech in Computer Science (AI & Machine Learning)',
      degreeType: 'B.Tech',
      specialization: 'Artificial Intelligence & Machine Learning',
      description: 'Focus on building intelligent systems and algorithms that can learn from data',
      rationale: `Matched interests: ${interests.filter(i => ['programming', 'technology'].includes(i)).join(', ')}. Matched skills: ${skills.filter(s => ['problem-solving', 'logical-thinking'].includes(s)).join(', ')}`,
      score: 9.2,
      demandLevel: 'high',
      demandPercentage: 85,
      nextSteps: [
        'Complete "Python for Everybody" on Coursera',
        'Learn basics of Machine Learning with Andrew Ng\'s course',
        'Build 3 portfolio projects (chatbot, image classifier, prediction model)',
        'Join coding clubs and participate in hackathons',
        'Start contributing to open-source AI projects'
      ],
      requiredSkills: ['Python', 'Mathematics', 'Statistics', 'Problem Solving']
    });
  }

  // Data Science
  if (
    (interests.includes('mathematics') || interests.includes('analysis')) &&
    (skills.includes('analytical-thinking') || skills.includes('problem-solving'))
  ) {
    recommendations.push({
      title: 'B.Sc/B.Tech in Data Science',
      degreeType: 'B.Sc/B.Tech',
      specialization: 'Data Science & Analytics',
      description: 'Extract insights from data and make data-driven decisions',
      rationale: `Matched interests: ${interests.filter(i => ['mathematics', 'analysis'].includes(i)).join(', ')}. Matched skills: ${skills.filter(s => ['analytical-thinking', 'problem-solving'].includes(s)).join(', ')}`,
      score: 8.8,
      demandLevel: 'high',
      demandPercentage: 75,
      nextSteps: [
        'Master Excel and SQL fundamentals',
        'Learn Python for data analysis (Pandas, NumPy)',
        'Complete Google Data Analytics certification',
        'Build data visualization projects with Tableau/Power BI',
        'Participate in Kaggle competitions'
      ],
      requiredSkills: ['Python', 'Statistics', 'SQL', 'Data Visualization']
    });
  }

  // Web Development
  if (
    (interests.includes('programming') || interests.includes('design')) &&
    (skills.includes('creativity') || skills.includes('problem-solving'))
  ) {
    recommendations.push({
      title: 'BCA/B.Tech in Information Technology',
      degreeType: 'BCA/B.Tech',
      specialization: 'Web Development & Design',
      description: 'Create modern, responsive websites and web applications',
      rationale: `Matched interests: ${interests.filter(i => ['programming', 'design'].includes(i)).join(', ')}. Matched skills: ${skills.filter(s => ['creativity', 'problem-solving'].includes(s)).join(', ')}`,
      score: 8.5,
      demandLevel: 'high',
      demandPercentage: 70,
      nextSteps: [
        'Learn HTML, CSS, and JavaScript fundamentals',
        'Master React or Vue.js framework',
        'Build 5 portfolio websites',
        'Learn responsive design and UI/UX basics',
        'Contribute to freelance projects'
      ],
      requiredSkills: ['HTML/CSS', 'JavaScript', 'React', 'UI/UX Design']
    });
  }

  // Cybersecurity
  if (
    (interests.includes('technology') || interests.includes('security')) &&
    (skills.includes('logical-thinking') || skills.includes('attention-to-detail'))
  ) {
    recommendations.push({
      title: 'B.Tech in Cybersecurity',
      degreeType: 'B.Tech',
      specialization: 'Cybersecurity & Ethical Hacking',
      description: 'Protect systems and networks from digital attacks',
      rationale: `Matched interests: ${interests.filter(i => ['technology', 'security'].includes(i)).join(', ')}. Matched skills: ${skills.filter(s => ['logical-thinking', 'attention-to-detail'].includes(s)).join(', ')}`,
      score: 8.7,
      demandLevel: 'high',
      demandPercentage: 80,
      nextSteps: [
        'Learn networking fundamentals (CompTIA Network+)',
        'Study cybersecurity basics (CompTIA Security+)',
        'Practice on platforms like HackTheBox and TryHackMe',
        'Learn about cryptography and secure coding',
        'Join cybersecurity communities and CTF competitions'
      ],
      requiredSkills: ['Networking', 'Linux', 'Security Protocols', 'Ethical Hacking']
    });
  }

  // Business Analytics
  if (
    (interests.includes('business') || interests.includes('mathematics')) &&
    (skills.includes('analytical-thinking') || skills.includes('communication'))
  ) {
    recommendations.push({
      title: 'BBA/B.Com with Analytics Specialization',
      degreeType: 'BBA/B.Com',
      specialization: 'Business Analytics',
      description: 'Use data to drive business strategy and decision-making',
      rationale: `Matched interests: ${interests.filter(i => ['business', 'mathematics'].includes(i)).join(', ')}. Matched skills: ${skills.filter(s => ['analytical-thinking', 'communication'].includes(s)).join(', ')}`,
      score: 8.3,
      demandLevel: 'medium',
      demandPercentage: 65,
      nextSteps: [
        'Learn Excel advanced functions and pivot tables',
        'Study basic statistics and business mathematics',
        'Complete courses on business intelligence tools',
        'Understand financial analysis basics',
        'Build case study projects for real businesses'
      ],
      requiredSkills: ['Excel', 'Statistics', 'Business Acumen', 'Presentation Skills']
    });
  }

  // UI/UX Design
  if (
    (interests.includes('design') || interests.includes('creativity')) &&
    (skills.includes('creativity') || skills.includes('communication'))
  ) {
    recommendations.push({
      title: 'B.Des in User Experience Design',
      degreeType: 'B.Des',
      specialization: 'UI/UX Design',
      description: 'Design beautiful and user-friendly digital experiences',
      rationale: `Matched interests: ${interests.filter(i => ['design', 'creativity'].includes(i)).join(', ')}. Matched skills: ${skills.filter(s => ['creativity', 'communication'].includes(s)).join(', ')}`,
      score: 8.6,
      demandLevel: 'high',
      demandPercentage: 72,
      nextSteps: [
        'Learn Figma or Adobe XD for design',
        'Study design principles and color theory',
        'Complete Google UX Design certification',
        'Build a portfolio with 5+ design projects',
        'Learn basic HTML/CSS to understand implementation'
      ],
      requiredSkills: ['Figma', 'Design Thinking', 'User Research', 'Prototyping']
    });
  }

  // Fallback recommendation
  if (recommendations.length === 0) {
    recommendations.push({
      title: 'BCA in Information Technology',
      degreeType: 'BCA',
      specialization: 'General IT',
      description: 'Versatile technology degree covering multiple domains',
      rationale: 'General recommendation based on your profile',
      score: 7.5,
      demandLevel: 'medium',
      demandPercentage: 60,
      nextSteps: [
        'Explore different tech domains through online courses',
        'Learn programming basics (Python or Java)',
        'Build small projects to discover your interests',
        'Join tech communities and attend workshops',
        'Consider internships to gain practical experience'
      ],
      requiredSkills: ['Programming', 'Problem Solving', 'Computer Fundamentals']
    });
  }

  return recommendations.sort((a, b) => b.score - a.score).slice(0, 3);
};

// College Student Recommendation Engine
export const generateCollegeRecommendations = (input: CollegeStudentInput): CollegeRecommendation[] => {
  const recommendations: CollegeRecommendation[] = [];
  const { degree, specialization, skills, careerGoal } = input;

  // Software Developer
  if (
    (degree.toLowerCase().includes('computer') || degree.toLowerCase().includes('it') || degree.toLowerCase().includes('bca')) &&
    (skills.includes('programming') || skills.includes('problem-solving'))
  ) {
    const hasBasicSkills = skills.includes('programming') || skills.includes('algorithms');
    const missingSkills = [];
    if (!skills.includes('programming')) missingSkills.push('Advanced Programming');
    if (!skills.includes('algorithms')) missingSkills.push('Data Structures & Algorithms');
    if (!skills.includes('git')) missingSkills.push('Git & Version Control');

    recommendations.push({
      title: 'Software Developer',
      jobRole: 'Full Stack Software Developer',
      description: 'Build scalable web and mobile applications',
      rationale: `Your degree in ${degree} and skills in ${skills.slice(0, 2).join(', ')} align perfectly with software development`,
      score: 9.0,
      demandLevel: 'high',
      demandPercentage: 78,
      nextSteps: [
        'Master one backend framework (Node.js, Django, or Spring Boot)',
        'Build 3-5 full-stack projects for your portfolio',
        'Learn cloud platforms (AWS, Azure, or Google Cloud)',
        'Practice LeetCode problems daily for interviews',
        'Contribute to open-source projects on GitHub'
      ],
      certifications: [
        'AWS Certified Developer',
        'Meta Front-End Developer',
        'MongoDB Developer Certification'
      ],
      requiredSkills: ['JavaScript/Python', 'React/Angular', 'Node.js/Django', 'SQL/NoSQL'],
      missingSkills: missingSkills.length > 0 ? missingSkills : undefined
    });
  }

  // Data Analyst
  if (
    (degree.toLowerCase().includes('math') || degree.toLowerCase().includes('stat') || 
     degree.toLowerCase().includes('data') || degree.toLowerCase().includes('analytics')) &&
    (skills.includes('analysis') || skills.includes('mathematics'))
  ) {
    const missingSkills = [];
    if (!skills.includes('sql')) missingSkills.push('SQL');
    if (!skills.includes('python')) missingSkills.push('Python');
    if (!skills.includes('excel')) missingSkills.push('Advanced Excel');

    recommendations.push({
      title: 'Data Analyst',
      jobRole: 'Business/Data Analyst',
      description: 'Transform data into actionable business insights',
      rationale: `Your background in ${degree} provides strong analytical foundation for data analysis`,
      score: 9.2,
      demandLevel: 'high',
      demandPercentage: 75,
      nextSteps: [
        'Master SQL for data querying and manipulation',
        'Learn Python (Pandas, NumPy) for data analysis',
        'Get certified in Google Data Analytics or similar',
        'Build 2-3 end-to-end data analysis projects',
        'Learn data visualization (Tableau, Power BI, or Looker)'
      ],
      certifications: [
        'Google Data Analytics Professional Certificate',
        'Microsoft Power BI Data Analyst',
        'Tableau Desktop Specialist'
      ],
      requiredSkills: ['SQL', 'Python/R', 'Excel', 'Data Visualization'],
      missingSkills: missingSkills.length > 0 ? missingSkills : undefined
    });
  }

  // Product Manager
  if (
    (skills.includes('communication') || skills.includes('leadership')) &&
    (careerGoal.toLowerCase().includes('product') || careerGoal.toLowerCase().includes('management'))
  ) {
    recommendations.push({
      title: 'Product Manager',
      jobRole: 'Associate Product Manager',
      description: 'Drive product strategy and work with cross-functional teams',
      rationale: `Your strong communication skills and interest in ${careerGoal} make you suitable for product management`,
      score: 8.5,
      demandLevel: 'medium',
      demandPercentage: 68,
      nextSteps: [
        'Learn product management frameworks (RICE, Kano model)',
        'Complete Product Management certification',
        'Build mock product roadmaps and case studies',
        'Understand agile methodologies and tools (Jira, Asana)',
        'Network with PMs and join product communities'
      ],
      certifications: [
        'Product School PM Certificate',
        'Pragmatic Institute Certified',
        'Certified Scrum Product Owner (CSPO)'
      ],
      requiredSkills: ['Product Strategy', 'Agile/Scrum', 'Data Analysis', 'User Research'],
      missingSkills: ['Product Analytics', 'A/B Testing', 'Roadmap Planning']
    });
  }

  // UI/UX Designer
  if (
    (skills.includes('design') || skills.includes('creativity')) ||
    (careerGoal.toLowerCase().includes('design') || careerGoal.toLowerCase().includes('ux'))
  ) {
    recommendations.push({
      title: 'UI/UX Designer',
      jobRole: 'Product Designer',
      description: 'Create beautiful and intuitive user experiences',
      rationale: `Your creative skills and interest in design make you perfect for UI/UX roles`,
      score: 8.7,
      demandLevel: 'high',
      demandPercentage: 72,
      nextSteps: [
        'Master Figma or Adobe XD for prototyping',
        'Complete Google UX Design Professional Certificate',
        'Build a portfolio with 5+ case studies',
        'Learn design systems and accessibility standards',
        'Practice user research and usability testing'
      ],
      certifications: [
        'Google UX Design Professional Certificate',
        'Nielsen Norman Group UX Certification',
        'Interaction Design Foundation Certificate'
      ],
      requiredSkills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      missingSkills: ['User Testing', 'Information Architecture']
    });
  }

  // DevOps Engineer
  if (
    (degree.toLowerCase().includes('computer') || degree.toLowerCase().includes('it')) &&
    (skills.includes('programming') || skills.includes('system-administration'))
  ) {
    recommendations.push({
      title: 'DevOps Engineer',
      jobRole: 'DevOps/Cloud Engineer',
      description: 'Automate and optimize software deployment and infrastructure',
      rationale: `Your technical background in ${degree} is ideal for DevOps engineering`,
      score: 8.8,
      demandLevel: 'high',
      demandPercentage: 82,
      nextSteps: [
        'Learn Docker and Kubernetes for containerization',
        'Master at least one cloud platform (AWS/Azure/GCP)',
        'Study CI/CD pipelines (Jenkins, GitLab CI, GitHub Actions)',
        'Understand infrastructure as code (Terraform, Ansible)',
        'Get cloud certification and build automation projects'
      ],
      certifications: [
        'AWS Certified DevOps Engineer',
        'Certified Kubernetes Administrator (CKA)',
        'HashiCorp Certified: Terraform Associate'
      ],
      requiredSkills: ['Docker', 'Kubernetes', 'AWS/Azure', 'Linux', 'CI/CD'],
      missingSkills: ['Infrastructure as Code', 'Monitoring Tools']
    });
  }

  // Digital Marketing
  if (
    (skills.includes('communication') || skills.includes('creativity')) &&
    (careerGoal.toLowerCase().includes('marketing') || careerGoal.toLowerCase().includes('business'))
  ) {
    recommendations.push({
      title: 'Digital Marketing Specialist',
      jobRole: 'Digital Marketing Manager',
      description: 'Drive online growth through SEO, social media, and content marketing',
      rationale: `Your communication skills make you well-suited for digital marketing roles`,
      score: 8.2,
      demandLevel: 'medium',
      demandPercentage: 65,
      nextSteps: [
        'Get Google Digital Marketing & E-commerce Certificate',
        'Learn SEO, SEM, and social media advertising',
        'Master analytics tools (Google Analytics, Meta Ads)',
        'Build a personal brand and portfolio of campaigns',
        'Stay updated with marketing trends and tools'
      ],
      certifications: [
        'Google Digital Marketing Certificate',
        'HubSpot Content Marketing',
        'Meta Social Media Marketing'
      ],
      requiredSkills: ['SEO/SEM', 'Social Media', 'Analytics', 'Content Strategy'],
      missingSkills: ['Paid Advertising', 'Marketing Automation']
    });
  }

  // Fallback recommendation
  if (recommendations.length === 0) {
    recommendations.push({
      title: 'Business Analyst',
      jobRole: 'Junior Business Analyst',
      description: 'Bridge the gap between business needs and technical solutions',
      rationale: 'Versatile role that leverages your educational background',
      score: 7.8,
      demandLevel: 'medium',
      demandPercentage: 62,
      nextSteps: [
        'Learn business analysis frameworks and methodologies',
        'Master Excel and SQL for data analysis',
        'Complete business analyst certification',
        'Understand agile and waterfall project management',
        'Build case studies and problem-solving projects'
      ],
      certifications: [
        'IIBA Entry Certificate in Business Analysis',
        'Certified Business Analysis Professional',
        'Agile Analysis Certification'
      ],
      requiredSkills: ['Requirements Gathering', 'SQL', 'Process Modeling', 'Stakeholder Management'],
      missingSkills: ['Business Process Mapping', 'Use Case Modeling']
    });
  }

  return recommendations.sort((a, b) => b.score - a.score).slice(0, 3);
};
