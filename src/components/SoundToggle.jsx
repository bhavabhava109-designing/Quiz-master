import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export default function SoundToggle() {
  const { soundOn, toggleSound } = useQuiz();
  return (
    <button
      onClick={toggleSound}
      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.09)',
        color: soundOn ? '#06b6d4' : '#6b7280',
      }}
      title={soundOn ? 'Mute Sounds' : 'Enable Sounds'}
    >
      {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
  );
}
