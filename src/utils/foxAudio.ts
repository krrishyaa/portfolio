/**
 * Plays the fox's singing audio when sound is enabled and invokes `onEnded`
 * as soon as the audio track finishes (or after the synthesized phrase completes).
 *
 * To use your custom audio file later, place it at `public/assets/fox-sing.mp3`
 * and set CUSTOM_FOX_AUDIO_URL = '/assets/fox-sing.mp3'.
 */
export const CUSTOM_FOX_AUDIO_URL: string | null = null;

let activeAudioCtx: AudioContext | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let activeEndTimer: number | null = null;
let activeOscillators: OscillatorNode[] = [];

function clearPendingTimersAndAudio(): void {
  if (activeEndTimer !== null) {
    window.clearTimeout(activeEndTimer);
    activeEndTimer = null;
  }
  if (activeHtmlAudio) {
    activeHtmlAudio.pause();
    activeHtmlAudio.currentTime = 0;
    activeHtmlAudio = null;
  }
  for (const osc of activeOscillators) {
    try {
      osc.stop();
    } catch {
      // Already stopped
    }
  }
  activeOscillators = [];
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!activeAudioCtx) {
    activeAudioCtx = new AudioCtx();
  }
  if (activeAudioCtx.state === 'suspended') {
    activeAudioCtx.resume().catch(() => {});
  }
  return activeAudioCtx;
}

/**
 * Plays a cheerful ~3.2s acoustic chime-flute melody and invokes `onEnded` when done.
 */
function playSynthesizedFoxSong(soundEnabled: boolean, onEnded: () => void): void {
  const notes = [
    { freq: 523.25, start: 0.0, dur: 0.24 },   // C5
    { freq: 659.25, start: 0.2, dur: 0.24 },   // E5
    { freq: 783.99, start: 0.4, dur: 0.26 },   // G5
    { freq: 880.0, start: 0.65, dur: 0.3 },    // A5
    { freq: 783.99, start: 0.95, dur: 0.24 },  // G5
    { freq: 659.25, start: 1.2, dur: 0.24 },   // E5
    { freq: 587.33, start: 1.45, dur: 0.26 },  // D5
    { freq: 659.25, start: 1.72, dur: 0.26 },  // E5
    { freq: 783.99, start: 2.0, dur: 0.3 },    // G5
    { freq: 1046.5, start: 2.32, dur: 0.65 },  // C6
  ];

  const totalDurationMs = 3100;

  if (soundEnabled) {
    const ctx = getAudioContext();
    if (ctx) {
      const now = ctx.currentTime;
      for (const n of notes) {
        const osc = ctx.createOscillator();
        const harm = ctx.createOscillator();
        const gain = ctx.createGain();
        const harmGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, now + n.start);

        harm.type = 'triangle';
        harm.frequency.setValueAtTime(n.freq * 2, now + n.start);
        harmGain.gain.setValueAtTime(0.12, now + n.start);

        gain.gain.setValueAtTime(0.0001, now + n.start);
        gain.gain.exponentialRampToValueAtTime(0.11, now + n.start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

        osc.connect(gain);
        harm.connect(harmGain);
        harmGain.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + n.start);
        harm.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.03);
        harm.stop(now + n.start + n.dur + 0.03);

        activeOscillators.push(osc, harm);
      }
    }
  }

  activeEndTimer = window.setTimeout(() => {
    activeEndTimer = null;
    activeOscillators = [];
    onEnded();
  }, totalDurationMs);
}

export function playFoxSingAudio(soundEnabled: boolean, onEnded: () => void): void {
  clearPendingTimersAndAudio();

  if (CUSTOM_FOX_AUDIO_URL && soundEnabled) {
    try {
      const audio = new Audio(CUSTOM_FOX_AUDIO_URL);
      audio.volume = 0.78;
      activeHtmlAudio = audio;
      audio.addEventListener(
        'ended',
        () => {
          if (activeHtmlAudio === audio) {
            activeHtmlAudio = null;
            onEnded();
          }
        },
        { once: true }
      );
      audio.play().catch(() => {
        activeHtmlAudio = null;
        playSynthesizedFoxSong(soundEnabled, onEnded);
      });
      return;
    } catch {
      activeHtmlAudio = null;
    }
  }

  // Even when muted, keep the 3.1s singing/dancing visual animation duration cleanly timed
  playSynthesizedFoxSong(soundEnabled, onEnded);
}

export function stopFoxAudio(): void {
  if (activeHtmlAudio) {
    activeHtmlAudio.pause();
    activeHtmlAudio.currentTime = 0;
    activeHtmlAudio = null;
  }
  for (const osc of activeOscillators) {
    try {
      osc.stop();
    } catch {
      // Already stopped
    }
  }
  activeOscillators = [];
}
