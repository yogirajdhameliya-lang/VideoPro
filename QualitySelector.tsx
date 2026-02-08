
import React from 'react';
import { VideoQuality } from '../types';

interface QualitySelectorProps {
  selected: VideoQuality;
  onChange: (q: VideoQuality) => void;
  isPlaylist: boolean;
}

const QualitySelector: React.FC<QualitySelectorProps> = ({ selected, onChange, isPlaylist }) => {
  const videoQualities: VideoQuality[] = ['4K', '2K', '1080p', '720p'];
  const audioQualities: VideoQuality[] = ['Audio-HQ', 'Audio-Standard'];

  const renderButton = (q: VideoQuality, icon?: React.ReactNode) => (
    <button
      key={q}
      onClick={() => onChange(q)}
      className={`py-4 px-3 rounded-xl text-sm font-black transition-all border flex flex-col items-center gap-2 group ${
        selected === q
          ? 'bg-blue-600/10 border-blue-500 text-blue-400 shadow-[inset_0_0_15px_rgba(59,130,246,0.1)]'
          : 'bg-white/5 border-white/5 hover:bg-white/10 text-gray-400 hover:text-gray-200'
      }`}
    >
      <div className={`p-1.5 rounded-lg transition-colors ${selected === q ? 'bg-blue-500/20' : 'bg-white/5 group-hover:bg-white/10'}`}>
        {icon}
      </div>
      {q}
    </button>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="text-xs font-black text-gray-500 uppercase tracking-[0.2em]">Output Preference</label>
        {isPlaylist && (
            <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-md font-black tracking-widest uppercase">
                Playlist Mode
            </span>
        )}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {videoQualities.map((q) => renderButton(q, (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 00-2 2z" />
          </svg>
        )))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {audioQualities.map((q) => renderButton(q, (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
          </svg>
        )))}
      </div>
    </div>
  );
};

export default QualitySelector;
