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
}
