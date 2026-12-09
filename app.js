/* 천안아산역 그랑시티 필하우스 · interaction */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var PHONE = '1533-9245';

  /* ---------- header ---------- */
  var hdr = $('#hdr');
  var onScroll = function () {
    if (window.scrollY > 40) hdr.classList.add('is-solid');
    else hdr.classList.remove('is-solid');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* smooth anchor offset */
  document.documentElement.style.scrollPaddingTop = 'calc(var(--hdr) + 8px)';

  /* ---------- reveal ---------- */
  if ('IntersectionObserver' in window) {
    var targets = $$('.sec__head, .shot, .prem, .facts, .com, .com__extra, .unit, .tabs, .price, .tblwrap, .pay, .video, .visit, .callband, .contact, .spec, .dong');
    targets.forEach(function (el) { el.classList.add('rv'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- unit tabs ---------- */
  var UNITS = {
    '84a': { tag: '판상형 4Bay · 침실3 + 알파룸', name: '84<sup>A</sup>', ex: '84.7493', sup: '113.7053', py: '34.40', ctr: '173.5148', cnt: '626세대', sale: '분양 558', svc: '11.586평 (확장형)', w: '4.6m', note: '남동·남서향 배치. 프리미엄키친·더블팬트리 등 주방 특화 옵션을 선택할 수 있습니다.' },
    '84b': { tag: '판상형 4Bay · 침실3 + 알파룸', name: '84<sup>B</sup>', ex: '84.9394', sup: '112.1241', py: '33.92', ctr: '172.0677', cnt: '263세대', sale: '분양 244', svc: '14.35평 (확장형)', w: '4.6m', note: '남동·남서향 배치. 안방특화(베타룸+드레스룸 / 더블드레스룸) 옵션을 선택할 수 있습니다.' },
    '84c': { tag: '이면조망 타워형 · 침실3 + 알파룸', name: '84<sup>C</sup>', ex: '84.8936', sup: '115.4173', py: '34.91', ctr: '175.3286', cnt: '272세대', sale: '분양 243', svc: '10.35평 (확장형)', w: '4.5m', note: '타워형 이면조망 배치. 그랜드마스터룸(360만원) 옵션, 침실2 붙박이장 무상 적용.' },
    '84d': { tag: '이면조망 타워형 · 침실3 + 알파룸', name: '84<sup>D</sup>', ex: '84.9855', sup: '115.7507', py: '35.01', ctr: '175.7269', cnt: '275세대', sale: '분양 237', svc: '12.33평 (확장형)', w: '4.5m', note: '타워형 이면조망 배치. 84D는 확장 서비스면적이 12.33평으로 넓은 편입니다.' },
    '103a': { tag: '판상형 4Bay · 침실3 + 알파룸', name: '103<sup>A</sup>', ex: '103.9572', sup: '137.7130', py: '41.68', ctr: '211.0779', cnt: '51세대', sale: '분양 51', svc: '—', w: '5.1m', note: '남동향 배치. 103타입 공급금액은 부가세가 포함된 금액입니다.' },
    '103b': { tag: '판상형 4Bay · 침실3 + 알파룸', name: '103<sup>B</sup>', ex: '103.9213', sup: '135.3774', py: '40.95', ctr: '208.7170', cnt: '47세대', sale: '분양 47', svc: '—', w: '5.1m', note: '남동향 배치. 103타입 공급금액은 부가세가 포함된 금액입니다.' }
  };

  function setUnit(key) {
    var d = UNITS[key]; if (!d) return;
    var img = $('#unitImg');
    img.src = 'plan-' + key + '.jpg';
    img.alt = key.toUpperCase() + ' 평면도';
    img.setAttribute('data-zoom', key.toUpperCase() + ' 평면도');
    $('#unitTag').textContent = d.tag;
    $('#unitName').innerHTML = d.name + ' 타입';
    $('#unitSpec').innerHTML =
      '<div><dt>전용면적</dt><dd>' + d.ex + '㎡</dd></div>' +
      '<div><dt>공급면적</dt><dd>' + d.sup + '㎡ <span class="dim">(' + d.py + '평)</span></dd></div>' +
      '<div><dt>계약면적</dt><dd>' + d.ctr + '㎡</dd></div>' +
      '<div><dt>세대수</dt><dd>' + d.cnt + ' <span class="dim">(' + d.sale + ')</span></dd></div>' +
      '<div><dt>서비스면적</dt><dd>' + d.svc + '</dd></div>' +
      '<div><dt>거실 전면폭</dt><dd>' + d.w + '</dd></div>';
    $('#unitNote').textContent = d.note;
  }
  $$('.tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.tab').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('is-on'); btn.setAttribute('aria-selected', 'true');
      $('#panel-unit').setAttribute('aria-labelledby', btn.id);
      setUnit(btn.getAttribute('data-type'));
    });
  });

  /* ---------- modals ---------- */
  var lastFocus = null;
  function openModal(id) {
    var m = $('#' + id); if (!m) return;
    lastFocus = document.activeElement;
    m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var f = m.querySelector('button, a'); if (f) f.focus({ preventScroll: true });
  }
  function closeModal(m) {
    m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (m.id === 'modalVideo') { var v = $('#modalVideoEl'); if (v) v.pause(); }
    if (m.id === 'modalReg') { /* keep values */ }
    if (lastFocus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  $$('[data-modal-close]').forEach(function (b) {
    b.addEventListener('click', function () { closeModal(b.closest('.modal')); });
  });
  $$('.modal').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target === m) closeModal(m); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var open = $('.modal.is-open'); if (open) closeModal(open);
      if (chat.classList.contains('is-open')) toggleChat(false);
    }
  });

  /* ---------- image zoom ---------- */
  document.addEventListener('click', function (e) {
    var z = e.target.closest('.zoomable'); if (!z) return;
    e.preventDefault();
    $('#zoomImg').src = z.currentSrc || z.src;
    $('#zoomImg').alt = z.alt || '';
    $('#zoomCap').textContent = z.getAttribute('data-zoom') || '';
    openModal('modalImg');
  });

  /* ---------- video ---------- */
  var inlineVideo = $('#promoVideo');
  $$('[data-video-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      openModal('modalVideo');
      var v = $('#modalVideoEl');
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
  });
  if (inlineVideo) {
    inlineVideo.addEventListener('play', function () {
      var box = inlineVideo.closest('[data-video-box]');
      if (box) box.classList.add('is-playing');
    });
  }

  /* ---------- contact form ---------- */
  var form = $('#regForm');
  if (form) {
    var dateEl = $('#fDate');
    var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
    dateEl.min = t.toISOString().slice(0, 10);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#fName').value.trim();
      var tel = $('#fTel').value.replace(/[^0-9]/g, '');
      var type = $('#fType').value;
      var date = $('#fDate').value;
      var agree = $('#fAgree').checked;
      var err = $('#formErr');
      if (name.length < 1) { err.textContent = '성함을 입력해 주세요.'; $('#fName').focus(); return; }
      if (tel.length < 9 || tel.length > 11) { err.textContent = '연락처를 정확히 입력해 주세요. (예: 010-0000-0000)'; $('#fTel').focus(); return; }
      if (!agree) { err.textContent = '개인정보 수집·이용에 동의해 주세요.'; $('#fAgree').focus(); return; }
      err.textContent = '';
      var when = date ? date.replace(/-/g, '.') : '미정';
      $('#regDoneP').innerHTML =
        '<b>' + esc(name) + '</b>님, 남겨주신 내용을 확인했습니다.<br>관심 평형 <b>' + esc(type) + '</b> · 희망 방문일 <b>' + when + '</b>';
      openModal('modalReg');
      form.reset();
    });
    $('#fTel').addEventListener('input', function () {
      var v = this.value.replace(/[^0-9]/g, '').slice(0, 11);
      if (v.length >= 10) v = v.replace(/(\d{3})(\d{3,4})(\d{4})/, '$1-$2-$3');
      else if (v.length > 6) v = v.replace(/(\d{2,3})(\d{3,4})(\d+)/, '$1-$2-$3');
      this.value = v;
    });
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- chatbot ---------- */
  var chat = $('#chatPanel');
  var btn = $('#chatBtn');
  var body = $('#chatBody');
  var quick = $('#chatQuick');
  var input = $('#chatInput');
  var started = false;

  var EXTRA = [
    {
      i: 100, t: '대출·계약', q: '계약금과 납부 일정은 어떻게 되나요?',
      a: '계약금 5%, 중도금 60%(6회, 각 10%), 잔금 35% 구조입니다.\n계약 시 500만원을 납부하고, 중도금은 2027.03.22 / 2027.07.20 / 2027.11.22 / 2028.04.20 / 2028.09.20 / 2029.02.20에 각 10%씩, 잔금은 입주 시(2029년 8월 예정) 납부합니다.',
      k: ['계약금', '중도금', '잔금', '납부', '납부일정', '분납', '계약', '일정']
    },
    {
      i: 101, t: '대출·계약', q: '중도금 대출은 어떻게 되나요?',
      a: '중도금은 60%를 6회로 나누어 납부하는 구조입니다.\n중도금 대출의 가능 여부·한도·금리는 금융기관 심사와 정책에 따라 달라지므로, 정확한 내용은 대표번호 1533-9245로 문의해 주시기 바랍니다.',
      k: ['대출', '중도금대출', '이자', '금리', '융자', '자금']
    }
  ];
  var DATA = (window.QA || []).concat(EXTRA);
  var CATS = (window.QA_CATS || []).concat([{ n: '대출·계약', i: [100, 101] }]);

  function norm(s) {
    return String(s).toLowerCase().replace(/[\s\.\,\?\!\~\(\)\[\]\-·'"”’]/g, '');
  }

  function search(text) {
    var n = norm(text);
    if (!n) return null;
    var best = null, bestScore = 0;
    DATA.forEach(function (d) {
      var score = 0, hits = 0;
      d.k.forEach(function (kw) {
        var k = norm(kw);
        if (k.length < 2 || n.indexOf(k) < 0) return;
        hits++;
        score += k.length >= 4 ? 6 : (k.length === 3 ? 4.5 : 3);
      });
      if (hits > 1) score += (hits - 1) * 1.5;
      // question text overlap
      var qn = norm(d.q);
      if (qn.indexOf(n) > -1 && n.length >= 3) score += 4;
      if (score > bestScore) { bestScore = score; best = d; }
    });
    return bestScore >= 3 ? best : null;
  }

  function bubble(html, who) {
    var wrap = document.createElement('div');
    wrap.className = 'msg' + (who === 'me' ? ' msg--me' : '');
    if (who !== 'me') {
      var av = document.createElement('div');
      av.className = 'msg__av'; av.textContent = 'G';
      wrap.appendChild(av);
    }
    var b = document.createElement('div');
    b.className = 'msg__b';
    b.innerHTML = html;
    wrap.appendChild(b);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
    return b;
  }

  function answer(d) {
    var a = d.a.split('\n').filter(Boolean).map(function (line) {
      return '<p>' + esc(line) + '</p>';
    }).join('');
    return '<p style="font-size:11px;color:#a8843f;font-weight:700;margin-bottom:6px">' + esc(d.t) + ' · ' + esc(d.q) + '</p>' + a;
  }

  function fallback(text) {
    return '<p>죄송합니다. 질문하신 내용은 아직 자동 응답에 없습니다.</p>' +
      '<p>대표번호 <span class="hl">' + PHONE + '</span>로 전화 주시면 담당자가 바로 안내해 드립니다.</p>' +
      '<a class="chat__call" href="tel:15339245">☎ ' + PHONE + ' 전화 상담</a>';
  }

  function callOut() {
    return '<div class="msg__btns"><a class="chat__call" href="tel:15339245">☎ ' + PHONE + ' 전화 상담</a></div>';
  }

  function ask(text) {
    bubble(esc(text), 'me');
    var d = search(text);
    var typing = bubble('<p style="color:#b3a98f">···</p>');
    setTimeout(function () {
      typing.innerHTML = d ? (answer(d) + (d.i >= 100 || d.i === 14 || d.i === 15 ? callOut() : '')) : fallback(text);
      body.scrollTop = body.scrollHeight;
    }, 380);
  }

  function showCat(name) {
    var cat = CATS.filter(function (c) { return c.n === name; })[0];
    if (!cat) return;
    bubble(esc(name + ' 관련 질문입니다. 궁금한 항목을 눌러 주세요.'), 'bot');
    var html = '<div class="msg__btns">' + cat.i.map(function (id) {
      var d = DATA[id]; if (!d) return '';
      return '<button type="button" data-q="' + esc(d.q) + '">' + esc(d.q) + '</button>';
    }).join('') + '</div>';
    bubble(html, 'bot');
  }

  function welcome() {
    bubble(
      '<p><b>천안아산역 그랑시티 필하우스</b> 상담 챗봇입니다.</p>' +
      '<p>사업개요·입지·평면·분양가·커뮤니티 등 자주 묻는 질문에 바로 답해 드립니다. 아래 주제를 누르시거나 궁금한 점을 입력해 주세요.</p>',
      'bot'
    );
  }

  function buildQuick() {
    var names = ['사업개요', '입지·교통', '평면·타입', '분양가·계약', '단지·커뮤니티', '대출·계약', '유상옵션'];
    quick.innerHTML = names.map(function (n) {
      return '<button type="button" data-cat="' + esc(n) + '">' + esc(n) + '</button>';
    }).join('') +
      '<button type="button" data-call="1">☎ 전화 상담</button>';
  }

  function toggleChat(open) {
    var isOpen = typeof open === 'boolean' ? open : !chat.classList.contains('is-open');
    chat.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('chat-open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    chat.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) {
      if (!started) { started = true; welcome(); }
      setTimeout(function () { input.focus({ preventScroll: true }); }, 320);
    }
  }

  btn.addEventListener('click', function () { toggleChat(); });
  $('#chatClose').addEventListener('click', function () { toggleChat(false); });

  quick.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-call')) { window.location.href = 'tel:15339245'; return; }
    var cat = b.getAttribute('data-cat');
    bubble(esc(cat), 'me');
    setTimeout(function () { showCat(cat); }, 260);
  });

  body.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-q]'); if (!b) return;
    ask(b.getAttribute('data-q'));
  });

  $('#chatForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (!v) return;
    input.value = '';
    ask(v);
  });

  buildQuick();

  /* deep link: #contact focuses name */
  if (location.hash === '#contact') {
    setTimeout(function () { var f = $('#fName'); if (f) f.focus({ preventScroll: true }); }, 600);
  }
})();
