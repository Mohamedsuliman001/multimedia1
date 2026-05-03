import React from 'react';

function Header() {
  return (
    <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg shadow-indigo-100">
          🖼️
        </div>
        <div>
          <h2 className="font-bold text-lg leading-tight text-slate-800 hidden sm:block">تقنية الوسائط المتعددة</h2>
          <h2 className="font-bold text-base leading-tight text-slate-800 sm:hidden">الوسائط المتعددة</h2>
          <p className="text-xs text-slate-500 font-medium">التعلم الذاتي التفاعلي</p>
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <div className="text-left hidden xs:block">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest text-right">طالب</p>
          <p className="text-sm font-bold text-indigo-600">مرحباً بك</p>
        </div>
        <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-xl">
          ⚙️
        </button>
      </div>
    </header>
  );
}

export default Header;
