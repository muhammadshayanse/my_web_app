// ===== Animated scrollbar =====
(function () {
    var root = document.documentElement;
    var bar = document.createElement('div');
    bar.className = 'sbar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    root.classList.add('custom-scroll'); // browser wala scrollbar chhupao

    // Scrollbar ki lambai aur jagah
    function update() {
        var max = root.scrollHeight - innerHeight;
        var h = Math.max(50, innerHeight * innerHeight / root.scrollHeight);
        bar.style.display = max > 1 ? 'block' : 'none';
        bar.style.height = h + 'px';
        bar.style.transform = 'translateY(' + (max > 0 ? scrollY / max * (innerHeight - h) : 0) + 'px)';
    }
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    new ResizeObserver(update).observe(document.body);
    update();

    // Mouse se pakar kar scroll karna
    var startY, startScroll;
    bar.addEventListener('pointerdown', function (e) {
        startY = e.clientY; startScroll = scrollY;
        bar.setPointerCapture(e.pointerId);
        bar.classList.add('dragging');
        e.preventDefault();
    });
    bar.addEventListener('pointermove', function (e) {
        if (!bar.classList.contains('dragging')) return;
        var ratio = (root.scrollHeight - innerHeight) / (innerHeight - bar.offsetHeight);
        scrollTo({ top: startScroll + (e.clientY - startY) * ratio, behavior: 'instant' });
    });
    bar.addEventListener('lostpointercapture', function () { bar.classList.remove('dragging'); });
})();