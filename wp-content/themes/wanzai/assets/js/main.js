/**
 * PureYogurt 前端互動
 * 1. 輪播(自動播放/無限循環/箭頭/圓點)
 * 2. 置頂頁首(向下捲隱藏、向上捲滑入)
 * 3. 搜尋彈窗
 * 4. 回到頂端
 * 5. 區塊進場淡入
 */
(function () {
	'use strict';

	/* ── 1. 輪播 ── */
	function initCarousel(root) {
		var track = root.querySelector('.py-carousel-track');
		var slides = Array.prototype.slice.call(track.children);
		if (!slides.length) return;

		var perView = parseInt(root.dataset.perView || '1', 10);
		var autoplayMs = parseInt(root.dataset.autoplay || '0', 10);
		var pages = Math.max(1, Math.ceil(slides.length / perView));
		var page = 0;
		var timer = null;

		var dotsWrap = root.querySelector('.py-carousel-dots');
		var dots = [];
		if (dotsWrap) {
			for (var i = 0; i < pages; i++) {
				var b = document.createElement('button');
				b.type = 'button';
				b.setAttribute('aria-label', '第 ' + (i + 1) + ' 頁');
				(function (idx) {
					b.addEventListener('click', function () { go(idx); restart(); });
				})(i);
				dotsWrap.appendChild(b);
				dots.push(b);
			}
		}

		function render() {
			track.style.transform = 'translateX(' + (-page * 100) + '%)';
			dots.forEach(function (d, i) { d.classList.toggle('is-active', i === page); });
		}
		function go(p) {
			page = (p + pages) % pages;
			render();
		}
		function restart() {
			if (!autoplayMs) return;
			clearInterval(timer);
			timer = setInterval(function () { go(page + 1); }, autoplayMs);
		}

		var prev = root.querySelector('.py-carousel-prev');
		var next = root.querySelector('.py-carousel-next');
		if (prev) prev.addEventListener('click', function () { go(page - 1); restart(); });
		if (next) next.addEventListener('click', function () { go(page + 1); restart(); });

		root.addEventListener('mouseenter', function () { clearInterval(timer); });
		root.addEventListener('mouseleave', restart);

		render();
		restart();
	}
	document.querySelectorAll('[data-carousel]').forEach(initCarousel);

	/* ── 2. 置頂頁首:向下捲隱藏、向上捲滑入 ── */
	var header = document.getElementById('py-header');
	if (header) {
		var lastY = window.scrollY;
		window.addEventListener('scroll', function () {
			var y = window.scrollY;
			header.classList.toggle('is-sticky', y > 10);
			if (y > 200 && y > lastY) {
				header.classList.add('is-hidden');
			} else {
				header.classList.remove('is-hidden');
			}
			lastY = y;
		}, { passive: true });
	}

	/* ── 3. 搜尋彈窗 ── */
	var searchModal = document.getElementById('py-search-modal');
	if (searchModal) {
		document.querySelectorAll('[data-open-search]').forEach(function (btn) {
			btn.addEventListener('click', function () {
				searchModal.hidden = false;
				var input = searchModal.querySelector('input[type="search"]');
				if (input) input.focus();
			});
		});
		document.querySelectorAll('[data-close-search]').forEach(function (btn) {
			btn.addEventListener('click', function () { searchModal.hidden = true; });
		});
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape') searchModal.hidden = true;
		});
	}

	/* ── 4. 回到頂端 ── */
	var backtop = document.querySelector('[data-backtop]');
	if (backtop) {
		window.addEventListener('scroll', function () {
			backtop.hidden = window.scrollY < 400;
		}, { passive: true });
		backtop.addEventListener('click', function () {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});
	}

	/* ── 5. 區塊進場淡入 ── */
	if ('IntersectionObserver' in window) {
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (en) {
				if (en.isIntersecting) {
					en.target.classList.add('is-in');
					io.unobserve(en.target);
				}
			});
		}, { threshold: 0.15 });
		document.querySelectorAll('.anim-fade').forEach(function (el) { io.observe(el); });
	} else {
		document.querySelectorAll('.anim-fade').forEach(function (el) { el.classList.add('is-in'); });
	}
})();
