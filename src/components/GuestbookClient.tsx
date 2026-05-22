'use client';
import { useState } from 'react';
import Header from './Header';
import MessageForm from './MessageForm';
import MessageList from './MessageList';
import { Message } from '@/types';
import { supabase } from '@/lib/supabase';

interface GuestbookClientProps {
  initialMessages: Message[];
}

export default function GuestbookClient({ initialMessages }: GuestbookClientProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const handleAddMessage = async (nickname: string, password: string, content: string) => {
    const tempId = `temp-${Date.now()}`;
    const newMessage: Message = {
      id: tempId,
      nickname,
      content,
      created_at: new Date().toISOString()
    };
    
    setMessages(prev => [newMessage, ...prev]);

    const { data, error } = await supabase
      .from('messages')
      .insert([{ nickname, password, content }])
      .select('id, nickname, content, created_at')
      .single();

    if (error) {
      setMessages(prev => prev.filter(m => m.id !== tempId));
      throw error;
    }

    setMessages(prev => prev.map(m => m.id === tempId ? data : m));
  };

  const handleLoadMore = async (offset: number) => {
    const { data, error } = await supabase
      .from('messages')
      .select('id, nickname, content, created_at')
      .order('created_at', { ascending: false })
      .range(offset, offset + 19);

    if (error) throw error;
    return data as Message[];
  };

  const handleDeleteMessage = async (id: string, password: string) => {
    const { data, error } = await supabase
      .from('messages')
      .delete()
      .match({ id, password })
      .select();

    if (error) {
      console.error(error);
      return false;
    }

    if (data && data.length > 0) {
      return true;
    }
    return false;
  };

  const [activeTab, setActiveTab] = useState<'all' | 'mine'>('all');

  return (
    <>
      <Header />
      <div className="px-5 py-3">
        <div className="bg-[#FFF0E5] rounded-full p-1 flex shadow-inner">
          <button
            onClick={() => setActiveTab('all')}
            className={`flex-1 py-2 text-sm font-bold rounded-full transition-all ${
              activeTab === 'all' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            전체 글
          </button>
          <button
            onClick={() => setActiveTab('mine')}
            className={`flex-1 py-2 text-sm font-bold rounded-full transition-all ${
              activeTab === 'mine' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            내 글
          </button>
        </div>
      </div>
      <MessageList 
        initialMessages={messages} 
        onLoadMore={handleLoadMore} 
        onDeleteMessage={handleDeleteMessage} 
      />
      <MessageForm onSubmit={handleAddMessage} />
    </>
  );
}
