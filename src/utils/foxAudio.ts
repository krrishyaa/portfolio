/**
 * Plays the fox's singing audio when sound is enabled.
 * To use a custom audio file later, place it in `public/assets/fox-sing.mp3`
 * and set CUSTOM_FOX_AUDIO_URL = '/assets/fox-sing.mp3'.
 */
export const CUSTOM_FOX_AUDIO_URL: string | null = null;

let activeAudioCtx: AudioContext | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;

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
 * Soft warm chime-flute singing phrase (fallback until custom audio is supplied).
 */
function playSynthesizedFoxSong(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Cheerful major pentatonic melody: C5 -> E5 -> G5 -> A5 -> G5 -> C6
  const notes = [
    { freq: 523.25, start: 0.0, dur: 0.22 },
    { freq: 659.25, start: 0.16, dur: 0.22 },
    { freq: 783.99, start: 0.32, dur: 0.24 },
    { freq: 880.0, start: 0.5, dur: 0.28 },
    { freq: 783.99, start: 0.72, dur: 0.22 },
    { freq: 1046.5, start: 0.9, dur: 0.45 },
  ];

  for (const n of notes) {
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(n.freq, now + n.start);

    harm.type = 'triangle';
    harm.frequency.setValueAtTime(n.freq * 2, now + n.start);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.14, now + n.start);

    gain.gain.setValueAtTime(0.0001, now + n.start);
    gain.gain.exponentialRampToValueAtTime(0.11, now + n.start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + n.start);
    harm.start(now + n.start);
    osc.stop(now + n.start + n.dur + 0.02);
    harm.stop(now + n.start + n.dur + 0.02);
  }
}

export function playFoxSingAudio(soundEnabled: boolean): void {
  if (!soundEnabled) return;

  if (CUSTOM_FOX_AUDIO_URL) {
    try {
      if (activeHtmlAudio) {
        activeHtmlAudio.pause();
        activeHtmlAudio.currentTime = 0;
      }
      activeHtmlAudio = new Audio(CUSTOM_FOX_AUDIO_URL);
      activeHtmlAudio.volume = 0.75;
      activeHtmlAudio.play().catch(() => {
        playSynthesizedFoxSong();
      });
      return;
    } catch {
      // Fall back to synthesized chime melody
    }
  }

  playSynthesizedFoxSong();
}

export function stopFoxAudio(): void {
  if (activeHtmlAudio) {
    activeHtmlAudio.pause();
    activeHtmlAudio.currentTime = 0;
  }
}
