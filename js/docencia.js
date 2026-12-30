const filters = document.querySelector('.lesson-filters');
const buttons = filters.querySelectorAll('button');
const list = document.querySelector('.lesson-list');
const materials = list.querySelectorAll('.lesson');
const count = document.getElementById('lesson-count');

for (const button of buttons) {
	button.addEventListener('click', () => {
		const topic = button.dataset.filter;
		for (const option of buttons) {
			option.setAttribute('aria-pressed', String(option === button));
		}

		let visible = 0;
		for (const material of materials) {
			material.hidden = topic !== 'todos' && material.dataset.topic !== topic;
			if (!material.hidden) visible++;
		}
		list.classList.toggle('short-list', visible <= 2);
		count.textContent = visible === 1 ? '1 material' : visible + ' materiales';
	});
}
filters.hidden = false;
