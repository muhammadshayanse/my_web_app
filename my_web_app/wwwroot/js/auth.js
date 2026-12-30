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
        '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a9 9 0 1 0 11 11z"/>';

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

})();

// ---- Animated smooth scrollbar ----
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

// ---- Placeholders, eye icon, chain button ----
(function () {
    var form = document.querySelector('.card form');
    if (!form) return;
    var btn = form.querySelector('[type="submit"]');
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input:not([type="hidden"])'));
    var passwords = inputs.filter(function (i) { return i.type === 'password'; });

    // Har field ka apna placeholder
    inputs.forEach(function (i) {
        var k = (i.name || i.id).toLowerCase();
        i.placeholder = k.indexOf('confirm') > -1 ? 'Re-enter your password'
            : k.indexOf('password') > -1 ? '8 to 20 characters'
                : k.indexOf('email') > -1 ? 'you@example.com' : 'Choose a username';
    });

    // Password: kam az kam 8, zyada se zyada 20 characters
    passwords.forEach(function (i) { i.minLength = 8; i.maxLength = 20; });

    // Password dekhne / chhupane wala eye icon
    var eye = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
        '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
    passwords.forEach(function (input) {
        var wrap = document.createElement('div');
        wrap.className = 'pw';
        input.parentNode.insertBefore(wrap, input);
        wrap.appendChild(input);
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'eye';
        function draw() {
            var shown = input.type === 'text';
            b.innerHTML = eye + (shown ? '<path d="M3 3l18 18"/>' : '') + '</svg>';
            b.setAttribute('aria-label', shown ? 'Hide password' : 'Show password');
        }
        b.addEventListener('click', function () { input.type = input.type === 'password' ? 'text' : 'password'; draw(); });
        draw();
        wrap.appendChild(b);
    });

    // Button ko dock (ghar) mein rakho, chain ke saath
    var dock = document.createElement('div'), chain = document.createElement('span'), msg = document.createElement('div');
    dock.className = 'dock'; chain.className = 'chain'; msg.className = 'dock-msg';
    msg.setAttribute('aria-live', 'polite');
    btn.parentNode.insertBefore(dock, btn);
    dock.appendChild(chain);
    dock.appendChild(btn);
    dock.parentNode.insertBefore(msg, dock.nextSibling);

    // Email check: khali string ka matlab email sahi hai
    function emailError(v) {
        var parts = v.trim().toLowerCase().split('@');
        if (parts.length !== 2 || !parts[0] || !parts[1]) return 'Enter a full email, like name@gmail.com';
        var user = parts[0], domain = parts[1];
        if (!/^[a-z0-9._%+-]+$/.test(user) || /^\.|\.$|\.\./.test(user)) return 'The part before @ is not valid';
        if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(domain)) return 'The part after @ is incomplete, like gmail.com';

        // Mashhoor providers ki spelling poori aur sahi honi chahiye
        var known = {
            gmail: ['gmail.com'], outlook: ['outlook.com'], hotmail: ['hotmail.com', 'hotmail.co.uk'],
            yahoo: ['yahoo.com', 'yahoo.co.uk', 'yahoo.co.in'], icloud: ['icloud.com'], live: ['live.com']
        };
        var typos = {
            gmial: 'gmail', gmai: 'gmail', gamil: 'gmail', gmal: 'gmail', gnail: 'gmail',
            outlok: 'outlook', outllok: 'outlook', hotmial: 'hotmail', hotmal: 'hotmail', yaho: 'yahoo', icoud: 'icloud'
        };
        var name = domain.split('.')[0], right = typos[name] || name;
        if (known[right] && known[right].indexOf(domain) < 0) return 'Did you mean ' + known[right][0] + '?';

        // Sirf yeh domains allow hain (apna domain yahan add kar sakte hain)
        var allowed = ['gmail.com', 'outlook.com', 'hotmail.com', 'hotmail.co.uk', 'yahoo.com', 'yahoo.co.uk',
            'yahoo.co.in', 'icloud.com', 'live.com', 'proton.me', 'protonmail.com', 'aol.com'];
        if (allowed.indexOf(domain) < 0) return 'Use a full address, like @gmail.com or @outlook.com';

        // Gmail ke username rules
        if (domain === 'gmail.com') {
            if (user.length < 6 || user.length > 30) return 'Gmail name must be 6 to 30 characters';
            if (!/^[a-z0-9.]+$/.test(user)) return 'Gmail allows only letters, numbers and dots';
            if (user.length >= 8 && !/[a-z]/.test(user)) return 'A long Gmail name needs at least one letter';
        }
        return '';
    }
    function isEmail(i) { return (i.name || i.id).toLowerCase().indexOf('email') > -1; }

    function ready() {
        var same = passwords.length < 2 || passwords[0].value === passwords[1].value;
        if (passwords[1]) passwords[1].setCustomValidity(same ? '' : 'Passwords do not match.');
        return inputs.every(function (i) {
            var v = i.value;
            if (passwords.indexOf(i) > -1) return v.length >= 8 && v.length <= 20;
            if (isEmail(i)) {
                var error = emailError(v);
                i.setCustomValidity(error);
                return !error;
            }
            return v.trim() !== '' && i.checkValidity();
        }) && same;
    }
    function moveTo(x, y) {
        btn.style.translate = x + 'px ' + y + 'px';
        chain.style.width = Math.hypot(x, y) + 'px';
        chain.style.rotate = Math.atan2(y, x) + 'rad';
    }
    var side = 1;
    function flee(px) {
        var box = dock.getBoundingClientRect();
        side = px === undefined ? -side : (px < box.left + box.width / 2 ? 1 : -1);
        moveTo(side * (box.width - btn.offsetWidth) / 2 * (.85 + Math.random() * .3), (Math.random() - .5) * 46);
    }
    function emailHint() {
        var i = inputs.filter(isEmail)[0];
        return i && i.value ? emailError(i.value) : '';
    }
    function refresh() {
        var ok = ready();
        dock.classList.toggle('ready', ok);
        msg.textContent = ok ? '✔ All set. Click away!' : emailHint() || 'Please fill in all fields correctly';
        if (ok) moveTo(0, 0);
    }
    inputs.forEach(function (i) { i.addEventListener('input', refresh); });
    setTimeout(refresh, 600); // browser autofill ke liye

    // Mouse qareeb aaye to button bhaage
    addEventListener('pointermove', function (e) {
        if (ready()) { moveTo(0, 0); return; }
        // mouse door jaye to button wapas apni jagah
        var home = dock.getBoundingClientRect();
        if (e.clientY < home.top - 50 || e.clientY > home.bottom + 50 || e.clientX < home.left - 50 || e.clientX > home.right + 50) { moveTo(0, 0); return; }
        var r = btn.getBoundingClientRect(), gap = 35;
        if (e.clientX > r.left - gap && e.clientX < r.right + gap && e.clientY > r.top - gap && e.clientY < r.bottom + gap) flee(e.clientX);
    });
    btn.addEventListener('click', function (e) {
        if (!ready()) { e.preventDefault(); flee(); }
        refresh();
    });
})();

// ---- Background: taare jo aapas mein judte hain aur mouse ke peeche aate hain ----
(function () {
    var c = document.createElement('canvas'), x = c.getContext('2d'), mouse = { x: -999, y: -999 };
    c.className = 'stars';
    document.body.appendChild(c);
    function size() { c.width = innerWidth; c.height = innerHeight; }
    addEventListener('resize', size); size();
    addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
    var dots = [];
    for (var i = 0; i < 70; i++) dots.push({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        vx: (Math.random() - .5) * .8, vy: (Math.random() - .5) * .8, color: ['#2563eb', '#0d9488', '#ea580c', '#16a34a'][i % 4]
    });
    function line(a, b, max) {
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > max) return;
        x.globalAlpha = 1 - d / max; x.strokeStyle = a.color;
        x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        x.globalAlpha = 1;
    }
    (function draw() {
        x.clearRect(0, 0, c.width, c.height);
        dots.forEach(function (p, n) {
            p.x = (p.x + p.vx + c.width) % c.width;
            p.y = (p.y + p.vy + c.height) % c.height;
            x.fillStyle = p.color;
            x.beginPath(); x.arc(p.x, p.y, 2.5, 0, 7); x.fill();
            for (var m = n + 1; m < dots.length; m++) line(p, dots[m], 110);
            line(p, mouse, 180);
        });
        requestAnimationFrame(draw);
    })();
})();

// ---- Click karne par rang-birange chhinte ----
addEventListener('pointerdown', function (e) {
    for (var i = 0; i < 12; i++) {
        var s = document.createElement('i'), a = i / 12 * 6.283;
        s.className = 'spark';
        s.style.cssText = 'left:' + e.clientX + 'px;top:' + e.clientY + 'px;background:' + ['#2563eb', '#0d9488', '#ea580c', '#16a34a'][i % 4];
        document.body.appendChild(s);
        s.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * 55 + 'px,' + Math.sin(a) * 55 + 'px) scale(0)', opacity: 0 }],
            { duration: 600, easing: 'ease-out' }).onfinish = s.remove.bind(s);
    }
});