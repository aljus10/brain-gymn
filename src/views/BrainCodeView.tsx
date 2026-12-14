import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Brain, CheckCircle2, Compass, RotateCcw, Sparkles } from 'lucide-react';
import { BRAIN_ANIMAL_PROFILES, BRAIN_CODE_QUESTIONS } from '../data/brainCode';
import { useAtlas } from '../store/useAtlasStore';
import type { BrainAnimalCode } from '../types/atlas';

export function BrainCodeView() {
  const { state, saveBrainAnimal } = useAtlas();
  const [takingQuiz, setTakingQuiz] = useState(!state.brainAnimal);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, BrainAnimalCode>>({});
  const [inspectAnimal, setInspectAnimal] = useState<BrainAnimalCode>(state.brainAnimal?.dominant || 'O');

  const currentQuestion = BRAIN_CODE_QUESTIONS[currentIdx];
  const answeredCount = Object.keys(answers).length;

  const handleSelectOption = (code: BrainAnimalCode) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: code };
    setAnswers(nextAnswers);

    if (currentIdx < BRAIN_CODE_QUESTIONS.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      const scores: Record<BrainAnimalCode, number> = { C: 0, O: 0, D: 0, E: 0 };
      Object.values(nextAnswers).forEach((c) => {
        scores[c] += 1;
      });
      const dominant = (['C', 'O', 'D', 'E'] as BrainAnimalCode[]).reduce((best, curr) =>
        scores[curr] > scores[best] ? curr : best,
      );
      saveBrainAnimal({
        dominant,
        scores,
        completedAt: new Date().toISOString().slice(0, 10),
      });
      setInspectAnimal(dominant);
      setTakingQuiz(false);
    }
  };

  const activeProfile = BRAIN_ANIMAL_PROFILES[inspectAnimal];
  const savedResult = state.brainAnimal;

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">Brain Animal C.O.D.E. Assessment</h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            20-question cognitive profile from Limitless Expanded Edition (Ch. 17) — Cheetah, Owl, Dolphin, Elephant.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {savedResult && !takingQuiz && (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setCurrentIdx(0);
                setTakingQuiz(true);
              }}
              className="atlas-press inline-flex min-h-[42px] items-center gap-1.5 rounded-[8px] border border-[#C8D4E4] bg-[#F3F5F8] px-3.5 py-2 text-[13.5px] font-semibold text-[#131C2B] hover:bg-[#E7ECF4] sm:min-h-0"
            >
              <RotateCcw size={14} strokeWidth={2} absoluteStrokeWidth />
              Retake 20-Q Quiz
            </button>
          )}
          {takingQuiz && savedResult && (
            <button
              type="button"
              onClick={() => setTakingQuiz(false)}
              className="atlas-press min-h-[42px] rounded-[8px] border border-[#C8D4E4] bg-white px-3.5 py-2 text-[13.5px] font-semibold text-[#42526B] hover:bg-[#F3F5F8] sm:min-h-0"
            >
              View Saved Profile
            </button>
          )}
        </div>
      </header>

      {takingQuiz ? (
        <section className="atlas-sheet mx-auto max-w-3xl p-4 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="tabular font-mono text-[12px] font-bold text-[#1D5FD6]">
              QUESTION {String(currentIdx + 1).padStart(2, '0')} / 20
            </span>
            <span className="tabular font-mono text-[12px] text-[#52637A]">
              {Math.round((answeredCount / 20) * 100)}% COMPLETE
            </span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E6ECF5]">
            <div
              className="h-full rounded-full bg-[#1D5FD6] transition-[width] duration-200 ease-out"
              style={{ width: `${((currentIdx + 1) / 20) * 100}%` }}
            />
          </div>

          <h2 className="mt-5 text-[19px] font-bold text-[#131C2B] sm:mt-6 sm:text-[22px]">{currentQuestion.prompt}</h2>

          <div className="mt-4 space-y-2.5 sm:mt-5">
            {currentQuestion.options.map((opt, idx) => {
              const selected = answers[currentQuestion.id] === opt.code;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleSelectOption(opt.code)}
                  className={`atlas-press flex min-h-[54px] w-full items-center gap-3.5 rounded-[9px] border px-3.5 py-3 text-left text-[14.5px] sm:px-4 sm:py-3.5 ${
                    selected
                      ? 'border-[#1D5FD6] bg-[#EBF2FF] font-semibold text-[#131C2B]'
                      : 'border-[#D3DCE8] bg-[#F8FAFC] text-[#131C2B] hover:border-[#8FB0DE] hover:bg-[#F1F6FE]'
                  }`}
                >
                  <span
                    className={`tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-[12px] font-bold ${
                      selected ? 'bg-[#1D5FD6] text-white' : 'bg-[#14243E] text-white'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E2EAF3] pt-4 sm:mt-6">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="atlas-press inline-flex min-h-[42px] items-center gap-1.5 rounded-[7px] border border-[#C8D4E4] px-3.5 py-2 text-[13px] font-semibold text-[#42526B] disabled:opacity-40 sm:min-h-0"
            >
              <ArrowLeft size={14} strokeWidth={2} absoluteStrokeWidth />
              Previous
            </button>
            <span className="hidden text-[12.5px] text-[#52637A] sm:inline">Select an answer to advance automatically</span>
            <button
              type="button"
              disabled={!answers[currentQuestion.id] || currentIdx === BRAIN_CODE_QUESTIONS.length - 1}
              onClick={() => setCurrentIdx((i) => Math.min(BRAIN_CODE_QUESTIONS.length - 1, i + 1))}
              className="atlas-press inline-flex min-h-[42px] items-center gap-1.5 rounded-[7px] border border-[#C8D4E4] px-3.5 py-2 text-[13px] font-semibold text-[#42526B] disabled:opacity-40 sm:min-h-0"
            >
              Next
              <ArrowRight size={14} strokeWidth={2} absoluteStrokeWidth />
            </button>
          </div>
        </section>
      ) : (
        <div className="space-y-4 sm:space-y-5">
          {/* Score Distribution Blueprint + Animal Selector */}
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[1fr_1.35fr]">
            <section className="atlas-blueprint p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[18px] font-bold text-white sm:text-[19px]">Your Cognitive C.O.D.E. Breakdown</h2>
                {savedResult && (
                  <span className="tabular font-mono text-[11px] font-bold text-[#95BDFB]">
                    LOGGED {savedResult.completedAt}
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
                {(['C', 'O', 'D', 'E'] as BrainAnimalCode[]).map((code) => {
                  const prof = BRAIN_ANIMAL_PROFILES[code];
                  const score = savedResult ? savedResult.scores[code] : 0;
                  const pct = Math.round((score / 20) * 100);
                  const isDom = savedResult?.dominant === code;
                  const isInspected = inspectAnimal === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setInspectAnimal(code)}
                      className={`atlas-press block w-full rounded-[8px] border p-3.5 text-left ${
                        isInspected
                          ? 'border-[#D94826] bg-[#D94826]/16'
                          : 'border-[#2D4D80] bg-[#172B4D]/80 hover:border-[#5D87C7]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="flex items-center gap-2 font-display text-[14.5px] font-bold text-white sm:text-[15px]">
                          <span className="rounded bg-[#0D1A30] px-2 py-0.5 font-mono text-[12px] text-[#95BDFB]">
                            {code}
                          </span>
                          {prof.title}
                          {isDom && (
                            <span className="rounded bg-[#1D5FD6] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                              DOMINANT
                            </span>
                          )}
                        </span>
                        <span className="tabular font-mono text-[12.5px] font-bold text-[#E8F1FF] sm:text-[13px]">
                          {score}/20 ({pct}%)
                        </span>
                      </div>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#0C182C]">
                        <div
                          className="h-full rounded-full transition-[width] duration-300 ease-out"
                          style={{ width: `${Math.max(4, pct)}%`, backgroundColor: prof.accentColor }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Detailed Playbook Sheet for Selected Animal */}
            <section className="atlas-sheet p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[20px] font-extrabold text-[#131C2B] sm:text-[22px]">{activeProfile.title}</h2>
                  <p className="mt-0.5 text-[13.5px] font-semibold text-[#1D5FD6] sm:text-[14px]">{activeProfile.tagline}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#EBF2FF] px-3 py-1 font-mono text-[12px] font-bold text-[#1D5FD6]">
                  <Brain size={14} strokeWidth={2} absoluteStrokeWidth />
                  CODE {activeProfile.code}
                </span>
              </div>

              <p className="mt-3 text-[14px] leading-[1.6] text-[#42526B] sm:text-[14.5px]">{activeProfile.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2 text-[12.5px]">
                <span className="font-semibold text-[#131C2B]">Notable examples:</span>
                {activeProfile.notableExamples.map((ex) => (
                  <span key={ex} className="rounded-md border border-[#DCE4F0] bg-[#F8FAFC] px-2.5 py-0.5 text-[#42526B]">
                    {ex}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-3">
                <div className="rounded-[9px] border border-[#DCE4F0] bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-[#131C2B]">
                    <BookOpen size={15} strokeWidth={2} absoluteStrokeWidth className="text-[#1D5FD6]" />
                    Read Better
                  </div>
                  <ul className="mt-2.5 space-y-2.5 text-[13px] text-[#42526B]">
                    {activeProfile.readBetter.map((item) => (
                      <li key={item.title}>
                        <div className="font-bold text-[#131C2B]">{item.title}</div>
                        <div className="mt-0.5 leading-snug">{item.detail}</div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[9px] border border-[#DCE4F0] bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-[#131C2B]">
                    <Sparkles size={15} strokeWidth={2} absoluteStrokeWidth className="text-[#D94826]" />
                    Remember More
                  </div>
                  <ul className="mt-2.5 space-y-2.5 text-[13px] text-[#42526B]">
                    {activeProfile.rememberMore.map((item) => (
                      <li key={item.title}>
                        <div className="font-bold text-[#131C2B]">{item.title}</div>
                        <div className="mt-0.5 leading-snug">{item.detail}</div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[9px] border border-[#DCE4F0] bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-[#131C2B]">
                    <Compass size={15} strokeWidth={2} absoluteStrokeWidth className="text-[#147A50]" />
                    Problem-Solving
                  </div>
                  <ul className="mt-2.5 space-y-2.5 text-[13px] text-[#42526B]">
                    {activeProfile.problemSolving.map((item) => (
                      <li key={item.title}>
                        <div className="font-bold text-[#131C2B]">{item.title}</div>
                        <div className="mt-0.5 leading-snug">{item.detail}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[12.5px] text-[#52637A]">
                <CheckCircle2 size={14} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-[#147A50]" />
                <span>Neuroplasticity reminder: your Brain Animal is a guide, not a ceiling—train all four modes!</span>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
