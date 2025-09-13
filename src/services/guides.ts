
'use server';

export type Guide = {
  id: string;
  title: string;
  content: string;
};

export async function getHowToGuides(): Promise<Guide[]> {
  return [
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
      content: "1. Inquire at your college's student welfare or accounts office about available fee concession schemes (e.g., for economically weaker sections). 2. Obtain the specific application form. 3. Collect required documents, which usually include a family income certificate issued by a competent authority. 4. Submit the filled form and documents. 5. The college committee will review applications and grant concessions to deserving students."
    },
    {
      id: "guide4",
      title: "How to register for backlog/supplementary exams?",
      content: "1. Look for the official notification from the examination department on the college website or notice board. 2. Note the registration dates and the fee per subject. 3. Fill out the registration form available online or at the department office. 4. Pay the required fees through the specified mode (online or bank challan). 5. Submit the form and fee receipt. 6. Check the exam schedule once it's published."
    },
    {
      id: "guide5",
      title: "What questions might be asked during a hackathon?",
      content: `Hackathon judges and mentors often ask questions to understand your project's technical depth, innovation, and viability. Be prepared for questions in these categories:

**1. The Problem & Solution:**
   - What specific problem are you solving?
   - How does your solution address this problem effectively?
   - Who is your target user?

**2. Technical Implementation:**
   - Can you walk us through your tech stack? Why did you choose it?
   - What was the most challenging technical part of this project?
   - How does your project work? Can you show us a demo?

**3. Innovation & Uniqueness:**
   - What makes your solution different from existing ones?
   - What is the most innovative part of your project?

**4. Business Viability & Future Scope:**
   - How would you scale this project if you had more time?
   - What is your business model? How would it make money?
   - What are the next steps for this project after the hackathon?

**5. Teamwork:**
   - How did your team work together?
   - What did each team member contribute?`
    }
  ];
}
