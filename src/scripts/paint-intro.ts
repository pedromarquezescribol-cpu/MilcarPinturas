const INTRO_STORAGE_KEY = 'pinterex-intro-seen';
const FALLBACK_CLEANUP_MS = 3500;

function initPaintIntro() {
	const overlay = document.querySelector<HTMLElement>('[data-paint-intro]');
	if (!overlay) return;

	if (document.documentElement.dataset.skipIntro === 'true') {
		overlay.remove();
		return;
	}

	const markSeenAndRemove = () => {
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
