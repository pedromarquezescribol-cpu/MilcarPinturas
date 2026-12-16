/**
 * Carrusel horizontal infinito para "Aprende con Pinterex" en `/productos`.
 *
 * Muestra 1, 2 o 3 tarjetas según el ancho de pantalla y desliza siempre de
 * forma continua en el sentido de la flecha (sin desvanecer ni rebobinar).
 */
function setupLearnGridCarousel(root: HTMLElement) {
	const track = root.querySelector<HTMLElement>('[data-learn-grid-track]');
	const items = Array.from(root.querySelectorAll<HTMLElement>('[data-learn-grid-item]'));
	const prev = root.querySelector<HTMLButtonElement>('[data-learn-grid-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-learn-grid-next]');

	if (!track || items.length === 0) return;

	if (items.length === 1) {
		if (prev) prev.hidden = true;
		if (next) next.hidden = true;
		return;
	}

	const mqTablet = window.matchMedia('(min-width: 640px)');
	const mqDesktop = window.matchMedia('(min-width: 1024px)');
	const mqReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const SLIDE_TRANSITION = 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)';

	let isSliding = false;
	let settleTimer: number | undefined;

	const getVisibleCount = () => {
		if (mqDesktop.matches) return 3;
		if (mqTablet.matches) return 2;
		return 1;
	};

	const slideNext = () => {
		const first = track.firstElementChild as HTMLElement | null;
		if (!first) return;

		if (mqReducedMotion.matches) {
			track.appendChild(first);
			return;
		}

		isSliding = true;
		const stepPercent = 100 / getVisibleCount();
		const clone = first.cloneNode(true) as HTMLElement;
		clone.setAttribute('aria-hidden', 'true');
		track.appendChild(clone);

		track.style.transition = SLIDE_TRANSITION;
		track.style.transform = `translate3d(-${stepPercent}%, 0, 0)`;

		const finish = () => {
			if (!isSliding) return;
			window.clearTimeout(settleTimer);
			track.style.transition = 'none';
			track.appendChild(first);
			clone.remove();
			track.style.transform = 'translate3d(0, 0, 0)';
			void track.offsetWidth;
			track.style.transition = '';
			isSliding = false;
		};

		track.addEventListener(
			'transitionend',
			(event) => {
				if (event.target === track && event.propertyName === 'transform') finish();
			},
			{ once: true },
		);
		settleTimer = window.setTimeout(finish, 500);
	};

	const slidePrev = () => {
		const last = track.lastElementChild as HTMLElement | null;
		if (!last) return;

		if (mqReducedMotion.matches) {
			track.prepend(last);
			return;
		}

		isSliding = true;
		const stepPercent = 100 / getVisibleCount();
		const clone = last.cloneNode(true) as HTMLElement;
		clone.setAttribute('aria-hidden', 'true');

		track.style.transition = 'none';
		track.prepend(clone);
		track.style.transform = `translate3d(-${stepPercent}%, 0, 0)`;
		void track.offsetWidth;

		track.style.transition = SLIDE_TRANSITION;
		track.style.transform = 'translate3d(0, 0, 0)';

		const finish = () => {
			if (!isSliding) return;
			window.clearTimeout(settleTimer);
			track.style.transition = 'none';
			track.prepend(last);
			clone.remove();
			track.style.transform = 'translate3d(0, 0, 0)';
			void track.offsetWidth;
			track.style.transition = '';
			isSliding = false;
		};

		track.addEventListener(
			'transitionend',
			(event) => {
				if (event.target === track && event.propertyName === 'transform') finish();
			},
			{ once: true },
		);
		settleTimer = window.setTimeout(finish, 500);
	};

	prev?.addEventListener('click', () => {
		if (!isSliding) slidePrev();
	});

	next?.addEventListener('click', () => {
		if (!isSliding) slideNext();
	});
}

document
	.querySelectorAll<HTMLElement>('[data-learn-grid-carousel]')
	.forEach(setupLearnGridCarousel);
