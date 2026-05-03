import React from 'react';

function Home({ setView, startQuiz, resetProgress }) {
  return (
    <div className="flex-1 w-full max-w-6xl mx-auto flex flex-col md:grid md:grid-cols-12 gap-8 p-6 md:p-8 animate-fade-in">
      {/* Right Side: Hero Content */}
      <div className="md:col-span-7 flex flex-col justify-center gap-6">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-bold text-slate-500 mb-2">قام بأعداده المهندس محمد أبوغفة</p>
            <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full">
              المحاضرة الأولى
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-[1.25] md:leading-[1.15]">
            اختبر نفسك في <br className="hidden md:block" />
            <span className="text-indigo-600">الوسائط المتعددة</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
            مجموعة شاملة من الأسئلة التدريبية في مقدمة وتعريفات تقنية الوسائط المتعددة، مصممة لمساعدتك على التفوق الأكاديمي.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mt-4">
          <button
            onClick={() => startQuiz('full')}
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <span>🚀</span> ابدأ الاختبار الكامل
          </button>
          <button
            onClick={resetProgress}
            className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-bold text-lg hover:border-slate-300 transition-all flex items-center justify-center gap-3 active:bg-slate-50"
          >
            <span>🔄</span> إعادة ضبط التقدم
          </button>
        </div>
      </div>

      {/* Left Side: Statistics & Categorized Entry */}
      <div className="md:col-span-5 flex flex-col justify-center gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-400 mb-4 flex items-center gap-2">
            📊 إحصائيات بنك الأسئلة
          </h3>
          
          <div className="grid grid-cols-2 gap-3 mb-2">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 group cursor-pointer hover:bg-emerald-100 transition-colors">
              <p className="text-xs text-emerald-600 font-bold mb-1">صح وخطأ</p>
              <p className="text-2xl font-black text-emerald-700">30</p>
              <p className="text-[10px] text-emerald-500 mt-1">سؤال تدريبي</p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 group cursor-pointer hover:bg-amber-100 transition-colors">
              <p className="text-xs text-amber-600 font-bold mb-1">اختيار متعدد</p>
              <p className="text-2xl font-black text-amber-700">30</p>
              <p className="text-[10px] text-amber-500 mt-1">خيار متعدد</p>
            </div>
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 group cursor-pointer hover:bg-purple-100 transition-colors">
              <p className="text-xs text-purple-600 font-bold mb-1">أسئلة مقالية</p>
              <p className="text-2xl font-black text-purple-700">10</p>
              <p className="text-[10px] text-purple-500 mt-1">تدريب ذاتي</p>
            </div>
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100">
              <p className="text-xs text-indigo-600 font-bold mb-1">المجموع</p>
              <p className="text-2xl font-black text-indigo-700">70</p>
              <p className="text-[10px] text-indigo-500 mt-1">سؤالاً كاملاً</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-400 px-2 uppercase tracking-wide">انطلق سريعاً</p>
          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => startQuiz('tf')}
              className="w-full text-right p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 flex items-center justify-between group transition-all shadow-sm active:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">✅</span>
                <span className="font-bold">اختبار الصح والخطأ</span>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity rtl:-scale-x-100">→</span>
            </button>
            <button
              onClick={() => startQuiz('mcq')}
              className="w-full text-right p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 flex items-center justify-between group transition-all shadow-sm active:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🧠</span>
                <span className="font-bold">اختبار الاختيار من متعدد</span>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity rtl:-scale-x-100">→</span>
            </button>
            <button
              onClick={() => setView('essay')}
              className="w-full text-right p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 flex items-center justify-between group transition-all shadow-sm active:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">📝</span>
                <span className="font-bold">الأسئلة المقالية للتدريب</span>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity rtl:-scale-x-100">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
