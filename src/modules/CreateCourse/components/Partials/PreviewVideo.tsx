// import Hls from "hls.js";
// import { useEffect, useRef } from "react";

// export default function PreviewVideo({ src,height }: { src: string; height?: any }) {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const hlsRef = useRef<Hls | null>(null);

//   useEffect(() => {
//     if (src.endsWith(".m3u8") && videoRef.current) {
//       if (Hls.isSupported()) {
//         const hls = new Hls();
//         hls.loadSource(src);
//         hls.attachMedia(videoRef.current);
//         hls.on(Hls.Events.ERROR, (event, data) => {
//           console.log("🚀 ~ hls.on ~ event:", event)
//           if (data.fatal) {
//             console.error("Hls.js error:", data);
//             if (data.details === 'manifestLoadError') {
//               console.error('Failed to load the manifest. Check the URL or CORS configuration.');
//             }
//           }
//         });
//         hlsRef.current = hls; // Keep a reference to the HLS instance
//       } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
//         // Fallback for Safari support (no Hls.js needed)
//         videoRef.current.src = src;
//       }
//     } else if (videoRef.current) {
//       // For non .m3u8 videos (mp4)
//       videoRef.current.src = src;
//     }

//     // Cleanup the Hls.js instance when component unmounts or src changes
//     return () => {
//       if (hlsRef.current) {
//         hlsRef.current.destroy();
//         hlsRef.current = null;
//       }
//     };
//   }, [src]);

//   return (
//     <video ref={videoRef} width="100%" controls style={{ height: height }} />
//   );
// }

import Hls from "hls.js";
import { useEffect, useRef } from "react";

export default function PreviewVideo({
  src,
  height,
}: {
  src: string;
  height?: any;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !src) return;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    if (src.endsWith(".m3u8")) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(Hls.Events.ERROR, (event, data) => {
          console.log("HLS error:", event, data);
          if (data.fatal) {
            console.error("Fatal HLS.js error:", data);
          }
        });
        hlsRef.current = hls;
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = src;
      }
    } else {
      video.src = src;
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      if (video) {
        video.removeAttribute("src");
        video.load();
      }
    };
  }, [src]);

  return src?.endsWith(".m3u8") ? (
    <video
      ref={videoRef}
      className="video-hide-seekbar"
      width="100%"
      autoPlay
      height={height ? `${height}` : "auto"}
      controls
      style={{ maxHeight: "88vh" }}
    />
  ) : (
    <video
      ref={videoRef}
      autoPlay

      className="video-hide-seekbar"
      width="100%"
      height={height ? `${height}` : "auto"}
      style={{ maxHeight: "88vh" }}
      controls
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
