// context/VideoContext.tsx
import { createContext, useContext, useState, useCallback } from "react";

const VideoContext = createContext<{
  activeVideoId: string | null;
  setActiveVideoId: (id: string | null) => void;
}>({
  activeVideoId: null,
  setActiveVideoId: () => {},
});

export const VideoProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeVideoId, setActiveVideoIdState] = useState<string | null>(null);

  const setActiveVideoId = useCallback((id: string | null) => {
    setActiveVideoIdState(id);
  }, []);

  return (
    <VideoContext.Provider value={{ activeVideoId, setActiveVideoId }}>
      {children}
    </VideoContext.Provider>
  );
};

export const useVideoContext = () => useContext(VideoContext);
