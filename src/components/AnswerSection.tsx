import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Sources } from './Sources';

interface Source {
  title: string;
  url: string;
  content: string;
}

interface AnswerSectionProps {
  answer: string;
  sources: Source[];
}

export function AnswerSection({ answer, sources }: AnswerSectionProps) {
  return (
    <div className="space-y-6">
      {/* Sources Grid */}
      <Sources sources={sources} />
      
      {/* Answer Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {answer}
        </ReactMarkdown>
      </div>
      
      <div className="h-px bg-gray-200 dark:bg-gray-700 my-8" />
    </div>
  );
}
