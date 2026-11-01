# CINÉMA Audio Assets

This directory contains royalty-free or licensed audio files for background ambient music and sound effects.

## Suggested Tracks
- `cinematic-intro.mp3` - Grand orchestral curtain rise ambience
- `velvet-dream.mp3` - Smooth acoustic velvet lounge soundtrack
- `midnight-orchestra.mp3` - Deep strings & subtle cinematic brass
- `golden-moments.mp3` - Warm, uplifting piano & cello melodies
- `final-act.mp3` - Resonant dramatic crescendo for the final reveal

## Built-in Web Audio API Synthesizer Fallback
If any `.mp3` file is absent or network requests are restricted, CINÉMA's built-in **Web Audio API Harmonic Synthesizer Engine** automatically generates lush, cinematic analog pads, sub-bass, and melodic chords in real-time with an active `AudioContext` and `AnalyserNode`. This ensures full audio-reactive lighting and zero 404 console errors.

## Adding Custom Audio Files
1. Place standard MP3 or OGG audio files into this folder (`public/audio/`).
2. Supported bitrates: 128 kbps to 320 kbps.
3. Ensure you have the rights to use the music.
