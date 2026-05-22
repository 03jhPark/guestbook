'use client';
import { useState, useRef, useEffect } from 'react';
import { format } from 'date-fns';
import { MoreVertical, Trash2, Heart } from 'lucide-react';
import { Message } from '@/types';
import PasswordModal from './PasswordModal';

interface MessageCardProps {
  message: Message;
  onDelete: (id: string, password: string) => Promise<boolean>;
}

export default function MessageCard({ message, onDelete }: MessageCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleDeleteClick = () => {
    setShowMenu(false);
    setIsModalOpen(true);
  };

  const handlePasswordSubmit = async (password: string) => {
    const success = await onDelete(message.id, password);
    if (success) {
      setIsModalOpen(false);
    } else {
      alert('비밀번호가 일치하지 않습니다.');
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fakeLikes = message.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 25 + 1;

  return (
    <>
      <div className="bg-white p-5 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        <div className="flex gap-4">
          <img 
            src={`https://api.dicebear.com/7.x/notionists/svg?seed=${message.nickname}&backgroundColor=f1f5f9`} 
            alt="avatar" 
            className="w-11 h-11 rounded-full flex-shrink-0 object-cover"
          />
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-slate-800 text-[15px]">{message.nickname}</span>
              <div className="flex items-center gap-1">
                <span className="text-[13px] text-slate-400">
                  {format(new Date(message.created_at), 'yyyy.MM.dd')}
                </span>
                <div className="relative" ref={menuRef}>
                  <button
                    onClick={() => setShowMenu(!showMenu)}
                    className="p-1 text-slate-400 hover:bg-slate-100 rounded-full transition-colors focus:outline-none"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                  {showMenu && (
                    <div className="absolute right-0 top-full mt-1 bg-white border border-slate-100 rounded-lg shadow-lg overflow-hidden z-10 w-24">
                      <button
                        onClick={handleDeleteClick}
                        className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" /> 삭제
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <p className="text-slate-700 text-[14px] whitespace-pre-wrap leading-relaxed break-words">
              {message.content}
            </p>
            <div className="flex justify-end mt-2 items-center gap-1.5">
              <Heart className="w-4 h-4 fill-red-400 text-red-400" />
              <span className="text-sm text-slate-500 font-medium">{fakeLikes}</span>
            </div>
          </div>
        </div>
      </div>

      <PasswordModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handlePasswordSubmit}
        title="방명록 삭제"
      />
    </>
  );
}
