/** Precarga y decodifica en segundo plano las imágenes de los grupos ocultos. */
function preloadPanelImages(panels: HTMLElement[]) {
	const warmUp = () => {
		panels.forEach((panel) => {
			if (!panel.hidden) return;
			panel.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
				if (img.loading === 'lazy') {
					img.loading = 'eager';
				}
				const src = img.currentSrc || img.src;
				if (src && !img.complete) {
					const preloader = new Image();
					preloader.src = src;
					preloader.decode?.().catch(() => {});
				} else if (img.complete) {
					img.decode?.().catch(() => {});
				}
			});
		});
	};

	if (document.readyState === 'complete') {
		window.setTimeout(warmUp, 120);
	} else {
		window.addEventListener('load', () => window.setTimeout(warmUp, 120), { once: true });
	}
}

function waitForPanelHero(panel: HTMLElement, callback: () => void) {
	const heroImg = panel.querySelector<HTMLImageElement>('.color-hero-media img');
	if (!heroImg) {
		callback();
		return;
	}

	if (heroImg.loading === 'lazy') {
		heroImg.loading = 'eager';
	}

	if (heroImg.complete && heroImg.naturalWidth > 0) {
		heroImg
			.decode?.()
			.catch(() => {})
			.finally(callback);
		return;
	}

	let done = false;
	const finish = () => {
		if (done) return;
		done = true;
		callback();
	};

	heroImg.addEventListener('load', finish, { once: true });
	heroImg.addEventListener('error', finish, { once: true });
	window.setTimeout(finish, 250);
}

/** Asigna un retraso escalonado suave a las manchas o tarjetas del grupo. */
function initStaggerDelays(panels: HTMLElement[]) {
	panels.forEach((panel) => {
		const items = panel.querySelectorAll<HTMLElement>('.color-grid-wrap > *');
		items.forEach((item, idx) => {
			const delay = 380 + Math.min(idx, 18) * 55;
			item.style.setProperty('--pop-delay', `${delay}ms`);
		});
	});
}

function setupColorCatalog(root: HTMLElement) {
	const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-color-group-panel]'));
	const prev = root.querySelector<HTMLButtonElement>('[data-color-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-color-next]');

	if (panels.length < 2) return;

	initStaggerDelays(panels);

	let current = 0;

	const show = (index: number, syncHash = true, direction: 'next' | 'prev' | 'none' = 'none') => {
		current = (index + panels.length) % panels.length;
		const activePanel = panels[current];
		const activeId = activePanel?.dataset.colorGroupPanel;

		panels.forEach((panel, panelIndex) => {
			const isActive = panelIndex === current;
			panel.hidden = !isActive;
			panel.classList.remove('is-group-active');
			if (isActive) {
				panel.dataset.enterDir = direction;
			}
		});

		if (activePanel) {
			void activePanel.offsetWidth;
			waitForPanelHero(activePanel, () => {
				if (panels[current] !== activePanel) return;
				window.requestAnimationFrame(() => {
					activePanel.classList.add('is-group-active');
				});
			});
		}

		if (syncHash && activeId) {
			window.history.replaceState(null, '', `#${activeId}`);
		}
	};

	prev?.addEventListener('click', () => show(current - 1, true, 'prev'));
	next?.addEventListener('click', () => show(current + 1, true, 'next'));

	const initialHash = window.location.hash.replace('#', '');
	const hashIndex = panels.findIndex((panel) => panel.dataset.colorGroupPanel === initialHash);
	show(hashIndex >= 0 ? hashIndex : 0, false);
	if (hashIndex >= 0) {
		window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
	}
	preloadPanelImages(panels);
}

document.querySelectorAll<HTMLElement>('[data-color-catalog]').forEach(setupColorCatalog);
