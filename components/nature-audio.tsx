"use client";
import { useEffect, useState } from "react";

const STORAGE_KEY = "zufar-nature-audio";
const EPOCH_KEY = "zufar-nature-audio-epoch";

/**
 * 100% procedural Web Audio nature ambience (morning breeze, soft stream murmur,
 * occasional distant birdsong & gentle pentatonic wind-chime notes).
 *
 * Singleton engine persists uninterrupted across all client-side page navigations,
 * auto-starts when the site opens (unlocking seamlessly on the first browser
 * gesture if autoplay is initially suspended), and respects manual pause state.
 */
class NatureAudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private chirpTimer: number | null = null;
  private chimeTimer: number | null = null;
  private running = false;
  readonly instanceId = Math.random().toString(36).slice(2, 10);

  get isAudible() {
    return this.running && this.ctx?.state === "running";
  }

  /** Starts or resumes the continuous nature soundscape. Returns true if audio is actively running. */
  async ensureStarted(): Promise<boolean> {
    if (typeof window === "undefined") return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.running) {
      const ctx = this.ctx ?? new AudioCtx();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.24, ctx.currentTime + 0.85);
      master.connect(ctx.destination);
      this.master = master;

      // Keep phase offset continuous even across full reloads
      let epoch = Number(sessionStorage.getItem(EPOCH_KEY));
      if (!Number.isFinite(epoch) || epoch <= 0) {
        epoch = Date.now();
        sessionStorage.setItem(EPOCH_KEY, String(epoch));
      }
      const elapsedSec = ((Date.now() - epoch) / 1000) % 4;

      // 1. Soft morning breeze through rice fields & leaves
      const bufferSize = ctx.sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.03 * white) / 1.03;
        data[i] = last * 2.6;
      }

      const windSrc = ctx.createBufferSource();
      windSrc.buffer = noiseBuffer;
      windSrc.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.value = 340;
      windFilter.Q.value = 0.9;

      const windLfo = ctx.createOscillator();
      windLfo.type = "sine";
      windLfo.frequency.value = 0.11;
      const windLfoGain = ctx.createGain();
      windLfoGain.gain.value = 140;
      windLfo.connect(windLfoGain);
      windLfoGain.connect(windFilter.frequency);
      windLfo.start();

      const windGain = ctx.createGain();
      windGain.gain.value = 0.28;
      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(master);
      windSrc.start(0, elapsedSec);

      // 2. Gentle terrace water stream murmur
      const streamSrc = ctx.createBufferSource();
      streamSrc.buffer = noiseBuffer;
      streamSrc.loop = true;
      const streamFilter = ctx.createBiquadFilter();
      streamFilter.type = "bandpass";
      streamFilter.frequency.value = 1150;
      streamFilter.Q.value = 1.6;
      const streamGain = ctx.createGain();
      streamGain.gain.value = 0.065;
      streamSrc.connect(streamFilter);
      streamFilter.connect(streamGain);
      streamGain.connect(master);
      streamSrc.start(0, (elapsedSec + 1.3) % 4);

      this.running = true;

      // 3. Occasional gentle morning birdsong
      const scheduleBird = () => {
        if (!this.running || !this.ctx || !this.master) return;
        if (this.ctx.state === "running") {
          if (document.documentElement.dataset.theme === "dark") {
            this.playCricket(this.ctx, this.master);
          } else {
            this.playBirdChirp(this.ctx, this.master);
          }
        }
        this.chirpTimer = window.setTimeout(scheduleBird, 2600 + Math.random() * 4400);
      };
      this.chirpTimer = window.setTimeout(scheduleBird, 1200);

      // 4. Subtle distant bamboo / pentatonic wind-chime note
      const scheduleChime = () => {
        if (!this.running || !this.ctx || !this.master) return;
        if (this.ctx.state === "running") {
          this.playBambooNote(this.ctx, this.master);
        }
        this.chimeTimer = window.setTimeout(scheduleChime, 4800 + Math.random() * 5600);
      };
      this.chimeTimer = window.setTimeout(scheduleChime, 2600);
    }

    if (this.ctx && this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {
        // Browser autoplay policy waiting for first user interaction
      }
    }

    return this.ctx?.state === "running";
  }

  private playBirdChirp(ctx: AudioContext, dest: GainNode) {
    const now = ctx.currentTime;
    const notes = Math.random() > 0.45 ? 2 : 3;
    const baseFreq = 2200 + Math.random() * 900;

    for (let i = 0; i < notes; i++) {
      const t = now + i * (0.11 + Math.random() * 0.04);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq * (0.95 + i * 0.08), t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.28 + Math.random() * 0.14), t + 0.065);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.05, t + 0.1);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.045, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.105);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.12);
    }
  }

  /** Night: a cricket's trill, a few quick pulses on one high note. */
  private playCricket(ctx: AudioContext, dest: GainNode) {
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 4100 + Math.random() * 350;
    gain.gain.setValueAtTime(0, start);
    const pulses = 9 + Math.floor(Math.random() * 8);
    for (let i = 0; i < pulses; i++) {
      const t = start + i * 0.055 + Math.floor(i / 3) * 0.09;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.022, t + 0.012);
      gain.gain.linearRampToValueAtTime(0, t + 0.042);
    }
    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + pulses * 0.055 + Math.ceil(pulses / 3) * 0.09 + 0.1);
  }

  private playBambooNote(ctx: AudioContext, dest: GainNode) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = scale[Math.floor(Math.random() * scale.length)];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 2.3);
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    if (this.chirpTimer !== null) {
      clearTimeout(this.chirpTimer);
      this.chirpTimer = null;
    }
    if (this.chimeTimer !== null) {
      clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      const oldMaster = this.master;
      const oldCtx = this.ctx;
      try {
        oldMaster.gain.cancelScheduledValues(now);
        oldMaster.gain.setValueAtTime(Math.max(oldMaster.gain.value, 0.0001), now);
        oldMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
      } catch {
        // Ignore ramp errors on closing context
      }
      this.master = null;
      this.ctx = null;
      window.setTimeout(() => {
        void oldCtx.close().catch(() => {});
      }, 360);
    }
  }
}

let sharedEngine: NatureAudioEngine | null = null;

function getSharedEngine(): NatureAudioEngine {
  if (!sharedEngine) {
    sharedEngine = new NatureAudioEngine();
  }
  return sharedEngine;
}

export function NatureAudioToggle({ disabled }: { disabled?: boolean }) {
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");

  useEffect(() => {
    const engine = getSharedEngine();
    (window as unknown as { __zufarAudioId?: string }).__zufarAudioId = engine.instanceId;

    let active = true;
    const detachUnlock = () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
      window.removeEventListener("touchstart", onFirstGesture);
      window.removeEventListener("click", onFirstGesture);
    };

    const tryStart = async () => {
      if (sessionStorage.getItem(STORAGE_KEY) === "paused") {
        if (active) setState("paused");
        detachUnlock();
        return;
      }
      const running = await engine.ensureStarted();
      if (!active) return;
      if (running) {
        setState("playing");
        detachUnlock();
      } else {
        // Audio is desired on, waiting for the browser's first user gesture to unlock
        setState("idle");
      }
    };

    const onFirstGesture = () => {
      void tryStart();
    };

    void tryStart();
    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture, { passive: true });
    window.addEventListener("touchstart", onFirstGesture, { passive: true });
    window.addEventListener("click", onFirstGesture, { passive: true });

    return () => {
      active = false;
      detachUnlock();
      // Keep the singleton engine running uninterrupted across client-side navigations.
    };
  }, []);

  const toggle = async () => {
    const engine = getSharedEngine();
    if (state === "playing" && engine.isAudible) {
      sessionStorage.setItem(STORAGE_KEY, "paused");
      engine.stop();
      setState("paused");
      return;
    }

    sessionStorage.setItem(STORAGE_KEY, "playing");
    const running = await engine.ensureStarted();
    setState(running ? "playing" : "idle");
  };

  const isPlaying = state === "playing";

  return (
    <button
      type="button"
      className="nav-item nav-sound"
      data-playing={isPlaying || undefined}
      title={isPlaying ? "Pause nature sound" : "Play nature sound"}
      disabled={disabled}
      onClick={() => void toggle()}
    >
      <svg viewBox="0 0 11 9" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
        <path d="M0 3h2v-1h1v-1h1v-1h1v9h-1v-1h-1v-1h-1v-1h-2z" />
        {state === "paused" ? (
          <path d="M6 2h1v1h1v1h1v-1h1v-1h1v1h-1v1h-1v1h1v1h1v1h-1v-1h-1v-1h-1v1h-1v1h-1v-1h1v-1h1v-1h-1v-1h-1z" />
        ) : (
          <path d="M6 3h1v3h-1zM7 1h1v1h1v1h1v3h-1v1h-1v1h-1v-1h1v-1h1v-3h-1v-1h-1z" />
        )}
      </svg>
      <span className="sr-only">{state === "paused" ? "Sound off" : "Sound on"}</span>
    </button>
  );
}
