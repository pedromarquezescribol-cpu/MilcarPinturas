function setupColorCatalog(root: HTMLElement) {
	const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-color-group-panel]'));
	const prev = root.querySelector<HTMLButtonElement>('[data-color-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-color-next]');

	if (panels.length < 2) return;

	let current = 0;

	const show = (index: number, syncHash = true) => {
		current = (index + panels.length) % panels.length;
		const activeId = panels[current]?.dataset.colorGroupPanel;

		panels.forEach((panel, panelIndex) => {
			const isActive = panelIndex === current;
			panel.hidden = !isActive;
			panel.classList.remove('is-group-active');

			if (isActive) {
				void panel.offsetWidth;
				window.requestAnimationFrame(() => {
					panel.classList.add('is-group-active');
				});
			}
		});

		if (syncHash && activeId) {
			window.history.replaceState(null, '', `#${activeId}`);
		}
	};

	prev?.addEventListener('click', () => show(current - 1));
	next?.addEventListener('click', () => show(current + 1));

	const initialHash = window.location.hash.replace('#', '');
	const hashIndex = panels.findIndex((panel) => panel.dataset.colorGroupPanel === initialHash);
	show(hashIndex >= 0 ? hashIndex : 0, false);
}

document.querySelectorAll<HTMLElement>('[data-color-catalog]').forEach(setupColorCatalog);
