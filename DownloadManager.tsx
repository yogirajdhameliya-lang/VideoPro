
import React from 'react';
import { DownloadItem } from '../types';

interface DownloadManagerProps {
  downloads: DownloadItem[];
}

const DownloadManager: React.FC<DownloadManagerProps> = ({ downloads }) => {
  if (downloads.length === 0) return null;

  const triggerDeviceDownload = (item: DownloadItem) => {
    // In a real app, this would be the actual video/audio URL from the backend.
    // For this pro concept, we simulate the browser download trigger.
    const element = document.createElement('a');
    const fileContent = `This is a simulated ${item.quality} file for: ${item.title}`;
    const file = new Blob([fileContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    const extension = item.quality.includes('Audio') ? 'mp3' : 'mp4';
    element.download = `${item.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_PYJTech.${extension}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    alert(`Success! "${item.title}" (${item.quality}) has been saved to your device downloads.`);
  };

  return (
    <div className="space-y-6 pt-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-12">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-xl font-black flex items-center gap-3 tracking-tight">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </div>
          Download Queue
        </h2>
        <span className="text-[10px] bg-white/5 border border-white/10 text-gray-500 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
            {downloads.length} Active {downloads.length === 1 ? 'Task' : 'Tasks'}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {downloads.map((item) => (
          <div key={item.id} className="glass-card rounded-[1.25rem] p-5 flex gap-6 items-center border-white/5 hover:border-white/10 transition-all group relative overflow-hidden shadow-xl">
            {/* Status Indicator */}
            <div className={`absolute top-0 left-0 w-1.5 h-full ${
                item.status === 'completed' ? 'bg-green-500' : 
                item.status === 'downloading' ? 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'bg-gray-700'
            }`} />

            <div className="w-24 md:w-32 aspect-video rounded-xl overflow-hidden relative flex-shrink-0 shadow-lg border border-white/5">
              <img src={item.thumbnail} alt="" className="w-full h-full object-cover" />
              {item.isPlaylist && (
                  <div className="absolute inset-0 bg-blue-600/60 backdrop-blur-[2px] flex flex-col items-center justify-center">
                      <span className="text-white text-[12px] font-black">{item.playlistCount}</span>
                      <span className="text-white text-[8px] font-bold uppercase tracking-tighter">Files</span>
                  </div>
              )}
            </div>

            <div className="flex-1 min-w-0 space-y-3">
              <div className="flex justify-between items-start gap-4">
                <div className="truncate">
                  <h4 className="font-bold text-gray-100 truncate text-sm md:text-base leading-tight group-hover:text-blue-400 transition-colors">{item.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-black text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded border border-blue-400/20 uppercase">
                        {item.quality}
                    </span>
                    <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">{item.size}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider ${
                    item.status === 'completed' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                    item.status === 'downloading' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse' : 
                    'bg-white/5 text-gray-500 border border-white/10'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-700 rounded-full ${
                        item.status === 'completed' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]' : 'bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.4)]'
                    }`} 
                    style={{ width: `${item.progress}%` }} 
                  />
                </div>
                <div className="flex justify-between text-[10px] font-black text-gray-500 uppercase tracking-tighter">
                  <span className={item.progress === 100 ? 'text-green-500' : 'text-blue-500'}>
                    {item.progress.toFixed(0)}% Ready
                  </span>
                  {item.status === 'downloading' && <span>Accelerating via PYJTech Cloud</span>}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pl-2">
              {item.status === 'completed' ? (
                <button 
                  onClick={() => triggerDeviceDownload(item)}
                  className="p-3 rounded-xl bg-green-600 text-white hover:bg-green-500 transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] active:scale-90 hover:scale-110 flex flex-col items-center justify-center gap-1 min-w-[60px]"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-[8px] font-black uppercase">Save</span>
                </button>
              ) : (
                <button className="p-3 rounded-xl bg-white/5 text-gray-600 hover:bg-red-500/20 hover:text-red-400 transition-all active:scale-90">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DownloadManager;
