/** A wooden tick for the count. Nothing is made or heard until a visitor presses a button that asks for it. */
let audio: AudioContext | null = null;

export function wakeAudio(): boolean {
  if (typeof AudioContext === 'undefined') return false;
  audio ??= new AudioContext();
  void audio.resume();
  return true;
}

export function tick(strong: boolean): void {
  if (!audio) return;
  const now = audio.currentTime + 0.005;
  const tone = audio.createOscillator();
  const level = audio.createGain();
  tone.type = 'triangle';
  tone.frequency.setValueAtTime(strong ? 1180 : 780, now);
  tone.frequency.exponentialRampToValueAtTime(strong ? 620 : 430, now + 0.05);
  level.gain.setValueAtTime(strong ? 0.42 : 0.24, now);
  level.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  tone.connect(level).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.1);
}
