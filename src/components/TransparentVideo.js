import { useEffect, useRef } from "react";

export default function TransparentVideo({ src, className = "", ariaLabel }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return undefined;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const draw = () => {
      if (!video.videoWidth || !video.videoHeight) return;
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = image.data;
      const watermarkStartX = Math.floor(canvas.width * 0.78);
      const watermarkStartY = Math.floor(canvas.height * 0.88);

      for (let i = 0; i < pixels.length; i += 4) {
        const pixel = i / 4;
        const x = pixel % canvas.width;
        const y = Math.floor(pixel / canvas.width);
        if (x >= watermarkStartX && y >= watermarkStartY) {
          pixels[i + 3] = 0;
          continue;
        }
        const brightness = Math.max(pixels[i], pixels[i + 1], pixels[i + 2]);
        if (brightness < 28) pixels[i + 3] = 0;
        else if (brightness < 62) pixels[i + 3] = Math.round(((brightness - 28) / 34) * 255);
      }

      ctx.putImageData(image, 0, 0);
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onReady = () => {
      draw();
      if (!reduced) video.play().catch(() => {});
    };

    video.addEventListener("loadeddata", onReady);
    video.addEventListener("play", draw);
    if (video.readyState >= 2) onReady();

    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("play", draw);
    };
  }, []);

  return (
    <div className={`transparent-video ${className}`}>
      <video ref={videoRef} src={src} muted autoPlay loop playsInline preload="metadata" aria-hidden="true" />
      <canvas ref={canvasRef} role="img" aria-label={ariaLabel} />
    </div>
  );
}
