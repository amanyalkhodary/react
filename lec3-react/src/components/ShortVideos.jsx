
import { useEffect, useRef } from "react";const videos = [
  "https://www.pexels.com/download/video/39681067/",
  "https://www.pexels.com/download/video/40449535/",
  "https://www.pexels.com/download/video/38921466/",
  "https://www.pexels.com/download/video/34790273/",
  "https://www.pexels.com/download/video/39848108/",
  "https://www.pexels.com/download/video/37689793/",
  "https://www.pexels.com/download/video/40674254/",
  "https://www.pexels.com/download/video/30148977/",
  "https://www.pexels.com/download/video/39336372/",
  "https://www.pexels.com/download/video/38391515/",
];



function ShortVideos() {
  const videoRefs = useRef([]);

  const playVideo = (index) => {
    const video = videoRefs.current[index];

    if (video) {
      video.play().catch((error) => {
        console.log("Play error:", error);
      });
    }
  };

  const pauseVideo = (index) => {
    const video = videoRefs.current[index];

    if (video) {
      video.pause();
    }
  };

  const forwardVideo = (index) => {
    const video = videoRefs.current[index];

    if (video) {
      video.currentTime = Math.min(
        video.currentTime + 2,
        video.duration || Infinity
      );
    }
  };

  const backwardVideo = (index) => {
    const video = videoRefs.current[index];

    if (video) {
      video.currentTime = Math.max(
        0,
        video.currentTime - 2
      );
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const currentVideo = entry.target;

          if (entry.isIntersecting) {
            videoRefs.current.forEach((video) => {
              if (video && video !== currentVideo) {
                video.pause();
              }
            });

            currentVideo.play().catch(() => {});
          } else {
            currentVideo.pause();
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    videoRefs.current.forEach((video) => {
      if (video) {
        observer.observe(video);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-950 py-8 px-4"
    >
      <h1 className="text-3xl font-bold text-white text-center mb-8">
        Short Videos
      </h1>

      <div className="flex flex-col items-center gap-8">
        {videos.map((video, index) => (
          <div
            key={index}
            className="relative w-full max-w-[350px] h-[600px] bg-black rounded-2xl overflow-hidden shadow-xl"
          >
            <video
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              src={video}
              className="w-full h-full object-cover"
              loop
              muted
              playsInline
              preload="metadata"
            />

            <div className="absolute top-3 right-3 flex flex-row gap-1.5 z-10">
              <button
                onClick={() => backwardVideo(index)}
                className="bg-white/90 text-black text-[10px] font-semibold px-2 py-1 rounded-md hover:bg-blue-400 transition whitespace-nowrap"
              >
                ⏪ -2s
              </button>

              <button
                onClick={() => forwardVideo(index)}
                className="bg-white/90 text-black text-[10px] font-semibold px-2 py-1 rounded-md hover:bg-blue-400 transition whitespace-nowrap"
              >
                +2s ⏩
              </button>

              <button
                onClick={() => pauseVideo(index)}
                className="bg-white/90 text-black text-[10px] font-semibold px-2 py-1 rounded-md hover:bg-blue-400 transition whitespace-nowrap"
              >
                ⏸ Pause
              </button>

              <button
                onClick={() => playVideo(index)}
                className="bg-white/90 text-black text-[10px] font-semibold px-2 py-1 rounded-md hover:bg-blue-400 transition whitespace-nowrap"
              >
                ▶ Play
              </button>
            </div>

            <div className="absolute bottom-4 right-4 text-white bg-black/50 px-4 py-2 rounded-lg">
              Video #{index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShortVideos;
