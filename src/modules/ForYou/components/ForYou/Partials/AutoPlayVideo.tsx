import { useEffect, useRef } from "react";
import Hls from "hls.js";

interface Props {
  src: string; // .m3u8 or direct .mp4 / .webm
  poster?: string;
  onClick?: () => void;
  classname?: string;
}

export default function AutoPlayVideo({
  src,
  poster,
  classname,
  onClick,
}: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    let inView = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(video);

    if (src.endsWith(".m3u8") && Hls.isSupported()) {
      hls = new Hls();
      hls.attachMedia(video);
      hls.on(Hls.Events.MEDIA_ATTACHED, () => {
        hls!.loadSource(src);
      });
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (inView) video.play().catch(() => {});
      });
      hls.on(Hls.Events.ERROR, (_, data) => {
        console.error("HLS error:", data);
      });
    } else {
      video.src = src;
    }

    return () => {
      io.disconnect();
      hls?.destroy();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      controls={false}
      className={classname}
      style={{ width: "100%", objectFit: "cover", cursor: "pointer" }}
      onClick={onClick}
    />
  );
}
