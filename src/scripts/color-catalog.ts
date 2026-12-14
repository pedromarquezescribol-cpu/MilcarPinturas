const ACTIVE_TAB_CLASSES = ['bg-brand-green', 'text-white', 'shadow-sm'];
const INACTIVE_TAB_CLASSES = ['bg-brand-soft', 'text-ink', 'hover:bg-brand-green/20'];

function setupColorCatalog(root: HTMLElement) {
	const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-color-group-panel]'));
	const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-color-group-tab]'));
	const prev = root.querySelector<HTMLButtonElement>('[data-color-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-color-next]');

	if (panels.length < 2) return;

	let current = 0;

	const show = (index: number, syncHash = true) => {
		current = (index + panels.length) % panels.length;
		const activeId = panels[current]?.dataset.colorGroupPanel;

		panels.forEach((panel, panelIndex) => {
			panel.hidden = panelIndex !== current;
		});

		tabs.forEach((tab) => {
			const isActive = tab.dataset.colorGroupTab === activeId;
			tab.setAttribute('aria-selected', String(isActive));
			ACTIVE_TAB_CLASSES.forEach((cls) => tab.classList.toggle(cls, isActive));
			INACTIVE_TAB_CLASSES.forEach((cls) => tab.classList.toggle(cls, !isActive));
		});

		if (syncHash && activeId) {
			window.history.replaceState(null, '', `#${activeId}`);
		}
	};

	prev?.addEventListener('click', () => show(current - 1));
	next?.addEventListener('click', () => show(current + 1));

	tabs.forEach((tab) => {
		tab.addEventListener('click', () => {
			const targetIndex = panels.findIndex(
				(panel) => panel.dataset.colorGroupPanel === tab.dataset.colorGroupTab,
			);
			if (targetIndex >= 0) show(targetIndex);
		});
	});

	const initialHash = window.location.hash.replace('#', '');
	const hashIndex = panels.findIndex((panel) => panel.dataset.colorGroupPanel === initialHash);
	show(hashIndex >= 0 ? hashIndex : 0, false);
}

document.querySelectorAll<HTMLElement>('[data-color-catalog]').forEach(setupColorCatalog);
