import React, { useState } from 'react';
import { Check, Moon, Plus, ShieldOff, Sparkles, Sun, Trash2, Utensils } from 'lucide-react';
import { MORNING_ROUTINE_STEPS, TEN_KEYS, TOP_10_BRAIN_FOODS } from '../data/frameworks';
import { KWIK_START_13_DAYS } from '../data/quest30';
import { todayISO, useAtlas } from '../store/useAtlasStore';

export function HabitsView() {
  const { state, updateTodayHabit, toggleKwikStartDay } = useAtlas();
  const [newNotToDo, setNewNotToDo] = useState('');

  const today = todayISO();
  const log = state.habitLogs[today] || {
    date: today,
    keysCompleted: [],
    brainFoods: [],
    morningSteps: [],
    dreamNote: '',
    notToDo: ['Check phone in first 30 min after waking', 'Multitask during study blocks'],
  };

  const toggleInArray = (arr: string[], id: string) =>
    arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];

  const handleAddNotToDo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newNotToDo.trim();
    if (!cleaned) return;
    updateTodayHabit((curr) => ({ ...curr, notToDo: [...curr.notToDo, cleaned] }));
    setNewNotToDo('');
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <header className="atlas-sheet flex flex-col gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[21px] font-extrabold text-[#131C2B] sm:text-[26px]">
            10 Keys, Brain Diet &amp; Daily Momentum
          </h1>
          <p className="mt-1 text-[13px] text-[#42526B] sm:text-[14px]">
            Biological fuel for your memory mechanics · Date: <span className="tabular font-mono font-semibold">{today}</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-[#DCE4F0] pt-2.5 sm:flex sm:items-center sm:gap-4 sm:border-t-0 sm:pt-0">
          <div className="sm:border-l sm:border-[#C8D4E4] sm:pl-4 sm:first:border-l-0 sm:first:pl-0">
            <div className="font-mono text-[10px] font-semibold text-[#52637A] uppercase sm:text-[11px]">10 Keys</div>
            <div className="tabular font-mono text-[18px] font-bold text-[#1D5FD6] sm:text-[20px]">
              {log.keysCompleted.length}/10
            </div>
          </div>
          <div className="border-l border-[#DCE4F0] pl-2.5 sm:border-[#C8D4E4] sm:pl-4">
            <div className="font-mono text-[10px] font-semibold text-[#52637A] uppercase sm:text-[11px]">Foods</div>
            <div className="tabular font-mono text-[18px] font-bold text-[#147A50] sm:text-[20px]">
              {log.brainFoods.length}/10
            </div>
          </div>
          <div className="border-l border-[#DCE4F0] pl-2.5 sm:border-[#C8D4E4] sm:pl-4">
            <div className="font-mono text-[10px] font-semibold text-[#52637A] uppercase sm:text-[11px]">Kwik Start</div>
            <div className="tabular font-mono text-[18px] font-bold text-[#D94826] sm:text-[20px]">
              {state.kwikStartCompleted.length}/13
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-2">
        {/* 10 Keys Checklist */}
        <section className="atlas-sheet p-4 sm:p-6">
          <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">The 10 Keys to a Superbrain</h2>
          <p className="mt-1 text-[13px] text-[#52637A] sm:text-[13.5px]">Check off each biological and cognitive pillar you protected today.</p>
          <div className="mt-4 space-y-2">
            {TEN_KEYS.map((keyItem) => {
              const checked = log.keysCompleted.includes(keyItem.id);
              return (
                <button
                  key={keyItem.id}
                  type="button"
                  onClick={() =>
                    updateTodayHabit((curr) => ({
                      ...curr,
                      keysCompleted: toggleInArray(curr.keysCompleted, keyItem.id),
                    }))
                  }
                  aria-pressed={checked}
                  className={`atlas-press flex min-h-[52px] w-full items-start gap-3 rounded-[8px] border px-3.5 py-2.5 text-left ${
                    checked
                      ? 'border-[#1D5FD6] bg-[#EBF2FF]'
                      : 'border-[#DCE4F0] bg-[#F8FAFC] hover:border-[#AFC4E2]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border ${
                      checked ? 'border-[#1D5FD6] bg-[#1D5FD6] text-white' : 'border-[#9FB2CC] bg-white'
                    }`}
                  >
                    {checked && <Check size={13} strokeWidth={2.5} absoluteStrokeWidth />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                      <span className="text-[14px] font-bold text-[#131C2B]">
                        {String(keyItem.order).padStart(2, '0')}. {keyItem.title}
                      </span>
                      <span className="text-[11.5px] font-medium text-[#52637A] sm:text-[12px]">{keyItem.cue}</span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-[#42526B]">{keyItem.action}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right Column: Top 10 Brain Foods + Morning Routine & R.E.A. + Not-To-Do */}
        <div className="space-y-4 sm:space-y-5">
          <section className="atlas-sheet p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <Utensils size={18} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-[#147A50]" />
              <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">Top 10 Brain Foods (Limitless Ch. 8)</h2>
            </div>
            <p className="mt-1 text-[13px] text-[#52637A] sm:text-[13.5px]">Tap every neuro-nutrient you fueled your brain with today.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {TOP_10_BRAIN_FOODS.map((food) => {
                const checked = log.brainFoods.includes(food.id);
                return (
                  <button
                    key={food.id}
                    type="button"
                    onClick={() =>
                      updateTodayHabit((curr) => ({
                        ...curr,
                        brainFoods: toggleInArray(curr.brainFoods, food.id),
                      }))
                    }
                    aria-pressed={checked}
                    className={`atlas-press min-h-[60px] rounded-[8px] border px-3 py-2.5 text-left ${
                      checked
                        ? 'border-[#147A50] bg-[#E8F6EF]'
                        : 'border-[#DCE4F0] bg-[#F8FAFC] hover:border-[#A9C2D8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[13px] font-bold text-[#131C2B] sm:text-[13.5px]">{food.name}</span>
                      {checked && <Check size={14} strokeWidth={2.5} absoluteStrokeWidth className="shrink-0 text-[#147A50]" />}
                    </div>
                    <div className="mt-0.5 text-[11.5px] leading-snug text-[#42526B] sm:text-[12px]">{food.benefit}</div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="atlas-sheet p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <Sun size={18} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-[#D94826]" />
              <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">Morning Routine &amp; R.E.A. Dream Recall</h2>
            </div>
            <div className="mt-3 space-y-2">
              {MORNING_ROUTINE_STEPS.map((step) => {
                const done = log.morningSteps.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() =>
                      updateTodayHabit((curr) => ({
                        ...curr,
                        morningSteps: toggleInArray(curr.morningSteps, step.id),
                      }))
                    }
                    aria-pressed={done}
                    className={`atlas-press flex min-h-[44px] w-full items-center gap-2.5 rounded-[7px] border px-3 py-2 text-left text-[13.5px] ${
                      done ? 'border-[#1D5FD6] bg-[#EBF2FF] font-semibold text-[#131C2B]' : 'border-[#DCE4F0] bg-[#F8FAFC] text-[#42526B]'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border sm:h-4 sm:w-4 ${
                        done ? 'border-[#1D5FD6] bg-[#1D5FD6] text-white' : 'border-[#9FB2CC] bg-white'
                      }`}
                    >
                      {done && <Check size={11} strokeWidth={2.5} absoluteStrokeWidth />}
                    </span>
                    <span>{step.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label htmlFor="dream-log" className="flex items-center gap-1.5 text-[13px] font-semibold text-[#131C2B]">
                <Moon size={14} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-[#1D5FD6]" />
                R.E.A. Morning Dream Log (Record · Eyes closed · Affirm)
              </label>
              <textarea
                id="dream-log"
                rows={2}
                value={log.dreamNote}
                onChange={(e) => updateTodayHabit((curr) => ({ ...curr, dreamNote: e.target.value }))}
                placeholder="Capture a quick dream image or morning creative spark before it fades..."
                className="mt-1.5 w-full rounded-[8px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] text-[#131C2B] placeholder:text-[#64748B] sm:text-[13.5px]"
              />
            </div>

            <div className="mt-4 border-t border-[#E2EAF3] pt-4">
              <div className="flex items-center gap-1.5 text-[13.5px] font-bold text-[#131C2B]">
                <ShieldOff size={15} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-[#D94826]" />
                Today’s Not-To-Do List (Limitless Ch. 15)
              </div>
              <div className="mt-2 space-y-1.5">
                {log.notToDo.map((item, idx) => (
                  <div
                    key={`${item}-${idx}`}
                    className="flex items-center justify-between gap-2 rounded-md border border-[#E2EAF3] bg-[#F8FAFC] py-1.5 ps-3 pe-1.5 text-[13px] text-[#131C2B]"
                  >
                    <span>{item}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${item}`}
                      onClick={() =>
                        updateTodayHabit((curr) => ({
                          ...curr,
                          notToDo: curr.notToDo.filter((_, i) => i !== idx),
                        }))
                      }
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded text-[#64748B] hover:text-[#D94826]"
                    >
                      <Trash2 size={14} strokeWidth={1.8} absoluteStrokeWidth />
                    </button>
                  </div>
                ))}
              </div>
              <form onSubmit={handleAddNotToDo} className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={newNotToDo}
                  onChange={(e) => setNewNotToDo(e.target.value)}
                  placeholder="Add a focus-killer to avoid today..."
                  className="flex-1 rounded-[7px] border border-[#B9C8DC] bg-white px-3 py-2 text-[16px] text-[#131C2B] sm:py-1.5 sm:text-[13px]"
                />
                <button
                  type="submit"
                  className="atlas-press inline-flex min-h-[42px] items-center gap-1 rounded-[7px] bg-[#14243E] px-3.5 py-1.5 text-[13px] font-semibold text-white hover:bg-[#1E355C] sm:min-h-0 sm:px-3"
                >
                  <Plus size={14} strokeWidth={2.2} absoluteStrokeWidth />
                  Add
                </button>
              </form>
            </div>
          </section>
        </div>
      </div>

      {/* 13-Day Kwik Start Companion Tracker */}
      <section className="atlas-sheet p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <Sparkles size={18} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-[#1D5FD6]" />
          <h2 className="text-[18px] font-bold text-[#131C2B] sm:text-[19px]">13-Day Kwik Start Plan</h2>
        </div>
        <p className="mt-1 text-[13px] text-[#52637A] sm:text-[13.5px]">
          Run these 13 momentum activators alongside or after your 30-Day Superbrain Refresher.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3">
          {KWIK_START_13_DAYS.map((k) => {
            const done = state.kwikStartCompleted.includes(k.day);
            return (
              <button
                key={k.day}
                type="button"
                onClick={() => toggleKwikStartDay(k.day)}
                aria-pressed={done}
                className={`atlas-press flex min-h-[60px] items-start gap-3 rounded-[8px] border p-3.5 text-left ${
                  done ? 'border-[#1D5FD6] bg-[#EBF2FF]' : 'border-[#DCE4F0] bg-[#F8FAFC] hover:border-[#9EB5D6]'
                }`}
              >
                <span
                  className={`tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] font-mono text-[11px] font-bold ${
                    done ? 'bg-[#1D5FD6] text-white' : 'bg-[#14243E] text-[#E4ECF7]'
                  }`}
                >
                  {String(k.day).padStart(2, '0')}
                </span>
                <div>
                  <div className="text-[14px] font-bold text-[#131C2B]">{k.title}</div>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-[#42526B]">{k.focus}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
