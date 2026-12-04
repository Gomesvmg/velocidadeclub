/* ===== Utilitários ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignora */ } }
};
const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* ===== Preferências (tema e acessibilidade) ===== */
const prefs = {
    theme: store.get('vc-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'),
    fs: Number(store.get('vc-fs')) || 100,
    contrast: store.get('vc-contrast') === 'high',
    font: store.get('vc-font') === 'readable',
    links: store.get('vc-links') === 'on',
    motion: store.get('vc-motion') === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches
};

function applyPrefs() {
    root.dataset.theme = prefs.theme;
    root.style.fontSize = prefs.fs + '%';
    prefs.contrast ? root.dataset.contrast = 'high' : delete root.dataset.contrast;
    prefs.font ? root.dataset.font = 'readable' : delete root.dataset.font;
    prefs.links ? root.dataset.links = 'on' : delete root.dataset.links;
    prefs.motion ? root.dataset.motion = 'reduce' : delete root.dataset.motion;
    $$('[data-theme-toggle]').forEach((b) => {
        b.textContent = prefs.theme === 'dark' ? '☀' : '☾';
        b.setAttribute('aria-pressed', String(prefs.theme === 'light'));
        b.setAttribute('aria-label', prefs.theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro');
    });
    $$('[data-pref]').forEach((b) => {
        const k = b.dataset.pref;
        if (k in prefs && typeof prefs[k] === 'boolean') b.setAttribute('aria-pressed', String(prefs[k]));
    });
    document.dispatchEvent(new CustomEvent('prefs'));
}
function savePrefs() {
    store.set('vc-theme', prefs.theme);
    store.set('vc-fs', prefs.fs);
    store.set('vc-contrast', prefs.contrast ? 'high' : 'off');
    store.set('vc-font', prefs.font ? 'readable' : 'off');
    store.set('vc-links', prefs.links ? 'on' : 'off');
    store.set('vc-motion', prefs.motion ? 'reduce' : 'off');
}
function setPref(k, v) { prefs[k] = v; savePrefs(); applyPrefs(); }

/* ===== Painel de acessibilidade (injetado em todas as páginas) ===== */
function buildPanel() {
    const fab = document.createElement('button');
    fab.className = 'a11y-fab'; fab.type = 'button';
    fab.setAttribute('aria-label', 'Abrir opções de acessibilidade');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'a11y-panel');
    fab.textContent = 'A';

    const panel = document.createElement('div');
    panel.id = 'a11y-panel'; panel.className = 'a11y-panel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Acessibilidade');
    panel.innerHTML = `
        <h2>Acessibilidade</h2>
        <div class="a11y-row"><span>Tamanho da fonte</span>
            <button type="button" class="btn btn-ghost" data-act="fs-" aria-label="Diminuir fonte">A−</button>
            <button type="button" class="btn btn-ghost" data-act="fs0" aria-label="Fonte padrão">A</button>
            <button type="button" class="btn btn-ghost" data-act="fs+" aria-label="Aumentar fonte">A+</button>
        </div>
        <div class="a11y-row"><span>Tema</span>
            <button type="button" class="btn btn-ghost" data-act="theme">Alternar claro/escuro</button>
        </div>
        <div class="a11y-row"><span>Exibição</span>
            <button type="button" class="btn btn-ghost" data-pref="contrast" aria-pressed="false">Alto contraste</button>
            <button type="button" class="btn btn-ghost" data-pref="font" aria-pressed="false">Fonte legível</button>
            <button type="button" class="btn btn-ghost" data-pref="links" aria-pressed="false">Sublinhar links</button>
            <button type="button" class="btn btn-ghost" data-pref="motion" aria-pressed="false">Reduzir animações</button>
        </div>
        <button type="button" class="btn" data-act="reset">Restaurar padrão</button>`;
    document.body.append(fab, panel);

    const close = () => { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); };
    fab.addEventListener('click', () => {
        panel.hidden = !panel.hidden;
        fab.setAttribute('aria-expanded', String(!panel.hidden));
        if (!panel.hidden) $('button', panel).focus();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !panel.hidden) { close(); fab.focus(); }
    });
    panel.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.pref) return setPref(b.dataset.pref, !prefs[b.dataset.pref]);
        switch (b.dataset.act) {
            case 'fs+': setPref('fs', Math.min(150, prefs.fs + 12.5)); break;
            case 'fs-': setPref('fs', Math.max(87.5, prefs.fs - 12.5)); break;
            case 'fs0': setPref('fs', 100); break;
            case 'theme': setPref('theme', prefs.theme === 'dark' ? 'light' : 'dark'); break;
            case 'reset':
                Object.assign(prefs, { theme: 'dark', fs: 100, contrast: false, font: false, links: false, motion: false });
                savePrefs(); applyPrefs(); break;
        }
    });
}

buildPanel();
$$('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => setPref('theme', prefs.theme === 'dark' ? 'light' : 'dark')));
applyPrefs();

/* ===== Menu mobile ===== */
const menuButton = $('.menu-button');
const navigation = $('.navigation');
if (menuButton && navigation) {
    const closeMenu = () => {
        menuButton.classList.remove('is-active');
        navigation.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Abrir menu');
    };
    menuButton.addEventListener('click', () => {
        const open = navigation.classList.toggle('is-open');
        menuButton.classList.toggle('is-active', open);
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    $$('a', navigation).forEach((l) => l.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navigation.classList.contains('is-open')) { closeMenu(); menuButton.focus(); }
    });
    addEventListener('resize', () => { if (innerWidth > 768) closeMenu(); });
}

/* ===== Carrossel ===== */
const carousel = $('.carousel');
if (carousel) {
    const slides = $$('.slide', carousel);
    const dotsBox = $('.dots', carousel);
    const playBtn = $('[data-car="play"]', carousel);
    const status = $('#car-status');
    let i = 0, timer = null, userPaused = false;

    const dots = slides.map((_, n) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.setAttribute('aria-label', `Ir para o slide ${n + 1}`);
        d.addEventListener('click', () => go(n));
        dotsBox.append(d);
        return d;
    });
    function go(n, announce = true) {
        i = (n + slides.length) % slides.length;
        slides.forEach((s, k) => {
            s.classList.toggle('is-active', k === i);
            s.setAttribute('aria-hidden', String(k !== i));
        });
        dots.forEach((d, k) => k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
        if (announce && status) status.textContent = `Slide ${i + 1} de ${slides.length}`;
    }
    function start() { stop(); if (!userPaused && !prefs.motion) timer = setInterval(() => go(i + 1, false), 5000); }
    function stop() { clearInterval(timer); timer = null; }
    function syncPlay() {
        const playing = !userPaused && !prefs.motion;
        playBtn.textContent = playing ? 'Pausar' : 'Reproduzir';
        playBtn.setAttribute('aria-pressed', String(!playing));
        playing ? start() : stop();
    }
    $('[data-car="prev"]', carousel).addEventListener('click', () => go(i - 1));
    $('[data-car="next"]', carousel).addEventListener('click', () => go(i + 1));
    playBtn.addEventListener('click', () => { userPaused = !userPaused; if (!userPaused && prefs.motion) setPref('motion', false); syncPlay(); });
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') go(i - 1);
        if (e.key === 'ArrowRight') go(i + 1);
    });
    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', syncPlay);
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', syncPlay);
    document.addEventListener('prefs', syncPlay);
    go(0, false);
    syncPlay();
}

/* ===== Abas + busca ===== */
const tabs = $$('[role="tab"]');
if (tabs.length) {
    const panel = $('#resultados');
    const cards = $$('.card', panel);
    const input = $('#busca');
    const count = $('#contagem');
    const empty = $('#vazio');
    let cat = 'todos';

    function filter() {
        const q = norm(input.value.trim());
        let n = 0;
        cards.forEach((c) => {
            const hay = norm(c.textContent + ' ' + (c.dataset.kw || ''));
            const show = (cat === 'todos' || c.dataset.cat === cat) && (!q || hay.includes(q));
            c.hidden = !show;
            if (show) n++;
        });
        empty.hidden = n > 0;
        count.textContent = `${n} resultado${n === 1 ? '' : 's'}`;
    }
    function select(t) {
        tabs.forEach((b) => {
            const on = b === t;
            b.setAttribute('aria-selected', String(on));
            b.tabIndex = on ? 0 : -1;
        });
        cat = t.dataset.cat;
        panel.setAttribute('aria-labelledby', t.id);
        filter();
    }
    tabs.forEach((t, k) => {
        t.addEventListener('click', () => select(t));
        t.addEventListener('keydown', (e) => {
            let n = null;
            if (e.key === 'ArrowRight') n = (k + 1) % tabs.length;
            if (e.key === 'ArrowLeft') n = (k - 1 + tabs.length) % tabs.length;
            if (e.key === 'Home') n = 0;
            if (e.key === 'End') n = tabs.length - 1;
            if (n !== null) { e.preventDefault(); tabs[n].focus(); select(tabs[n]); }
        });
    });
    input.addEventListener('input', filter);
    filter();
}

/* ===== Cartões explicativos ===== */
$$('.explain button').forEach((b) => {
    b.addEventListener('click', () => {
        const target = document.getElementById(b.getAttribute('aria-controls'));
        const open = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', String(!open));
        b.textContent = open ? 'Ver explicação' : 'Ocultar explicação';
        target.hidden = open;
    });
});

/* ===== Validação de formulários ===== */
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function setError(input, msg) {
    const err = document.getElementById(input.getAttribute('aria-describedby'));
    const field = input.closest('.field');
    err.textContent = msg;
    field.classList.toggle('invalid', !!msg);
    msg ? input.setAttribute('aria-invalid', 'true') : input.removeAttribute('aria-invalid');
    return !msg;
}
function validate(form, rules) {
    let first = null;
    rules.forEach(([el, check]) => {
        const ok = setError(el, check(el));
        if (!ok && !first) first = el;
    });
    if (first) first.focus();
    return !first;
}

const formContato = $('#form-contato');
if (formContato) {
    const f = formContato.elements;
    formContato.addEventListener('submit', (e) => {
        e.preventDefault();
        const ok = validate(formContato, [
            [f.nome, (el) => el.value.trim().length < 2 ? 'Informe seu nome.' : ''],
            [f.email, (el) => !emailOk(el.value.trim()) ? 'Informe um e-mail válido, como nome@exemplo.com.' : ''],
            [f.mensagem, (el) => el.value.trim().length < 10 ? 'Escreva pelo menos 10 caracteres.' : ''],
            [f.aceite, (el) => !el.checked ? 'É necessário concordar para enviar.' : '']
        ]);
        const msg = $('#sucesso');
        if (ok) {
            msg.hidden = false;
            msg.textContent = `Obrigado, ${f.nome.value.trim()}! Mensagem registrada (demonstração, sem envio real).`;
            formContato.reset();
        } else msg.hidden = true;
    });
}

const formLogin = $('#form-login');
if (formLogin) {
    const email = $('#l-email'), senha = $('#l-senha'), ver = $('#ver-senha');
    ver.addEventListener('click', () => {
        const show = senha.type === 'password';
        senha.type = show ? 'text' : 'password';
        ver.textContent = show ? 'Ocultar' : 'Mostrar';
        ver.setAttribute('aria-pressed', String(show));
    });
    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        const ok = validate(formLogin, [
            [email, (el) => !emailOk(el.value.trim()) ? 'Informe um e-mail válido.' : ''],
            [senha, (el) => el.value.length < 6 ? 'A senha precisa ter ao menos 6 caracteres.' : '']
        ]);
        const msg = $('#sucesso-login');
        msg.hidden = !ok;
        if (ok) msg.textContent = 'Login simulado com sucesso. Nenhum dado foi enviado.';
    });
}
