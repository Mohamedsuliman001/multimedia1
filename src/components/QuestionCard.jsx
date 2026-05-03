import React from 'react';

function QuestionCard({ question, selectedAnswer, onAnswerSelect, isAnswered }) {
  const getBadgeColor = (diff) => {
    switch (diff) {
      case 'سهل': return 'bg-emerald-100 text-emerald-800';
      case 'متوسط': return 'bg-amber-100 text-amber-800';
      case 'صعب': return 'bg-rose-100 text-rose-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 mb-6">
      <div className="flex justify-between items-start mb-6">
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getBadgeColor(question.difficulty)}`}>
          {question.difficulty}
        </span>
        <span className="text-xl">🧠</span>
      </div>
      
      <h3 className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed mb-8">
        {question.text}
      </h3>

      <div className="flex flex-col gap-3">
        {question.options.map((opt, idx) => {
          let btnClass = "w-full text-right p-4 rounded-xl border-2 transition-all font-medium text-lg ";
          let icon = "";

          if (!isAnswered) {
             btnClass += selectedAnswer === opt 
               ? "bg-indigo-50 border-indigo-500 text-indigo-800" 
               : "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-slate-50";
          } else {
             if (opt === question.correct) {
                btnClass += "bg-emerald-50 border-emerald-500 text-emerald-800";
                icon = "✅";
             } else if (selectedAnswer === opt) {
                btnClass += "bg-rose-50 border-rose-500 text-rose-800";
                icon = "❌";
             } else {
                btnClass += "bg-white border-slate-200 text-slate-400 opacity-60";
             }
          }

          return (
            <button
              key={idx}
              disabled={isAnswered}
              onClick={() => onAnswerSelect(opt)}
              className={btnClass}
            >
              <div className="flex justify-between items-center w-full">
                <span>{opt}</span>
                {icon && <span>{icon}</span>}
              </div>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className={`mt-6 p-4 rounded-xl font-medium flex gap-3 items-center ${selectedAnswer === question.correct ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
          <span className="text-2xl">{selectedAnswer === question.correct ? '✅' : '❌'}</span>
          <div>
            <p className="text-lg">{selectedAnswer === question.correct ? 'إجابة صحيحة' : 'إجابة خاطئة'}</p>
            {selectedAnswer !== question.correct && (
              <p className="text-sm mt-1 opacity-90">الإجابة الصحيحة هي: {question.correct}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionCard;
