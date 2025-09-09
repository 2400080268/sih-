import { ChatClient } from "./chat-client";
import { answerAcademicQuestion } from './actions';

export default function AITutorPage() {
  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-8">
      <div className="flex-shrink-0">
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Tutor</h1>
        <p className="text-muted-foreground">
          Ask any academic question. The AI will answer using documents from the Resource Library.
        </p>
      </div>
      <ChatClient answerQuestionAction={answerAcademicQuestion} />
    </div>
  );
}
