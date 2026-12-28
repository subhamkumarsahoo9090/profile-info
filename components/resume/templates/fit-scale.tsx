'use client';

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';

// html2canvas misplaces text sized in em, so every dimension is resolved to pixels.
export const ScaleContext = createContext(11);
const toPx = (base: number, value: number) => `${+(value * base).toFixed(2)}px`;

export function useEm() {
	const base = useContext(ScaleContext);
	return (value: number) => toPx(base, value);
}

// Scale the body text until every column fits on the single A4 sheet.
export function useFitScale(data: unknown) {
	const bodyRef = useRef<HTMLDivElement>(null);
	const [fontSize, setFontSize] = useState(11);
	const [fontsReady, setFontsReady] = useState(false);

	useEffect(() => {
		document.fonts?.ready.then(() => setFontsReady(true));
	}, []);

	useLayoutEffect(() => {
		const body = bodyRef.current;
		if (!body) return;
		const used = Math.max(
			...Array.from(body.children).map((col) => (col as HTMLElement).offsetHeight)
		);
		const available = body.clientHeight;
		if (!used) return;
		let next = fontSize;
		if (used > available) next = fontSize * (available / used) - 0.05;
		else if (used < available * 0.9) next = fontSize * ((available * 0.95) / used);
		next = Math.min(13, Math.max(7, Math.floor(next * 20) / 20));
		if (Math.abs(next - fontSize) >= 0.05) setFontSize(next);
	}, [data, fontSize, fontsReady]);

	return { bodyRef, fontSize, em: (value: number) => toPx(fontSize, value) };
}
