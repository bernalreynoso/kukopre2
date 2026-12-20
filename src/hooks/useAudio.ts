import { useEffect, useState } from 'react';
import { audioService, VoiceRole } from '../services/audioService';

export function useAudio() {
  const [state, setState] = useState<{ isSpeaking: boolean; activeKey: string | null }>({
    isSpeaking: false,
    activeKey: null,
  });

  useEffect(() => {
    return audioService.subscribe(setState);
  }, []);

  return {
    isSpeaking: state.isSpeaking,
    activeKey: state.activeKey,
    isSupported: audioService.isSpeechSupported(),
    play: (params: {
      text: string;
      fallbackText?: string;
      audioUrl?: string;
      introAudioUrl?: string;
      voice?: VoiceRole;
      key: string;
    }) => audioService.play(params),
    stop: () => audioService.stop(),
  };
}
