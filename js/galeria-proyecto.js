document.querySelectorAll('.project-gallery').forEach(gallery => {
	const track = gallery.querySelector('.gallery-track');
	const slides = [...track.querySelectorAll('figure')];
	const controls = document.createElement('div');
	controls.className = 'gallery-options';
	controls.setAttribute('role', 'group');
	controls.setAttribute('aria-label', 'Elegir captura');

	const buttons = slides.map((slide, index) => {
		const button = document.createElement('button');
		button.type = 'button';
		button.textContent = slide.dataset.view;
		button.addEventListener('click', () => {
			track.scrollTo({ left: index * track.clientWidth });
		});
		controls.append(button);
		return button;
	});

	gallery.prepend(controls);

	// Mantener la selección al deslizar con el dedo o el panel táctil.
	let current = -1;
	function updateSelection() {
		const selected = Math.round(track.scrollLeft / track.clientWidth);
		if (selected === current) return;
		current = selected;
		buttons.forEach((button, i) => {
			button.setAttribute('aria-pressed', String(i === current));
			slides[i].inert = i !== current;
		});
	}

	track.addEventListener('scroll', updateSelection);
	updateSelection();

	gallery.addEventListener('keydown', event => {
		if (event.target.matches('input')) return;
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
		event.preventDefault();
		const step = event.key === 'ArrowLeft' ? -1 : 1;
		const next = buttons[(current + step + buttons.length) % buttons.length];
		next.focus({ preventScroll: true });
		next.click();
	});
});
