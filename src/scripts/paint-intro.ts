const INTRO_STORAGE_KEY = 'pinterex-intro-seen';
/** Momento en que la cortina naranja ya despejó la portada (evita espera en blanco). */
const HERO_TRIGGER_MS = 2100;
const FALLBACK_CLEANUP_MS = 3200;

function initPaintIntro() {
	const overlay = document.querySelector<HTMLElement>('[data-paint-intro]');
	if (!overlay) return;

	let heroNotified = false;
	const notifyHero = () => {
		if (heroNotified) return;
		heroNotified = true;
		window.dispatchEvent(new CustomEvent('pinterex:intro-done'));
	};

	if (document.documentElement.dataset.skipIntro === 'true') {
		notifyHero();
		overlay.remove();
		return;
	}

	window.setTimeout(notifyHero, HERO_TRIGGER_MS);

	let finished = false;
	const markSeenAndRemove = () => {
		if (finished) return;
		finished = true;

		notifyHero();
		try {
			window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
		} catch {
			/* Ignorar si sessionStorage está restringido. */
		}
		overlay.remove();
	};

	overlay.addEventListener(
		'animationend',
		(event) => {
			if (event.target === overlay) markSeenAndRemove();
		},
		{ once: true },
	);

	window.setTimeout(markSeenAndRemove, FALLBACK_CLEANUP_MS);
}

initPaintIntro();
