import { create } from 'zustand';
import { AudioTrack } from '../types';
import { MOCK_AUDIO_TRACKS } from '../data/mockData';

interface AudioState {
  tracks: AudioTrack[];
  currentTrackIndex: number;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  isPlaylistOpen: boolean;
  audioIntensity: number; // 0.0 to 1.0 for Three.js shaders & reactive lights
  frequencyData: number[]; // 32 frequency bins
  hasUserInteracted: boolean;
  
  // Actions
  initializeAudioContext: () => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (val: number) => void;
  toggleMute: () => void;
  seek: (seconds: number) => void;
  setPlaylistOpen: (val: boolean) => void;
  playSuccessSound: () => void;
  setFadeVolume: (targetVol: number, durationSec?: number) => void;
}

// Audio context singleton & nodes
let audioCtx: AudioContext | null = null;
let analyserNode: AnalyserNode | null = null;
let gainNode: GainNode | null = null;
let audioElement: HTMLAudioElement | null = null;
let mediaSource: MediaElementAudioSourceNode | null = null;
let synthOsc1: OscillatorNode | null = null;
let synthOsc2: OscillatorNode | null = null;
let synthGain: GainNode | null = null;
let isUsingSynthFallback = false;
let rafId: number | null = null;

const createAudioNodes = () => {
  if (audioCtx) return;
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 64;
    analyserNode.smoothingTimeConstant = 0.8;

    gainNode = audioCtx.createGain();
    gainNode.gain.value = 0.65;

    // Connect gain -> analyser -> destination
    gainNode.connect(analyserNode);
    analyserNode.connect(audioCtx.destination);
  } catch (err) {
    console.warn('Web Audio API not supported in this browser', err);
  }
};

// Procedural Ambient Cinematic Pad Synthesizer Fallback
const startProceduralCinematicPad = () => {
  if (!audioCtx || !gainNode) return;
  stopProceduralCinematicPad();

  try {
    const now = audioCtx.currentTime;
    synthGain = audioCtx.createGain();
    synthGain.gain.setValueAtTime(0.001, now);
    synthGain.gain.exponentialRampToValueAtTime(0.25, now + 2);

    synthOsc1 = audioCtx.createOscillator();
    synthOsc1.type = 'sawtooth';
    synthOsc1.frequency.setValueAtTime(130.81, now); // C3

    synthOsc2 = audioCtx.createOscillator();
    synthOsc2.type = 'sine';
    synthOsc2.frequency.setValueAtTime(196.0, now); // G3 (Deep Fifth)

    // Lowpass filter for warm analog velvet feel
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, now);
    filter.Q.setValueAtTime(4.0, now);

    synthOsc1.connect(filter);
    synthOsc2.connect(filter);
    filter.connect(synthGain);
    synthGain.connect(gainNode);

    synthOsc1.start();
    synthOsc2.start();
    isUsingSynthFallback = true;
  } catch (e) {
    console.warn('Synth pad fallback start error', e);
  }
};

const stopProceduralCinematicPad = () => {
  if (synthGain && audioCtx) {
    try {
      const now = audioCtx.currentTime;
      synthGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      setTimeout(() => {
        synthOsc1?.stop();
        synthOsc2?.stop();
        synthOsc1?.disconnect();
        synthOsc2?.disconnect();
        synthGain?.disconnect();
        synthOsc1 = null;
        synthOsc2 = null;
        synthGain = null;
      }, 500);
    } catch {
      // ignore
    }
  }
  isUsingSynthFallback = false;
};

export const useAudioStore = create<AudioState>((set, get) => ({
  tracks: MOCK_AUDIO_TRACKS,
  currentTrackIndex: 0,
  isPlaying: false,
  volume: 0.65,
  isMuted: false,
  currentTime: 0,
  duration: 184,
  isPlaylistOpen: false,
  audioIntensity: 0.1,
  frequencyData: new Array(32).fill(10),
  hasUserInteracted: false,

  initializeAudioContext: () => {
    createAudioNodes();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    set({ hasUserInteracted: true });

    // Start reactive audio analysis loop
    const updateAnalysis = () => {
      if (analyserNode) {
        const dataArray = new Uint8Array(analyserNode.frequencyBinCount);
        analyserNode.getByteFrequencyData(dataArray);

        // Average intensity 0..1
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / (dataArray.length * 255);
        const smoothIntensity = Math.min(1.0, Math.max(0.05, avg * 1.5));

        set({
          audioIntensity: smoothIntensity,
          frequencyData: Array.from(dataArray.slice(0, 32)),
        });
      }
      rafId = requestAnimationFrame(updateAnalysis);
    };

    if (!rafId) {
      rafId = requestAnimationFrame(updateAnalysis);
    }
  },

  play: async () => {
    get().initializeAudioContext();
    const track = get().tracks[get().currentTrackIndex];
    if (!track) return;

    if (!audioElement) {
      audioElement = new Audio();
      audioElement.crossOrigin = 'anonymous';
      audioElement.loop = false;

      audioElement.addEventListener('timeupdate', () => {
        if (audioElement) {
          set({
            currentTime: audioElement.currentTime,
            duration: audioElement.duration || track.duration,
          });
        }
      });

      audioElement.addEventListener('ended', () => {
        get().nextTrack();
      });

      audioElement.addEventListener('error', () => {
        // Fallback to procedural synth pad if external mp3 is missing
        startProceduralCinematicPad();
      });
    }

    try {
      if (audioCtx && !mediaSource && audioElement) {
        mediaSource = audioCtx.createMediaElementSource(audioElement);
        if (gainNode) mediaSource.connect(gainNode);
      }

      audioElement.src = track.src;
      const playPromise = audioElement.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            stopProceduralCinematicPad();
            set({ isPlaying: true });
          })
          .catch(() => {
            // Autoplay blocked or file absent: switch to built-in ambient synth
            startProceduralCinematicPad();
            set({ isPlaying: true });
          });
      }
    } catch {
      startProceduralCinematicPad();
      set({ isPlaying: true });
    }
  },

  pause: () => {
    if (audioElement) {
      audioElement.pause();
    }
    stopProceduralCinematicPad();
    set({ isPlaying: false });
  },

  togglePlay: () => {
    if (get().isPlaying) {
      get().pause();
    } else {
      get().play();
    }
  },

  nextTrack: () => {
    const nextIdx = (get().currentTrackIndex + 1) % get().tracks.length;
    set({ currentTrackIndex: nextIdx, currentTime: 0 });
    if (get().isPlaying) {
      get().play();
    }
  },

  prevTrack: () => {
    const prevIdx = (get().currentTrackIndex - 1 + get().tracks.length) % get().tracks.length;
    set({ currentTrackIndex: prevIdx, currentTime: 0 });
    if (get().isPlaying) {
      get().play();
    }
  },

  setVolume: (val) => {
    const safeVal = Math.max(0, Math.min(1, val));
    if (gainNode) {
      gainNode.gain.setValueAtTime(get().isMuted ? 0 : safeVal, audioCtx?.currentTime || 0);
    }
    set({ volume: safeVal, isMuted: safeVal === 0 });
  },

  toggleMute: () => {
    const muted = !get().isMuted;
    if (gainNode) {
      gainNode.gain.setValueAtTime(muted ? 0 : get().volume, audioCtx?.currentTime || 0);
    }
    set({ isMuted: muted });
  },

  seek: (seconds) => {
    if (audioElement && !isNaN(seconds)) {
      audioElement.currentTime = seconds;
      set({ currentTime: seconds });
    }
  },

  setPlaylistOpen: (val) => set({ isPlaylistOpen: val }),

  setFadeVolume: (targetVol, durationSec = 1.0) => {
    if (gainNode && audioCtx) {
      const now = audioCtx.currentTime;
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.linearRampToValueAtTime(targetVol, now + durationSec);
    }
  },

  playSuccessSound: () => {
    // Cinematic metallic resonance gong
    get().initializeAudioContext();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const gongOsc = audioCtx.createOscillator();
      const gongGain = audioCtx.createGain();

      gongOsc.type = 'triangle';
      gongOsc.frequency.setValueAtTime(528, now); // 528 Hz transformation tone
      gongOsc.frequency.exponentialRampToValueAtTime(264, now + 1.8);

      gongGain.gain.setValueAtTime(0.001, now);
      gongGain.gain.exponentialRampToValueAtTime(0.4, now + 0.05);
      gongGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.0);

      gongOsc.connect(gongGain);
      gongGain.connect(audioCtx.destination);

      gongOsc.start(now);
      gongOsc.stop(now + 3.0);
    } catch {
      // ignore
    }
  },
}));
