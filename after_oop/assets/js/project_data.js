/* ---------- 허용 목록 ---------- */

const TAG_OPTIONS = {
	field: ['Desktop', 'Web', 'Database', 'AI', 'Game'],
	stack: ['Java', 'JavaFX', 'Python', 'C', 'C#', 'Unity', 'JavaScript',
		'TypeScript', 'React', 'Vue.js', 'Ext JS', 'HTML/CSS', 'Oracle', 'MySQL']
};

/* ---------- 프로젝트 ---------- */
const PROJECT_DATA = [
	{
		title: 'La Giralda',
		description: 'Screen capture to video, in JavaFX. (Work)',
		fields: ['Desktop'],
		stack: ['Java', 'JavaFX'],
		start: '2022-01',
		end: '2022-05',
		thumb: 'images/thumbs/01.jpg',
		image: 'images/fulls/01.jpg',
		repoUrl: 'https://github.com/KJYp'
	},
	{
		title: 'Montserrat',
		description: 'Port and config settings for remote kiosks. (Work)',
		fields: ['Desktop'],
		stack: ['Java'],
		start: '2022-01',
		end: '2022-05',
		thumb: 'images/thumbs/02.jpg',
		image: 'images/fulls/02.jpg',
		repoUrl: null
	},
	{
		title: 'Kiyomizu',
		description: 'YOLO results, viewed frame by frame on the web. (Work)',
		fields: ['AI', 'Web', 'Database'],
		stack: ['Python', 'JavaScript', 'Oracle'],
		start: '2022-01',
		end: '2022-09',
		thumb: 'images/thumbs/03.jpg',
		image: 'images/fulls/03.jpg',
		repoUrl: 'https://github.com/KJYp'
	},
	{
		title: 'Nanzenji',
		description: 'Scanner tied to the database, with enrollment and removal. (Work)',
		fields: ['Desktop', 'Database'],
		stack: ['Java', 'Oracle'],
		start: '2022-01',
		end: '2022-11',
		thumb: 'images/thumbs/04.jpg',
		image: 'images/fulls/04.jpg',
		repoUrl: null
	},
	{
		title: 'Zoshicho',
		description: 'A game built with Unity. (School)',
		fields: ['Game'],
		stack: ['Unity', 'C#'],
		start: '2026-04',
		end: '2026-07',
		thumb: 'images/thumbs/05.jpg',
		image: 'images/fulls/05.jpg',
		repoUrl: 'https://github.com/KJYp'
	},
	{
		title: 'Uji',
		description: 'A web app for making synced lyrics (.lrc) files. (School)',
		fields: ['Web'],
		stack: ['TypeScript', 'React'],  
		start: '2026-10',
		end: null, //진행중
		thumb: 'images/thumbs/06.jpg',
		image: 'images/fulls/06.jpg',
		repoUrl: null
	}
];
