import { Box } from "@mantine/core";
import { useEffect, useRef, useState, useCallback } from "react";
import Hls from "hls.js";
import { useVideoContext } from "../../context/VideoContext";

export default function UserPostVideo({
  videoSrc,
  gridlist,
  thumbnail,
  shouldPreload,
  videoId,
}: any) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [showThumbnail, setShowThumbnail] = useState(true);
  const hlsInstance = useRef<Hls | null>(null);
  const { activeVideoId, setActiveVideoId } = useVideoContext();
  const currentActiveVideoRef = useRef<string | null>(null);

  const initVideoSource = () => {
    if (!videoRef.current) return;

    const video = videoRef.current;

    const handleCanPlay = () => {
      setIsVideoReady(true);
      setShowThumbnail(false);
      video.removeEventListener("canplay", handleCanPlay);
      // Try playing the video only if not in gridlist mode
      if (!gridlist) {
        video.play().catch((err) => {
          console.warn("Autoplay failed:", err);
        });
      }
    };

    video.addEventListener("canplay", handleCanPlay);

    if (videoSrc.endsWith(".m3u8")) {
      if (Hls.isSupported()) {
        hlsInstance.current = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          maxBufferLength: 15,
          maxMaxBufferLength: 30,
          maxBufferSize: 30 * 1000 * 1000,
        });

        hlsInstance.current.loadSource(videoSrc);
        hlsInstance.current.attachMedia(video);

        hlsInstance.current.on(Hls.Events.MANIFEST_PARSED, () => {
          hlsInstance.current?.startLoad(-1);
          video.muted = false; // Ensure muted before autoplay
          // Only autoplay if not in gridlist mode
          if (!gridlist) {
            video.play().catch((err) => {
              console.warn("HLS Autoplay failed:", err);
            });
          }
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = videoSrc;
        video.load();
        video.muted = true;
        // Only autoplay if not in gridlist mode
        if (!gridlist) {
          video.play().catch((err) => {
            console.warn("Safari HLS Autoplay failed:", err);
          });
        }
      }
    } else {
      video.src = videoSrc;
      video.preload = "auto";
      video.muted = true;
      video.load();
      // Only autoplay if not in gridlist mode
      if (!gridlist) {
        video.play().catch((err) => {
          console.warn("MP4 Autoplay failed:", err);
        });
      }
    }
  };

  // Cleanup function
  const cleanup = () => {
    console.log("clean up---", showThumbnail, thumbnail);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute("src");
      videoRef.current.load();
    }
    if (hlsInstance.current) {
      hlsInstance.current.destroy();
      hlsInstance.current = null;
    }
  };

  // Handle video play/pause based on active video context
  const handleVideoPlay = useCallback(() => {
    if (videoId) {
      // Set this video as the active one
      setActiveVideoId(videoId);
      currentActiveVideoRef.current = videoId;
    }
  }, [videoId, setActiveVideoId]);

  const handleVideoPause = useCallback(() => {
    if (videoId && currentActiveVideoRef.current === videoId) {
      // Clear active video when this one is paused
      setActiveVideoId(null);
      currentActiveVideoRef.current = null;
    }
  }, [videoId, setActiveVideoId]);

  // Pause this video if another video is active
  useEffect(() => {
    if (videoRef.current && activeVideoId && activeVideoId !== videoId) {
      videoRef.current.pause();
    }
    // Update the ref when activeVideoId changes
    currentActiveVideoRef.current = activeVideoId;
  }, [activeVideoId, videoId]);

  useEffect(() => {
    if (!videoRef.current || !videoContainerRef.current) return;

    const video = videoRef.current;
    console.log("🚀 ~ useEffect ~ video:", video);
    const container = videoContainerRef.current;

    // Pause video if gridlist is true
    if (gridlist && video) {
      video.pause();
    }

    // Add event listeners for play/pause
    video.addEventListener("play", handleVideoPlay);
    video.addEventListener("pause", handleVideoPause);

    // Initialize Intersection Observer for lazy loading
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Start loading when element is visible (or when shouldPreload is true)
            if (shouldPreload || entry.isIntersecting) {
              initVideoSource();
            }
          } else {
            // Clean up when not visible to save resources
            if (!shouldPreload) {
              cleanup();
              setIsVideoReady(false);
              setShowThumbnail(true);
            }
          }
        });
      },
      { threshold: 0.01 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      cleanup();
      video.removeEventListener("play", handleVideoPlay);
      video.removeEventListener("pause", handleVideoPause);
    };
  }, [videoSrc, shouldPreload, gridlist, videoId, handleVideoPlay, handleVideoPause]);

  return (
    <Box pos={"relative"} w={"100%"} ref={videoContainerRef}>
      <Box
        my={gridlist ? "0" : "md"}
        className="Video_tag_player"
        h={gridlist && 178}
        w={gridlist && "100%"}
        style={{ position: "relative" }}
      >
        {/* Video element */}
        <video
          ref={videoRef}
          width="100%"
          height={gridlist ? "100%" : "auto"}
          controls={gridlist ? false : true}
          style={{
            maxHeight: "61vh",
            maxWidth: "fit-content",
            opacity: isVideoReady ? 1 : 0,
            transition: "opacity 0.3s ease",
            position: "relative",
            zIndex: 2,
            // display: isVideoReady ? 'block' : 'none'
            visibility: isVideoReady ? "visible" : "hidden",
          }}
          playsInline
          autoPlay={!gridlist} // Only autoplay if not in gridlist mode
          muted={!isVideoReady} // Muted until ready to help with autoplay
          preload={videoSrc.endsWith(".m3u8") ? "none" : "auto"}
        >
          {!videoSrc.endsWith(".m3u8") && (
            <source src={videoSrc} type="video/mp4" />
          )}
        </video>
      </Box>
    </Box>
  );
}
