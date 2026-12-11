/**
 * Carrusel de videos de "Aprende con Pinterex".
 *
 * Cambia la miniatura y el texto a la vez. Sin dependencias, con soporte de
 * teclado (flechas izquierda/derecha) cuando el carrusel tiene el foco.
 */
function setupLearnCarousel(root: HTMLElement) {
	const media = Array.from(root.querySelectorAll<HTMLElement>('[data-learn-media]'));
	const bodies = Array.from(root.querySelectorAll<HTMLElement>('[data-learn-body]'));
	const total = Math.max(media.length, bodies.length);

	if (total === 0) return;

	if (total === 1) {
		root.querySelectorAll<HTMLButtonElement>('[data-learn-prev], [data-learn-next]').forEach((button) => {
			button.hidden = true;
		});
		return;
	}

	const prev = root.querySelector<HTMLButtonElement>('[data-learn-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-learn-next]');

	let current = 0;

	const show = (index: number) => {
		current = (index + total) % total;

		media.forEach((element, elementIndex) => {
			element.hidden = elementIndex !== current;
		});

		bodies.forEach((element, elementIndex) => {
			element.hidden = elementIndex !== current;
		});
	};

	prev?.addEventListener('click', () => show(current - 1));
	next?.addEventListener('click', () => show(current + 1));

	root.addEventListener('keydown', (event) => {
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			show(current - 1);
		}

		if (event.key === 'ArrowRight') {
			event.preventDefault();
			show(current + 1);
		}
	});

	show(0);
}

document.querySelectorAll<HTMLElement>('[data-learn-carousel]').forEach(setupLearnCarousel);
