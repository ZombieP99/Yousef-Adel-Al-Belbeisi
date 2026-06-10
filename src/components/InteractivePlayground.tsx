import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Check, Plus, Trash2, Calendar, HelpCircle, RefreshCw, Trophy, ArrowRight, Play, Equal, Delete, CornerDownLeft } from "lucide-react";

type DemoApp = "todo" | "calculator" | "quiz";

export default function InteractivePlayground() {
  const [activeApp, setActiveApp] = useState<DemoApp>("todo");

  // --- React State for To-Do List Simulator ---
  const [todos, setTodos] = useState<{ id: number; text: string; completed: boolean }[]>([
    { id: 1, text: "Explore Yousef Adel's GitHub repositories", completed: true },
    { id: 2, text: "Review Bachelor in Web Technology credentials", completed: false },
    { id: 3, text: "Schedule technical interview via LinkedIn or Email", completed: false }
  ]);
  const [newTodoText, setNewTodoText] = useState("");

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    setTodos([...todos, { id: Date.now(), text: newTodoText.trim(), completed: false }]);
    setNewTodoText("");
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };


  // --- React State for Glassmorphic Calculator ---
  const [calcInput, setCalcInput] = useState("");
  const [calcResult, setCalcResult] = useState("");

  const handleCalcPress = (val: string) => {
    if (val === "C") {
      setCalcInput("");
      setCalcResult("");
    } else if (val === "back") {
      setCalcInput(prev => prev.slice(0, -1));
    } else if (val === "=") {
      try {
        // Safe evaluation of standard expressions using Function
        if (!calcInput) return;
        // Strip out unauthorized characters of course
        const sanitized = calcInput.replace(/[^0-9+\-*/.]/g, "");
        const res = new Function(`return ${sanitized}`)();
        setCalcResult(String(res));
      } catch (err) {
        setCalcResult("Error");
      }
    } else {
      // Prevent consecutive multiple operator glitches
      const lastChar = calcInput.slice(-1);
      const isOperator = ["+", "-", "*", "/"].includes(val);
      const isLastOperator = ["+", "-", "*", "/"].includes(lastChar);
      if (isOperator && isLastOperator) {
        setCalcInput(prev => prev.slice(0, -1) + val);
      } else {
        setCalcInput(prev => prev + val);
      }
    }
  };


  // --- React State for Interactive Quiz Widget ---
  const quizQuestions = [
    {
      q: "Which CSS property is best suited for responsive, mobile-first two-dimensional grid layouts?",
      options: ["float: left", "display: grid", "display: flex", "position: absolute"],
      answer: 1,
      explanation: "display: grid is designed specifically for two-dimensional grid specifications across complex design screens."
    },
    {
      q: "What is the primary benefit of custom React keys in recursive lists?",
      options: [
        "To speed up CSS transition calculations",
        "To bind inline style definitions variables to elements",
        "To help React determine which index items have changed, been added, or removed safely",
        "To make the element eligible for garbage collection"
      ],
      answer: 2,
      explanation: "Keys help React's virtual DOM reconciliation recognize which items changed, ensuring smooth re-renders and avoiding state loss."
    },
    {
      q: "Which ES6+ feature allows combining operations or managing properties asynchronously without locking the main thread?",
      options: ["Callbacks cascade", "var scope variable re-binding", "async / await paired with promises", "Standard Synchronous while loops"],
      answer: 2,
      explanation: "async / await syntax wraps around standard Promises to provide clean, readable asynchronous workflows in vanilla JS."
    }
  ];

  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleSelectOption = (optIdx: number) => {
    if (selectedAnswerIdx !== null) return; // Answer locked
    setSelectedAnswerIdx(optIdx);
    if (optIdx === quizQuestions[currentQuizIdx].answer) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswerIdx(null);
    if (currentQuizIdx < quizQuestions.length - 1) {
      setCurrentQuizIdx(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuizIdx(0);
    setSelectedAnswerIdx(null);
    setQuizScore(0);
    setQuizFinished(false);
  };


  return (
    <section className="py-20 bg-zinc-950 border-b border-zinc-900 relative">
      <div className="absolute top-[30%] left-[5%] w-[250px] h-[250px] rounded-full bg-emerald-500/[0.03] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono rounded-md mb-3">
            <Terminal size={13} className="text-emerald-400" />
            <span>Interactive Code Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
            JavaScript <span className="text-emerald-400">Mini-Projects Live Test</span>
          </h2>
          <p className="mt-2 text-zinc-400 text-sm sm:text-base max-w-2xl font-sans">
            Yousef’s CV highlights independent vanilla JavaScript mini-projects. Test real interactive adaptations of these widgets directly in this modular simulator panel!
          </p>
        </div>

        {/* Sandbox Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Selectors (Sidebar style) - lg:span-4 */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3 overflow-x-auto pb-4 lg:pb-0">
            
            {/* To-Do Button */}
            <button
              onClick={() => setActiveApp("todo")}
              className={`flex-1 text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 min-w-[200px] ${
                activeApp === "todo"
                  ? "bg-zinc-900 border-emerald-500/30 text-emerald-400"
                  : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-805 hover:text-zinc-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <h4 className="font-semibold text-sm uppercase tracking-wider font-mono">1. To-Do Agenda Simulator</h4>
              </div>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                A responsive agenda widget testing state synchronization, inputs validation, dynamic DOM lists and completion hooks.
              </p>
            </button>

            {/* Calculator Button */}
            <button
              onClick={() => setActiveApp("calculator")}
              className={`flex-1 text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 min-w-[200px] ${
                activeApp === "calculator"
                  ? "bg-zinc-900 border-emerald-500/30 text-emerald-400"
                  : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-805 hover:text-zinc-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                <h4 className="font-semibold text-sm uppercase tracking-wider font-mono">2. Glassmorphism Calculator</h4>
              </div>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                Floating point calculation engine demonstrating clean mathematics evaluation, backspaces, and responsive layout spacing.
              </p>
            </button>

            {/* Quiz Button */}
            <button
              onClick={() => setActiveApp("quiz")}
              className={`flex-1 text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 min-w-[200px] ${
                activeApp === "quiz"
                  ? "bg-zinc-900 border-emerald-500/30 text-emerald-400"
                  : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-805 hover:text-zinc-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <h4 className="font-semibold text-sm uppercase tracking-wider font-mono">3. Frontend Knowledge Quiz</h4>
              </div>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                Multi-choice dynamic trivia application demonstrating state-reconciled scoring, live answer checks, and summary views.
              </p>
            </button>

          </div>


          {/* Live Device / Canvas Frame - lg:span-8 */}
          <div className="lg:col-span-8 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl flex flex-col overflow-hidden relative shadow-xl backdrop-blur-md">
            
            {/* Header Canvas Control */}
            <div className="px-5 py-3.5 bg-zinc-900/80 border-b border-zinc-850 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span className="flex items-center gap-2">
                <Play size={12} className="text-emerald-400" />
                <span>Status: Live Simulation Sandbox</span>
              </span>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-550 inline-block" />
                <span>Responsive Node</span>
              </div>
            </div>

            {/* Simulated Live Viewport */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-center items-center bg-black/30 min-h-[350px]">
              
              <AnimatePresence mode="wait">
                {/* 1. TO-DO APP SIMULATION */}
                {activeApp === "todo" && (
                  <motion.div
                    key="todo"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-5 sm:p-6 rounded-xl shadow-lg space-y-4 font-sans"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-zinc-200 text-sm font-semibold flex items-center gap-2">
                        <Calendar size={14} className="text-emerald-400" />
                        <span>Agenda Sandbox</span>
                      </h4>
                      <span className="text-xs text-zinc-500 font-mono font-medium">
                        {todos.filter(t => !t.completed).length} pending tasks
                      </span>
                    </div>

                    <form onSubmit={handleAddTodo} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add secondary task, eg. Call Yousef"
                        value={newTodoText}
                        onChange={(e) => setNewTodoText(e.target.value)}
                        className="flex-1 px-3.5 py-2 text-xs sm:text-sm bg-zinc-950 border border-zinc-850 focus:border-emerald-500/50 rounded-lg text-white font-sans placeholder-zinc-600 outline-none transition-all"
                      />
                      <button
                        type="submit"
                        className="p-2 sm:px-3 bg-emerald-500 hover:bg-emerald-450 text-black text-xs font-semibold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Plus size={16} />
                        <span className="hidden sm:inline">Add</span>
                      </button>
                    </form>

                    <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                      {todos.length === 0 ? (
                        <div className="text-center py-6 text-xs text-zinc-500 font-mono italic">
                          No items remaining. Nice work!
                        </div>
                      ) : (
                        todos.map((todo) => (
                          <div
                            key={todo.id}
                            className={`flex items-center justify-between p-3 rounded-lg border text-xs sm:text-sm transition-all ${
                              todo.completed
                                ? "bg-zinc-950/40 border-zinc-900/60 text-zinc-500 line-through"
                                : "bg-zinc-950 border-zinc-850 text-zinc-200"
                            }`}
                          >
                            <label className="flex items-center gap-3 cursor-pointer flex-1 select-none py-0.5">
                              <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo.id)}
                                className="sr-only"
                              />
                              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                                todo.completed
                                  ? "bg-emerald-500 border-emerald-550 text-black"
                                  : "border-zinc-800 bg-zinc-950 group-hover:border-zinc-700"
                              }`}>
                                {todo.completed && <Check size={11} strokeWidth={3} />}
                              </div>
                              <span className="font-sans leading-tight">{todo.text}</span>
                            </label>
                            
                            <button
                              onClick={() => deleteTodo(todo.id)}
                              className="text-zinc-600 hover:text-red-400 p-1 rounded hover:bg-zinc-900 transition-all cursor-pointer"
                              title="Delete task"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}


                {/* 2. SMART CALCULATOR SIMULATION */}
                {activeApp === "calculator" && (
                  <motion.div
                    key="calculator"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="w-[280px] sm:w-[300px] bg-zinc-900/90 border border-zinc-800 p-5 rounded-xl shadow-lg space-y-4 font-mono select-none"
                  >
                    {/* Calculator Screen Display */}
                    <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-850 text-right space-y-1 h-[80px] flex flex-col justify-end overflow-hidden">
                      <div className="text-xs text-zinc-500 overflow-x-auto whitespace-nowrap scrollbar-none">
                        {calcInput || "0"}
                      </div>
                      <div className="text-xl font-bold font-mono text-emerald-400 overflow-x-auto whitespace-nowrap scrollbar-none">
                        {calcResult || "—"}
                      </div>
                    </div>

                    {/* Calculator Buttons Grid */}
                    <div className="grid grid-cols-4 gap-2 text-xs text-zinc-200">
                      
                      {/* Clear & Back */}
                      <button 
                        onClick={() => handleCalcPress("C")}
                        className="col-span-2 py-3 bg-red-950/40 hover:bg-red-950/60 border border-red-900/30 text-red-400 font-bold rounded-lg transition-all cursor-pointer"
                      >
                        Clear
                      </button>
                      <button 
                        onClick={() => handleCalcPress("back")}
                        className="py-3 bg-zinc-950 hover:bg-zinc-800 border border-zinc-850 flex items-center justify-center text-zinc-400 rounded-lg transition-all cursor-pointer"
                        title="Backspace"
                      >
                        <Delete size={14} />
                      </button>
                      <button 
                        onClick={() => handleCalcPress("/")}
                        className="py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 font-bold text-emerald-400 rounded-lg transition-all cursor-pointer"
                      >
                        /
                      </button>

                      {/* Numbers */}
                      {["7", "8", "9"].map(n => (
                        <button 
                          key={n}
                          onClick={() => handleCalcPress(n)}
                          className="py-3.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-850 rounded-lg transition-all cursor-pointer"
                        >
                          {n}
                        </button>
                      ))}
                      <button 
                        onClick={() => handleCalcPress("*")}
                        className="py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 font-bold text-emerald-400 rounded-lg transition-all cursor-pointer"
                      >
                        *
                      </button>

                      {["4", "5", "6"].map(n => (
                        <button 
                          key={n}
                          onClick={() => handleCalcPress(n)}
                          className="py-3.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-850 rounded-lg transition-all cursor-pointer"
                        >
                          {n}
                        </button>
                      ))}
                      <button 
                        onClick={() => handleCalcPress("-")}
                        className="py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 font-bold text-emerald-405 rounded-lg transition-all cursor-pointer"
                      >
                        -
                      </button>

                      {["1", "2", "3"].map(n => (
                        <button 
                          key={n}
                          onClick={() => handleCalcPress(n)}
                          className="py-3.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-850 rounded-lg transition-all cursor-pointer"
                        >
                          {n}
                        </button>
                      ))}
                      <button 
                        onClick={() => handleCalcPress("+")}
                        className="py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 font-bold text-emerald-400 rounded-lg transition-all cursor-pointer"
                      >
                        +
                      </button>

                      <button 
                        onClick={() => handleCalcPress("0")}
                        className="col-span-2 py-3.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-850 rounded-lg transition-all cursor-pointer"
                      >
                        0
                      </button>
                      <button 
                        onClick={() => handleCalcPress(".")}
                        className="py-3.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-850 font-bold rounded-lg transition-all cursor-pointer"
                      >
                        .
                      </button>
                      <button 
                        onClick={() => handleCalcPress("=")}
                        className="py-3 bg-emerald-500 hover:bg-emerald-450 text-black font-bold flex items-center justify-center rounded-lg transition-all cursor-pointer"
                      >
                        <Equal size={14} />
                      </button>

                    </div>
                  </motion.div>
                )}


                {/* 3. FRONTEND TRIVIA QUIZ SIMULATION */}
                {activeApp === "quiz" && (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-5 sm:p-6 rounded-xl shadow-lg font-sans"
                  >
                    {!quizFinished ? (
                      <div className="space-y-4">
                        {/* Progress */}
                        <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                          <span>QUIZ CHRONICLE: QUESTION {currentQuizIdx + 1} OF {quizQuestions.length}</span>
                          <span>SCORE: {quizScore}</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="h-1 w-full bg-zinc-950 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500 transition-all duration-300" 
                            style={{ width: `${((currentQuizIdx + 1) / quizQuestions.length) * 100}%` }}
                          />
                        </div>

                        {/* Question */}
                        <h4 className="text-zinc-100 text-sm sm:text-base font-semibold font-sans leading-relaxed">
                          {quizQuestions[currentQuizIdx].q}
                        </h4>

                        {/* Choices */}
                        <div className="grid grid-cols-1 gap-2">
                          {quizQuestions[currentQuizIdx].options.map((opt, idx) => {
                            // Style determination based on whether answer is already selected
                            let btnStyle = "bg-zinc-950 border-zinc-850 text-zinc-300 hover:border-zinc-700";
                            if (selectedAnswerIdx !== null) {
                              if (idx === quizQuestions[currentQuizIdx].answer) {
                                btnStyle = "bg-emerald-950/40 border-emerald-555 text-emerald-400";
                              } else if (idx === selectedAnswerIdx) {
                                btnStyle = "bg-red-950/40 border-red-900/50 text-red-400";
                              } else {
                                btnStyle = "bg-zinc-950 border-zinc-900 text-zinc-650";
                              }
                            }

                            return (
                              <button
                                key={idx}
                                onClick={() => handleSelectOption(idx)}
                                disabled={selectedAnswerIdx !== null}
                                className={`w-full text-left p-3 text-xs sm:text-sm font-sans rounded-lg border transition-all cursor-pointer leading-tight flex items-center justify-between ${btnStyle}`}
                              >
                                <span>{opt}</span>
                                {selectedAnswerIdx !== null && idx === quizQuestions[currentQuizIdx].answer && (
                                  <Check size={14} className="text-emerald-400 flex-shrink-0 ml-2" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation Context Panel if Locked */}
                        {selectedAnswerIdx !== null && (
                          <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-850 text-xs text-zinc-400 space-y-1">
                            <span className="font-semibold text-zinc-200">
                              {selectedAnswerIdx === quizQuestions[currentQuizIdx].answer ? "✓ Correct!" : "✗ Incorrect"}
                            </span>
                            <p className="leading-relaxed">{quizQuestions[currentQuizIdx].explanation}</p>
                          </div>
                        )}

                        {/* Footer Action Button */}
                        {selectedAnswerIdx !== null && (
                          <button
                            onClick={handleNextQuestion}
                            className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 text-zinc-100 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <span>
                              {currentQuizIdx === quizQuestions.length - 1 ? "Finish Trivia" : "Proceed Next"}
                            </span>
                            <ArrowRight size={13} />
                          </button>
                        )}

                      </div>
                    ) : (
                      // Quiz Summary Screen
                      <div className="text-center py-6 space-y-5">
                        <div className="w-12 h-12 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2">
                          <Trophy size={20} />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-zinc-100 font-bold text-lg">Trivia Completed!</h4>
                          <p className="text-xs text-zinc-500 font-mono">Verified Score Results</p>
                        </div>

                        <div className="text-3xl font-mono font-bold text-white">
                          {quizScore} / {quizQuestions.length}
                        </div>

                        <p className="text-sm text-zinc-400 max-w-xs mx-auto font-sans leading-relaxed">
                          {quizScore === quizQuestions.length 
                            ? "Absolute precision! You have pristine command of core responsive web technology models!"
                            : "Splendid attempt. You hold high technical affinity, just keep polishing details!"}
                        </p>

                        <button
                          onClick={resetQuiz}
                          className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 text-zinc-200 text-xs font-mono rounded-lg transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
                        >
                          <RefreshCw size={13} />
                          <span>Restart Sandbox Quiz</span>
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

              </AnimatePresence>

            </div>

            {/* Simulated Live Source Log Details Footer */}
            <div className="p-4 bg-zinc-900 border-t border-zinc-850 flex flex-col md:flex-row md:items-center justify-between text-xs font-mono text-zinc-500 gap-2">
              <span>Stack: Vanilla JS / DOM API emulation inside React</span>
              <div className="flex items-center gap-3">
                <span className="text-zinc-600">Speed: &lt;1.2ms state sync</span>
                <span className="text-emerald-500 font-medium">● ACTIVE NODE</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
