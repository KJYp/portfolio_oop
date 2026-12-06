
class ItemFilter {
	static GROUPS = ['field', 'stack'];
	static ORDERS = ['added', 'newest', 'oldest'];

	#allowed;
	#selected;
	#order = 'added';

	constructor(allowed) {
		this.#allowed = {
			field: allowed.field.slice(),
			stack: allowed.stack.slice()
		};
		this.#selected = { field: [], stack: [] };
	}

	// 묶음 이름이 맞는지 검사
	#requireGroup(group) {
		if (!ItemFilter.GROUPS.includes(group)) {
			throw new Error('알 수 없는 묶음이다: ' + group);
		}
	}

	get order() { return this.#order; }

	// 그 묶음에서 고를 수 있는 태그 전체
	options(group) {
		this.#requireGroup(group);
		return this.#allowed[group].slice();
	}

	// 그 묶음에서 지금 고른 태그들
	selected(group) {
		this.#requireGroup(group);
		const chosen = this.#selected[group];
		return this.#allowed[group].filter(function (value) {
			return chosen.includes(value);
		});
	}

	isSelected(group, value) {
		this.#requireGroup(group);
		return this.#selected[group].includes(value);
	}

	// 태그 하나를 켜거나 끈다
	toggle(group, value) {
		this.#requireGroup(group);
		if (!this.#allowed[group].includes(value)) {
			throw new Error(group + ' 에 허용되지 않은 값이다: ' + value);
		}

		const chosen = this.#selected[group];
		const position = chosen.indexOf(value);
		if (position === -1) {
			chosen.push(value);
		} else {
			chosen.splice(position, 1);
		}
	}

	// 한 묶음에서 고른 것을 모두 해제
	clear(group) {
		this.#requireGroup(group);
		this.#selected[group] = [];
	}

	setOrder(order) {
		if (!ItemFilter.ORDERS.includes(order)) {
			throw new Error('허용되지 않은 정렬 순서다: ' + order);
		}
		this.#order = order;
	}

	// 모든 조건을 처음 상태로 되돌린다
	reset() {
		this.#selected = { field: [], stack: [] };
		this.#order = 'added';
	}


	// 프로젝트 하나가 현재 조건에 맞는지
	matches(project) {
		const fields = this.#selected.field;
		const stack = this.#selected.stack;

		const fieldOk = fields.length === 0 || fields.some(function (value) {
			return project.hasField(value);
		});
		const stackOk = stack.length === 0 || stack.some(function (value) {
			return project.hasStack(value);
		});
		return fieldOk && stackOk;
	}
	
	sort(projects) {
		const copy = projects.slice();

		if (this.#order === 'added') {
			return copy; 
		}

		const direction = this.#order === 'newest' ? -1 : 1;
		return copy.sort(function (a, b) {
			return a.sortKey.localeCompare(b.sortKey) * direction;
		});
	}
}
