import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import Quiz from './components/Quiz.jsx';
import Results from './components/Results.jsx';
import EssayQuestions from './components/EssayQuestions.jsx';
import { tfQuestions, mcqQuestions, essayQuestions } from './data/questions.js';

function App() {
  const [view, setView] = useState('home'); // 'home', 'quiz', 'results', 'essay'
  const [quizMode, setQuizMode] = useState('full'); // 'full', 'tf', 'mcq'
  const [quizQuestions, setQuizQuestions] = useState([]);
  
  // State for tracking progress
  const [answers, setAnswers] = useState({});
  const [essayAnswers, setEssayAnswers] = useState({});

  useEffect(() => {
    // Load progress
    const saved = localStorage.getItem('multimediaQuizProgress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.essayAnswers) setEssayAnswers(parsed.essayAnswers);
      } catch (e) {
        console.error("Could not load progress", e);
      }
    }
  }, []);

  const saveProgress = (newAnswers, newEssayAnswers) => {
    localStorage.setItem('multimediaQuizProgress', JSON.stringify({
      answers: newAnswers || answers,
      essayAnswers: newEssayAnswers || essayAnswers
    }));
  };

  const handleStartQuiz = (mode) => {
    setQuizMode(mode);
    let qs = [];
    if (mode === 'full') {
      qs = [...tfQuestions, ...mcqQuestions];
    } else if (mode === 'tf') {
      qs = [...tfQuestions];
    } else if (mode === 'mcq') {
      qs = [...mcqQuestions];
    }
    setQuizQuestions(qs);
    setView('quiz');
  };

  const handleFinishQuiz = (finalAnswers) => {
    setAnswers(finalAnswers);
    saveProgress(finalAnswers, null);
    setView('results');
  };

  const handleSaveProgress = (newAnswers) => {
    setAnswers(newAnswers);
    saveProgress(newAnswers, null);
  };

  const handleSaveEssay = (newEssayAnswers) => {
    setEssayAnswers(newEssayAnswers);
    saveProgress(null, newEssayAnswers);
  };

  const handleReset = () => {
    if (window.confirm("هل أنت متأكد من مسح جميع إجاباتك السابقة؟")) {
      setAnswers({});
      setEssayAnswers({});
      localStorage.removeItem('multimediaQuizProgress');
    }
  };

  // Calculate score based on actual questions taken or for full
  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach(q => {
      if (answers[q.id] === q.correct) {
        score += 1;
      }
    });
    return score;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900 select-none antialiased">
      <Header />
      
      <main className="flex-1 overflow-y-auto w-full flex flex-col">
        {view === 'home' && (
          <Home 
            setView={setView} 
            startQuiz={handleStartQuiz} 
            resetProgress={handleReset} 
          />
        )}
        
        {view === 'quiz' && (
          <Quiz 
            questions={quizQuestions}
            initialAnswers={answers}
            onFinish={handleFinishQuiz}
            onSaveProgress={handleSaveProgress}
          />
        )}

        {view === 'results' && (
          <Results 
            score={calculateScore()}
            total={quizQuestions.length}
            questions={quizQuestions}
            answers={answers}
            restart={() => {
               // Remove answers for the current mode
               const newAnswers = { ...answers };
               quizQuestions.forEach(q => delete newAnswers[q.id]);
               setAnswers(newAnswers);
               saveProgress(newAnswers, null);
               setView('quiz');
            }}
            goHome={() => setView('home')}
          />
        )}

        {view === 'essay' && (
          <EssayQuestions 
            questions={essayQuestions}
            savedAnswers={essayAnswers}
            onSave={handleSaveEssay}
            goHome={() => setView('home')}
          />
        )}
      </main>

      {view === 'home' && (
        <footer className="p-6 bg-slate-100 flex justify-center md:justify-between items-center mt-auto">
          <div className="hidden md:flex items-center gap-4">
            <div className="flex -space-x-2 rtl:space-x-reverse">
              <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-400"></div>
              <div className="w-8 h-8 rounded-full border-2 border-white bg-amber-400"></div>
              <div className="w-8 h-8 rounded-full border-2 border-white bg-emerald-400 text-[10px] flex items-center justify-center text-white font-bold">+12</div>
            </div>
            <p className="text-xs text-slate-500 font-medium">طالب يتدربون حالياً</p>
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <span>© 2026</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>مادة تقنيات الوسائط المتعددة</span>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
