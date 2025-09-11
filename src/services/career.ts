'use server';

export type RoadmapItem = {
  id: string;
  text: string;
  completed: boolean;
};

export type CareerRoadmap = {
  [key: string]: RoadmapItem[];
};

export async function getCareerRoadmaps(): Promise<CareerRoadmap> {
  return {
    'Software Engineer': [
      { id: 'swe1', text: 'Master a core programming language (e.g., Python, Java, C++)', completed: true },
      { id: 'swe2', text: 'Learn essential Data Structures and Algorithms (DSA)', completed: true },
      { id: 'swe3', text: 'Get proficient with version control using Git and GitHub', completed: true },
      { id: 'swe4', text: 'Study fundamental concepts: Operating Systems, Computer Networks, and DBMS', completed: false },
      { id: 'swe5', text: 'Choose a specialization: Frontend, Backend, or Full Stack development', completed: false },
      { id: 'swe6', text: 'Build at least 2-3 significant projects for your portfolio', completed: false },
      { id: 'swe7', text: 'Complete a relevant internship to gain industry experience', completed: false },
      { id: 'swe8', text: 'Prepare a strong, one-page resume highlighting skills and projects', completed: false },
      { id: 'swe9', text: 'Practice for technical interviews (LeetCode, HackerRank) and behavioral questions', completed: false },
    ],
    'Data Scientist': [
      { id: 'ds1', text: 'Strengthen fundamentals in Linear Algebra, Statistics, and Probability', completed: true },
      { id: 'ds2', text: 'Master Python with libraries like Pandas, NumPy, and Scikit-learn', completed: false },
      { id: 'ds3', text: 'Learn SQL for efficient data querying and manipulation', completed: true },
      { id: 'ds4', text: 'Study various Machine Learning algorithms (Regression, Classification, Clustering)', completed: false },
      { id: 'ds5', text: 'Explore Deep Learning frameworks like TensorFlow or PyTorch', completed: false },
      { id: 'ds6', text: 'Complete 2-3 end-to-end data science projects with real-world datasets', completed: false },
      { id: 'ds7', text: 'Learn data visualization tools like Tableau or PowerBI to present findings', completed: false },
      { id: 'ds8', text: 'Participate in a Kaggle competition to apply your skills', completed: false },
    ],
    'Hardware Engineer': [
      { id: 'hwe1', text: 'Master fundamentals of digital and analog electronics', completed: true },
      { id: 'hwe2', text: 'Learn a Hardware Description Language (HDL) like Verilog or VHDL', completed: false },
      { id: 'hwe3', text: 'Get hands-on experience with FPGAs and microcontrollers (e.g., Arduino, Raspberry Pi)', completed: false },
      { id: 'hwe4', text: 'Deeply understand computer architecture and organization', completed: true },
      { id: 'hwe5', text: 'Gain proficiency in PCB design software (e.g., Eagle, Altium)', completed: false },
      { id: 'hwe6', text: 'Learn about embedded systems and real-time operating systems (RTOS)', completed: false },
      { id: 'hwe7', text: 'Work on a project that involves designing and building a physical electronic device', completed: false },
      { id: 'hwe8', text: 'Familiarize yourself with lab equipment like oscilloscopes and logic analyzers', completed: false },
    ],
  };
}
