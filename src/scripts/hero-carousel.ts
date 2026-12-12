const DEFAULT_INTERVAL_MS = 5000;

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

	const show = (index: number) => {
		current = (index + slides.length) % slides.length;

		slides.forEach((slide, slideIndex) => {
			const isActive = slideIndex === current;
			slide.classList.toggle('opacity-100', isActive);
			slide.classList.toggle('opacity-0', !isActive);
			slide.setAttribute('aria-hidden', String(!isActive));
		});
	};

	const restart = () => {
		window.clearInterval(timer);
		timer = window.setInterval(() => show(current + 1), intervalMs);
	};

	prev?.addEventListener('click', () => {
		show(current - 1);
		restart();
	});

	next?.addEventListener('click', () => {
		show(current + 1);
		restart();
	});

	document.addEventListener('visibilitychange', () => {
		if (document.hidden) {
			window.clearInterval(timer);
			return;
		}

		restart();
	});

	show(0);
	restart();
}

document.querySelectorAll<HTMLElement>('[data-hero-carousel]').forEach(setupHeroCarousel);
