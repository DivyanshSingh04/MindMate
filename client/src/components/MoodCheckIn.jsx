import React from 'react';
import { Camera, Sparkles } from 'lucide-react';

export const MOODS = [
  { id: 'rad', emoji: '🤩', label: 'Rad', score: 5, color: 'from-amber-400 to-orange-500', bg: 'bg-amber-50 border-amber-300' },
  { id: 'good', emoji: '😊', label: 'Good', score: 4, color: 'from-emerald-400 to-green-500', bg: 'bg-emerald-50 border-emerald-300' },
  { id: 'meh', emoji: '😐', label: 'Meh', score: 3, color: 'from-sky-400 to-blue-500', bg: 'bg-sky-50 border-sky-300' },
  { id: 'bad', emoji: '😔', label: 'Bad', score: 2, color: 'from-indigo-400 to-purple-500', bg: 'bg-indigo-50 border-indigo-300' },
  { id: 'awful', emoji: '😭', label: 'Awful', score: 1, color: 'from-rose-400 to-red-500', bg: 'bg-rose-50 border-rose-300' },
];

export const AVAILABLE_TAGS = [
  'Upcoming Exams',
  'Project Submission',
  'Sleep Deprivation',
  'Social Battery Drained',
  'Internship & Career',
  'Campus Life',
  'Family Pressure',
  'Productive Day',
  'Self-Care'
];

export default function MoodCheckIn({ selectedMood, onSelectMood, selectedTags, onToggleTag, onOpenScanner }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 mb-1">
            How are you feeling right now?
          </h2>
          <p className="text-sm text-slate-500">
            Select an emoji or scan your face with AI camera. Completely private.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenScanner}
          className="flex items-center space-x-2 px-3.5 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm shadow-emerald-500/20 active:scale-95 transition-all self-start sm:self-auto shrink-0"
        >
          <Camera className="w-4 h-4" />
          <span>Scan Face with AI</span>
          <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
        </button>
      </div>

      {/* Mood Selector Cards */}
      <div className="grid grid-cols-5 gap-2 sm:gap-4 mb-6">
        {MOODS.map((m) => {
          const isSelected = selectedMood?.id === m.id;
          return (
            <button
              key={m.id}
              onClick={() => onSelectMood(m)}
              type="button"
              className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl border-2 transition-all transform hover:scale-105 active:scale-95 ${
                isSelected
                  ? `${m.bg} shadow-md scale-105 border-current ring-2 ring-emerald-400/50`
                  : 'border-slate-100 hover:border-slate-200 bg-slate-50/50'
              }`}
            >
              <span className="text-3xl sm:text-4xl mb-1 filter drop-shadow-sm">{m.emoji}</span>
              <span className="text-xs sm:text-sm font-medium text-slate-700">{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tags Section */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
          What influenced your state today? (Select all that apply)
        </label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_TAGS.map((tag) => {
            const isTagActive = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onToggleTag(tag)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  isTagActive
                    ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
