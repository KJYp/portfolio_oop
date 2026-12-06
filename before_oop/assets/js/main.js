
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

/* ---------- 3. 라이트박스 ---------- */

const lightbox = document.querySelector('#lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('.caption');

document.querySelectorAll('.work-item .thumb').forEach(function (thumb) {
	thumb.addEventListener('click', function (event) {
		event.preventDefault();

		lightboxImg.src = thumb.href;
		lightboxCaption.textContent = thumb.closest('.work-item').querySelector('h3').textContent;

		lightbox.showModal();
	});
});

lightbox.querySelector('.close').addEventListener('click', function () {
	lightbox.close();
});

lightbox.addEventListener('click', function (event) {
	if (event.target === lightbox) {
		lightbox.close();
	}
});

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
