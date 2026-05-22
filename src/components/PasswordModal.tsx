'use client';
import { useState } from 'react';
import { X } from 'lucide-react';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (password: string) => void;
  title: string;
}

export default function PasswordModal({ isOpen, onClose, onSubmit, title }: PasswordModalProps) {
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        <div className="p-4">
          <p className="text-sm text-slate-600 mb-3">작성 시 입력한 비밀번호 4자리를 입력해주세요.</p>
          <input
            type="password"
            maxLength={4}
            value={password}
            onChange={(e) => setPassword(e.target.value.replace(/[^0-9]/g, ''))}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow mb-4 text-center tracking-[1em] font-mono text-lg"
            placeholder="****"
          />
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-colors"
            >
              취소
            </button>
            <button
              onClick={() => {
                onSubmit(password);
                setPassword('');
              }}
              disabled={password.length < 4}
              className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              확인
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
