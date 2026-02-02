import React, { createContext, useContext, useState } from 'react';

interface MusicContextType {
  isPlaying: boolean;
  togglePlay: () => void;
  isMuted: boolean;
  toggleMute: () => void;
  setIsPlaying: (playing: boolean) => void;
}

const MusicContext = createContext<MusicContextType>({
  isPlaying: false,
  togglePlay: () => {},
  isMuted: false,
  toggleMute: () => {},
  setIsPlaying: () => {},
});

export const useMusic = () => useContext(MusicContext);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => setIsPlaying(prev => !prev);
  const toggleMute = () => setIsMuted(prev => !prev);

  return (
    <MusicContext.Provider value={{ isPlaying, togglePlay, isMuted, toggleMute, setIsPlaying }}>
      {children}
    </MusicContext.Provider>
  );
};