/**
 * WanZai 追加互動
 * 1. 手機版側邊選單(漢堡開關、子選單展開)
 */
(function () {
	'use strict';

	var drawer = document.getElementById('wz-drawer');
	var burger = document.querySelector('[data-open-nav]');
	if (drawer && burger) {
		function open() {
			drawer.hidden = false;
			document.body.classList.add('wz-nav-open');
			burger.setAttribute('aria-expanded', 'true');
		}
		function close() {
			drawer.hidden = true;
			document.body.classList.remove('wz-nav-open');
			burger.setAttribute('aria-expanded', 'false');
		}
		burger.addEventListener('click', function () { drawer.hidden ? open() : close(); });
		drawer.querySelectorAll('[data-close-nav]').forEach(function (el) { el.addEventListener('click', close); });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

		/* 有子選單的項目:點箭頭展開 */
		drawer.querySelectorAll('.menu-item-has-children').forEach(function (li) {
			var btn = document.createElement('button');
			btn.type = 'button';
			btn.className = 'wz-drawer-toggle';
			btn.setAttribute('aria-label', '展開子選單');
			li.insertBefore(btn, li.querySelector('.sub-menu'));
			btn.addEventListener('click', function () { li.classList.toggle('is-open'); });
		});
	}
})();

/* 2. 聯絡我們浮動窗格 */
(function () {
	var btn = document.querySelector('[data-open-contact]');
	var panel = document.getElementById('wz-contact-panel');
	if (!btn || !panel) return;
	function toggle(force) {
		var show = typeof force === 'boolean' ? force : panel.hidden;
		panel.hidden = !show;
		btn.setAttribute('aria-expanded', show ? 'true' : 'false');
	}
	btn.addEventListener('click', function () { toggle(); });
	panel.querySelector('[data-close-contact]').addEventListener('click', function () { toggle(false); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
})();

/* 3. 商品分類文字列:超出寬度時顯示左右箭頭;目前分類捲到可見處 */
(function () {
	document.querySelectorAll('[data-cat-strip]').forEach(function (nav) {
		var list = nav.querySelector('.wz-cat-strip-inner');
		var prev = nav.querySelector('.is-prev');
		var next = nav.querySelector('.is-next');
		function update() {
			var over = list.scrollWidth > list.clientWidth + 2;
			prev.hidden = next.hidden = !over;
			prev.disabled = list.scrollLeft <= 2;
			next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
		}
		prev.addEventListener('click', function () { list.scrollLeft -= list.clientWidth * 0.7; });
		next.addEventListener('click', function () { list.scrollLeft += list.clientWidth * 0.7; });
		list.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		update();
		var active = list.querySelector('.is-active');
		if (active) { list.scrollLeft = active.offsetLeft - list.clientWidth / 2 + active.offsetWidth / 2; update(); }
	});
})();

/* 4. 排序選「自訂價格區間」:不送出,改顯示最低價 / 最高價欄位(搶在 WooCommerce 自動送出之前攔下) */
document.addEventListener('change', function (e) {
	var sel = e.target;
	if (!sel.matches || !sel.matches('.woocommerce-ordering select.orderby') || sel.value !== 'wz-range') return;
	e.stopImmediatePropagation();
	e.stopPropagation();
	var box = document.querySelector('.wz-price-range');
	if (box) { box.hidden = false; var i = box.querySelector('input[name=min_price]'); if (i) i.focus(); }
}, true);
