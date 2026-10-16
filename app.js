(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.header');
  const menu = document.querySelector('.menu-toggle');
  const updateHeader = () => header.classList.toggle('scrolled', scrollY > 30);
  addEventListener('scroll', updateHeader, { passive: true }); updateHeader();
  const closeMenu = () => { header.classList.remove('menu-open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open menu'); };
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; header.classList.toggle('menu-open', open); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
  document.querySelectorAll('.header nav a').forEach(a => a.addEventListener('click', closeMenu));
  addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('menu-open')) { closeMenu(); menu.focus(); } });
  document.querySelectorAll('.word-reveal').forEach(el => {
    const words = el.textContent.split(' '); el.textContent = '';
    words.forEach((word, i) => { const span = document.createElement('span'); span.style.setProperty('--word', i); span.textContent = word; el.append(span, document.createTextNode(' ')); });
  });
  const count = el => {
    if (el.dataset.animated) return; el.dataset.animated = 'true';
    const end = Number(el.dataset.count); if (reduced) return;
    const start = performance.now();
    const frame = now => { const t = Math.min((now - start) / 1600, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))).toLocaleString('en-US'); if (t < 1) requestAnimationFrame(frame); };
    requestAnimationFrame(frame);
  };
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible'); entry.target.querySelectorAll('[data-count]').forEach(count); reveal.unobserve(entry.target);
  }), { threshold: .08, rootMargin: '0px 0px -25px 0px' });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
  document.querySelectorAll('details').forEach(el => {
    el.addEventListener('toggle', () => {
      if (el.open) [...el.parentElement.children].filter(sibling => sibling !== el && sibling.tagName === 'DETAILS').forEach(sibling => { sibling.open = false; });
    });
  });
  const reel = document.querySelector('.reel');
  if (reel) {
    const slides = [...reel.querySelectorAll('.reel-slide')], dots = [...reel.querySelectorAll('.progress-dot')], pause = reel.querySelector('.reel-pause');
    let index = 0, paused = reduced, visible = false, timer, remaining = 5000, started = 0;
    const stop = () => { if (timer) { clearTimeout(timer); remaining = Math.max(0, remaining - (performance.now() - started)); timer = null; } reel.classList.add('is-paused'); };
    const schedule = () => { stop(); if (!paused && visible && !document.hidden) { reel.classList.remove('is-paused'); started = performance.now(); timer = setTimeout(() => { timer = null; show(index + 1); }, remaining); } };
    const show = next => {
      stop(); index = (next + slides.length) % slides.length; remaining = 5000;
      slides.forEach((slide, i) => { slide.classList.toggle('active', i === index); slide.setAttribute('aria-hidden', String(i !== index)); });
      dots.forEach((dot, i) => { dot.classList.remove('active'); dot.setAttribute('aria-current', String(i === index)); const span = dot.firstElementChild; span.style.animation = 'none'; void span.offsetWidth; span.style.animation = ''; });
      dots[index].classList.add('active'); schedule();
    };
    pause.addEventListener('click', () => { paused = !paused; pause.textContent = paused ? '▶' : 'Ⅱ'; pause.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow'); schedule(); });
    reel.querySelector('.reel-prev').addEventListener('click', () => show(index - 1));
    reel.querySelector('.reel-next').addEventListener('click', () => show(index + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    reel.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(index + (e.key === 'ArrowRight' ? 1 : -1)); } });
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; schedule(); }, { threshold: .15 }).observe(reel);
    document.addEventListener('visibilitychange', schedule);
    if (reduced) { pause.textContent = '▶'; pause.setAttribute('aria-label', 'Play slideshow'); }
  }
  const track = document.querySelector('.review-track');
  if (track) {
    const cards = [...track.children], pause = document.querySelector('.review-pause');
    cards.forEach(card => { const clone = card.cloneNode(true); clone.setAttribute('aria-hidden', 'true'); track.append(clone); });
    let manual = false, index = 0, paused = reduced;
    const setPause = () => { track.classList.toggle('paused', paused); pause.textContent = paused ? '▶' : 'Ⅱ'; pause.setAttribute('aria-label', paused ? 'Play reviews' : 'Pause reviews'); };
    const show = direction => {
      if (!manual) { const transform = getComputedStyle(track).transform; const x = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41; index = Math.round(Math.abs(x) / (cards[0].offsetWidth + 16)); }
      manual = true; paused = true; index = (index + direction + cards.length) % cards.length;
      track.style.animation = 'none'; track.style.transition = reduced ? 'none' : 'transform .6s cubic-bezier(.22,1,.36,1)'; track.style.transform = `translateX(-${index * (cards[0].offsetWidth + 16)}px)`; setPause();
    };
    document.querySelector('.review-prev').addEventListener('click', () => show(-1));
    document.querySelector('.review-next').addEventListener('click', () => show(1));
    pause.addEventListener('click', () => { paused = !paused; if (!paused && manual) { track.style.animation = ''; track.style.transform = ''; track.style.transition = ''; manual = false; } setPause(); });
    document.addEventListener('visibilitychange', () => track.classList.toggle('paused', paused || document.hidden));
    setPause();
  }
  const form = document.querySelector('#consultation-form');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault(); if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    const status = document.querySelector('#form-status'), submit = form.querySelector('[type=submit]');
    if (form.dataset.endpoint) {
      submit.disabled = true; status.textContent = 'Sending your inquiry…';
      try { const response = await fetch(form.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); if (!response.ok) throw new Error('Request failed'); status.textContent = 'Thank you. Your inquiry has been sent to our team.'; form.reset(); }
      catch { status.textContent = 'Your inquiry could not be sent. Please email or call us using the contact details below.'; }
      finally { submit.disabled = false; }
      return;
    }
    const subject = 'Solar consultation — ' + data.property;
    const body = `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nProperty: ${data.property}\n\n${data.message}`;
    const mailto = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Your inquiry is ready. Review and send it in your email app. If it did not open, ';
    const link = document.createElement('a'); link.href = mailto; link.textContent = 'open your email draft'; status.append(link, '.');
    location.href = mailto;
  });
})();
