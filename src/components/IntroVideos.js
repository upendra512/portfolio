import { forwardRef, useImperativeHandle, useRef, useState } from "react";

const publicUrl = process.env.PUBLIC_URL || "";

const IntroVideos = forwardRef(function IntroVideos({ onFinish, isLeaving }, ref) {
  const v1 = useRef(null);
  const v2 = useRef(null);
  const [second, setSecond] = useState(false);
  const handedOff = useRef(false);
  const started = useRef(false);

  useImperativeHandle(ref, () => ({
    unlock() {
      [v1.current, v2.current].forEach((el) => {
        el.muted = false;
        const p = el.play();
        if (p) p.then(() => { if (started.current && el === v1.current) return; el.pause(); el.currentTime = 0; }).catch(() => { el.muted = true; });
      });
    },
    start() {
      started.current = true;
      const el = v1.current;
      el.currentTime = 0;
      const p = el.play();
      if (p) p.catch(() => { el.muted = true; el.play().catch(playSecond); });
    },
  }));

  const playSecond = () => {
    handedOff.current = true;
    const el = v2.current;
    el.currentTime = 0;
    const p = el.play();
    if (p) p.catch(() => { el.muted = true; el.play().catch(onFinish); });
  };

  return (
    <div className={`intro-videos ${isLeaving ? "intro-videos--leaving" : ""}`} data-testid="intro-videos">
      <video
        ref={v2}
        className="intro-videos__clip"
        src={`${publicUrl}/media/intro-2.mp4?v=2`}
        preload="auto"
        playsInline
        onPlaying={() => handedOff.current && setSecond(true)}
        onEnded={() => handedOff.current && onFinish()}
        data-testid="intro-video-2"
      />
      <video
        ref={v1}
        className={`intro-videos__clip ${second ? "intro-videos__clip--hidden" : ""}`}
        src={`${publicUrl}/media/intro-1.mp4?v=2`}
        preload="auto"
        playsInline
        onEnded={playSecond}
        data-testid="intro-video-1"
      />
    </div>
  );
});

export default IntroVideos;
