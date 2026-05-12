import { useState } from "react";
import {
  ClockFading,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

const QUESTIONS = [
  {
    id: 1,
    question: "Qual princípio do SOLID é representado pela letra 'L'?",
    options: [
      "Substituição de Liskov",
      "Segregação de Logística",
      "Inversão de Dependência",
      "Responsabilidade Única",
    ],
    correct: "Substituição de Liskov",
  },
  {
    id: 2,
    question:
      "Qual Hook do React é utilizado para gerenciar efeitos colaterais?",
    options: ["useState", "useContext", "useEffect", "useReducer"],
    correct: "useEffect",
  },
  {
    id: 3,
    question:
      "No Tailwind CSS, qual classe é usada para aplicar um display flex?",
    options: ["display-flex", "flex-row", "d-flex", "flex"],
    correct: "flex",
  },
];
export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleSelect = (option : string) => {
    setSelectedAnswers({ ...selectedAnswers, [currentIndex]: option });
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50 p-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full border border-slate-100">
          <CheckCircle2 size={64} className="text-green-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2 text-slate-800">Parabéns!</h2>
          <p className="text-slate-500 mb-8">Você concluiu todas as questões da Sessão 1.</p>
          <button 
            onClick={resetQuiz}
            className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-purple-700 transition-all active:scale-95"
          >
            <RotateCcw size={20} /> Reiniciar Simulado
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col items-center gap-4 p-4 font-sans">
      {/* Header */}
      <header className="max-w-5xl w-full mt-2 p-6 grid grid-cols-1 md:grid-cols-5 items-center gap-6">
        <div className="flex flex-col">
          <h2 className="text-xl font-bold tracking-tight">
            Technical Assessment
          </h2>
          <h5 className="text-slate-400 font-medium">Session 1</h5>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 col-span-3 items-center">
          <div className="flex flex-col gap-2 w-full">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-purple-600">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-purple-600 h-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="md:ps-6 md:border-s-2 border-slate-100 h-full flex items-center gap-3 justify-end">
          <span className="p-2 bg-purple-50 rounded-full text-purple-600">
            <ClockFading size={20} />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-mono font-bold text-lg text-slate-700">
              14:59
            </span>
            <span className="text-slate-400 text-[10px] uppercase font-bold">
              Remaining
            </span>
          </div>
        </div>
      </header>

      {/* Question Card */}
      <main className="bg-slate-50 max-w-5xl w-full grow rounded-[2.5rem] p-8 md:p-16 flex flex-col gap-8 shadow-sm border border-slate-100 mb-6">
        <div>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold text-xs uppercase tracking-tighter">
            Questão {currentIndex + 1} de {QUESTIONS.length}
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold mt-4 text-slate-800 leading-snug">
            {currentQuestion.question}
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {currentQuestion.options.map((option, idx) => (
            <label
              key={idx}
              className={`group w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all cursor-pointer
                ${
                  selectedAnswers[currentIndex] === option
                    ? "border-purple-600 bg-purple-50 ring-4 ring-purple-100"
                    : "border-white bg-white hover:border-slate-200 shadow-sm"
                }`}
            >
              <span
                className={`font-medium ${selectedAnswers[currentIndex] === option ? "text-purple-700" : "text-slate-600"}`}
              >
                <span className="mr-4 opacity-40 font-mono">
                  {String.fromCharCode(65 + idx)}
                </span>
                {option}
              </span>
              <input
                type="radio"
                name="quiz"
                className="hidden"
                checked={selectedAnswers[currentIndex] === option}
                onChange={() => handleSelect(option)}
              />
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                ${selectedAnswers[currentIndex] === option ? "border-purple-600 bg-purple-600" : "border-slate-200"}`}
              >
                {selectedAnswers[currentIndex] === option && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
            </label>
          ))}
        </div>

        <div className="mt-auto pt-8 flex justify-between items-center">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 font-bold text-slate-400 hover:text-slate-600 disabled:opacity-0 transition-all"
          >
            <ChevronLeft size={20} /> Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!selectedAnswers[currentIndex]}
            className="bg-purple-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-purple-700 transition-all shadow-lg shadow-purple-200 disabled:opacity-50 disabled:shadow-none"
          >
            {currentIndex === QUESTIONS.length - 1
              ? "Finish Quiz"
              : "Next Question"}
            <ChevronRight size={20} />
          </button>
        </div>
      </main>
    </div>
  );
}
