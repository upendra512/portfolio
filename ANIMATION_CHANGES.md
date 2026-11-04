# Animation Changes

This document contains the animation-only changes for the portfolio.

## 1. Required asset

Copy the supplied video to:

```text
public/media/hero-future.mp4
```

The component loads it with:

```text
/media/hero-future.mp4
```

## 2. Create `src/components/TransparentVideo.js`

```jsx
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

      if (
        canvas.width !== video.videoWidth ||
        canvas.height !== video.videoHeight
      ) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const image = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
      );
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

        const brightness = Math.max(
          pixels[i],
          pixels[i + 1],
          pixels[i + 2]
        );

        if (brightness < 28) {
          pixels[i + 3] = 0;
        } else if (brightness < 62) {
          pixels[i + 3] = Math.round(
            ((brightness - 28) / 34) * 255
          );
        }
      }

      ctx.putImageData(image, 0, 0);

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onReady = () => {
      draw();

      if (!reduced) {
        video.play().catch(() => {});
      }
    };

    video.addEventListener("loadeddata", onReady);
    video.addEventListener("play", draw);

    if (video.readyState >= 2) {
      onReady();
    }

    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("play", draw);
    };
  }, []);

  return (
    <div className={`transparent-video ${className}`}>
      <video
        ref={videoRef}
        src={src}
        muted
        autoPlay
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
      />
    </div>
  );
}
```

## 3. Replace `src/components/chapters/ChIntro.js`

```jsx
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import TransparentVideo from "@/components/TransparentVideo";
import { intro } from "@/data/journey";

export default function ChIntro({ onStart, onSkip }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      setScrollProgress(
        Math.min(
          1,
          Math.max(
            0,
            window.scrollY / Math.max(window.innerHeight, 1)
          )
        )
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  return (
    <section
      id="intro"
      className="hero-section relative min-h-screen flex items-center overflow-hidden bg-void/80"
      style={{ "--hero-progress": scrollProgress }}
    >
      <div className="hero-atmosphere" aria-hidden="true" />

      <div className="hero-layout mx-auto max-w-7xl px-6 sm:px-10 py-24 lg:py-28 w-full grid lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-16 items-center">
        <div>
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-fog">
              {intro.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="hero-title text-[11vw] sm:text-6xl lg:text-8xl font-extrabold tracking-[-0.06em] leading-[0.94] mt-8">
              <span className="glitch" data-text={intro.headlineA}>
                {intro.headlineA}
              </span>{" "}
              {intro.headlineB && (
                <span className="text-fog">{intro.headlineB}</span>
              )}
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="hero-copy text-mist/90 text-base sm:text-lg mt-8 max-w-2xl leading-relaxed">
              {intro.para}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-wrap items-center gap-6 mt-10">
              <button
                data-testid="hero-start-btn"
                onClick={onStart}
                className="hero-cta bg-paper text-ink font-accent font-semibold text-sm px-8 py-4 hover:bg-signal hover:text-paper transition-colors duration-200"
              >
                Start the journey
              </button>

              <button
                data-testid="hero-skip-btn"
                onClick={onSkip}
                className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog underline underline-offset-8 decoration-paper/30 hover:text-paper transition-colors"
              >
                Skip to experience
              </button>
            </div>

            <div className="hero-scroll-cue font-mono" aria-hidden="true">
              <span className="hero-scroll-cue__line" />
              <span>Scroll to explore</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={250} className="hidden sm:flex justify-center lg:justify-end">
          <div className="hero-visual text-center">
            <TransparentVideo
              className="hero-animation"
              src="/media/hero-future.mp4"
              ariaLabel="Abstract futuristic animation"
            />
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-fog mt-5">
              A future in motion
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

## 4. `src/App.js` integration

Keep the existing `App.js` logic and update the `JourneyNav` render to:

```jsx
<JourneyNav
  active={active}
  onGo={goTo}
  introActive={active === "intro"}
/>
```

## 5. `src/components/JourneyNav.js` integration

Use this component signature:

```jsx
export default function JourneyNav({ active, onGo, introActive }) {
```

Add `chapter-nav--intro` to the right-side navigation:

```jsx
<nav
  aria-label="Chapter navigation"
  className={`chapter-nav fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4 mix-blend-difference text-white ${
    introActive ? "chapter-nav--intro" : ""
  }`}
>
```

Add the same state to the bottom navigation:

```jsx
<div
  className={`chapter-nav-bottom fixed bottom-5 inset-x-0 z-40 flex justify-center pointer-events-none ${
    introActive ? "chapter-nav--intro" : ""
  }`}
>
```

## 6. Add these animation styles to `src/index.css`

```css
.hero-layout {
    position: relative;
    z-index: 1;
    min-height: calc(100vh - 3rem);
}

.hero-title {
    max-width: 17ch;
    text-wrap: balance;
    font-size: clamp(3.2rem, 5.8vw, 7rem);
    line-height: 0.94;
}

.hero-copy {
    max-width: 42rem;
    color: rgba(217, 217, 213, 0.86);
    font-size: clamp(1rem, 1.25vw, 1.18rem);
}

.hero-visual {
    position: relative;
    width: min(46rem, 48vw);
    transform: translate3d(
        0,
        calc(var(--hero-progress, 0) * -3rem),
        0
    );
    transition: transform 0.1s linear;
}

.hero-visual::before {
    content: "";
    position: absolute;
    inset: 4% -18%;
    z-index: -1;
    border-radius: 50%;
    background:
        radial-gradient(
            circle,
            rgba(245, 244, 240, 0.16),
            rgba(255, 59, 66, 0.04) 38%,
            transparent 70%
        );
    filter: blur(28px);
}

.hero-animation {
    width: 100%;
    max-height: 78vh;
    transform: scale(
        calc(1 - var(--hero-progress, 0) * 0.04)
    );
    transform-origin: center;
}

.transparent-video {
    position: relative;
    overflow: hidden;
    opacity: 0.9;
    filter: grayscale(0.25) contrast(1.14) brightness(1.02);
}

.transparent-video video {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
}

.transparent-video canvas {
    display: block;
    width: 100%;
    height: auto;
    mix-blend-mode: screen;
    filter: drop-shadow(
        0 0 34px rgba(245, 244, 240, 0.12)
    );
}

.hero-cta {
    min-width: 13.5rem;
    padding-top: 1.05rem;
    padding-bottom: 1.05rem;
    box-shadow: 0 0 30px rgba(245, 244, 240, 0.1);
    transition:
        color 0.2s ease,
        background-color 0.2s ease,
        box-shadow 0.2s ease,
        transform 0.2s ease;
}

.hero-cta:hover {
    box-shadow: 0 0 42px rgba(255, 59, 66, 0.28);
    transform: translateY(-2px);
}

.hero-section::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.16;
    background:
        linear-gradient(
            118deg,
            transparent 0 49%,
            rgba(245, 244, 240, 0.16) 49.1%,
            transparent 49.25%
        ),
        linear-gradient(
            118deg,
            transparent 0 67%,
            rgba(255, 59, 66, 0.14) 67.1%,
            transparent 67.25%
        );
    mask-image: linear-gradient(
        90deg,
        black,
        transparent 85%
    );
}

.hero-atmosphere {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
        radial-gradient(
            ellipse at 30% 46%,
            rgba(245, 244, 240, 0.06),
            transparent 34%
        ),
        radial-gradient(
            ellipse at 78% 48%,
            rgba(255, 59, 66, 0.08),
            transparent 34%
        ),
        linear-gradient(
            90deg,
            rgba(10, 10, 11, 0.45),
            transparent 58%,
            rgba(10, 10, 11, 0.3)
        );
}

.hero-scroll-cue {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-top: 1.8rem;
    color: rgba(217, 217, 213, 0.48);
    font-size: 0.62rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
}

.hero-scroll-cue__line {
    width: 2.4rem;
    height: 1px;
    background: #ff3b42;
    animation: hero-cue-pulse 1.8s ease-in-out infinite;
}

@keyframes hero-cue-pulse {
    0%,
    100% {
        opacity: 0.35;
        transform: scaleX(0.7);
        transform-origin: left;
    }

    50% {
        opacity: 1;
        transform: scaleX(1);
    }
}

.chapter-nav,
.chapter-nav-bottom {
    transition: opacity 0.35s ease;
}

.chapter-nav--intro {
    opacity: 0.45;
}

.chapter-nav--intro:hover {
    opacity: 1;
}

@media (max-width: 1023px) {
    .hero-visual {
        width: min(38rem, 78vw);
        transform: translate3d(
            0,
            calc(var(--hero-progress, 0) * -1.5rem),
            0
        );
    }
}

@media (max-width: 640px) {
    .hero-title {
        max-width: 14ch;
        font-size: clamp(2.8rem, 12vw, 4.6rem);
    }

    .hero-visual {
        width: min(100%, 28rem);
    }
}
```

## 7. What the animation implementation does

- Uses the MP4 as the hero animation.
- Draws each video frame onto a canvas.
- Removes near-black pixels to create transparency.
- Fades dark pixels instead of making them abruptly transparent.
- Hides the bottom-right watermark area.
- Uses `screen` blending so the 3D background remains visible.
- Adds a radial glow behind the animation.
- Moves and slightly scales the animation while scrolling.
- Adds a glowing CTA and animated scroll cue.
- Dims chapter navigation while the intro hero is active.

## 8. Final full-width hero layout correction

Add these rules after the previous animation styles in `src/index.css`.
They prevent the animation from being centered or stacked underneath the
headline on laptop screens, and preserve the complete lower part of the
animation.

```css
.hero-layout {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    align-items: center;
    width: 100%;
    max-width: none;
    min-height: 100svh;
    padding-left: clamp(2rem, 8vw, 9rem);
    padding-right: 0;
    column-gap: clamp(1rem, 2vw, 3rem);
}

.hero-title {
    max-width: 18ch;
    font-size: clamp(3.2rem, 5.4vw, 6.8rem);
}

.hero-visual {
    justify-self: end;
    width: min(52vw, 54rem);
    max-height: calc(100svh - 5.5rem);
    margin-right: clamp(0rem, 2vw, 2rem);
}

.hero-animation,
.transparent-video canvas {
    max-height: calc(100svh - 5.5rem);
}

.transparent-video {
    overflow: visible;
}

.transparent-video canvas {
    object-fit: contain;
}

@media (max-width: 767px) {
    .hero-layout {
        grid-template-columns: minmax(0, 1fr);
        min-height: auto;
        padding-right: clamp(2rem, 8vw, 4rem);
        row-gap: 2rem;
    }

    .hero-visual {
        justify-self: center;
        width: min(38rem, 78vw);
        max-height: none;
        margin-right: 0;
    }

    .hero-animation,
    .transparent-video canvas {
        max-height: none;
    }
}
```

## 9. Top navigation styling and motion

In `src/components/Nav.js`, use the `site-nav`, `site-nav__inner`,
`site-nav__links`, `site-nav__logo`, and `site-nav__link` class names shown
in the current component. The navigation labels use larger bold technical
type and the CSS adds an entrance motion, animated divider, hover lift, and
red expanding underline.

The final visibility pass also removes `mix-blend-difference` from the
header, uses Space Grotesk for the labels, adds a dark readable top-bar
gradient, increases the labels to responsive bold sizing, and lets the links
spread across the available upper width.

## 10. Animated hero eyebrow

The small technical line above the headline is rendered in `ChIntro.js` with
the `hero-eyebrow` marquee classes. It uses IBM Plex Mono at a readable size,
an illuminated red signal, and a continuous horizontal animation. The
`prefers-reduced-motion` rule stops the marquee and shows only one copy.

The marquee must remain inside a constrained grid item. Keep these rules in
`src/index.css`; without them, the non-wrapping marquee can expand the left
grid column and push the animation outside the viewport:

```css
.hero-layout > * {
    min-width: 0;
}

.hero-eyebrow {
    min-width: 0;
}
```

## 11. Skills keyboard chapter

The current site adds `src/components/chapters/ChSkills.js` between
`ChCommunity` and `ChNext`. It uses the ZIP project's 3-row by 5-column
keyboard interaction pattern, adapted to the current React/Tailwind theme:

- Each skill is a clickable and hoverable keycap.
- The selected key is pressed visually and updates the detail panel.
- The lower skill chips are also clickable.
- The keyboard uses the existing paper, ink, fog, and signal colors.
- `App.js`, `journey.js`, and `JourneyNav.js` include the new `skills` chapter.

The keyboard has now been replaced with `src/components/FrozenKeyboard.js`,
ported from the ZIP's actual 3D implementation. It preserves the reference
keyboard's:

- 3×5 key layout
- Simple Icons symbols on every key
- White keycaps and blue base
- Isometric orientation and camera
- Directional lighting and environment highlights
- Hover/click press interaction
- Slow idle rotation and key motion

The current site only wraps that keyboard in the existing Skills chapter; no
other section uses the 3D component.

The keyboard uses the source layout/orientation values and a chapter-specific
camera framing so the same model remains visible inside the current template:
the reference key geometry, icon textures, white keycaps, blue base, isometric
rotation, and lighting are unchanged. Its large showcase rotation is disabled
so the key surface stays facing the viewer; hover, click, and subtle vertical
motion remain active.

All journey chapters use a full-width shell and full-viewport section framing.
The Beginning chapter uses a responsive two-column content composition so its
pull quote also occupies the open side of the layout; it collapses to one
column on smaller screens.

The Skills stage gives the keyboard a larger 2x scene scale, a wider
keyboard column, and a taller responsive canvas while using a slightly wider
camera field of view to keep the complete keyboard visible.

The Skills chapter now follows the reference tech-stack composition: centered
“Tech Stack” heading and hover hint, reference isometric keyboard pose, and a
diagonal 3D-style selected-skill callout positioned to the keyboard’s left.
The callout is offset farther left with a constrained text width so selected
skill names and taglines remain fully readable without crossing behind the
keyboard.

All journey chapters now share a stronger visual treatment: large chapter
signals with animated orbit/scan details, brighter responsive body text,
full-width section guides, higher-contrast interactive rows, and a softly
breathing highlight panel for the forward-looking chapter. Reduced-motion
users receive the same layout without these looping animations.

The Contact chapter also uses the supplied social-card hover pattern: four
responsive contact cards with dark inset surfaces, per-card accent colors,
cursor-tracked radial spotlights, lift/tilt hover feedback, large icons, and
clear action labels. Existing contact URLs and handles remain unchanged.

The hero actions use a larger primary CTA with a layered glow, depth shadow,
border highlight, and hover lift. The secondary skip action has a larger
click target, stronger typography, and readable glow while retaining its
original navigation behavior.

Growth and Experience now use a reusable CSS cylindrical deck. Cards orbit a
360-degree depth ring with the reference interaction values: 20 degrees per
second automatic rotation, 0.32 degrees per pixel pointer dragging, 0.2 degrees
per wheel unit, 0.64-1.05 depth scaling, 0.35-1 opacity, up to 4px rear blur,
and 0.85 tangent-facing rotation. Hover pauses the motion, while clicking a
card brings it to the front. Growth contains the five GTM stages, while
Experience contains the existing entries and keeps the full Deakin research
approach visible on its card.
