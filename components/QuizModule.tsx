
import React, { useState, useEffect } from 'react';
import { generateQuiz } from '../services/geminiService';
import { Concept, UserState, QuizQuestion } from '../types';

interface QuizModuleProps {
  concept: Concept;
  userState: UserState;
  onComplete: (mastery: number) => void;
}

const QuizModule: React.FC<QuizModuleProps> = ({ concept, userState, onComplete }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchQuiz = async () => {
      setIsLoading(true);
      const q = await generateQuiz(concept.name, userState.level, userState.language);
      setQuestions(q);
      setIsLoading(false);
    };
    fetchQuiz();
  }, [concept, userState.level, userState.language]);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    if (selectedOption === questions[currentIdx].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete(Math.round((score / questions.length) * 100));
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-400">AI Tutor is preparing your mastery assessment...</p>
      </div>
    );
  }

  if (questions.length === 0) return <div>Failed to load quiz.</div>;

  const current = questions[currentIdx];

  return (
    <div className="p-6 bg-slate-900 rounded-2xl border border-slate-700 shadow-xl max-w-2xl mx-auto w-full">
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Question {currentIdx + 1} of {questions.length}
        </span>
        <div className="h-2 w-32 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-sky-500 transition-all duration-500" 
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-xl font-bold text-slate-100 mb-8">{current.question}</h2>

      <div className="space-y-3 mb-8">
        {current.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
              selectedOption === i 
                ? 'border-sky-500 bg-sky-500/10' 
                : 'border-slate-700 hover:border-slate-500 bg-slate-800/50'
            } ${
              isAnswered && i === current.correctAnswer ? 'border-emerald-500 bg-emerald-500/10' : ''
            } ${
              isAnswered && selectedOption === i && i !== current.correctAnswer ? 'border-rose-500 bg-rose-500/10' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <span className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold text-sm ${
                selectedOption === i ? 'bg-sky-500 text-white' : 'bg-slate-700 text-slate-400'
              }`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-slate-200">{opt}</span>
            </div>
          </button>
        ))}
      </div>

      {isAnswered && (
        <div className="mb-8 p-4 bg-slate-800 rounded-xl border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-tight mb-2">Tutor Feedback</p>
          <p className="text-slate-300 italic">{current.explanation}</p>
        </div>
      )}

      <button
        onClick={isAnswered ? handleNext : handleSubmit}
        disabled={selectedOption === null}
        className={`w-full py-4 rounded-xl font-bold transition-all ${
          selectedOption === null 
            ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
            : 'bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-900/20'
        }`}
      >
        {isAnswered ? (currentIdx === questions.length - 1 ? 'Finish Assessment' : 'Next Question') : 'Check Answer'}
      </button>
    </div>
  );
};

export default QuizModule;
