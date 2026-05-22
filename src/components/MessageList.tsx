'use client';
import { useState, useEffect } from 'react';
import MessageCard from './MessageCard';
import { Message } from '@/types';
import { Loader2 } from 'lucide-react';

interface MessageListProps {
  initialMessages: Message[];
  onLoadMore: (offset: number) => Promise<Message[]>;
  onDeleteMessage: (id: string, password: string) => Promise<boolean>;
}

export default function MessageList({ initialMessages, onLoadMore, onDeleteMessage }: MessageListProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(initialMessages.length === 20);

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  const handleLoadMore = async () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    
    try {
      const newMessages = await onLoadMore(messages.length);
      if (newMessages.length < 20) {
        setHasMore(false);
      }
      setMessages(prev => [...prev, ...newMessages]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleDelete = async (id: string, password: string) => {
    const success = await onDeleteMessage(id, password);
    if (success) {
      setMessages(prev => prev.filter(m => m.id !== id));
      return true;
    }
    return false;
  };

  return (
    <div className="flex-1 overflow-y-auto px-5 pt-2 pb-32">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-slate-400 py-20">
          <p>첫 번째 방명록을 남겨보세요!</p>
        </div>
      ) : (
        <>
          {messages.map((msg) => (
            <MessageCard key={msg.id} message={msg} onDelete={handleDelete} />
          ))}
          
          {hasMore && (
            <div className="flex justify-center mt-6 mb-4">
              <button
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="px-6 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm disabled:opacity-50 flex items-center gap-2"
              >
                {isLoadingMore ? <Loader2 className="w-4 h-4 animate-spin" /> : '더보기'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
