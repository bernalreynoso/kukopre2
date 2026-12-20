import { useEffect, useState } from 'react';
import { audioService } from '../services/audioService';

export function VoiceWarning() {
  const [warning, setWarning] = useState<string | null>(null);
  useEffect(() => audioService.subscribe((state) => setWarning(state.warning)) as () => void, []);
  if (!warning) return null;
  return (
    <div role="alert" className="no-print fixed bottom-20 md:bottom-4 inset-x-3 z-50 mx-auto max-w-md rounded-2xl border-2 border-[#F58B78] bg-white p-3 text-sm font-bold text-[#563826] shadow-lg flex items-center gap-3">
      <span className="flex-1">{warning}</span>
      <button type="button" onClick={() => audioService.dismissWarning()} className="px-3 py-1.5 rounded-xl bg-[#FFD166] cursor-pointer">
        Cerrar
      </button>
    </div>
  );
}
