(() => {
    "use strict";

    // =========================================================================
    // Procedural ZUN-Style Touhou Boss Battle BGM Synthesizer (Web Audio API)
    // Features: ZUN-pet brass lead, baroque 16th-note piano arpeggios,
    // octave-jumping trance bass, and crisp electronic drums.
    // 100% offline, zero external audio dependencies, sample-accurate timing.
    // =========================================================================
    function midiToFreq(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    // 4 original Touhou-inspired 64-step (4-bar 16th-note) looping boss themes
    // 0 = rest; numbers = MIDI note numbers
    const COMPOSITIONS = {
        // 1. 绯红华尔兹 — D minor, 158 BPM (Scarlet Devil / Baroque Brass feel)
        scarlet: {
            bpm: 158,
            // 64 steps (16th notes)
            lead: [
                74, 0, 77, 0, 81, 0, 79, 77, 76, 0, 77, 0, 74, 0, 73, 0,
                74, 0, 77, 0, 81, 0, 82, 81, 79, 0, 77, 0, 76, 0, 0, 0,
                86, 0, 84, 0, 82, 0, 81, 79, 77, 0, 79, 0, 81, 0, 76, 0,
                77, 0, 76, 0, 74, 0, 73, 74, 76, 0, 73, 0, 74, 0, 0, 0
            ],
            // 4-bar chord progression (16 steps per chord): Dm -> Bb -> Gm -> A7
            chords: [
                [62, 65, 69, 74],
                [58, 62, 65, 70],
                [55, 58, 62, 67],
                [57, 61, 64, 69]
            ],
            bassRoots: [38, 34, 43, 45]
        },

        // 2. 星穹魔炮曲 — E minor, 168 BPM (Marisa / High-Energy Starlight Spark)
        starlight: {
            bpm: 168,
            lead: [
                76, 0, 79, 83, 88, 0, 86, 83, 84, 0, 83, 0, 79, 0, 76, 0,
                78, 0, 81, 83, 86, 0, 84, 83, 81, 0, 79, 0, 78, 0, 76, 0,
                88, 0, 86, 84, 83, 0, 81, 79, 84, 0, 83, 81, 79, 0, 78, 0,
                79, 81, 83, 0, 86, 0, 83, 0, 88, 0, 86, 83, 88, 0, 0, 0
            ],
            // Em -> C -> D -> B7
            chords: [
                [64, 67, 71, 76],
                [60, 64, 67, 72],
                [62, 66, 69, 74],
                [59, 63, 66, 71]
            ],
            bassRoots: [40, 36, 38, 47]
        },

        // 3. 幽冥夜想曲 — C# minor, 162 BPM (Phantasm / Baroque Mystical Piano)
        phantasm: {
            bpm: 162,
            lead: [
                73, 0, 76, 0, 80, 0, 78, 76, 75, 0, 76, 78, 73, 0, 72, 0,
                73, 0, 80, 0, 85, 0, 83, 80, 81, 0, 80, 0, 78, 0, 0, 0,
                85, 0, 83, 81, 80, 0, 78, 76, 81, 0, 80, 78, 76, 0, 75, 0,
                76, 0, 75, 73, 72, 0, 75, 0, 76, 0, 80, 0, 73, 0, 0, 0
            ],
            // C#m -> A -> F#m -> G#7
            chords: [
                [61, 64, 68, 73],
                [57, 61, 64, 69],
                [54, 57, 61, 66],
                [56, 60, 63, 68]
            ],
            bassRoots: [37, 33, 42, 44]
        },

        // 4. 终焉幻想曲 — F minor, 178 BPM (Lunatic Climax / Final Spell Card)
        lunatic: {
            bpm: 178,
            lead: [
                77, 0, 80, 84, 89, 0, 87, 85, 84, 0, 85, 84, 80, 0, 79, 0,
                77, 80, 84, 0, 85, 0, 84, 80, 82, 0, 80, 0, 79, 0, 76, 0,
                89, 0, 87, 85, 84, 0, 85, 87, 89, 0, 91, 89, 87, 0, 84, 0,
                85, 84, 82, 80, 79, 0, 84, 0, 87, 0, 85, 84, 89, 0, 0, 0
            ],
            // Fm -> Db -> Eb -> C7
            chords: [
                [65, 68, 72, 77],
                [61, 65, 68, 73],
                [63, 67, 70, 75],
                [60, 64, 67, 72]
            ],
            bassRoots: [41, 37, 39, 48]
        }
    };

    const ARP_PATTERN = [0, 1, 2, 3, 2, 1, 3, 2, 0, 2, 1, 3, 2, 3, 1, 2];

    function createTouhouBossSynth() {
        let audioCtx = null;
        let masterGain = null;
        let noiseBuffer = null;

        let active = false;
        let currentTheme = "scarlet";
        let volume = 0.75;
        let enabled = true;
        let timerId = null;
        let stepIndex = 0;
        let nextNoteTime = 0;

        function ensureGraph(externalCtx) {
            if (externalCtx && !audioCtx) {
                audioCtx = externalCtx;
            }
            if (!audioCtx) {
                const Ctor = window.AudioContext || window.webkitAudioContext;
                if (!Ctor) return false;
                audioCtx = new Ctor();
            }
            if (audioCtx.state === "suspended") {
                audioCtx.resume().catch(() => {});
            }
            if (!masterGain) {
                const comp = audioCtx.createDynamicsCompressor();
                comp.threshold.value = -16;
                comp.knee.value = 12;
                comp.ratio.value = 4;
                comp.attack.value = 0.005;
                comp.release.value = 0.14;

                const lowpass = audioCtx.createBiquadFilter();
                lowpass.type = "lowpass";
                lowpass.frequency.value = 7200;

                masterGain = audioCtx.createGain();
                masterGain.gain.value = enabled ? volume * 0.24 : 0;

                masterGain.connect(lowpass);
                lowpass.connect(comp);
                comp.connect(audioCtx.destination);
            }
            if (!noiseBuffer) {
                const len = Math.floor(audioCtx.sampleRate * 0.2);
                noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
                const data = noiseBuffer.getChannelData(0);
                for (let i = 0; i < len; i += 1) {
                    data[i] = Math.random() * 2 - 1;
                }
            }
            return true;
        }

        function updateMasterGain() {
            if (!masterGain || !audioCtx) return;
            const target = active && enabled ? volume * 0.24 : 0;
            masterGain.gain.setTargetAtTime(target, audioCtx.currentTime, 0.03);
        }

        // ZUN-pet Expressive Brass Lead (dual detuned sawtooth + brass filter + vibrato)
        function playZunPet(midi, time, dur) {
            const freq = midiToFreq(midi);
            const osc1 = audioCtx.createOscillator();
            const osc2 = audioCtx.createOscillator();
            const vib = audioCtx.createOscillator();
            const vibGain = audioCtx.createGain();
            const filter = audioCtx.createBiquadFilter();
            const amp = audioCtx.createGain();

            osc1.type = "sawtooth";
            osc2.type = "triangle";
            osc1.frequency.setValueAtTime(freq, time);
            osc2.frequency.setValueAtTime(freq * 1.0035, time);

            vib.frequency.setValueAtTime(5.8, time);
            vibGain.gain.setValueAtTime(freq * 0.006, time);
            vib.connect(vibGain);
            vibGain.connect(osc1.frequency);

            filter.type = "bandpass";
            filter.frequency.setValueAtTime(Math.min(4800, freq * 2.6), time);
            filter.Q.value = 1.4;

            amp.gain.setValueAtTime(0.0001, time);
            amp.gain.linearRampToValueAtTime(0.28, time + 0.016);
            amp.gain.exponentialRampToValueAtTime(0.16, time + dur * 0.45);
            amp.gain.exponentialRampToValueAtTime(0.0001, time + dur);

            osc1.connect(filter);
            osc2.connect(filter);
            filter.connect(amp);
            amp.connect(masterGain);

            osc1.start(time);
            osc2.start(time);
            vib.start(time);
            osc1.stop(time + dur + 0.02);
            osc2.stop(time + dur + 0.02);
            vib.stop(time + dur + 0.02);
        }

        // Baroque Crisp Piano Arpeggio
        function playPiano(midi, time, dur) {
            const freq = midiToFreq(midi);
            const osc = audioCtx.createOscillator();
            const over = audioCtx.createOscillator();
            const amp = audioCtx.createGain();

            osc.type = "triangle";
            over.type = "sine";
            osc.frequency.setValueAtTime(freq, time);
            over.frequency.setValueAtTime(freq * 2, time);

            amp.gain.setValueAtTime(0.0001, time);
            amp.gain.linearRampToValueAtTime(0.16, time + 0.006);
            amp.gain.exponentialRampToValueAtTime(0.0001, time + dur);

            const overGain = audioCtx.createGain();
            overGain.gain.value = 0.25;

            osc.connect(amp);
            over.connect(overGain);
            overGain.connect(amp);
            amp.connect(masterGain);

            osc.start(time);
            over.start(time);
            osc.stop(time + dur + 0.02);
            over.stop(time + dur + 0.02);
        }

        // Driving Octave Trance Bass
        function playBass(midi, time, dur) {
            const freq = midiToFreq(midi);
            const osc = audioCtx.createOscillator();
            const filter = audioCtx.createBiquadFilter();
            const amp = audioCtx.createGain();

            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(freq, time);

            filter.type = "lowpass";
            filter.frequency.setValueAtTime(520, time);
            filter.frequency.exponentialRampToValueAtTime(160, time + dur);

            amp.gain.setValueAtTime(0.0001, time);
            amp.gain.linearRampToValueAtTime(0.28, time + 0.008);
            amp.gain.exponentialRampToValueAtTime(0.0001, time + dur);

            osc.connect(filter);
            filter.connect(amp);
            amp.connect(masterGain);

            osc.start(time);
            osc.stop(time + dur + 0.02);
        }

        // Crisp Electronic Kick / Snare / Hi-Hat
        function playKick(time) {
            const osc = audioCtx.createOscillator();
            const amp = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(145, time);
            osc.frequency.exponentialRampToValueAtTime(42, time + 0.11);
            amp.gain.setValueAtTime(0.42, time);
            amp.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);
            osc.connect(amp);
            amp.connect(masterGain);
            osc.start(time);
            osc.stop(time + 0.14);
        }

        function playNoiseHit(time, highpassFreq, dur, gainVal) {
            if (!noiseBuffer) return;
            const src = audioCtx.createBufferSource();
            src.buffer = noiseBuffer;
            const filter = audioCtx.createBiquadFilter();
            filter.type = "highpass";
            filter.frequency.value = highpassFreq;
            const amp = audioCtx.createGain();
            amp.gain.setValueAtTime(gainVal, time);
            amp.gain.exponentialRampToValueAtTime(0.0001, time + dur);
            src.connect(filter);
            filter.connect(amp);
            amp.connect(masterGain);
            src.start(time);
            src.stop(time + dur + 0.01);
        }

        function scheduleStep(step, time) {
            const comp = COMPOSITIONS[currentTheme] || COMPOSITIONS.scarlet;
            const stepDur = 60 / comp.bpm / 4; // 16th note duration
            const bar = Math.floor(step / 16) % 4;
            const beatStep = step % 16;

            // 1. ZUN-pet Lead Melody (extend note across trailing rests)
            const note = comp.lead[step % comp.lead.length];
            if (note > 0) {
                let sustain = 1;
                while (
                    sustain < 4 &&
                    comp.lead[(step + sustain) % comp.lead.length] === 0
                ) {
                    sustain += 1;
                }
                playZunPet(note, time, stepDur * sustain * 0.92);
            }

            // 2. Classic Touhou 16th-note Baroque Piano Arpeggio
            const chord = comp.chords[bar];
            const arpNote = chord[ARP_PATTERN[beatStep]];
            playPiano(arpNote, time, stepDur * 1.45);

            // 3. Octave-Jumping Trance Bass (every 8th note)
            if (beatStep % 2 === 0) {
                const root = comp.bassRoots[bar];
                const bassNote = beatStep % 4 === 2 ? root + 12 : root;
                playBass(bassNote, time, stepDur * 1.85);
            }

            // 4. Driving Drum Beat
            if (beatStep % 4 === 0) {
                playKick(time);
            }
            if (beatStep === 4 || beatStep === 12) {
                playNoiseHit(time, 1400, 0.11, 0.16);
            }
            if (beatStep % 2 === 1) {
                playNoiseHit(time, 6500, 0.04, 0.055);
            }
        }

        function tickScheduler() {
            if (!active || !audioCtx) return;
            const comp = COMPOSITIONS[currentTheme] || COMPOSITIONS.scarlet;
            const stepDur = 60 / comp.bpm / 4;
            const lookahead = 0.14;
            while (nextNoteTime < audioCtx.currentTime + lookahead) {
                if (enabled && volume > 0) {
                    scheduleStep(stepIndex, nextNoteTime);
                }
                nextNoteTime += stepDur;
                stepIndex = (stepIndex + 1) % 64;
            }
        }

        return {
            start(themeKey = "scarlet", externalCtx = null) {
                const key = COMPOSITIONS[themeKey] ? themeKey : "scarlet";
                if (!ensureGraph(externalCtx)) return;
                const themeChanged = key !== currentTheme;
                currentTheme = key;
                if (active && !themeChanged) {
                    updateMasterGain();
                    return;
                }
                active = true;
                stepIndex = 0;
                nextNoteTime = audioCtx.currentTime + 0.04;
                updateMasterGain();
                if (!timerId) {
                    timerId = window.setInterval(tickScheduler, 35);
                }
            },
            stop() {
                active = false;
                updateMasterGain();
                if (timerId) {
                    window.clearInterval(timerId);
                    timerId = null;
                }
            },
            setTheme(themeKey) {
                if (!COMPOSITIONS[themeKey]) return;
                currentTheme = themeKey;
                if (active) {
                    stepIndex = 0;
                }
            },
            setVolume(vol01) {
                volume = Math.max(0, Math.min(1, vol01));
                updateMasterGain();
            },
            setEnabled(isEnabled) {
                enabled = Boolean(isEnabled);
                updateMasterGain();
            },
            isPlaying() {
                return active && enabled;
            },
            getCurrentTheme() {
                return currentTheme;
            }
        };
    }

    window.createTouhouBossSynth = createTouhouBossSynth;
})();
