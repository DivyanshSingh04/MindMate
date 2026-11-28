import React, { useState } from 'react';
import {
  Wind,
  Coffee,
  Volume2,
  Eye,
  HelpCircle,
  VolumeX,
  Sparkles,
  Footprints,
  Heart,
  CheckCircle2,
  Clock,
  Layers
} from 'lucide-react';

export const ALL_MOOD_EXERCISES = [
  // 1. AWFUL / CRISIS (😭)
  {
    id: 'ex_awful_1',
    mood: 'awful',
    moodLabel: '😭 Crisis / Panic',
    type: 'grounding',
    title: 'Cold Water Vagus Nerve Reset',
    duration: '1 min',
    instruction: 'Splash ice-cold water on your eyes and cheeks, or press an ice cube to the back of your neck. Triggers the mammalian dive reflex to immediately slow rapid heart rates and stop spiraling panic.'
  },
  {
    id: 'ex_awful_2',
    mood: 'awful',
    moodLabel: '😭 Crisis / Panic',
    type: 'breathing',
    title: 'Physiological Sigh (Emergency De-escalation)',
    duration: '2 mins',
    instruction: 'Take two sharp sniffs in through your nose (one deep, one quick topper), then exhale fully and slowly through your mouth. Repeat 5 times to immediately discharge acute adrenaline.'
  },
  {
    id: 'ex_awful_3',
    mood: 'awful',
    moodLabel: '😭 Crisis / Panic',
    type: 'study-break',
    title: 'Total Academic Shutdown',
    duration: '20 mins',
    instruction: 'Close your laptop lid, put your phone in another room or on Do Not Disturb, and lie flat on your bed in low light. Give your brain permission to completely power down.'
  },
  {
    id: 'ex_awful_4',
    mood: 'awful',
    moodLabel: '😭 Crisis / Panic',
    type: 'reflection',
    title: 'Radical Self-Compassion Anchor',
    duration: '3 mins',
    instruction: 'Place one hand on your heart and one on your stomach. Repeat: "This is a moment of severe suffering, but it is temporary. I do not have to solve my entire life or academic future right now."'
  },

  // 2. BAD / HIGH STRESS (😔)
  {
    id: 'ex_bad_1',
    mood: 'bad',
    moodLabel: '😔 Stress / Anxiety',
    type: 'breathing',
    title: '4-7-8 Parasympathetic Sedative Breathing',
    duration: '3 mins',
    instruction: 'Inhale through nose for 4s, hold gently for 7s, exhale audibly through mouth for 8s. Repeat 4 times to stimulate deep neurological calm.'
  },
  {
    id: 'ex_bad_2',
    mood: 'bad',
    moodLabel: '😔 Stress / Anxiety',
    type: 'study-break',
    title: 'Worry Purge / Cognitive RAM Dump',
    duration: '5 mins',
    instruction: 'Take a raw sheet of paper and scribble down every deadline, fear, or task without filtering. Getting it out of working memory instantly frees cognitive bandwidth.'
  },
  {
    id: 'ex_bad_3',
    mood: 'bad',
    moodLabel: '😔 Stress / Anxiety',
    type: 'walk',
    title: 'Sensory 5-4-3 Grounding Walk',
    duration: '10 mins',
    instruction: 'Step outside or into a hallway without your phone. Count 5 colors you see, 4 textures you touch, and 3 distinct ambient sounds.'
  },
  {
    id: 'ex_bad_4',
    mood: 'bad',
    moodLabel: '😔 Stress / Anxiety',
    type: 'music',
    title: 'Delta & Theta Calming Soundscape',
    duration: '15 mins',
    instruction: 'Listen to slow ambient drone or rainfall sounds to slow down overactive beta brainwaves caused by deadline anxiety.'
  },

  // 3. MEH / LOW MOTIVATION (😐)
  {
    id: 'ex_meh_1',
    mood: 'meh',
    moodLabel: '😐 Slump / Brain Fog',
    type: 'study-break',
    title: '5-Minute Micro-Pomodoro Kickstart',
    duration: '5 mins',
    instruction: 'Stuck in an unmotivated slump? Set a timer for just 5 minutes and work on ONE tiny sentence or line of code. Action creates motivation, not vice-versa.'
  },
  {
    id: 'ex_meh_2',
    mood: 'meh',
    moodLabel: '😐 Slump / Brain Fog',
    type: 'walk',
    title: 'Dopamine Sun & Stride Boost',
    duration: '10 mins',
    instruction: 'Step out into direct natural daylight for a fast 10-minute walk. Natural sunlight entering the retina triggers a dopamine spike to bust brain fog.'
  },
  {
    id: 'ex_meh_3',
    mood: 'meh',
    moodLabel: '😐 Slump / Brain Fog',
    type: 'breathing',
    title: 'Box Breathing (4-4-4-4 Focus)',
    duration: '3 mins',
    instruction: 'Inhale 4s, hold 4s, exhale 4s, hold 4s. Used by special forces to quickly shake off lethargy and regain sharp mental clarity.'
  },
  {
    id: 'ex_meh_4',
    mood: 'meh',
    moodLabel: '😐 Slump / Brain Fog',
    type: 'music',
    title: 'Lo-Fi Chillhop & Beta Rhythms',
    duration: '15 mins',
    instruction: 'Play 80-90 BPM instrumental hip-hop or electronic beats to gently elevate focus without causing nervousness.'
  },

  // 4. GOOD / BALANCED (😊)
  {
    id: 'ex_good_1',
    mood: 'good',
    moodLabel: '😊 Calm / Balanced',
    type: 'reflection',
    title: '3 Micro-Wins Gratitude Log',
    duration: '3 mins',
    instruction: 'Anchor your balanced state by writing down 3 small things that went well today: a concept understood, a kind text, or finishing a lecture.'
  },
  {
    id: 'ex_good_2',
    mood: 'good',
    moodLabel: '😊 Calm / Balanced',
    type: 'study-break',
    title: '20-20-20 Vision & Posture Reset',
    duration: '5 mins',
    instruction: 'Look at an object 20 feet away for 20 seconds. Stand up, interlace fingers behind your back, open your chest, and take 3 deep belly breaths.'
  },
  {
    id: 'ex_good_3',
    mood: 'good',
    moodLabel: '😊 Calm / Balanced',
    type: 'music',
    title: 'Binaural Alpha Waves (Flow State)',
    duration: '20 mins',
    instruction: 'Listen to 10-12 Hz audio to sustain your steady, calm problem-solving mindset without cognitive fatigue.'
  },
  {
    id: 'ex_good_4',
    mood: 'good',
    moodLabel: '😊 Calm / Balanced',
    type: 'walk',
    title: 'Mindful Campus Stroll',
    duration: '15 mins',
    instruction: 'Take a relaxed lap around campus, noticing greenery or cool breeze. Let your subconscious mind organize recent study concepts.'
  },

  // 5. RAD / HIGH ENERGY (🤩)
  {
    id: 'ex_rad_1',
    mood: 'rad',
    moodLabel: '🤩 Energy / Victory',
    type: 'study-break',
    title: 'High-Momentum Deep Sprint',
    duration: '25 mins',
    instruction: 'You have peak dopamine and high mental clarity right now! Channel this wave into your hardest pending problem or toughest assignment.'
  },
  {
    id: 'ex_rad_2',
    mood: 'rad',
    moodLabel: '🤩 Energy / Victory',
    type: 'reflection',
    title: 'Victory Anchor & Future Proofing',
    duration: '2 mins',
    instruction: 'Take a deliberate mental snapshot of how confident and capable you feel right now. Remember this feeling next time self-doubt creeps in.'
  },
  {
    id: 'ex_rad_3',
    mood: 'rad',
    moodLabel: '🤩 Energy / Victory',
    type: 'walk',
    title: 'Celebration Stride & Shakeout',
    duration: '10 mins',
    instruction: 'Step away from the screen, shake out your arms and legs, grab fresh water, and acknowledge how far you have come this semester.'
  },
  {
    id: 'ex_rad_4',
    mood: 'rad',
    moodLabel: '🤩 Energy / Victory',
    type: 'music',
    title: 'High-Vibe Euphoric Instrumental',
    duration: '15 mins',
    instruction: 'Put on energetic synthwave or uplifting orchestral tracks to celebrate your progress and keep the momentum alive.'
  }
];

export default function CopingToolkit({ onOpenBreathing }) {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedMoodFilter, setSelectedMoodFilter] = useState('all');

  // Web Audio API ambient brown noise generator (no external files needed!)
  const toggleCalmAudio = () => {
    if (isPlayingAudio) {
      if (window._mindmateAudioSource) {
        window._mindmateAudioSource.stop();
        window._mindmateAudioSource.disconnect();
      }
      setIsPlayingAudio(false);
    } else {
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const bufferSize = audioCtx.sampleRate * 2;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);

        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 3.5; // Gain
        }

        const brownNoise = audioCtx.createBufferSource();
        brownNoise.buffer = buffer;
        brownNoise.loop = true;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 400;

        brownNoise.connect(filter);
        filter.connect(audioCtx.destination);
        brownNoise.start();

        window._mindmateAudioSource = brownNoise;
        setIsPlayingAudio(true);
      } catch (e) {
        console.error('Audio init failed', e);
      }
    }
  };

  const groundingSteps = [
    { count: '5', label: 'Things you can see around your room', hint: 'Notice colors, patterns, light reflections' },
    { count: '4', label: 'Things you can physically touch', hint: 'The texture of your desk, your shirt sleeve, a pen' },
    { count: '3', label: 'Things you can hear', hint: 'Hum of the fan, distant birds, your own breath' },
    { count: '2', label: 'Things you can smell', hint: 'Coffee, fresh paper, laundry detergent' },
    { count: '1', label: 'Thing you like about yourself', hint: 'A strength, kindness, or your perseverance today' },
  ];

  const getExerciseIcon = (type) => {
    switch (type) {
      case 'breathing':
        return <Wind className="w-4 h-4 text-teal-600" />;
      case 'walk':
        return <Footprints className="w-4 h-4 text-emerald-600" />;
      case 'music':
        return <Volume2 className="w-4 h-4 text-indigo-600" />;
      case 'reflection':
        return <Sparkles className="w-4 h-4 text-rose-500" />;
      case 'grounding':
        return <Eye className="w-4 h-4 text-amber-600" />;
      case 'study-break':
      default:
        return <Coffee className="w-4 h-4 text-blue-600" />;
    }
  };

  const filteredExercises = selectedMoodFilter === 'all'
    ? ALL_MOOD_EXERCISES
    : ALL_MOOD_EXERCISES.filter((ex) => ex.mood === selectedMoodFilter);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-1">
            Student Coping Toolkit & Exercise Library
          </h2>
          <p className="text-sm text-slate-500">
            20+ tailored exercises scientifically mapped to your exact mood and mental bandwidth.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 self-start sm:self-auto">
          <Layers className="w-4 h-4 text-emerald-600" />
          <span>{filteredExercises.length} Exercises Available</span>
        </div>
      </div>

      {/* Interactive Quick Tools: Ambient Audio & 5-4-3-2-1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Tool 1: 4-7-8 Breathing Guide */}
        <div className="bg-white rounded-2xl p-6 border border-teal-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                <Wind className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">4-7-8 Guided Breathing Circle</h3>
                <span className="text-xs text-teal-600 font-medium">Instant Parasympathetic Activator</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Calm panic, reduce exam butterflies, and regulate heart rate in under 3 minutes with guided visual pacing.
            </p>
          </div>
          <button
            onClick={onOpenBreathing}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <Wind className="w-4 h-4" />
            <span>Launch Visual Breathing Guide</span>
          </button>
        </div>

        {/* Tool 2: Ambient Noise Synthesizer */}
        <div className="bg-white rounded-2xl p-6 border border-indigo-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <Volume2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Ambient Brown Noise Generator</h3>
                <span className="text-xs text-indigo-600 font-medium">Web Audio Deep Focus & Flow</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Low-frequency brown noise masks sudden library sounds, quietens looping thoughts, and promotes deep flow.
            </p>
          </div>
          <button
            onClick={toggleCalmAudio}
            className={`w-full py-2.5 font-medium rounded-xl text-sm transition-colors flex items-center justify-center gap-2 ${
              isPlayingAudio
                ? 'bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
            }`}
          >
            {isPlayingAudio ? (
              <>
                <VolumeX className="w-4 h-4" /> Stop Ambient Noise
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" /> Play Calming Brown Noise
              </>
            )}
          </button>
        </div>

      </div>

      {/* Mood Filter Tabs for Exercises */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-800">Explore Exercises by Mood State</h3>
            <p className="text-xs text-slate-400">Filter coping activities suited to how you feel right now</p>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
            {[
              { id: 'all', label: 'All Moods' },
              { id: 'awful', label: '😭 Awful' },
              { id: 'bad', label: '😔 Bad' },
              { id: 'meh', label: '😐 Meh' },
              { id: 'good', label: '😊 Good' },
              { id: 'rad', label: '🤩 Rad' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedMoodFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedMoodFilter === tab.id
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Exercises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredExercises.map((ex) => (
            <div
              key={ex.id}
              className="bg-slate-50/70 hover:bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-emerald-300 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-white rounded-lg shadow-2xs border border-slate-200/60">
                      {getExerciseIcon(ex.type)}
                    </div>
                    <span className="text-sm font-bold text-slate-800">{ex.title}</span>
                  </div>
                  <span className="text-[11px] font-mono bg-white px-2 py-0.5 rounded-md border border-slate-200 text-slate-600 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" /> {ex.duration}
                  </span>
                </div>

                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-full mb-2">
                  {ex.moodLabel}
                </span>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {ex.instruction}
                </p>
              </div>

              {ex.type === 'breathing' && (
                <button
                  type="button"
                  onClick={onOpenBreathing}
                  className="w-full text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 py-1.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-teal-200/60"
                >
                  <Wind className="w-3.5 h-3.5" /> Open Breathing Visualizer
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 5-4-3-2-1 Sensory Grounding Tool */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Eye className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">5-4-3-2-1 Sensory Grounding Technique</h3>
            <p className="text-xs text-slate-500">Pulls your mind out of spiraling thoughts back into physical reality.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-4">
          {groundingSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-xl border text-left transition-all ${
                activeStep === idx
                  ? 'border-amber-400 bg-amber-50/50 shadow-xs ring-1 ring-amber-300'
                  : 'border-slate-100 bg-slate-50 hover:bg-white'
              }`}
            >
              <span className="text-2xl font-black text-amber-600 block mb-1">{step.count}</span>
              <span className="text-xs font-semibold text-slate-700 block">{step.label}</span>
            </button>
          ))}
        </div>

        <div className="p-4 bg-amber-50/40 rounded-xl border border-amber-100">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">
            Step {groundingSteps[activeStep].count} Guidance:
          </span>
          <p className="text-sm text-slate-700 mt-1">
            Look around your environment right now and focus on: <strong>{groundingSteps[activeStep].label}</strong>. {groundingSteps[activeStep].hint}.
          </p>
        </div>
      </div>

      {/* Student Helpline Resources */}
      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 flex items-start space-x-3">
        <HelpCircle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 leading-relaxed">
          <span className="font-bold text-slate-700">Need Immediate Human Support?</span> If you or a fellow student are experiencing severe emotional distress or crisis, please reach out to trusted resources:
          National Tele-MANAS (India): <strong className="text-slate-800">14416</strong> or <strong className="text-slate-800">1800-891-4416</strong> (24x7 toll-free), or your campus counseling center. MindMate is an AI support companion, not a replacement for medical therapy.
        </div>
      </div>

    </div>
  );
}
