'use server';

export type Internship = {
  id: number;
  title: string;
  company: string;
  link: string;
};

export async function getInternships(): Promise<Internship[]> {
  return [
    { id: 1, title: "Software Development Intern", company: "Microsoft", link: "#"},
    { id: 2, "title": "Data Science Intern", "company": "Amazon", "link": "#"},
    { id: 3, "title": "Machine Learning Intern", "company": "Google", "link": "#"},
    { id: 4, "title": "Product Management Intern", "company": "Flipkart", "link": "#"},
    { id: 5, "title": "Backend Engineering Intern", "company": "Zomato", "link": "#"},
    { id: 6, "title": "Summer Analyst", "company": "Goldman Sachs", "link": "#"}
  ];
}
