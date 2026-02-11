import { Link2 } from 'lucide-react';

interface Source {
  title: string;
  url: string;
  content: string;
}

interface SourcesProps {
  sources: Source[];
}

export function Sources({ sources }: SourcesProps) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 my-4">
      {sources.map((source, idx) => (
        <a
          key={idx}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <div className="flex items-center space-x-2 mb-1">
            <Link2 className="w-3 h-3 text-gray-400" />
            <span className="text-xs text-gray-500 truncate">{new URL(source.url).hostname}</span>
          </div>
          <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-2 leading-snug">
            {source.title || source.url}
          </h4>
        </a>
      ))}
    </div>
  );
}
