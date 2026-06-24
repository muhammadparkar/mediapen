"use client";

import { createContext, useContext, useState } from "react";

interface AudioContextType {
  audioActive: boolean;
  setAudioActive: (v: boolean) => void;
}

const AudioContext = createContext<AudioContextType>({
  audioActive: false,
  setAudioActive: () => {},
});

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [audioActive, setAudioActive] = useState(false);
  return (
    <AudioContext.Provider value={{ audioActive, setAudioActive }}>
      {children}
    </AudioContext.Provider>
  );
}

export const useAudio = () => useContext(AudioContext);
