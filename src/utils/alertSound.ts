/**
 * Clean, zero-dependency Web Audio API alert chime.
 * Plays a crisp 3-note ascending bell chime when a new enquiry arrives.
 */
export function playEnquiryAlertSound(volume = 0.25): void {
  if (typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [
      { freq: 659.25, start: 0, duration: 0.22 }, // E5
      { freq: 880, start: 0.14, duration: 0.26 },   // A5
      { freq: 1174.66, start: 0.3, duration: 0.42 }, // D6
    ];

    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(volume, now + n.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.duration + 0.04);
    }

    // Also close context cleanly after chime finishes
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Browser blocked audio until user interacts with page
  }
}
