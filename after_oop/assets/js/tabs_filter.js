class TabsFilter {
	static LABELS = { field: 'Field', stack: 'Stack' };

	#tabList;
	#panel;
	#filter;
	#onChange;
	#active = 'field';

	constructor(tabList, panel, filter, onChange) {
		this.#tabList = tabList;
		this.#panel = panel;
		this.#filter = filter;
		this.#onChange = onChange;

		ItemFilter.GROUPS.forEach((group) => {
			const tab = document.createElement('button');
			tab.type = 'button';
			tab.className = 'filter-tab';
			tab.textContent = TabsFilter.LABELS[group];
			tab.dataset.group = group;
			tab.setAttribute('role', 'tab');
			tab.addEventListener('click', () => this.show(group));
			this.#tabList.append(tab);
		});
	}

	get active() { return this.#active; }

	show(group) {
		if (!ItemFilter.GROUPS.includes(group)) {
			throw new Error('없는 탭이다: ' + group);
		}
		this.#active = group;
		this.render();
	}

	render() {
		const group = this.#active;

		this.#tabList.querySelectorAll('.filter-tab').forEach(function (tab) {
			const isActive = tab.dataset.group === group;
			tab.classList.toggle('is-active', isActive);
			tab.setAttribute('aria-selected', String(isActive));
		});

		this.#panel.replaceChildren();

		const nothingSelected = this.#filter.selected(group).length === 0;
		this.#panel.append(this.#createButton('Any', nothingSelected, () => {
			this.#filter.clear(group);
		}));

		this.#filter.options(group).forEach((value) => {
			const pressed = this.#filter.isSelected(group, value);
			this.#panel.append(this.#createButton(value, pressed, () => {
				this.#filter.toggle(group, value);
			}));
		});
	}

	#createButton(label, pressed, action) {
		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'filter-button';
		button.textContent = label;
		button.classList.toggle('is-active', pressed);
		button.setAttribute('aria-pressed', String(pressed));
		button.addEventListener('click', () => {
			action();
			this.#onChange();
		});
		return button;
	}
}
