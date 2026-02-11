'use client';

import { useState, useEffect } from 'react';
import { useSearch } from '@/hooks/useSearch';
import { SearchInput } from '@/components/SearchInput';
import { ThinkingIndicator } from '@/components/ThinkingIndicator';
import { AnswerSection } from '@/components/AnswerSection';
import { HistorySidebar } from '@/components/HistorySidebar';
import { api, ChatSession } from '@/lib/api';
import { Menu } from 'lucide-react';

export default function Home() {
  const { search, isLoading, error, result } = useSearch();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Fetch history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const history = await api.getHistory();
      setSessions(history);
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  const handleSearch = async (query: string) => {
    await search(query, currentSessionId || undefined);
    // Refresh history to show new title title if it's a new session
    loadHistory();
  };

  const handleNewChat = () => {
    setCurrentSessionId(null);
    window.location.reload(); // Simple reset for MVP
  };

  const handleSelectSession = async (id: number) => {
    setCurrentSessionId(id);
    setIsSidebarOpen(false);
    // Ideally we would load the session content here. 
    // For MVP, we might need to extend useSearch or just load it.
    // Let's just set the ID for now, the user can continue the chat.
    // To show previous messages, we'd need to fetch them. 
    // This is a simplified "Continue" flow.
  };

  return (
    <div className="flex h-screen bg-white dark:bg-gray-950">
      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-gray-900 rounded-md shadow-md"
      >
        <Menu className="w-6 h-6" />
      </button>

      <HistorySidebar 
        isOpen={isSidebarOpen}
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={handleSelectSession}
        onNewChat={handleNewChat}
      />

      <main className="flex-1 flex flex-col items-center overflow-y-auto p-4 md:p-8">
        <div className="w-full max-w-3xl space-y-8 pt-10 md:pt-20">
          
          {/* Header */}
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-center">
              Perplexity Clone
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-center max-w-lg">
              Where knowledge begins. Ask anything.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full flex justify-center sticky top-0 z-10 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm py-4">
            <SearchInput onSearch={handleSearch} isLoading={isLoading} />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 rounded-lg bg-red-50 text-red-600 border border-red-100">
              {error}
            </div>
          )}

          {/* Thinking State */}
          {isLoading && <ThinkingIndicator />}

          {/* Results */}
          {result && !isLoading && (
            <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
              <h2 className="text-2xl font-semibold mb-4">{result.answer ? 'Answer' : ''}</h2>
              <AnswerSection answer={result.answer} sources={result.sources} />
            </div>
          )}
          
        </div>
      </main>
    </div>
  );
}
