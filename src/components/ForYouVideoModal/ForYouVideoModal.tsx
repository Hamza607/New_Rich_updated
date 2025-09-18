import { Box } from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

interface Props {
  videoSrc: string;   // e.g., .m3u8 or .mp4
  gridlist?: boolean;
}

export default function ForYouVideoModal({ videoSrc, gridlist }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [ready, setReady] = useState(false);
  const hasLoadedRef = useRef(false); // to prevent re-init

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc || hasLoadedRef.current) return;

    hasLoadedRef.current = true; // prevent further init unless unmounted

    const onLoadedData = () => setReady(true);
    video.addEventListener("loadeddata", onLoadedData);

    if (videoSrc.endsWith(".m3u8") && Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        maxBufferLength: 10,
        backBufferLength: 0,
      });
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
      hlsRef.current = hls;
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoSrc;
    } else {
      video.src = videoSrc;
    }

    return () => {
      video.removeEventListener("loadeddata", onLoadedData);
      // DO NOT destroy hls or unload video unless unmounted or src changes
    };
  }, [videoSrc]);

  return (
    <Box pos="relative" w="100%">
    

      <video
        ref={videoRef}
        width="100%"
        height={gridlist ? "100%" : "auto"}
        controls
        playsInline
        autoPlay
        loop
        style={{
          maxHeight: "61vh",
          opacity: ready ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
      />
    </Box>
  );
}
