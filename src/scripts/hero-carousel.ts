const DEFAULT_INTERVAL_MS = 5000;
/** Duración total de las 4 fases del slide compuesto (~5 s) + pausa antes de avanzar. */
const COMPOSED_SLIDE_HOLD_MS = 8000;
const INTRO_FALLBACK_MS = 3300;

function setupHeroCarousel(root: HTMLElement) {
	const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-slide]'));
	const prev = root.querySelector<HTMLButtonElement>('[data-hero-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-hero-next]');

	if (slides.length < 2) {
		if (prev) prev.hidden = true;
		if (next) next.hidden = true;
		return;
	}

	const intervalMs = Number(root.dataset.heroInterval) || DEFAULT_INTERVAL_MS;

	let current = 0;
	let timer: number | undefined;
	let introFallbackTimer: number | undefined;

	const scheduleNext = () => {
		window.clearTimeout(timer);
		const isComposed = slides[current]?.hasAttribute('data-hero-composed');
		const delay = isComposed ? COMPOSED_SLIDE_HOLD_MS : intervalMs;
		timer = window.setTimeout(() => show(current + 1), delay);
	};

	const activateComposed = (slide: HTMLElement) => {
		window.requestAnimationFrame(() => {
			slide.classList.add('is-hero-animated');
		});
	};

	const syncComposedAnimation = (activeIndex: number, waitForIntro: boolean) => {
		window.clearTimeout(introFallbackTimer);

		slides.forEach((slide, slideIndex) => {
			if (!slide.hasAttribute('data-hero-composed')) return;

			if (slideIndex !== activeIndex) {
				slide.classList.remove('is-hero-animated');
				return;
			}

			const hasVisibleIntro =
				waitForIntro &&
				Boolean(document.querySelector('[data-paint-intro]')) &&
				document.documentElement.dataset.skipIntro !== 'true';

			if (!hasVisibleIntro) {
				activateComposed(slide);
				scheduleNext();
				return;
			}

			// Esperar a que termine la pantalla de pintura inicial antes de iniciar las 4 fases.
			let started = false;
			const startAfterIntro = () => {
				if (started) return;
				started = true;
				window.clearTimeout(introFallbackTimer);
				activateComposed(slide);
				scheduleNext();
			};

			window.addEventListener('pinterex:intro-done', startAfterIntro, { once: true });
			introFallbackTimer = window.setTimeout(startAfterIntro, INTRO_FALLBACK_MS);
		});
	};

	const show = (index: number, waitForIntro = false) => {
		current = (index + slides.length) % slides.length;

		slides.forEach((slide, slideIndex) => {
			const isActive = slideIndex === current;
			slide.classList.toggle('opacity-100', isActive);
			slide.classList.toggle('opacity-0', !isActive);
			slide.setAttribute('aria-hidden', String(!isActive));
		});

		const isComposed = slides[current]?.hasAttribute('data-hero-composed');
		if (isComposed) {
			syncComposedAnimation(current, waitForIntro);
		} else {
			syncComposedAnimation(current, false);
			scheduleNext();
		}
	};

	prev?.addEventListener('click', () => show(current - 1));
	next?.addEventListener('click', () => show(current + 1));

	document.addEventListener('visibilitychange', () => {
		if (document.hidden) {
			window.clearTimeout(timer);
			return;
		}
		scheduleNext();
	});

	show(0, true);
}

document.querySelectorAll<HTMLElement>('[data-hero-carousel]').forEach(setupHeroCarousel);
