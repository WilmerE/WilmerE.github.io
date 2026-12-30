// Al abrir el HTML como archivo local, los enlaces llevan directamente a YouTube.
if (location.protocol === 'https:' || location.protocol === 'http:') {
	const videos = document.querySelector('.video-grid');
	videos.addEventListener('click', event => {
		const link = event.target.closest('a');
		if (!link || link.previousElementSibling || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

		event.preventDefault();
		const id = new URL(link.href).searchParams.get('v');
		const player = document.createElement('iframe');
		player.title = 'Menú de Antojitos Nila’s · ' + link.innerText.trim();
		player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
		player.referrerPolicy = 'strict-origin-when-cross-origin';
		player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';

		// Retirar el reproductor anterior para que solo se oiga una pieza a la vez.
		videos.querySelector('iframe')?.remove();
		link.before(player);
		player.focus({ preventScroll: true });
	});
}
