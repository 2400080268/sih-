'use server';

import { answerAcademicQuestion as answerAcademicQuestionFlow } from '@/ai/flows/ai-tutor-answers-academic-questions';
import { resources } from '@/lib/data';

export async function answerAcademicQuestion(question: string) {
  // In a real application, you would retrieve the actual document URLs
  // from your storage based on what the user has uploaded.
  // For this demo, we'll pass a list of mock document names.
  const mockDocumentUrls = resources.map(r => r.title);

  const result = await answerAcademicQuestionFlow({
    question,
    documentUrls: mockDocumentUrls,
  });

  return result;
}
