import { MessageSquare, Plus } from 'lucide-react';
import { ChatSession } from '@/lib/api';
import { cn } from '@/lib/utils';

interface HistorySidebarProps {
  isOpen: boolean;
  sessions: ChatSession[];
  currentSessionId: number | null;
  onSelectSession: (id: number) => void;
  onNewChat: () => void;
}

export function HistorySidebar({ 
  isOpen, 
  sessions, 
  currentSessionId, 
  onSelectSession, 
  onNewChat 
}: HistorySidebarProps) {
  return (
    <div
      className={cn(
        "fixed inset-y-0 left-0 z-20 w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:block",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex flex-col h-full p-4">
        <button
          onClick={onNewChat}
          className="flex items-center space-x-2 w-full p-3 mb-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5 text-blue-500" />
          <span className="font-medium">New Thread</span>
        </button>

        <div className="flex-1 overflow-y-auto space-y-2">
          {sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => onSelectSession(session.id)}
              className={cn(
                "flex items-center space-x-3 w-full p-3 rounded-lg text-left transition-colors",
                currentSessionId === session.id
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
              )}
            >
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              <span className="truncate text-sm font-medium">
                {session.title || "Untitled Search"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
