/**
 * Carrusel horizontal de tarjetas para "Aprende con Pinterex" en `/productos`.
 *
 * Muestra 1, 2 o 3 tarjetas según el ancho de pantalla. Si hay más tarjetas que
 * columnas visibles se desliza horizontalmente; si todas caben a la vez, las
 * flechas rotan el orden visual para conservar la interacción.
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
	let current = 0;

	const getVisibleCount = () => {
		if (mqDesktop.matches) return 3;
		if (mqTablet.matches) return 2;
		return 1;
	};

	const getStepCount = (visibleCount: number) =>
		items.length <= visibleCount ? items.length : items.length - visibleCount + 1;

	const render = () => {
		const visibleCount = getVisibleCount();
		const steps = getStepCount(visibleCount);
		current = ((current % steps) + steps) % steps;

		if (items.length <= visibleCount) {
			track.style.transform = '';
			items.forEach((item, index) => {
				item.style.order = String((index - current + items.length) % items.length);
			});
			return;
		}

		items.forEach((item) => {
			item.style.order = '';
		});

		track.style.transform = `translateX(-${current * (100 / visibleCount)}%)`;
	};

	const move = (delta: number) => {
		const steps = getStepCount(getVisibleCount());
		current = (current + delta + steps) % steps;
		render();
	};

	prev?.addEventListener('click', () => move(-1));
	next?.addEventListener('click', () => move(1));
	mqTablet.addEventListener('change', render);
	mqDesktop.addEventListener('change', render);

	render();
}

document
	.querySelectorAll<HTMLElement>('[data-learn-grid-carousel]')
	.forEach(setupLearnGridCarousel);
