const CLEAR_HZ = 20000;
const MUFFLED_HZ = 340;
const CLEAR_GAIN = 1;
const MUFFLED_GAIN = 0.7;
const GLIDE_S = 0.06;

interface PlayHandlers {
  onProgress: (progress: number) => void;
  onEnd: () => void;
  onError: () => void;
}

export interface Voice {
  play: (src: string, handlers: PlayHandlers) => void;
  stop: () => void;
  close: () => void;
  setMuffled: (muffled: boolean) => void;
}

export const createVoice = (): Voice => {
  const ctx = new AudioContext();
  const audio = new Audio();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  filter.type = 'lowpass';
  filter.frequency.value = CLEAR_HZ;
  ctx.createMediaElementSource(audio).connect(filter).connect(gain).connect(ctx.destination);

  const stop = () => {
    audio.ontimeupdate = null;
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
  };

  const play = (src: string, { onProgress, onEnd, onError }: PlayHandlers) => {
    stop();
    audio.ontimeupdate = () => {
      if (audio.duration > 0) onProgress(audio.currentTime / audio.duration);
    };
    audio.onended = onEnd;
    audio.onerror = onError;
    audio.src = src;
    void ctx.resume();
    audio.play().catch((reason: DOMException) => {
      if (reason.name !== 'AbortError') onError();
    });
  };

  const setMuffled = (muffled: boolean) => {
    filter.frequency.setTargetAtTime(muffled ? MUFFLED_HZ : CLEAR_HZ, ctx.currentTime, GLIDE_S);
    gain.gain.setTargetAtTime(muffled ? MUFFLED_GAIN : CLEAR_GAIN, ctx.currentTime, GLIDE_S);
  };

  const close = () => {
    stop();
    void ctx.close();
  };

  return { play, stop, close, setMuffled };
};
