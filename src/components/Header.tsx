import { Menu, Bell } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-[#FAF9F6] px-5 py-4 flex items-center justify-between">
      <button className="p-1 text-slate-800 hover:bg-slate-100 rounded-full transition-colors focus:outline-none">
        <Menu className="w-6 h-6" />
      </button>
      <h1 className="text-lg font-bold text-slate-800">우리 반 방명록</h1>
      <button className="p-1 text-slate-800 hover:bg-slate-100 rounded-full transition-colors focus:outline-none">
        <Bell className="w-6 h-6 fill-current" />
      </button>
    </header>
  );
}
