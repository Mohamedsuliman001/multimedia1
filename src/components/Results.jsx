import React from 'react';

function Results({ score, total, questions, answers, restart, goHome }) {
  const percentage = Math.round((score / total) * 100);

  let evaluation = { text: '', color: '' };
  if (percentage < 50) {
    evaluation = { text: 'تحتاج إلى مراجعة المنهج', color: 'text-red-600 bg-red-100' };
  } else if (percentage < 70) {
    evaluation = { text: 'مستوى مقبول', color: 'text-amber-600 bg-amber-100' };
  } else if (percentage < 85) {
    evaluation = { text: 'مستوى جيد', color: 'text-indigo-600 bg-indigo-100' };
  } else {
    evaluation = { text: 'ممتاز', color: 'text-emerald-600 bg-emerald-100' };
  }

  const mistakes = questions.filter(q => answers[q.id] !== q.correct);

  return (
    <div className="w-full max-w-3xl mx-auto py-8 px-4 animate-fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-6">النتيجة النهائية</h2>
        <div className="flex justify-center items-center gap-8 mb-6">
          <div className="flex flex-col">
            <span className="text-sm text-slate-500 font-medium mb-1">الدرجة</span>
            <span className="text-4xl font-black text-slate-800">{score} / <span className="text-2xl text-slate-400">{total}</span></span>
          </div>
          <div className="w-px h-16 bg-slate-200"></div>
          <div className="flex flex-col items-center">
            <span className="text-sm text-slate-500 font-medium mb-1">النسبة</span>
            <span className="text-4xl font-black text-indigo-600">{percentage}%</span>
          </div>
        </div>
        <div className={`inline-block px-6 py-2 rounded-full font-bold text-lg ${evaluation.color}`}>
          {evaluation.text}
        </div>
      </div>

      {mistakes.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-bold text-slate-800 mb-4 px-2">الأسئلة التي أخطأت فيها ({mistakes.length}):</h3>
          <div className="flex flex-col gap-4">
            {mistakes.map(q => (
              <div key={q.id} className="bg-white p-5 rounded-2xl border border-rose-100 shadow-sm border-r-4 border-r-rose-400">
                <p className="font-bold text-slate-800 mb-4">{q.text}</p>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="bg-rose-50 text-rose-800 p-3 rounded-xl flex items-start gap-2">
                    <span>❌</span>
                    <span>إجابتك: {answers[q.id] || 'لم تجب'}</span>
                  </div>
                  <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl flex items-start gap-2">
                    <span>✅</span>
                    <span>الإجابة الصحيحة: {q.correct}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={restart}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl transition-colors"
        >
          🔄 إعادة الاختبار
        </button>
        <button
          onClick={goHome}
          className="flex-1 bg-white border-2 border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-4 px-6 rounded-xl transition-colors"
        >
          🏠 العودة للرئيسية
        </button>
      </div>
    </div>
  );
}

export default Results;
