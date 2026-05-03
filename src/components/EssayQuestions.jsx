import React, { useState } from 'react';

function EssayQuestions({ questions, savedAnswers, onSave, goHome }) {
  const [answers, setAnswers] = useState(savedAnswers || {});
  const [showKey, setShowKey] = useState({});

  const handleUpdate = (id, text) => {
    const newAnswers = { ...answers, [id]: text };
    setAnswers(newAnswers);
    onSave(newAnswers);
  };

  const toggleKey = (id) => {
    setShowKey(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getBadgeColor = (diff) => {
    switch (diff) {
      case 'سهل': return 'bg-emerald-100 text-emerald-800';
      case 'متوسط': return 'bg-amber-100 text-amber-800';
      case 'صعب': return 'bg-rose-100 text-rose-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-8 px-4 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
          الأسئلة المقالية للتدريب
        </h2>
        <button onClick={goHome} className="bg-white border text-sm font-bold border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50 transition-colors">
          عودة 🏠
        </button>
      </div>

      <div className="flex flex-col gap-8">
        {questions.map((q, index) => (
          <div key={q.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-4">
               <span className={`px-3 py-1 rounded-full text-xs font-bold ${getBadgeColor(q.difficulty)}`}>
                  {q.difficulty}
               </span>
               <span className="font-semibold text-slate-500 text-sm">سؤال {index + 1}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-6 leading-relaxed">
              {q.text}
            </h3>
            
            <textarea
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 min-h-[120px] focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-y mb-4"
              placeholder="اكتب إجابتك هنا للتدريب (تُحفظ تلقائياً في المتصفح)..."
              value={answers[q.id] || ''}
              onChange={(e) => handleUpdate(q.id, e.target.value)}
              dir="rtl"
            ></textarea>

            <button
              onClick={() => toggleKey(q.id)}
              className="w-full sm:w-auto bg-indigo-50 text-indigo-700 font-bold py-2 px-6 rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-100 flex items-center justify-center gap-2"
            >
              <span>{showKey[q.id] ? '🙈' : '👁️'}</span>
              {showKey[q.id] ? 'إخفاء محاور الإجابة' : 'عرض محاور الإجابة'}
            </button>

            {showKey[q.id] && (
              <div className="mt-4 p-5 bg-emerald-50 border border-emerald-100 rounded-xl animate-fade-in">
                <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
                  <span>💡</span> الإجابة النموذجية أو محاور الإجابة:
                </h4>
                <div className="text-emerald-900 whitespace-pre-wrap leading-relaxed text-sm">
                  {q.answerKey}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default EssayQuestions;
