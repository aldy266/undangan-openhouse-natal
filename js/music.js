/* Musik latar Mini Orkestra Natal (Chamber Ensemble):
   - Jika CONFIG.musicFile diisi => memutar file mp3 tersebut.
   - Jika kosong => memainkan aransemen ansambel Natal hangat via Web Audio API:
       * Grand / Felt Piano (melodi + arpeggio dua tangan)
       * Warm Strings (Biola & Cello pad mengalun lembut)
       * Cello / Kontrabas hangat (pondasi nada rendah)
       * Celesta (kilau kristal halus di aksen nada tinggi)
       * Sleigh Bells / Lonceng Sinterklas (halus khusus lagu ceria)
     Medley 3 lagu:
       1. Silent Night (Malam Kudus) — Piano + Strings + Cello + Celesta
       2. We Wish You a Merry Christmas — Piano + Strings + Cello + Celesta + Lonceng tipis
       3. Jingle Bells — Ansambel penuh dengan Sleigh Bells lembut */
const NatalMusic = (function () {
  const NOTE = {
    E2: 82.41, F2: 87.31, G2: 98.00, A2: 110.00, B2: 123.47,
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, "F#3": 185.00, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, "F#4": 369.99, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, "F#5": 739.99, G5: 783.99, A5: 880.00, B5: 987.77,
    C6: 1046.50, D6: 1174.66, E6: 1318.51, G6: 1567.98
  };

  function arp3(c) { return [[0, c[0], 3], [0.5, c[1], 2.5], [1, c[2], 2], [2, c[1], 1.2]]; }
  function arp4(c) { return [[0, c[0], 4], [0.5, c[1], 3.5], [1, c[2], 3], [2, c[1], 2], [2.5, c[2], 1.5], [3, c[3] || c[1], 1.2]]; }

  const SONGS = [
    { // 1. Silent Night (3/4, C mayor, syahdu: Piano + Strings + Cello + Celesta)
      beat: 0.62,
      len: 3,
      bells: null,
      bars: [
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), cel: [[0, "G5"]], rh: [[0, ["G4", "E4"], 1.5, 0.9], [1.5, "A4", 0.5, 0.78], [2, "G4", 1, 0.82]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["E4", "C4"], 3, 0.84]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["G4", "E4"], 1.5, 0.88], [1.5, "A4", 0.5, 0.78], [2, "G4", 1, 0.82]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), cel: [[1.5, "C6"]], rh: [[0, ["E4", "C4"], 3, 0.82]] },
        { bass: "G2", str: ["G3", "B3", "F4"], lh: arp3(["G2", "D3", "G3"]), cel: [[0, "D6"]], rh: [[0, ["D5", "F4"], 2, 0.94], [2, "D5", 1, 0.86]] },
        { bass: "G2", str: ["G3", "B3", "D4"], lh: arp3(["G2", "D3", "G3"]), rh: [[0, ["B4", "G4"], 3, 0.88]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "E4"]), cel: [[0, "C6"]], rh: [[0, ["C5", "E4"], 2, 0.92], [2, "C5", 1, 0.84]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["G4", "E4"], 3, 0.84]] },
        { bass: "F2", str: ["A3", "C4", "F4"], lh: arp3(["F3", "C4", "F4"]), rh: [[0, ["A4", "F4"], 2, 0.9], [2, "A4", 1, 0.84]] },
        { bass: "F2", str: ["A3", "C4", "F4"], lh: arp3(["F3", "C4", "F4"]), cel: [[0, "C6"]], rh: [[0, ["C5", "A4"], 1.5, 0.92], [1.5, "B4", 0.5, 0.82], [2, "A4", 1, 0.84]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["G4", "E4"], 1.5, 0.88], [1.5, "A4", 0.5, 0.8], [2, "G4", 1, 0.82]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["E4", "C4"], 3, 0.82]] },
        { bass: "F2", str: ["A3", "C4", "F4"], lh: arp3(["F3", "C4", "F4"]), rh: [[0, ["A4", "F4"], 2, 0.9], [2, "A4", 1, 0.84]] },
        { bass: "F2", str: ["A3", "C4", "F4"], lh: arp3(["F3", "C4", "F4"]), cel: [[0, "C6"]], rh: [[0, ["C5", "A4"], 1.5, 0.92], [1.5, "B4", 0.5, 0.82], [2, "A4", 1, 0.84]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["G4", "E4"], 1.5, 0.88], [1.5, "A4", 0.5, 0.8], [2, "G4", 1, 0.82]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["E4", "C4"], 3, 0.82]] },
        { bass: "G2", str: ["G3", "B3", "F4"], lh: arp3(["G2", "D3", "G3"]), cel: [[0, "D6"]], rh: [[0, ["D5", "F4"], 2, 0.95], [2, "D5", 1, 0.88]] },
        { bass: "G2", str: ["G3", "B3", "F4"], lh: arp3(["G2", "D3", "B3"]), rh: [[0, ["F5", "G4"], 1.5, 0.95], [1.5, "D5", 0.5, 0.85], [2, "B4", 1, 0.84]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "E4"]), cel: [[0, "C6"]], rh: [[0, ["C5", "E4"], 3, 0.92]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), cel: [[0, "E6"]], rh: [[0, ["E5", "G4"], 3, 0.88]] },
        { bass: "G2", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["C5", "E4"], 1, 0.84], [1, "G4", 1, 0.78], [2, "E4", 1, 0.75]] },
        { bass: "G2", str: ["G3", "B3", "D4"], lh: arp3(["G2", "D3", "G3"]), rh: [[0, ["G4", "B3"], 1.5, 0.82], [1.5, "F4", 0.5, 0.74], [2, "D4", 1, 0.74]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), cel: [[0.5, "G5"], [1, "C6"], [1.5, "E6"]], rh: [[0, ["C4", "E4", "G4"], 3, 0.78]] },
        { lh: [[0, "C3", 2.5]], rh: [] }
      ]
    },
    { // 2. We Wish You a Merry Christmas (3/4, G mayor, hangat & mengalir)
      beat: 0.54,
      len: 3,
      bells: [0],
      bars: [
        { lh: [], rh: [[2, "D4", 1, 0.8]] },
        { bass: "G2", str: ["G3", "B3", "D4"], lh: arp3(["G2", "D3", "G3"]), cel: [[0, "G5"]], rh: [[0, ["G4", "B3"], 1, 0.9], [1, "G4", 0.5, 0.82], [1.5, "A4", 0.5, 0.84], [2, "G4", 0.5, 0.82], [2.5, "F#4", 0.5, 0.8]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp3(["C3", "G3", "C4"]), rh: [[0, ["E4", "C4"], 1, 0.88], [1, "E4", 1, 0.82], [2, "E4", 1, 0.84]] },
        { bass: "A2", str: ["A3", "C4", "E4"], lh: arp3(["A2", "E3", "A3"]), cel: [[0, "A5"]], rh: [[0, ["A4", "C4"], 1, 0.92], [1, "A4", 0.5, 0.84], [1.5, "B4", 0.5, 0.86], [2, "A4", 0.5, 0.84], [2.5, "G4", 0.5, 0.8]] },
        { bass: "D3", str: ["A3", "D4", "F#4"], lh: arp3(["D3", "A3", "D4"]), rh: [[0, ["F#4", "D4"], 1, 0.88], [1, "D4", 1, 0.82], [2, "D4", 1, 0.82]] },
        { bass: "B2", str: ["G3", "B3", "D4"], lh: arp3(["B2", "D3", "G3"]), cel: [[0, "B5"]], rh: [[0, ["B4", "D4"], 1, 0.94], [1, "B4", 0.5, 0.86], [1.5, "C5", 0.5, 0.9], [2, "B4", 0.5, 0.86], [2.5, "A4", 0.5, 0.82]] },
        { bass: "E2", str: ["G3", "B3", "E4"], lh: arp3(["E3", "B3", "E4"]), rh: [[0, ["G4", "E4"], 1, 0.9], [1, "E4", 1, 0.82], [2, "D4", 0.5, 0.78], [2.5, "D4", 0.5, 0.78]] },
        { bass: "C3", str: ["A3", "C4", "D4"], lh: [[0, "C3", 1], [1, "A2", 1], [2, "D3", 1.5]], rh: [[0, ["E4", "C4"], 1, 0.86], [1, ["A4", "C4"], 1, 0.9], [2, ["F#4", "D4"], 1, 0.88]] },
        { bass: "G2", str: ["G3", "B3", "D4"], lh: arp3(["G2", "D3", "G3"]), cel: [[0, "G5"], [0.5, "B5"], [1, "D6"]], rh: [[0, ["G4", "B3", "D4"], 3, 0.86]] },
        { lh: [[0, "G2", 2.5]], rh: [] }
      ]
    },
    { // 3. Jingle Bells (4/4, C mayor, ansambel ceria + Sleigh Bells lembut)
      beat: 0.48,
      len: 4,
      bells: [0, 1, 2, 3],
      bars: [
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "E4"]), cel: [[0, "E5"], [2, "G5"]], rh: [[0, ["E4", "C4"], 1, 0.88], [1, "E4", 1, 0.84], [2, ["E4", "C4"], 2, 0.9]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "E4"]), rh: [[0, ["E4", "C4"], 1, 0.88], [1, "E4", 1, 0.84], [2, ["E4", "C4"], 2, 0.9]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "E4"]), cel: [[1, "G5"]], rh: [[0, ["E4", "C4"], 1, 0.88], [1, "G4", 1, 0.92], [2, ["C4", "G3"], 1.5, 0.84], [3.5, "D4", 0.5, 0.8]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "G3"]), cel: [[0, "E5"], [2, "C6"]], rh: [[0, ["E4", "C4"], 4, 0.9]] },
        { bass: "F2", str: ["A3", "C4", "F4"], lh: arp4(["F3", "C4", "F4", "C4"]), rh: [[0, ["F4", "A3"], 1, 0.9], [1, "F4", 1, 0.86], [2, "F4", 1.5, 0.88], [3.5, "F4", 0.5, 0.82]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "G3"]), rh: [[0, ["F4", "A3"], 1, 0.86], [1, ["E4", "C4"], 1, 0.88], [2, "E4", 1, 0.84], [3, "E4", 0.5, 0.8], [3.5, "E4", 0.5, 0.8]] },
        { bass: "D3", str: ["A3", "D4"],       lh: arp4(["D3", "A3", "D4", "A3"]), rh: [[0, ["E4", "A3"], 1, 0.86], [1, "D4", 1, 0.84], [2, "D4", 1, 0.82], [3, "E4", 1, 0.86]] },
        { bass: "G2", str: ["G3", "B3", "D4"], lh: arp4(["G2", "D3", "G3", "B3"]), cel: [[2, "G5"]], rh: [[0, ["D4", "B3"], 2, 0.86], [2, ["G4", "B3"], 2, 0.92]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "E4"]), cel: [[0, "E5"], [2, "G5"]], rh: [[0, ["E4", "C4"], 1, 0.88], [1, "E4", 1, 0.84], [2, ["E4", "C4"], 2, 0.9]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "E4"]), rh: [[0, ["E4", "C4"], 1, 0.88], [1, "E4", 1, 0.84], [2, ["E4", "C4"], 2, 0.9]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "E4"]), cel: [[1, "G5"]], rh: [[0, ["E4", "C4"], 1, 0.88], [1, "G4", 1, 0.92], [2, ["C4", "G3"], 1.5, 0.84], [3.5, "D4", 0.5, 0.8]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "G3"]), cel: [[0, "E5"], [2, "C6"]], rh: [[0, ["E4", "C4"], 4, 0.9]] },
        { bass: "F2", str: ["A3", "C4", "F4"], lh: arp4(["F3", "C4", "F4", "C4"]), rh: [[0, ["F4", "A3"], 1, 0.9], [1, "F4", 1, 0.86], [2, "F4", 1.5, 0.88], [3.5, "F4", 0.5, 0.82]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "G3"]), rh: [[0, ["F4", "A3"], 1, 0.86], [1, ["E4", "C4"], 1, 0.88], [2, "E4", 1, 0.84], [3, "E4", 0.5, 0.8], [3.5, "E4", 0.5, 0.8]] },
        { bass: "G2", str: ["G3", "B3", "F4"], lh: arp4(["G2", "D3", "G3", "B3"]), rh: [[0, ["G4", "B3"], 1, 0.92], [1, "G4", 1, 0.88], [2, "F4", 1, 0.86], [3, "D4", 1, 0.84]] },
        { bass: "C3", str: ["G3", "C4", "E4"], lh: arp4(["C3", "G3", "C4", "E4"]), cel: [[0, "C5"], [0.5, "E5"], [1, "G5"], [1.5, "C6"]], rh: [[0, ["C4", "E4", "G4"], 4, 0.88]] },
        { lh: [[0, "C3", 2.5]], rh: [] }
      ]
    }
  ];

  let audioEl = null, ctx = null, dryBus = null, wetBus = null, noiseBuf = null, timer = null;
  let songIdx = 0, barIdx = 0, nextBarTime = 0, playing = false;

  /* Membuat reverb ruang konser stereo yang hangat (2.4 detik) */
  function createReverb(ac) {
    const rate = ac.sampleRate;
    const len = Math.floor(rate * 2.4);
    const buf = ac.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.7);
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    const conv = ac.createConvolver();
    conv.buffer = buf;
    return conv;
  }

  /* Buffer noise pendek untuk Sleigh Bells (lonceng Sinterklas) */
  function createNoiseBuffer(ac) {
    const len = Math.floor(ac.sampleRate * 0.25);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  /* 1. GRAND / FELT PIANO */
  function playPiano(name, when, dur, vel, isLeft) {
    const freq = NOTE[name];
    if (!freq) return;
    const sustain = Math.min(3.4, Math.max(0.95, dur * 1.45));
    const peak = (isLeft ? 0.105 : 0.175) * (vel || 0.85);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(peak, when + 0.012);
    amp.gain.exponentialRampToValueAtTime(peak * 0.42, when + 0.24);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + sustain);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.7;
    lp.frequency.setValueAtTime(Math.min(4200, freq * (isLeft ? 4.0 : 6.2)), when);
    lp.frequency.exponentialRampToValueAtTime(Math.min(1150, Math.max(460, freq * 2.1)), when + 0.32);

    lp.connect(amp);
    amp.connect(dryBus);
    amp.connect(wetBus);

    [
      { type: "triangle", mult: 1, detune: -0.9, gain: 0.65 },
      { type: "sine",     mult: 1, detune:  0.9, gain: 0.55 },
      { type: "sine",     mult: 2, detune:  1.4, gain: 0.22 },
      { type: "sine",     mult: 3, detune: -1.1, gain: 0.06 }
    ].forEach(function (v) {
      const osc = ctx.createOscillator();
      const vg = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(freq * v.mult, when);
      osc.detune.setValueAtTime(v.detune, when);
      vg.gain.value = v.gain;
      osc.connect(vg).connect(lp);
      osc.start(when);
      osc.stop(when + sustain + 0.05);
    });
  }

  /* 2. WARM STRINGS ENSEMBLE (Biola + Cello pad mengalun lembut) */
  function playStrings(chord, when, dur) {
    if (!chord || !chord.length) return;
    const attack = Math.min(0.85, dur * 0.42);
    const release = 0.75;
    const total = dur + release;
    const perNote = 0.052 / Math.sqrt(chord.length);

    chord.forEach(function (name, idx) {
      const freq = NOTE[name];
      if (!freq) return;

      const amp = ctx.createGain();
      amp.gain.setValueAtTime(0.0001, when);
      amp.gain.linearRampToValueAtTime(perNote, when + attack);
      amp.gain.setValueAtTime(perNote * 0.92, when + dur);
      amp.gain.exponentialRampToValueAtTime(0.0001, when + total);

      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(980, when);
      lp.frequency.linearRampToValueAtTime(1250, when + attack);
      lp.frequency.linearRampToValueAtTime(860, when + total);

      lp.connect(amp);
      amp.connect(wetBus); // lebih banyak reverb agar terasa orkestra hangat
      const drySend = ctx.createGain();
      drySend.gain.value = 0.45;
      amp.connect(drySend).connect(dryBus);

      // Vibrato halus pada suara biola teratas
      let lfo = null;
      if (idx === chord.length - 1) {
        lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 4.6;
        lfoGain.gain.value = 4.2; // +-4.2 cent
        lfo.connect(lfoGain);
        lfo.start(when);
        lfo.stop(when + total + 0.05);
        lfo._out = lfoGain;
      }

      [-5.5, 5.5].forEach(function (det) {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, when);
        osc.detune.setValueAtTime(det, when);
        if (lfo) lfo._out.connect(osc.detune);
        osc.connect(lp);
        osc.start(when);
        osc.stop(when + total + 0.05);
      });
    });
  }

  /* 3. CELLO / KONTRABAS HANGAT (pondasi rendah yang bulat) */
  function playBass(name, when, dur) {
    const freq = NOTE[name];
    if (!freq) return;
    const total = dur + 0.35;

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(0.145, when + 0.14);
    amp.gain.exponentialRampToValueAtTime(0.075, when + dur);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + total);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 340;

    lp.connect(amp);
    amp.connect(dryBus); // bass tetap jernih di dry bus

    [
      { type: "sine",     gain: 0.78 },
      { type: "triangle", gain: 0.35 }
    ].forEach(function (v) {
      const osc = ctx.createOscillator();
      const vg = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(freq, when);
      vg.gain.value = v.gain;
      osc.connect(vg).connect(lp);
      osc.start(when);
      osc.stop(when + total + 0.05);
    });
  }

  /* 4. CELESTA / KILAU KRISTAL NATAL (aksen halus di oktaf tinggi) */
  function playCelesta(name, when) {
    const freq = NOTE[name];
    if (!freq) return;
    const dur = 1.6;

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(0.055, when + 0.007);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + dur);

    amp.connect(wetBus);
    const d = ctx.createGain();
    d.gain.value = 0.55;
    amp.connect(d).connect(dryBus);

    [[1, 1], [2, 0.18], [4, 0.06]].forEach(function (p) {
      const osc = ctx.createOscillator();
      const vg = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p[0], when);
      vg.gain.value = p[1];
      osc.connect(vg).connect(amp);
      osc.start(when);
      osc.stop(when + dur + 0.05);
    });
  }

  /* 5. SLEIGH BELLS (Lonceng Sinterklas sangat halus, hanya di lagu ceria) */
  function playSleighBell(when, strong) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 7200;
    bp.Q.value = 3.2;

    const amp = ctx.createGain();
    const peak = strong ? 0.036 : 0.022;
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(peak, when + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + 0.14);

    src.connect(bp).connect(amp);
    amp.connect(dryBus);
    amp.connect(wetBus);
    src.start(when);
    src.stop(when + 0.16);

    // 2 ping logam mungil khas lonceng kecil
    [3920, 5260].forEach(function (hz) {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = "sine";
      o.frequency.value = hz;
      og.gain.setValueAtTime(0.0001, when);
      og.gain.linearRampToValueAtTime(peak * 0.25, when + 0.008);
      og.gain.exponentialRampToValueAtTime(0.0001, when + 0.11);
      o.connect(og).connect(wetBus);
      o.start(when);
      o.stop(when + 0.13);
    });
  }

  function scheduleBar(song, bar, t0) {
    const b = song.beat;
    const barDur = song.len * b;

    if (bar.str) playStrings(bar.str, t0, barDur);
    if (bar.bass) playBass(bar.bass, t0, barDur);
    if (bar.cel) {
      bar.cel.forEach(function (c) {
        playCelesta(c[1], t0 + c[0] * b);
      });
    }
    if (song.bells && bar.bass) {
      song.bells.forEach(function (beatPos, k) {
        playSleighBell(t0 + beatPos * b, k === 0);
      });
    }

    bar.lh.forEach(function (item) {
      playPiano(item[1], t0 + item[0] * b, item[2] * b, 0.78, true);
    });
    bar.rh.forEach(function (item) {
      const when = t0 + item[0] * b;
      const dur = item[2] * b;
      const vel = item[3] || 0.85;
      if (Array.isArray(item[1])) {
        item[1].forEach(function (n, k) {
          playPiano(n, when + k * 0.012, dur, k === 0 ? vel : vel * 0.76, false);
        });
      } else {
        playPiano(item[1], when, dur, vel, false);
      }
    });
  }

  function scheduler() {
    if (!playing) return;
    while (nextBarTime < ctx.currentTime + 1.6) {
      const s = SONGS[songIdx];
      scheduleBar(s, s.bars[barIdx], nextBarTime);
      nextBarTime += s.len * s.beat;
      barIdx++;
      if (barIdx >= s.bars.length) {
        barIdx = 0;
        songIdx = (songIdx + 1) % SONGS.length;
      }
    }
  }

  function initSynth() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    noiseBuf = createNoiseBuffer(ctx);

    dryBus = ctx.createGain();
    dryBus.gain.value = 0.76;

    wetBus = ctx.createGain();
    wetBus.gain.value = 0.34;

    const wetFilter = ctx.createBiquadFilter();
    wetFilter.type = "lowpass";
    wetFilter.frequency.value = 2300;

    const reverb = createReverb(ctx);

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3;

    const master = ctx.createGain();
    master.gain.value = 0.9;

    dryBus.connect(comp);
    wetBus.connect(reverb).connect(wetFilter).connect(comp);
    comp.connect(master).connect(ctx.destination);
    return true;
  }

  function start() {
    if (playing) return true;
    if (CONFIG.musicFile) {
      if (!audioEl) {
        audioEl = new Audio(CONFIG.musicFile);
        audioEl.loop = true;
        audioEl.volume = 0.6;
      }
      audioEl.play().catch(function () {});
    } else {
      if (!ctx && !initSynth()) return false;
      ctx.resume();
      nextBarTime = ctx.currentTime + 0.08;
      playing = true;
      scheduler();
      timer = setInterval(scheduler, 250);
      return true;
    }
    playing = true;
    return true;
  }

  function stop() {
    if (!playing) return;
    playing = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (audioEl) audioEl.pause();
    else if (ctx) ctx.suspend();
  }

  return {
    start: start,
    stop: stop,
    toggle: function () { return playing ? (stop(), false) : start(); },
    isPlaying: function () { return playing; }
  };
})();
