'use server';

export type Deadline = {
  id: number;
  title: string;
  due: string;
};

export type Subject = {
  id: number;
  name: string;
  code: string;
};

export async function getDeadlines(): Promise<Deadline[]> {
  return [
    { id: 1, title: 'MATH201 Assignment 3', due: '2024-10-25' },
    { id: 2, title: 'PHYS101 Lab Report', due: '2024-10-28' },
    { id: 3, title: 'CS303 Project Proposal', due: '2024-11-05' },
  ];
}

export async function getSubjects(): Promise<Subject[]> {
  return [
    { id: 1, name: 'Data Structures', code: 'CS201' },
    { id: 2, name: 'Linear Algebra', code: 'MATH201' },
    { id: 3, name: 'Digital Circuits', code: 'EE205' },
    { id: 4, name: 'Thermodynamics', code: 'ME201' },
  ];
}
