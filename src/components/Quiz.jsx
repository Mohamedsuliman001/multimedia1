import React, { useState } from 'react';
import ProgressBar from './ProgressBar.jsx';
import QuestionCard from './QuestionCard.jsx';

function Quiz({ questions, initialAnswers, onFinish, onSaveProgress }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers || {});
  const [selectedOpt, setSelectedOpt] = useState(null);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const hasAnsweredCurrent = !!answers[currentQuestion.id];
  const currentSelection = answers[currentQuestion.id] || selectedOpt;

  const handleSelect = (opt) => {
    if (!hasAnsweredCurrent) {
      setSelectedOpt(opt);
    }
  };

  const submitAnswer = () => {
    if (!selectedOpt) return;
    const newAnswers = { ...answers, [currentQuestion.id]: selectedOpt };
    setAnswers(newAnswers);
    onSaveProgress(newAnswers);
    setSelectedOpt(null);
  };

  const nextQuestion = () => {
    if (isLastQuestion) {
      onFinish(answers);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedOpt(null); // Clear pending selection if going back
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-8 px-4 animate-fade-in">
      <ProgressBar current={currentIndex + 1} total={questions.length} />
      
      <QuestionCard 
        question={currentQuestion} 
        selectedAnswer={currentSelection} 
        onAnswerSelect={handleSelect} 
        isAnswered={hasAnsweredCurrent}
      />

      <div className="flex gap-4 mt-8">
        <button
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className="flex-1 py-3 px-4 rounded-xl font-bold bg-white border-2 border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors"
        >
          السابق
        </button>

        {!hasAnsweredCurrent ? (
          <button
            onClick={submitAnswer}
            disabled={!selectedOpt}
            className="flex-[2] py-3 px-4 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            تأكيد الإجابة
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className={`flex-[2] py-3 px-4 rounded-xl font-bold text-white transition-colors ${isLastQuestion ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-800 hover:bg-slate-900'}`}
          >
            {isLastQuestion ? 'إنهاء الاختبار 🏁' : 'التالي'}
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
