'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { VolumeX } from 'lucide-react';

import type { BackgroundMusic as Engine } from '@/lib/background-music';

const STORAGE_KEY = 'background-music';
const GESTURES = ['pointerdown', 'pointerup', 'keydown', 'touchend', 'click'] as const;

function readPreference() {
	try {
		return localStorage.getItem(STORAGE_KEY) !== 'off';
	} catch {
		return true;
	}
}

function savePreference(on: boolean) {
	try {
		localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
	} catch {
		// Storage can be unavailable in private browsing.
	}
}

export function BackgroundMusic() {
	const engineRef = useRef<Engine | null>(null);
	const loadingRef = useRef<Promise<Engine | null> | null>(null);
	const enabledRef = useRef(true);
	const playingRef = useRef(false);
	const mountedRef = useRef(false);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const [playing, setPlaying] = useState(false);

	const start = useCallback(async () => {
		if (!enabledRef.current || document.hidden || playingRef.current) return;
		loadingRef.current ??= import('@/lib/background-music')
			.then(({ BackgroundMusic: Synth }) => {
				if (!mountedRef.current) return null;
				engineRef.current = new Synth();
				return engineRef.current;
			})
			.catch(() => null);
		const engine = engineRef.current ?? (await loadingRef.current);
		if (!engine || !mountedRef.current || !enabledRef.current || playingRef.current) return;
		const started = await engine.play();
		if (!mountedRef.current) return;
		if (!enabledRef.current || document.hidden) {
			engine.pause();
			return;
		}
		if (!started) return;
		playingRef.current = true;
		setPlaying(true);
	}, []);

	const stop = useCallback(() => {
		engineRef.current?.pause();
		playingRef.current = false;
		setPlaying(false);
	}, []);

	useEffect(() => {
		mountedRef.current = true;
		enabledRef.current = readPreference();

		const onGesture = (event: Event) => {
			if (buttonRef.current?.contains(event.target as Node)) return;
			void start();
		};
		const onVisibility = () => {
			if (document.hidden) stop();
			else void start();
		};

		// Load the synth after the page has settled so it doesn't slow the first render.
		const timer = setTimeout(() => void start(), 800);

		for (const type of GESTURES) window.addEventListener(type, onGesture, { capture: true, passive: true });
		document.addEventListener('visibilitychange', onVisibility);

		return () => {
			mountedRef.current = false;
			clearTimeout(timer);
			for (const type of GESTURES) window.removeEventListener(type, onGesture, { capture: true });
			document.removeEventListener('visibilitychange', onVisibility);
			engineRef.current?.dispose();
			engineRef.current = null;
			loadingRef.current = null;
			playingRef.current = false;
		};
	}, [start, stop]);

	const toggle = () => {
		const next = !playing;
		enabledRef.current = next;
		savePreference(next);
		if (next) void start();
		else stop();
	};

	return (
		<button
			ref={buttonRef}
			type="button"
			onClick={toggle}
			aria-pressed={playing}
			aria-label={playing ? 'Mute background music' : 'Play background music'}
			title={playing ? 'Mute music' : 'Play music'}
			className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-card/90 text-primary shadow-lg shadow-black/40 backdrop-blur transition-all hover:scale-105 hover:border-primary/50"
		>
			{playing ? (
				<span aria-hidden className="flex h-4 items-end gap-[3px]">
					{[0, 0.25, 0.1, 0.35].map((delay) => (
						<span
							key={delay}
							className="music-bar h-full w-[3px] rounded-full bg-gradient-to-t from-primary to-secondary"
							style={{ animationDelay: `${delay}s` }}
						/>
					))}
				</span>
			) : (
				<VolumeX className="h-5 w-5 text-muted-foreground" />
			)}
		</button>
	);
}
