export const dashboardData = {
  deadlines: [
    { id: 1, title: 'MATH201 Assignment 3', due: '2024-10-25' },
    { id: 2, title: 'PHYS101 Lab Report', due: '2024-10-28' },
    { id: 3, title: 'CS303 Project Proposal', due: '2024-11-05' },
  ],
  subjects: [
    { id: 1, name: 'Data Structures', code: 'CS201' },
    { id: 2, name: 'Linear Algebra', code: 'MATH201' },
    { id: 3, name: 'Digital Circuits', code: 'EE205' },
    { id: 4, name: 'Thermodynamics', code: 'ME201' },
  ],
};

export const resources = [
  { id: 1, title: 'Comprehensive Notes on Linked Lists', type: 'PDF', uploader: 'Rohan Verma', upvotes: 128, downvotes: 5, subject: 'CS201' },
  { id: 2, title: 'Previous Year Question Papers - MATH201', type: 'PDF', uploader: 'Priya Singh', upvotes: 256, downvotes: 3, subject: 'MATH201' },
  { id: 3, title: 'K-Maps Simplified Guide', type: 'PDF', uploader: 'Amit Patel', upvotes: 98, downvotes: 1, subject: 'EE205' },
  { id: 4, title: 'Laws of Thermodynamics Explained', type: 'VIDEO', uploader: 'Sneha Reddy', upvotes: 150, downvotes: 8, subject: 'ME201' },
];

export const scholarships = [
    { id: 1, title: "Merit-cum-Means Scholarship for Professional and Technical Courses", deadline: "2024-11-30", link: "#"},
    { id: 2, "title": "Prime Minister's Scholarship Scheme for Central Armed Police Forces & Assam Rifles", "deadline": "2024-12-31", "link": "#"},
    { id: 3, "title": "Post-Matric Scholarship for Students with Disabilities", "deadline": "2024-10-31", "link": "#"},
    { id: 4, "title": "Tata Trusts Medical and Healthcare Scholarships", "deadline": "2025-01-15", "link": "#"},
    { id: 5, "title": "Keep India Smiling Foundational Scholarship", "deadline": "2024-12-15", "link": "#"},
    { id: 6, "title": "HDFC Bank Parivartan's ECS Scholarship", "deadline": "2024-11-20", "link": "#"}
];

export const internships = [
    { id: 1, title: "Software Development Intern", company: "Microsoft", link: "#"},
    { id: 2, "title": "Data Science Intern", "company": "Amazon", "link": "#"},
    { id: 3, "title": "Machine Learning Intern", "company": "Google", "link": "#"},
    { id: 4, "title": "Product Management Intern", "company": "Flipkart", "link": "#"},
    { id: 5, "title": "Backend Engineering Intern", "company": "Zomato", "link": "#"},
    { id: 6, "title": "Summer Analyst", "company": "Goldman Sachs", "link": "#"}
];

export const careerRoadmaps = {
  'Software Engineer': [
    { id: 'swe1', text: 'Master a programming language (e.g., Python, Java, C++)', completed: true },
    { id: 'swe2', text: 'Learn Data Structures and Algorithms', completed: true },
    { id: 'swe3', text: 'Build projects to showcase your skills', completed: false },
    { id: 'swe4', text: 'Understand Computer Networks and Operating Systems', completed: false },
    { id: 'swe5', text: 'Get proficient with Git and GitHub', completed: true },
    { id: 'swe6', text: 'Prepare a strong resume and practice for interviews', completed: false },
  ],
  'Data Scientist': [
    { id: 'ds1', text: 'Strengthen fundamentals in Statistics and Probability', completed: true },
    { id: 'ds2', text: 'Master Python with libraries like Pandas, NumPy, Scikit-learn', completed: false },
    { id: 'ds3', text: 'Learn SQL for data manipulation', completed: true },
    { id: 'ds4', text: 'Understand various Machine Learning algorithms', completed: false },
    { id: 'ds5', text: 'Complete a few end-to-end data science projects', completed: false },
    { id: 'ds6', text: 'Learn data visualization tools like Tableau or PowerBI', completed: false },
  ],
  'Hardware Engineer': [
    { id: 'hwe1', text: 'Master fundamentals of digital and analog electronics', completed: true },
    { id: 'hwe2', text: 'Learn a Hardware Description Language (HDL) like Verilog or VHDL', completed: false },
    { id: 'hwe3', text: 'Get hands-on experience with FPGAs and microcontrollers', completed: false },
    { id: 'hwe4', text: 'Understand computer architecture and organization', completed: true },
    { id: 'hwe5', text: 'Gain proficiency in PCB design and layout', completed: false },
    { id: 'hwe6', text: 'Work on embedded systems projects', completed: false },
  ],
};


export const howToGuides = [
    {
      id: "guide1",
      title: "How to apply for an education loan?",
      content: "1. Research and compare loan options from different banks. 2. Check your eligibility criteria. 3. Gather necessary documents: admission letter, academic records, ID proof, address proof, and income proof of co-applicant. 4. Fill out the application form accurately. 5. Submit the application and documents to the bank. 6. Await sanction and disbursement."
    },
    {
      id: "guide2",
      title: "How to request a branch change?",
      content: "1. Check your college's specific rules and timeline for branch change applications, usually after the first year. 2. You typically need a high CGPA/rank to be eligible. 3. Obtain the branch change application form from the academic office. 4. Fill it out with your preferred branches in order of priority. 5. Submit the form before the deadline. 6. The college will release a list of students who have been allotted a new branch based on merit and vacancy."
    },
    {
      id: "guide3",
      title: "How to get a fee concession?",
      content": "1. Inquire at your college's student welfare or accounts office about available fee concession schemes (e.g., for economically weaker sections). 2. Obtain the specific application form. 3. Collect required documents, which usually include a family income certificate issued by a competent authority. 4. Submit the filled form and documents. 5. The college committee will review applications and grant concessions to deserving students."
    },
    {
      id: "guide4",
      title: "How to register for backlog/supplementary exams?",
      content": "1. Look for the official notification from the examination department on the college website or notice board. 2. Note the registration dates and the fee per subject. 3. Fill out the registration form available online or at the department office. 4. Pay the required fees through the specified mode (online or bank challan). 5. Submit the form and fee receipt. 6. Check the exam schedule once it's published."
    }
];
