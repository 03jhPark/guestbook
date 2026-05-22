'use client';
import { useState } from 'react';

interface MessageFormProps {
  onSubmit: (nickname: string, password: string, content: string) => Promise<void>;
}

export default function MessageForm({ onSubmit }: MessageFormProps) {
  const [content, setContent] = useState('');
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handlePreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setShowModal(true);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim() || password.length < 4 || !content.trim()) return;

    try {
      setIsSubmitting(true);
      await onSubmit(nickname.trim(), password, content.trim());
      setNickname('');
      setPassword('');
      setContent('');
      setShowModal(false);
    } catch (error) {
      console.error(error);
      alert('등록 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handlePreSubmit} className="absolute bottom-0 left-0 right-0 bg-[#FAF9F6] px-5 py-4 z-10">
        <div className="flex gap-2 bg-white rounded-2xl border border-slate-100 p-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <input
            type="text"
            maxLength={300}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="메시지를 입력하세요..."
            className="flex-1 px-4 py-2 bg-transparent focus:outline-none text-[15px] text-slate-800 placeholder:text-slate-400"
            required
          />
          <button
            type="submit"
            disabled={!content.trim()}
            className="px-5 py-2.5 bg-[#111] text-white text-[15px] font-bold rounded-xl hover:bg-black transition-colors disabled:opacity-50"
          >
            등록
          </button>
        </div>
      </form>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-3xl w-full max-w-[320px] p-6 shadow-xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-slate-800 mb-5 text-center">작성자 정보 입력</h3>
            <form onSubmit={handleFinalSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  maxLength={10}
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="닉네임 (최대 10자)"
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-slate-800 text-[15px]"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  maxLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="비밀번호 (숫자 4자리)"
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-slate-800 text-[15px]"
                  required
                />
              </div>
              <div className="flex gap-2 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3.5 px-4 bg-slate-100 text-slate-600 rounded-2xl text-[15px] font-bold hover:bg-slate-200 transition-colors"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !nickname.trim() || password.length < 4}
                  className="flex-1 py-3.5 px-4 bg-[#111] text-white rounded-2xl text-[15px] font-bold hover:bg-black transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? '등록...' : '확인'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
