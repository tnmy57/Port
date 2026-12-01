import { useCallback, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark" | "auto";
export type ResolvedTheme = "light" | "dark";

const THEME_STORAGE_KEY = "theme";
const THEME_EVENT = "portfolio-theme-change";

function getSystemTheme(): ResolvedTheme {
	if (typeof window === "undefined") return "light";
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

export function getStoredTheme(): ThemeMode {
	if (typeof window === "undefined") return "auto";
	const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
	if (stored === "light" || stored === "dark" || stored === "auto") {
		return stored;
	}
	return "auto";
}

export function resolveTheme(mode: ThemeMode): ResolvedTheme {
	return mode === "auto" ? getSystemTheme() : mode;
}

export function applyTheme(mode: ThemeMode): ResolvedTheme {
	const resolved = resolveTheme(mode);
	if (typeof document !== "undefined") {
		const root = document.documentElement;
		root.classList.remove("light", "dark");
		root.classList.add(resolved);
		if (mode === "auto") {
			root.removeAttribute("data-theme");
		} else {
			root.setAttribute("data-theme", mode);
		}
		root.style.colorScheme = resolved;
	}
	return resolved;
}

export function useTheme() {
	const [theme, setThemeState] = useState<ThemeMode>("auto");
	const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		const initial = getStoredTheme();
		setThemeState(initial);
		setResolvedTheme(applyTheme(initial));
		setMounted(true);

		const onThemeEvent = () => {
			const next = getStoredTheme();
			setThemeState(next);
			setResolvedTheme(applyTheme(next));
		};

		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onMediaChange = () => {
			if (getStoredTheme() === "auto") {
				setResolvedTheme(applyTheme("auto"));
			}
		};

		window.addEventListener(THEME_EVENT, onThemeEvent);
		window.addEventListener("storage", onThemeEvent);
		media.addEventListener("change", onMediaChange);

		return () => {
			window.removeEventListener(THEME_EVENT, onThemeEvent);
			window.removeEventListener("storage", onThemeEvent);
			media.removeEventListener("change", onMediaChange);
		};
	}, []);

	const setTheme = useCallback((next: ThemeMode) => {
		setThemeState(next);
		const resolved = applyTheme(next);
		setResolvedTheme(resolved);
		if (typeof window !== "undefined") {
			window.localStorage.setItem(THEME_STORAGE_KEY, next);
			window.dispatchEvent(new Event(THEME_EVENT));
		}
	}, []);

	const toggleTheme = useCallback(() => {
		const currentResolved = resolveTheme(getStoredTheme());
		const next: ThemeMode = currentResolved === "dark" ? "light" : "dark";
		setTheme(next);
	}, [setTheme]);

	return { theme, resolvedTheme, mounted, setTheme, toggleTheme };
}
