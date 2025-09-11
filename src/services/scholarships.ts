'use server';

export type Scholarship = {
  id: number;
  title: string;
  deadline: string;
  link: string;
};

export async function getScholarships(): Promise<Scholarship[]> {
  const buddy4StudyUrl = 'https://www.buddy4study.com/scholarships';
  return [
    { id: 1, title: "Merit-cum-Means Scholarship for Professional and Technical Courses", deadline: "2024-11-30", link: buddy4StudyUrl},
    { id: 2, "title": "Prime Minister's Scholarship Scheme for Central Armed Police Forces & Assam Rifles", "deadline": "2024-12-31", "link": buddy4StudyUrl},
    { id: 3, "title": "Post-Matric Scholarship for Students with Disabilities", "deadline": "2024-10-31", "link": buddy4StudyUrl},
    { id: 4, "title": "Tata Trusts Medical and Healthcare Scholarships", "deadline": "2025-01-15", "link": buddy4StudyUrl},
    { id: 5, "title": "Keep India Smiling Foundational Scholarship", "deadline": "2024-12-15", "link": buddy4StudyUrl},
    { id: 6, "title": "HDFC Bank Parivartan's ECS Scholarship", "deadline": "2024-11-20", "link": buddy4StudyUrl}
  ];
}
