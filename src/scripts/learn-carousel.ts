/**
 * Carrusel infinito de videos de "Aprende con Pinterex" en `/`.
 *
 * Clona el primer y último slide en ambos carriles (`mediaTrack` y `bodyTrack`)
 * para avanzar siempre en la dirección elegida sin rebobinar al dar la vuelta.
 */
function setupLearnCarousel(root: HTMLElement) {
	const mediaTrack = root.querySelector<HTMLElement>('[data-learn-media-track]');
	const bodyTrack = root.querySelector<HTMLElement>('[data-learn-body-track]');
	const realMedia = Array.from(root.querySelectorAll<HTMLElement>('[data-learn-media]'));
	const realBodies = Array.from(root.querySelectorAll<HTMLElement>('[data-learn-body]'));
	const total = Math.max(realMedia.length, realBodies.length);

	if (!mediaTrack || !bodyTrack || total === 0) return;

	if (total === 1) {
		root.querySelectorAll<HTMLButtonElement>('[data-learn-prev], [data-learn-next]').forEach((button) => {
			button.hidden = true;
		});
		return;
	}

	const prev = root.querySelector<HTMLButtonElement>('[data-learn-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-learn-next]');

	// Clonar extremos para bucle infinito real en ambas direcciones.
	const cloneNode = (el: HTMLElement) => {
		const copy = el.cloneNode(true) as HTMLElement;
		copy.setAttribute('aria-hidden', 'true');
		copy.tabIndex = -1;
		return copy;
	};

	mediaTrack.prepend(cloneNode(realMedia[total - 1]));
	mediaTrack.append(cloneNode(realMedia[0]));
	bodyTrack.prepend(cloneNode(realBodies[total - 1]));
	bodyTrack.append(cloneNode(realBodies[0]));

	const SLIDE_TRANSITION = 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)';
	let pos = 1;
	let isSliding = false;
	let settleTimer: number | undefined;

	const setTrackTransform = (position: number, animate: boolean) => {
		const transition = animate ? SLIDE_TRANSITION : 'none';
		const offset = `translate3d(-${position * 100}%, 0, 0)`;

		mediaTrack.style.transition = transition;
		bodyTrack.style.transition = transition;
		mediaTrack.style.transform = offset;
		bodyTrack.style.transform = offset;
	};

	const syncAria = () => {
		const activeReal = ((pos - 1) % total + total) % total;

		realMedia.forEach((element, index) => {
			const isActive = index === activeReal;
			element.setAttribute('aria-hidden', String(!isActive));
			element.tabIndex = isActive ? 0 : -1;
		});

		realBodies.forEach((element, index) => {
			element.setAttribute('aria-hidden', String(index !== activeReal));
		});
	};

	const settleLoop = () => {
		window.clearTimeout(settleTimer);
		if (pos === 0) {
			pos = total;
			setTrackTransform(pos, false);
			void mediaTrack.offsetWidth;
		} else if (pos === total + 1) {
			pos = 1;
			setTrackTransform(pos, false);
			void mediaTrack.offsetWidth;
		}
		isSliding = false;
		syncAria();
	};

	const move = (delta: number) => {
		if (isSliding) return;
		isSliding = true;
		pos += delta;
		setTrackTransform(pos, true);
		settleTimer = window.setTimeout(settleLoop, 520);
	};

	mediaTrack.addEventListener('transitionend', (event) => {
		if (event.target === mediaTrack && event.propertyName === 'transform') {
			settleLoop();
		}
	});

	prev?.addEventListener('click', () => move(-1));
	next?.addEventListener('click', () => move(1));

	root.addEventListener('keydown', (event) => {
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			move(-1);
		}

		if (event.key === 'ArrowRight') {
			event.preventDefault();
			move(1);
		}
	});

	setTrackTransform(pos, false);
	syncAria();
}

document.querySelectorAll<HTMLElement>('[data-learn-carousel]').forEach(setupLearnCarousel);
