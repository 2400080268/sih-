import { ChatClient } from "./chat-client";
import { answerAcademicQuestion } from './actions';
import { NotebookClient } from "./notebook-client";

export default function AITutorPage() {
  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-8">
      <div className="flex-shrink-0">
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Tutor & Notebook</h1>
        <p className="text-muted-foreground">
          Ask any academic question and take notes on the side.
        </p>
      </div>
      <div className="grid flex-grow grid-cols-1 gap-8 lg:grid-cols-2">
        <ChatClient answerQuestionAction={answerAcademicQuestion} />
        <NotebookClient />
      </div>
    </div>
  );
}
