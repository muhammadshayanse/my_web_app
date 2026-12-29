// auth.js: theme, gole, bubbles aur card ki animation
(function () {
    var root = document.documentElement, body = document.body;
    var button = document.getElementById('themeToggle');
    var card = document.querySelector('.card');

    // ---- Sun aur Moon icons (SVG) ----
    var sun = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
        '<circle cx="12" cy="12" r="4.5" fill="currentColor"/>' +
        '<path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M19.4 4.6l-2.1 2.1M6.7 17.3l-2.1 2.1"/></svg>';
    var moon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">' +
        '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a9 9 0 1 0 11 11z"/>' +
        '<path d="M17 2l1 2.5L20.500 5.500 18 6.500 17 9l-1-2.500-2.500-1 2.500-1z"/></svg>';

    // ---- Theme ----
    function setTheme(t) {
        root.dataset.theme = t;
        button.innerHTML = t === 'dark' ? sun + '<span>Light mode</span>' : moon + '<span>Dark mode</span>';
        try { localStorage.setItem('theme', t); } catch (e) { }
    }
    var saved;
    try { saved = localStorage.getItem('theme'); } catch (e) { }
    setTheme(saved || 'light');

    // Button click: upar se wave aati hai, screen dhakti hai, theme badalta hai
    var busy = false;
    button.addEventListener('click', function () {
        if (busy) return;
        busy = true;
        var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        var wave = document.createElement('div');
        wave.className = 'wave';
        body.appendChild(wave);
        if (wave.animate) {
            wave.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(100%)' }],
                { duration: 1400, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' });
        }
        setTimeout(function () { setTheme(next); }, 700);
        setTimeout(function () { wave.remove(); busy = false; }, 1450);
    });

    // ---- Chhote bubbles ----
    for (var i = 0; i < 18; i++) {
        var b = document.createElement('span');
        var size = 8 + Math.random() * 34;
        b.className = 'bubble';
        b.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + Math.random() * 100 +
            '%;animation-duration:' + (5 + Math.random() * 7) + 's;animation-delay:-' + Math.random() * 10 + 's';
        body.appendChild(b);
    }

    // ---- 2 bare gole: screen ke kinaron se takra kar uchhalte hain ----
    var balls = Array.prototype.map.call(document.querySelectorAll('.circle'), function (el, n) {
        return { el: el, x: n ? innerWidth * .6 : 0, y: n ? innerHeight * .4 : 0, vx: n ? -230 : 260, vy: n ? -180 : 200 };
    });
    var last;
    function move(now) {
        var dt = Math.min((now - (last || now)) / 1000, .05);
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
        requestAnimationFrame(move);
    }
    requestAnimationFrame(move);

    // ---- Card mouse ke saath 3D jhukta hai ----
    addEventListener('mousemove', function (e) {
        var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        card.style.transform = 'perspective(900px) rotateY(' + x * 10 + 'deg) rotateX(' + -y * 10 + 'deg)';
    });

    // ---- Register: dono password same hone chahiye ----
    var pass = document.getElementById('password'), confirmPass = document.getElementById('confirmPassword');
    if (confirmPass) {
        var check = function () {
            confirmPass.setCustomValidity(confirmPass.value === pass.value ? '' : 'Passwords do not match.');
        };
        pass.addEventListener('input', check);
        confirmPass.addEventListener('input', check);
    }
})();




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