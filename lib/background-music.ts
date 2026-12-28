// Generative ambient instrumental built with the Web Audio API.

const BPM = 72;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const VOLUME = 0.32;

// Cmaj9 – Am9 – Fmaj9 – G6/9
const chords = [
	{ bass: 36, pad: [48, 55, 59, 64], arp: [60, 64, 67, 71, 74, 71, 67, 64] },
	{ bass: 33, pad: [45, 52, 55, 60], arp: [57, 60, 64, 67, 71, 67, 64, 60] },
	{ bass: 29, pad: [41, 48, 52, 57], arp: [57, 60, 64, 65, 69, 65, 64, 60] },
	{ bass: 31, pad: [43, 50, 55, 59], arp: [59, 62, 67, 69, 74, 69, 67, 62] },
];

// [beat offset, midi note, length in beats]
const melodies: [number, number, number][][] = [
	[[0, 76, 1.5], [1.5, 79, 0.5], [2, 74, 2]],
	[[0.5, 72, 1], [1.5, 76, 1], [2.5, 74, 1.5]],
	[[0, 72, 1.5], [1.5, 69, 0.5], [2, 72, 2]],
	[[0, 71, 1], [1, 74, 1], [2, 79, 2]],
	[[0, 79, 2], [2, 76, 1], [3, 74, 1]],
	[[0, 76, 1.5], [1.5, 72, 2.5]],
	[[0.5, 69, 1], [1.5, 72, 1], [2.5, 77, 1.5]],
	[[0, 74, 2], [2, 71, 2]],
];

const freq = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export class BackgroundMusic {
	readonly ctx: AudioContext;
	private master: GainNode;
	private bus: GainNode;
	private timer: ReturnType<typeof setInterval> | undefined;
	private nextBar = 0;
	private bar = 0;

	constructor() {
		const Ctor =
			window.AudioContext ||
			(window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
		this.ctx = new Ctor();

		this.master = this.ctx.createGain();
		this.master.gain.value = 0;
		const compressor = this.ctx.createDynamicsCompressor();
		compressor.threshold.value = -18;
		compressor.ratio.value = 3;
		this.master.connect(compressor).connect(this.ctx.destination);

		const tone = this.ctx.createBiquadFilter();
		tone.type = 'lowpass';
		tone.frequency.value = 3200;
		tone.connect(this.master);

		this.bus = this.ctx.createGain();
		this.bus.connect(tone);

		const reverb = this.ctx.createConvolver();
		reverb.buffer = this.impulse(3.2);
		const wet = this.ctx.createGain();
		wet.gain.value = 0.45;
		this.bus.connect(reverb).connect(wet).connect(tone);
	}

	private impulse(seconds: number) {
		const rate = this.ctx.sampleRate;
		const length = Math.floor(rate * seconds);
		const buffer = this.ctx.createBuffer(2, length, rate);
		for (let ch = 0; ch < 2; ch++) {
			const data = buffer.getChannelData(ch);
			for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
		}
		return buffer;
	}

	private voice(
		midi: number,
		start: number,
		duration: number,
		level: number,
		{ type = 'sine', attack = 0.01, detune = 0 }: { type?: OscillatorType; attack?: number; detune?: number } = {}
	) {
		const osc = this.ctx.createOscillator();
		osc.type = type;
		osc.frequency.value = freq(midi);
		osc.detune.value = detune;
		const gain = this.ctx.createGain();
		gain.gain.setValueAtTime(0.0001, start);
		gain.gain.linearRampToValueAtTime(level, start + attack);
		gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
		osc.connect(gain).connect(this.bus);
		osc.start(start);
		osc.stop(start + duration + 0.05);
	}

	private scheduleBar(start: number) {
		const index = this.bar % chords.length;
		const chord = chords[index];

		for (const note of chord.pad) {
			this.voice(note, start, BAR * 1.25, 0.035, { type: 'triangle', attack: 1.1, detune: -6 });
			this.voice(note, start, BAR * 1.25, 0.03, { attack: 1.3, detune: 6 });
		}
		this.voice(chord.bass, start, BAR, 0.16, { attack: 0.08 });
		this.voice(chord.bass + 12, start + BEAT * 2.5, BEAT * 1.5, 0.05, { attack: 0.05 });

		chord.arp.forEach((note, i) => {
			this.voice(note, start + (i * BEAT) / 2, BEAT * 1.6, i % 2 ? 0.022 : 0.032, { type: 'triangle' });
		});

		// Leave the first pass as a gentle intro, then bring in the melody.
		if (this.bar >= 2) {
			const phrase = melodies[(this.bar - 2) % melodies.length];
			for (const [offset, note, length] of phrase) {
				const at = start + offset * BEAT;
				this.voice(note, at, length * BEAT + 0.8, 0.07, { attack: 0.02 });
				this.voice(note + 12, at, length * BEAT * 0.6 + 0.3, 0.012, { attack: 0.01 });
			}
		}
		this.bar++;
	}

	private tick = () => {
		if (this.nextBar < this.ctx.currentTime) this.nextBar = this.ctx.currentTime + 0.1;
		while (this.nextBar < this.ctx.currentTime + 1.5) {
			this.scheduleBar(this.nextBar);
			this.nextBar += BAR;
		}
	};

	async play() {
		// resume() may never settle while the browser blocks autoplay.
		await Promise.race([this.ctx.resume().catch(() => undefined), new Promise((r) => setTimeout(r, 300))]);
		if (this.ctx.state !== 'running') return false;
		if (this.timer) return true;
		this.tick();
		this.timer = setInterval(this.tick, 500);
		const now = this.ctx.currentTime;
		this.master.gain.cancelScheduledValues(now);
		this.master.gain.setValueAtTime(this.master.gain.value, now);
		this.master.gain.linearRampToValueAtTime(VOLUME, now + 1.5);
		return true;
	}

	pause() {
		clearInterval(this.timer);
		this.timer = undefined;
		this.master.gain.cancelScheduledValues(this.ctx.currentTime);
		this.master.gain.setValueAtTime(0, this.ctx.currentTime);
		void this.ctx.suspend();
	}

	dispose() {
		clearInterval(this.timer);
		this.timer = undefined;
		void this.ctx.close();
	}
}
