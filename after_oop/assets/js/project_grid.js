class ProjectGrid {
	#container;
	#onOpen;

	// container: 카드를 넣을 요소, onOpen: 썸네일을 눌렀을 때 부를 함수(index)
	constructor(container, onOpen) {
		this.#container = container;
		this.#onOpen = onOpen;
	}

	render(projects) {
		this.#container.replaceChildren(); // 이전 카드를 모두 지운다

		if (projects.length === 0) {
			const note = document.createElement('p');
			note.className = 'empty-note';
			note.textContent = 'Nothing matches this filter.';
			this.#container.append(note);
			return;
		}

		projects.forEach((project, index) => {
			this.#container.append(this.#createCard(project, index));
		});
	}
	
	#createCard(project, index) {
		const card = document.createElement('article');
		card.className = 'work-item';

		// 썸네일
		const thumb = document.createElement('a');
		thumb.className = 'thumb';
		thumb.href = project.image();
		const img = document.createElement('img');
		img.src = project.thumb;
		img.alt = project.heading();
		thumb.append(img);
		thumb.addEventListener('click', (event) => {
			event.preventDefault();
			this.#onOpen(index);
		});

		const heading = document.createElement('h3');
		heading.textContent = project.heading();

		const period = document.createElement('p');
		period.className = 'period';
		period.textContent = project.periodText();

		const description = document.createElement('p');
		description.className = 'desc';
		description.textContent = project.description();

		const tags = document.createElement('ul');
		tags.className = 'tags';
		project.fields.forEach(function (value) {
			const entry = document.createElement('li');
			entry.className = 'is-field';
			entry.textContent = value;
			tags.append(entry);
		});
		project.stack.forEach(function (value) {
			const entry = document.createElement('li');
			entry.textContent = value;
			tags.append(entry);
		});

		card.append(thumb, heading, period, description, tags);

		const link = project.link();
		if (link !== null) {
			const anchor = document.createElement('a');
			anchor.className = 'item-link';
			anchor.href = link.url;
			anchor.target = '_blank';
			anchor.rel = 'noopener';
			anchor.textContent = link.label;
			card.append(anchor);
		}

		return card;
	}
}
