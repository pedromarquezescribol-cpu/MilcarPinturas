/**
 * Controla el modal global `<dialog data-video-modal>` para reproducir videos
 * de YouTube dentro de la misma página y detener el audio al cerrarlo.
 */
function setupVideoModal() {
	const dialog = document.querySelector<HTMLDialogElement>('[data-video-modal]');
	if (!dialog) return;

	const titleEl = dialog.querySelector<HTMLElement>('[data-video-modal-title]');
	const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-video-modal-close]');
	const iframe = dialog.querySelector<HTMLIFrameElement>('[data-video-modal-frame]');
	const fallback = dialog.querySelector<HTMLElement>('[data-video-modal-fallback]');
	const thumbImg = dialog.querySelector<HTMLImageElement>('[data-video-modal-thumb]');

	const resetMedia = () => {
		if (iframe) {
			iframe.src = '';
			iframe.classList.add('hidden');
		}
		if (fallback) {
			fallback.classList.add('hidden');
			fallback.classList.remove('flex');
		}
	};

	const openVideo = (trigger: HTMLElement) => {
		const title = trigger.dataset.videoTitle || 'Video tutorial';
		const embedUrl = trigger.dataset.videoEmbed || '';
		const thumb = trigger.dataset.videoThumb || '';
		const alt = trigger.dataset.videoAlt || title;

		if (titleEl) titleEl.textContent = title;
		resetMedia();

		if (embedUrl && iframe) {
			iframe.src = embedUrl;
			iframe.title = title;
			iframe.classList.remove('hidden');
		} else if (fallback) {
			if (thumbImg) {
				thumbImg.src = thumb;
				thumbImg.alt = alt;
			}
			fallback.classList.remove('hidden');
			fallback.classList.add('flex');
		}

		dialog.showModal();
		closeBtn?.focus();
	};

	document.addEventListener('click', (event) => {
		const target = event.target;
		if (!(target instanceof Element)) return;

		const trigger = target.closest<HTMLElement>('[data-video-trigger]');
		if (!trigger) return;

		event.preventDefault();
		openVideo(trigger);
	});

	closeBtn?.addEventListener('click', () => dialog.close());

	// Cierra al hacer clic fuera del contenido (sobre el backdrop del <dialog>).
	dialog.addEventListener('click', (event) => {
		if (event.target === dialog) dialog.close();
	});

	dialog.addEventListener('close', resetMedia);
}

setupVideoModal();
