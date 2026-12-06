class ProjectItem {
	static ONGOING_LABEL = 'Present';

	// # 으로 시작하는 필드는 클래스 밖에서 읽거나 바꿀 수 없다
	#title;
	#description;
	#fields;
	#stack;
	#start;
	#end; // null 이면 진행 중
	#thumb;
	#image;
	#repoUrl; // null 이면 저장소 없음

	constructor(data, allowed) {
		if (data === null || typeof data !== 'object') {
			throw new Error('프로젝트 정보가 객체가 아니다.');
		}

		this.#title = ProjectItem.requireText(data.title, 'title');
		this.#description = ProjectItem.requireText(data.description, 'description');
		this.#fields = ProjectItem.requireTags(data.fields, allowed.field, 'fields');
		this.#stack = ProjectItem.requireTags(data.stack, allowed.stack, 'stack');

		this.#start = ProjectItem.requireMonth(data.start, 'start');
		this.#end = ProjectItem.isBlank(data.end) ? null : ProjectItem.requireMonth(data.end, 'end');
		if (this.#end !== null && this.#end < this.#start) {
			throw new Error('end(' + this.#end + ') 가 start(' + this.#start + ') 보다 빠르다.');
		}

		this.#thumb = ProjectItem.requireText(data.thumb, 'thumb');
		this.#image = ProjectItem.isBlank(data.image) ? this.#thumb : ProjectItem.requireText(data.image, 'image');
		this.#repoUrl = ProjectItem.isBlank(data.repoUrl) ? null : ProjectItem.requireUrl(data.repoUrl);
	}

	/* ----- 규칙 검사 ----- */

	static isBlank(value) {
		return value === null || value === undefined;
	}

	static requireText(value, name) {
		if (typeof value !== 'string' || value.trim() === '') {
			throw new Error(name + ' 값이 비어 있다.');
		}
		return value.trim();
	}

	static requireMonth(value, name) {
		const text = ProjectItem.requireText(value, name);
		if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(text)) {
			throw new Error(name + ' 는 YYYY-MM 형식이어야 한다: ' + text);
		}
		return text;
	}

	static requireTags(values, allowedValues, name) {
		if (!Array.isArray(values) || values.length === 0) {
			throw new Error(name + ' 는 하나 이상 적어야 한다.');
		}

		const result = [];
		values.forEach(function (value) {
			if (!allowedValues.includes(value)) {
				throw new Error(name + ' 에 허용되지 않은 값이 있다: ' + value);
			}
			if (result.includes(value)) {
				throw new Error(name + ' 에 같은 값이 두 번 있다: ' + value);
			}
			result.push(value);
		});
		return result;
	}

	static requireUrl(value) {
		const text = ProjectItem.requireText(value, 'repoUrl');
		if (!/^https?:\/\/\S+$/.test(text)) {
			throw new Error('repoUrl 은 http(s) 주소여야 한다: ' + text);
		}
		return text;
	}

	/* ----- 정보 읽기 ----- */

	get title() { return this.#title; }
	get start() { return this.#start; }
	get end() { return this.#end; }
	get thumb() { return this.#thumb; }
	get repoUrl() { return this.#repoUrl; }

	get fields() { return this.#fields.slice(); }
	get stack() { return this.#stack.slice(); }

	get id() {
		return this.#title + ':' + this.#start;
	}

	hasField(value) { return this.#fields.includes(value); }
	hasStack(value) { return this.#stack.includes(value); }

	/* ----- 기간 ----- */

	get isOngoing() {
		return this.#end === null;
	}

	periodText() {
		const endText = this.isOngoing ? ProjectItem.ONGOING_LABEL : this.#end;
		return this.#start + ' ~ ' + endText;
	}

	get sortKey() {
		const endKey = this.isOngoing ? '9999-12' : this.#end;
		return endKey + '|' + this.#start;
	}

	// 카드 제목
	heading() { return this.#title; }

	// 카드 설명 문단
	description() { return this.#description; }

	// 카드 아래 링크
	link() {
		if (this.#repoUrl === null) {
			return null;
		}
		return { label: 'View repository', url: this.#repoUrl };
	}

	// 라이트박스에 띄울 이미지 주소
	image() { return this.#image; }

	// 라이트박스 설명
	caption() { return this.#title + ' — ' + this.#description; }
}
