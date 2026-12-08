/**
 * Plays the fox's singing audio when sound is enabled and invokes `onEnded`
 * as soon as the audio track finishes (or after the silent dance duration if muted).
 */
export const CUSTOM_FOX_AUDIO_URL = '/assets/fox-sing.mp3';

let activeHtmlAudio: HTMLAudioElement | null = null;
let activeEndTimer: number | null = null;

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
}

export function playFoxSingAudio(soundEnabled: boolean, onEnded: () => void): void {
  clearPendingTimersAndAudio();

  if (soundEnabled) {
    try {
      const audio = new Audio(CUSTOM_FOX_AUDIO_URL);
      audio.volume = 0.8;
      activeHtmlAudio = audio;

      const finish = () => {
        if (activeHtmlAudio === audio) {
          activeHtmlAudio = null;
        }
        if (activeEndTimer !== null) {
          window.clearTimeout(activeEndTimer);
          activeEndTimer = null;
        }
        onEnded();
      };

      audio.addEventListener('ended', finish, { once: true });
      audio.addEventListener(
        'error',
        () => {
          finish();
        },
        { once: true }
      );

      // Safety timeout matching the 6.8s trimmed clip in case autoplay policy blocks playback
      audio.play().catch(() => {
        if (activeHtmlAudio === audio) {
          activeHtmlAudio = null;
        }
        activeEndTimer = window.setTimeout(() => {
          activeEndTimer = null;
          onEnded();
        }, 6800);
      });
      return;
    } catch {
      // Fall through to silent dance duration
    }
  }

  // Muted mode: still dance & disperse golden musical notes for the 6.8s clip duration
  activeEndTimer = window.setTimeout(() => {
    activeEndTimer = null;
    onEnded();
  }, 6800);
}

export function stopFoxAudio(): void {
  if (activeHtmlAudio) {
    activeHtmlAudio.pause();
    activeHtmlAudio.currentTime = 0;
    activeHtmlAudio = null;
  }
}
