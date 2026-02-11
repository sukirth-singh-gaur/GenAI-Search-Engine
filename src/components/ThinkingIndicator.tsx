import { Loader2 } from 'lucide-react';

export function ThinkingIndicator() {
  return (
    <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg animate-pulse">
      <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
      <span className="text-gray-600 dark:text-gray-300 font-medium">Thinking...</span>
    </div>
  );
}
