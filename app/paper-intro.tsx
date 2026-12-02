'use client';

import { createContext, useContext, useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { DATA } from "./constants";
import styles from "./paper-intro.module.css";

const ReplayIntroContext = createContext<(() => void) | undefined>(undefined);
type PaperScene = NonNullable<ReturnType<typeof import("./paper-scene").createPaperScene>>;

// The folds share vertices so the sheet stays joined as it opens.
const folds = [
  { points: "var(--top-left), var(--top), var(--left-crease)", color: "#f9f4e7" },
  { points: "var(--top), var(--right-crease), var(--left-crease)", color: "#c3ae8e" },
  { points: "var(--top), var(--top-right), var(--right-crease)", color: "#f4ebd9" },
  { points: "var(--top-right), var(--right), var(--right-crease)", color: "#a8957a" },
  { points: "var(--right), var(--bottom-right), var(--right-crease)", color: "#ede1c9" },
  { points: "var(--bottom-right), var(--low-crease), var(--right-crease)", color: "#8c7960" },
  { points: "var(--bottom-right), var(--bottom), var(--low-crease)", color: "#d6bf9e" },
  { points: "var(--bottom), var(--bottom-left), var(--low-crease)", color: "#eee6d4" },
  { points: "var(--bottom-left), var(--left-crease), var(--low-crease)", color: "#bca68b" },
  { points: "var(--bottom-left), var(--left), var(--left-crease)", color: "#d0bfa7" },
  { points: "var(--left), var(--top-left), var(--left-crease)", color: "#a79377" },
  { points: "var(--left-crease), var(--right-crease), var(--low-crease)", color: "#fffaf0" },
];

export function IntroReplayButton() {
  const replay = useContext(ReplayIntroContext);

  return (
    <button
      type="button"
      className={styles.replay}
      aria-label="Replay intro with sound"
      data-paper-replay
      onClick={replay}
    >
      <span aria-hidden="true">↻</span> Intro sound
    </button>
  );
}

export default function PaperIntro({ children }: { children: ReactNode }) {
  const introRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<PaperScene>(null);
  const syncSound = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    const intro = introRef.current;
    const canvas = canvasRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const time = intro?.getAnimations()[0]?.currentTime;
    let cancelled = false;

    // Only attempt autoplay while the intro is still near its first sound cue.
    if (audio && typeof time === "number" && time < 300 && !document.hidden) {
      syncSound.current = true;
      void audio.play().catch(() => {});
    }

    if (intro && canvas && motion.matches) {
      void import("./paper-scene").then(({ createPaperScene }) => {
        if (cancelled || !motion.matches) return;

        const scene = createPaperScene(canvas, DATA.name, (visible) => intro.toggleAttribute("data-webgl", visible));
        if (!scene) return;
        sceneRef.current = scene;

        requestAnimationFrame(() => {
          const animation = intro.getAnimations()[0];
          const elapsed = animation?.currentTime;
          // Leave the first pass on CSS if WebGL becomes ready after the name reveal.
          if (!cancelled && typeof elapsed === "number" && elapsed < 1180) scene.play(animation);
        });
      }).catch(() => {});
    }

    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
      intro?.removeAttribute("data-webgl");
      audio?.pause();
    };
  }, []);

  function replay() {
    const audio = audioRef.current;
    const intro = introRef.current;
    if (!audio || !intro) return;

    const animations = intro.getAnimations({ subtree: true });
    intro.toggleAttribute("data-replaying", animations.length > 0);
    for (const animation of animations) {
      animation.currentTime = 0;
      animation.play();
    }
    syncSound.current = true;
    audio.currentTime = 0;
    void audio.play().catch(() => {});

    const timeline = intro.getAnimations()[0];
    if (timeline) sceneRef.current?.play(timeline);
  }

  return (
    <ReplayIntroContext.Provider value={replay}>
      <audio
        ref={audioRef}
        src="/paper-intro.mp3"
        preload="auto"
        onPlaying={({ currentTarget: audio }) => {
          if (!syncSound.current) return;
          syncSound.current = false;
          const time = introRef.current?.getAnimations()[0]?.currentTime;
          if (typeof time === "number" && audio.seekable.length && Math.abs(audio.currentTime - time / 1000) > 0.12) {
            audio.currentTime = time / 1000;
          }
        }}
      />
      <div
        ref={introRef}
        className={styles.intro}
        aria-hidden="true"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) {
            delete event.currentTarget.dataset.replaying;
            sceneRef.current?.stop();
            audioRef.current?.pause();
          }
        }}
      >
        <div className={styles.backdrop} />
        <div className={styles.fallback}>
          <div className={styles.paper}>
            <div className={styles.sheet}>
              {folds.map(({ points, color }) => (
                <div
                  key={points}
                  className={styles.fold}
                  style={{
                    clipPath: `polygon(${points})`,
                    background: `linear-gradient(145deg, ${color}, transparent 150%)`,
                  }}
                />
              ))}
              <span className={styles.name}>{DATA.name}</span>
            </div>
          </div>
        </div>
        <div className={styles.canvasLayer}>
          <canvas ref={canvasRef} className={styles.canvas} />
        </div>
      </div>
      {children}
    </ReplayIntroContext.Provider>
  );
}
