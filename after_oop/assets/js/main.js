/* ---------- 1. 등장 애니메이션 ---------- */

window.addEventListener('load', function () {
	setTimeout(function () {
		document.body.classList.remove('is-preload');
	}, 100);
});

/* ---------- 2. 사이드바 패럴랙스 ---------- */

const sidebar = document.querySelector('#sidebar');
const wideScreen = window.matchMedia('(min-width: 981px)');
const PARALLAX_FACTOR = 20;

function updateParallax() {
	if (wideScreen.matches) {
		const offset = -window.scrollY / PARALLAX_FACTOR;
		sidebar.style.backgroundPosition = 'top left, left ' + offset + 'px';
	} else {
		sidebar.style.backgroundPosition = '';
	}
}

window.addEventListener('scroll', updateParallax);
wideScreen.addEventListener('change', updateParallax);

/* ---------- 3. 작업 목록 ---------- */

// (1) 객체 준비
const projectList = new ProjectList();
const itemFilter = new ItemFilter(TAG_OPTIONS);
const imagePopup = new ImagePopup(document.querySelector('#lightbox'));
const projectGrid = new ProjectGrid(
	document.querySelector('#work-grid'),
	function (index) { imagePopup.open(index); }
);
const tabsFilter = new TabsFilter(
	document.querySelector('#filter-tabs'),
	document.querySelector('#filter-panel'),
	itemFilter,
	function () { refreshWorks(); }
);

// (2) 데이터 등록
PROJECT_DATA.forEach(function (entry) {
	try {
		projectList.add(new ProjectItem(entry, TAG_OPTIONS));
	} catch (error) {
		console.warn('[ProjectList] 프로젝트를 건너뛴다:', error.message, entry);
	}
});

// (3) 탭 상자 아래의 세 줄
const selectedField = document.querySelector('#selected-field');
const selectedStack = document.querySelector('#selected-stack');
const orderButtons = document.querySelector('#filter-order');

function renderSelected(container, group) {
	container.replaceChildren();
	const values = itemFilter.selected(group);

	if (values.length === 0) {
		const none = document.createElement('span');
		none.className = 'chip-none';
		none.textContent = 'Any';
		container.append(none);
		return;
	}

	values.forEach(function (value) {
		const chip = document.createElement('button');
		chip.type = 'button';
		chip.className = 'chip';
		chip.textContent = value + ' \u00d7';
		chip.setAttribute('aria-label', 'Remove ' + value);
		chip.addEventListener('click', function () {
			itemFilter.toggle(group, value);
			refreshWorks();
		});
		container.append(chip);
	});
}

[
	{ label: 'Default', value: 'added' },
	{ label: 'Newest', value: 'newest' },
	{ label: 'Oldest', value: 'oldest' }
].forEach(function (option) {
	const button = document.createElement('button');
	button.type = 'button';
	button.className = 'filter-button';
	button.textContent = option.label;
	button.dataset.value = option.value;
	button.addEventListener('click', function () {
		itemFilter.setOrder(option.value);
		refreshWorks();
	});
	orderButtons.append(button);
});

function markOrder() {
	orderButtons.querySelectorAll('.filter-button').forEach(function (button) {
		const active = button.dataset.value === itemFilter.order;
		button.classList.toggle('is-active', active);
		button.setAttribute('aria-pressed', String(active));
	});
}

// (4) 화면 갱신: 조건이 바뀔 때마다 이 함수 하나만 부른다
function refreshWorks() {
	const projects = projectList.select(itemFilter);
	projectGrid.render(projects); 
	imagePopup.setItems(projects); 

	tabsFilter.render();
	renderSelected(selectedField, 'field');        // FIELD 줄
	renderSelected(selectedStack, 'stack');        // STACK 줄
	markOrder();                                   // SORT 줄
}

refreshWorks();

/* ---------- 4. 연락 폼 (mailto) ---------- */

const form = document.querySelector('#contact-form');

form.addEventListener('submit', function (event) {
	event.preventDefault();

	const to = form.dataset.to;

	const subject = 'Portfolio inquiry from ' + form.name.value;

	const body = form.message.value
		+ '\n\n---\n' + form.name.value + ' (' + form.mail.value + ')';

	window.location.href =
		'mailto:' + to +
		'?subject=' + encodeURIComponent(subject) +
		'&body=' + encodeURIComponent(body);
});
