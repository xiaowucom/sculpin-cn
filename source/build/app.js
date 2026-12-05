/* 小吾的博客：手机菜单 + 文章搜索（纯前端，不依赖 jQuery / Bootstrap） */
(function () {
    'use strict';

    /* 手机菜单 */
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.textContent = open ? '收起' : '菜单';
        });
    }

    /* 文章搜索：读取构建时生成的 /search.json，在标题、标签、摘要里匹配 */
    var input = document.getElementById('search-input');
    var box = document.getElementById('search-results');
    if (!input || !box) return;

    var index = null;
    var loaded = false;

    function loadIndex(callback) {
        if (loaded) { callback(); return; }
        fetch('/search.json', { credentials: 'same-origin' })
            .then(function (r) { return r.json(); })
            .then(function (data) { index = data || []; loaded = true; callback(); })
            .catch(function () { index = []; loaded = true; callback(); });
    }

    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function render(q) {
        var query = q.trim();
        if (!query) { box.hidden = true; box.innerHTML = ''; return; }
        var needle = query.toLowerCase();
        var hits = index.filter(function (item) {
            var hay = ((item.title || '') + ' ' + (item.tags || []).join(' ') + ' ' + (item.excerpt || '')).toLowerCase();
            return hay.indexOf(needle) !== -1;
        }).slice(0, 8);
        var html = '<div class="search-count">找到 ' + hits.length + ' 篇</div>';
        if (hits.length === 0) {
            html += '<div class="search-empty">没有找到相关文章，换个关键词试试</div>';
        } else {
            hits.forEach(function (item) {
                html += '<a class="search-item" href="' + esc(item.url) + '">'
                    + '<span class="search-item-title">' + esc(item.title) + '</span><br>'
                    + '<span class="search-item-meta">' + esc(item.date || '') + '</span></a>';
            });
        }
        box.innerHTML = html;
        box.hidden = false;
    }

    var timer = null;
    input.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
            loadIndex(function () { render(input.value); });
        }, 150);
    });
    input.addEventListener('focus', function () {
        if (input.value.trim()) loadIndex(function () { render(input.value); });
    });
    document.addEventListener('click', function (e) {
        var wrap = document.getElementById('search');
        if (wrap && !wrap.contains(e.target)) { box.hidden = true; }
    });
})();
