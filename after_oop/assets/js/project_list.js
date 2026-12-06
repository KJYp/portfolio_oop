class ProjectList {
	#items = [];

	// 프로젝트 하나를 추가한다. 거부하면 Error보냄
	add(project) {
		if (!(project instanceof ProjectItem)) {
			throw new Error('ProjectItem 객체만 추가할 수 있다.');
		}

		const duplicated = this.#items.some(function (existing) {
			return existing.id === project.id;
		});
		if (duplicated) {
			throw new Error('이미 등록된 프로젝트다: ' + project.id);
		}

		this.#items.push(project);
		return project;
	}

	get size() {
		return this.#items.length;
	}

	// 등록한 순서 그대로의 전체 목록
	all() {
		return this.#items.slice();
	}

	// 조건에 맞는 프로젝트를 골라 조건이 정한 순서로 돌려준다.
	select(filter) {
		const matched = this.#items.filter(function (project) {
			return filter.matches(project);
		});
		return filter.sort(matched);
	}
}
