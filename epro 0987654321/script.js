function $(id) { return document.getElementById(id); }

// ===== mobile menu =====
if ($('burger')) $('burger').addEventListener('click', function () { $('menu').classList.toggle('open'); });

// ===== highlight the current page in the menu =====
(function () {
    var file = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.menu a').forEach(function (a) {
        if (a.getAttribute('href') === file) a.classList.add('active');
    });
})();

// ===== visitor count =====
if ($('visitCount')) {
    var n = parseInt(localStorage.getItem('albertoVisits') || '1000', 10) + 1;
    localStorage.setItem('albertoVisits', n);
    $('visitCount').textContent = n.toLocaleString('en-US');
}

// ===== ticker: date, time, location =====
var placeText = 'locating...';
function buildTicker() {
    if (!$('tickerText')) return;
    var now = new Date();
    var d = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var t = now.toLocaleTimeString('en-GB');
    $('tickerText').textContent = 'Welcome to Alberto Watch Company   |   Date: ' + d + '   |   Time: ' + t + '   |   Location: ' + placeText + '   |   Time, Luxury and Elegance Every Second';
}
function getLocation(done) {
    if (!navigator.geolocation) { placeText = 'not supported'; buildTicker(); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
        placeText = 'Lat ' + pos.coords.latitude.toFixed(4) + ', Lon ' + pos.coords.longitude.toFixed(4);
        if (done) done(placeText);
        buildTicker();
    }, function () {
        placeText = 'permission denied';
        if (done) done('Location permission was denied.');
        buildTicker();
    });
}
getLocation(); buildTicker(); setInterval(buildTicker, 1000);

// ===== hero slider =====
(function () {
    if (!$('heroSlides')) return;
    var slides = document.querySelectorAll('#heroSlides .slide');
    var dotsBox = $('heroDots');
    var idx = 0, timer;
    slides.forEach(function (s, i) {
        var d = document.createElement('span');
        if (i === 0) d.className = 'on';
        d.addEventListener('click', function () { go(i); restart(); });
        dotsBox.appendChild(d);
    });
    var dots = dotsBox.querySelectorAll('span');
    function go(n) {
        slides[idx].classList.remove('active'); dots[idx].classList.remove('on');
        idx = (n + slides.length) % slides.length;
        slides[idx].classList.add('active'); dots[idx].classList.add('on');
    }
    function restart() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 5000); }
    $('heroNext').addEventListener('click', function () { go(idx + 1); restart(); });
    $('heroPrev').addEventListener('click', function () { go(idx - 1); restart(); });
    restart();
})();

// ===== scroll reveal =====
(function () {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
})();

// ===== animated counters =====
(function () {
    var nums = document.querySelectorAll('[data-count]');
    if (!nums.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            var el = en.target, end = parseInt(el.getAttribute('data-count'), 10), cur = 0;
            var step = Math.max(1, Math.round(end / 60));
            var t = setInterval(function () {
                cur += step; if (cur >= end) { cur = end; clearInterval(t); }
                el.textContent = cur.toLocaleString('en-US') + (el.getAttribute('data-suffix') || '');
            }, 25);
            io.unobserve(el);
        });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
})();

// ===== popup helpers (used by every page) =====
function openModal(id) { $(id).classList.add('open'); }
function closeModal(id) { $(id).classList.remove('open'); }
document.querySelectorAll('.modal').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target === m) m.classList.remove('open'); });
});
document.querySelectorAll('.modal .close').forEach(function (b) {
    b.addEventListener('click', function () { b.closest('.modal').classList.remove('open'); });
});
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(function (m) { m.classList.remove('open'); });
});

// ===== simple forms: show a thank-you note =====
document.querySelectorAll('form[data-thanks]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
        e.preventDefault();
        var note = f.parentElement.querySelector('.note') || f.querySelector('.note');
        if (note) note.textContent = f.getAttribute('data-thanks');
        f.reset();
    });
});

// ===== FAQ accordion =====
document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () { q.parentElement.classList.toggle('open'); });
});