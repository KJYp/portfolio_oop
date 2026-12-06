class ImagePopup {
	#dialog;
	#img;
	#caption;
	#prevButton;
	#nextButton;

	#items = [];
	#index = -1;

	constructor(dialog) {
		this.#dialog = dialog;
		this.#img = dialog.querySelector('img');
		this.#caption = dialog.querySelector('.caption');
		this.#prevButton = dialog.querySelector('.prev');
		this.#nextButton = dialog.querySelector('.next');

		this.#prevButton.addEventListener('click', () => this.prev());
		this.#nextButton.addEventListener('click', () => this.next());
		dialog.querySelector('.close').addEventListener('click', () => this.close());

		// 이미지 바깥(배경)을 누르면 닫기
		dialog.addEventListener('click', (event) => {
			if (event.target === dialog) {
				this.close();
			}
		});

		// 좌우 화살표 키로 넘기기
		dialog.addEventListener('keydown', (event) => {
			if (event.key === 'ArrowLeft') this.prev();
			if (event.key === 'ArrowRight') this.next();
		});

		dialog.addEventListener('close', () => {
			this.#index = -1;
		});
	}

	get isOpen() { return this.#index !== -1; }
	get currentIndex() { return this.#index; }
	get size() { return this.#items.length; }

	// 넘겨 볼 목록
	setItems(items) {
		this.close();
		this.#items = items.slice();
	}

	// index 번째 항목
	open(index) {
		if (!Number.isInteger(index) || index < 0 || index >= this.#items.length) {
			return false;
		}

		this.#index = index;
		this.#show();
		if (!this.#dialog.open) {
			this.#dialog.showModal();
		}
		return true;
	}

	// 다음 장으로
	next() {
		if (!this.isOpen || this.#index >= this.#items.length - 1) {
			return false;
		}
		this.#index += 1;
		this.#show();
		return true;
	}

	// 이전 장으로
	prev() {
		if (!this.isOpen || this.#index <= 0) {
			return false;
		}
		this.#index -= 1;
		this.#show();
		return true;
	}

	close() {
		if (this.#dialog.open) {
			this.#dialog.close();
		}
		this.#index = -1;
	}

	// 현재 번호의 항목을 화면에 반영한다
	#show() {
		const item = this.#items[this.#index];
		this.#img.src = item.image();
		this.#img.alt = item.heading();
		this.#caption.textContent = item.caption();

		this.#prevButton.disabled = this.#index === 0;
		this.#nextButton.disabled = this.#index === this.#items.length - 1;
	}
}
