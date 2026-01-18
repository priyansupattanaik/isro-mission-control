import { useCallback, useRef } from "react";

export const useSpaceAudio = () => {
  const audioContext = useRef<AudioContext | null>(null);

  const initContext = async () => {
    // Create context if it doesn't exist
    if (!audioContext.current) {
      audioContext.current = new (
        window.AudioContext || (window as any).webkitAudioContext
      )();
    }

    // CRITICAL FIX: If the browser suspended audio, resume it
    if (audioContext.current.state === "suspended") {
      await audioContext.current.resume();
    }
  };

  const playChirp = useCallback(async () => {
    await initContext();
    const ctx = audioContext.current!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  }, []);

  const playBlip = useCallback(async () => {
    // We don't await initContext here to prevent lag in the telemetry stream
    // but the first manual click on the UI will have already resumed it.
    if (!audioContext.current || audioContext.current.state === "suspended")
      return;

    const ctx = audioContext.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(1200, ctx.currentTime);

    gain.gain.setValueAtTime(0.01, ctx.currentTime); // Lowered volume slightly
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  }, []);

  return { playChirp, playBlip };
};
