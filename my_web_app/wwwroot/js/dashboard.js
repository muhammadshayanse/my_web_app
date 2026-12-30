// ===== dashboard.js: admin panel ki sari animation =====
(function () {
    var root = document.documentElement;
    var button = document.getElementById('themeToggle');
    var sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.500 17.500L5 19"/></svg>';
    var moon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a9 9 0 1 0 11 11z"/></svg>';

    // THEME: light/dark, browser mein save rehti hai
    function setTheme(t) {
        root.dataset.theme = t;
        button.innerHTML = t === 'dark' ? sun + '<span>Light mode</span>' : moon + '<span>Dark mode</span>';
        try { localStorage.setItem('theme', t); } catch (e) { }
    }
    var saved;
    try { saved = localStorage.getItem('theme'); } catch (e) { }
    setTheme(saved || 'light');

    // Theme badalte waqt upar se wave
    var busy = false;
    button.addEventListener('click', function () {
        if (busy) return;
        busy = true;
        var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        var wave = document.createElement('div');
        wave.className = 'wave';
        document.body.appendChild(wave);
        wave.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(100%)' }], { duration: 1200, easing: 'ease-in-out', fill: 'forwards' });
        setTimeout(function () { setTheme(next); }, 600);
        setTimeout(function () { wave.remove(); busy = false; }, 1250);
    });

    // MOBILE MENU: button se sidebar kholo/band karo
    document.getElementById('menuToggle').addEventListener('click', function () {
        document.getElementById('sidebar').classList.toggle('open');
    });

    // GINTI: card par data-count="25" likhein to 0 se 25 tak ginega
    document.querySelectorAll('[data-count]').forEach(function (el) {
        var end = Number(el.dataset.count), start = performance.now();
        (function step(now) {
            var p = Math.max(0, Math.min((now - start) / 1400, 1));
            el.textContent = Math.round(end * p).toLocaleString();
            if (p < 1) requestAnimationFrame(step);
        })(start);
    });
})();

// ===== 2. ANIMATED BACKGROUND (bubbles, gole, taare) =====
(function () {
    // Ur-te bubbles
    for (var i = 0; i < 14; i++) {
        var b = document.createElement('span'), size = 8 + Math.random() * 28;
        b.className = 'bubble';
        b.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + Math.random() * 100 +
            '%;animation-duration:' + (6 + Math.random() * 7) + 's;animation-delay:-' + Math.random() * 10 + 's';
        document.body.appendChild(b);
    }

    // Uchhalte gole aur judte taare
    var c = document.createElement('canvas'), x = c.getContext('2d'), mouse = { x: -999, y: -999 };
    c.className = 'stars';
    document.body.appendChild(c);
    function size2() { c.width = innerWidth; c.height = innerHeight; }
    addEventListener('resize', size2); size2();
    addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });

    var balls = Array.prototype.map.call(document.querySelectorAll('.orb'), function (el, n) {
        return { el: el, x: n ? innerWidth * .6 : 0, y: n ? innerHeight * .4 : 0, vx: n ? -200 : 230, vy: n ? -160 : 180 };
    });
    var colors = ['#2563eb', '#0d9488', '#ea580c', '#16a34a'];
    var dots = [];
    for (var j = 0; j < 55; j++) dots.push({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        vx: (Math.random() - .5) * .8, vy: (Math.random() - .5) * .8, color: colors[j % 4]
    });
    function line(a, b, max) {
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > max) return;
        x.globalAlpha = 1 - d / max; x.strokeStyle = a.color;
        x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        x.globalAlpha = 1;
    }
    var last;
    (function draw(now) {
        var dt = Math.min(((now || 0) - (last || now || 0)) / 1000, .05);
        last = now;
        balls.forEach(function (p) {
            var s = p.el.offsetWidth;
            p.x += p.vx * dt; p.y += p.vy * dt;
            if (p.x < -s * .25) p.vx = Math.abs(p.vx);
            if (p.x > innerWidth - s * .75) p.vx = -Math.abs(p.vx);
            if (p.y < -s * .25) p.vy = Math.abs(p.vy);
            if (p.y > innerHeight - s * .75) p.vy = -Math.abs(p.vy);
            p.el.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px)';
        });
        x.clearRect(0, 0, c.width, c.height);
        dots.forEach(function (p, n) {
            p.x = (p.x + p.vx + c.width) % c.width;
            p.y = (p.y + p.vy + c.height) % c.height;
            x.fillStyle = p.color;
            x.beginPath(); x.arc(p.x, p.y, 2.5, 0, 7); x.fill();
            for (var m = n + 1; m < dots.length; m++) line(p, dots[m], 110);
            line(p, mouse, 170);
        });
        requestAnimationFrame(draw);
    })();
})();

// ===== 3. ANIMATED SCROLLBAR =====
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