/* 천안아산역 그랑시티 필하우스 · interaction */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var PHONE = '1533-9245';
  var SITE = 'https://viewpointlab.github.io/grandcity-feelhaus/';

  /* ---------- smart card config (담당자 성함·직통번호만 여기서 바꾸면 됩니다) ---------- */
  var CARD = {
    org: '천안아산역 그랑시티 필하우스 분양상담실',
    name: '분양상담실',
    title: '천안아산역 그랑시티 필하우스 담당',
    tel: '1533-9245',
    sms: '1533-9245'
  };
  var telDigits = function (s) { return String(s).replace(/[^0-9]/g, ''); };
  (function renderCard() {
    $$('[data-card-org]').forEach(function (el) { el.textContent = CARD.org; });
    $$('[data-card-name]').forEach(function (el) { el.textContent = CARD.name; });
    $$('[data-card-title]').forEach(function (el) { el.textContent = CARD.title; });
    $$('[data-card-tel]').forEach(function (el) { el.textContent = CARD.tel; });
    $$('[data-card-call]').forEach(function (a) { a.href = 'tel:' + telDigits(CARD.tel); });
    $$('[data-card-sms]').forEach(function (a) { a.href = 'sms:' + telDigits(CARD.sms); });
  })();

  /* ---------- header ---------- */
  var hdr = $('#hdr');
  var onScroll = function () {
    if (window.scrollY > 40) hdr.classList.add('is-solid');
    else hdr.classList.remove('is-solid');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* smooth anchor offset */
  document.documentElement.style.scrollPaddingTop = 'calc(var(--hdr) + 24px)';

  /* ---------- header scrollspy (rounded pill current section) ---------- */
  var NAV_SECTIONS = [
    ['top', 'top'], ['numbers', 'top'], ['quick', 'top'], ['summary', 'summary'],
    ['location', 'location'], ['site', 'site'], ['community', 'community'],
    ['unit', 'unit'], ['price', 'price'], ['visit', 'visit']
  ];
  var navLinks = $$('.hdr__nav a[data-spy]');
  var spyTick = false;
  function spy() {
    spyTick = false;
    var off = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'), 10) || 80) + 70;
    var cur = 'top';
    NAV_SECTIONS.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && el.getBoundingClientRect().top <= off) cur = pair[1];
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('is-cur', a.getAttribute('data-spy') === cur);
    });
  }
  window.addEventListener('scroll', function () {
    if (!spyTick) { spyTick = true; requestAnimationFrame(spy); }
  }, { passive: true });
  window.addEventListener('resize', spy, { passive: true });
  window.addEventListener('load', spy);
  spy();

  /* ---------- reveal ---------- */
  if ('IntersectionObserver' in window) {
    var targets = $$('.sec__head, .shot, .prem, .facts, .com, .com__extra, .unit, .tabs, .price, .tblwrap, .pay, .video, .visit, .callband, .contact, .spec, .dong, .nums, .qnav, .scardwrap');
    targets.forEach(function (el) { el.classList.add('rv'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- number count-up (스크롤 진입 시 타라라락) ---------- */
  (function () {
    var els = $$('[data-count]');
    if (!els.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    function comma(s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
    function shape(el, v) {
      var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
      var pre = el.getAttribute('data-prefix') || '';
      return pre + comma(dec ? v.toFixed(dec) : String(Math.round(v)));
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        var node = el.__cnt;
        if (!node) return;
        var to = parseFloat(el.getAttribute('data-count')) || 0;
        var dur = parseInt(el.getAttribute('data-dur') || '1350', 10);
        var t0 = 0;
        var finish = function () {
          node.nodeValue = shape(el, to);
          if (el.__fix) {
            el.style.width = '';
            el.style.display = '';
            el.style.textAlign = '';
            el.__fix = false;
          }
        };
        requestAnimationFrame(function frame(ts) {
          if (!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / dur);
          var k = 1 - Math.pow(1 - p, 5);   /* 부드럽게 빠져나가는 이징 */
          if (p < 1) {
            node.nodeValue = shape(el, to * k);
            requestAnimationFrame(frame);
          } else finish();
        });
      });
    }, { threshold: 0.4, rootMargin: '0px 0px -6% 0px' });

    els.forEach(function (el) {
      var node = el.firstChild;
      if (!node || node.nodeType !== 3 || isNaN(parseFloat(el.getAttribute('data-count')))) return;
      /* 카드 밖(히어로 배지)에서는 글자 폭이 변해 줄이 밀리지 않도록 자리를 미리 잡아 둡니다 */
      if (!el.closest || !el.closest('.num')) {
        var w = el.getBoundingClientRect().width;
        if (w > 0) {
          el.style.display = 'inline-block';
          el.style.width = Math.ceil(w) + 'px';
          el.style.textAlign = 'right';
          el.__fix = true;
        }
      }
      el.__cnt = node;
      node.nodeValue = shape(el, 0);   /* JS가 도는 동안에만 0에서 시작 */
      io.observe(el);
    });
  })();

  /* ---------- hero marquee ticker ---------- */
  (function () {
    var box = $('.ticker');
    if (!box) return;
    var track = $('.ticker__track', box);
    var base = $('.ticker__grp', box);
    if (!track || !base) return;

    var source = $$('.ticker__it', base).map(function (el) { return el.cloneNode(true); });
    if (!source.length) return;

    function fill(group) {
      group.innerHTML = '';
      source.forEach(function (el) { group.appendChild(el.cloneNode(true)); });
    }

    function build() {
      var vw = box.offsetWidth || window.innerWidth;
      if (!vw) return;
      fill(base);
      var guard = 0;
      while (base.getBoundingClientRect().width < vw && guard < 16) {
        source.forEach(function (el) { base.appendChild(el.cloneNode(true)); });
        guard++;
      }
      var twin = base.cloneNode(true);
      track.innerHTML = '';
      track.appendChild(base);
      track.appendChild(twin);

      var w = base.getBoundingClientRect().width;
      if (!w) return;
      var speed = 72; /* px / 초 — 너무 빠르지 않게 */
      var dur = Math.max(22, w / speed);
      box.style.setProperty('--dur', dur.toFixed(2) + 's');
      box.style.setProperty('--shift', (-w).toFixed(2) + 'px');
      box.classList.add('is-ready');
    }

    build();
    window.addEventListener('load', function () {
      box.classList.remove('is-ready');
      build();
    });
    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        box.classList.remove('is-ready');
        build();
      }, 220);
    }, { passive: true });
  })();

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
    if (m.id === 'modalImg') {
      var zi = $('#zoomImg'); if (zi) zi.classList.remove('is-2x');
      var zb = $('[data-zoom-toggle]');
      if (zb) { zb.setAttribute('aria-pressed', 'false'); zb.textContent = '확대 2×'; }
    }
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
      var open = $('.modal.is-open');
      if (open) {
        var hide = $('#joinHide');
        if (open.id === 'modalJoin' && hide && hide.checked) storeJoinHide();
        closeModal(open);
      }
      if (chat.classList.contains('is-open')) toggleChat(false);
    }
  });

  /* ---------- interest popup (auto + button) ---------- */
  var JOIN_KEY = 'gcJoinHideUntil';
  function joinHidden() {
    try { var v = localStorage.getItem(JOIN_KEY); return !!v && Date.now() < parseInt(v, 10); } catch (e) { return false; }
  }
  function storeJoinHide() {
    try { localStorage.setItem(JOIN_KEY, String(Date.now() + 24 * 60 * 60 * 1000)); } catch (e) {}
  }
  function openJoin() {
    var open = $('.modal.is-open');
    if (open) closeModal(open);
    openModal('modalJoin');
  }
  $$('[data-reg-open]').forEach(function (b) { b.addEventListener('click', openJoin); });
  $$('[data-card-open]').forEach(function (b) {
    b.addEventListener('click', function () { openModal('modalCard'); });
  });
  $$('[data-chat-open]').forEach(function (b) {
    b.addEventListener('click', function () { toggleChat(true); });
  });
  $$('[data-join-close]').forEach(function (b) {
    b.addEventListener('click', function () {
      var hide = $('#joinHide');
      if (hide && hide.checked) storeJoinHide();
      closeModal($('#modalJoin'));
    });
  });
  $$('#modalJoin [data-modal-close]').forEach(function (b) {
    b.addEventListener('click', function () {
      var hide = $('#joinHide');
      if (hide && hide.checked) storeJoinHide();
    });
  });
  if (!joinHidden() && location.hash.indexOf('#contact') !== 0) {
    setTimeout(function () {
      if (!$('.modal.is-open') && !document.body.classList.contains('chat-open')) openJoin();
    }, 1100);
  }

  /* ---------- image zoom ---------- */
  function resetZoomBtn() {
    var zi = $('#zoomImg'), zb = $('[data-zoom-toggle]');
    if (zi) {
      zi.classList.remove('is-2x');
      var fig0 = zi.closest('figure');
      if (fig0) { fig0.scrollLeft = 0; fig0.scrollTop = 0; }
    }
    if (zb) { zb.setAttribute('aria-pressed', 'false'); zb.textContent = '확대 2×'; }
  }
  document.addEventListener('click', function (e) {
    var z = e.target.closest('.zoomable'); if (!z) return;
    e.preventDefault();
    $('#zoomImg').src = z.currentSrc || z.src;
    $('#zoomImg').alt = z.alt || '';
    $('#zoomCap').textContent = z.getAttribute('data-zoom') || '';
    resetZoomBtn();
    openModal('modalImg');
  });
  var zoomToggle = $('[data-zoom-toggle]');
  if (zoomToggle) {
    zoomToggle.addEventListener('click', function () {
      var zi = $('#zoomImg'); if (!zi) return;
      var on = zi.classList.toggle('is-2x');
      zoomToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      zoomToggle.textContent = on ? '원래 크기' : '확대 2×';
      var fig = zi.closest('figure');
      if (on && fig) {
        fig.scrollLeft = Math.max(0, (zi.clientWidth - fig.clientWidth) / 2);
        fig.scrollTop = Math.max(0, (zi.clientHeight - fig.clientHeight) / 2);
      } else if (fig) {
        fig.scrollLeft = 0; fig.scrollTop = 0;
      }
    });
  }

  /* ---------- 입지 개념도: 지구 선택 ---------- */
  var mapInfo = $('#mapInfo');
  var mapDesc = {
    '휴대지구': '휴대지구 · 사업지(공동 1BL) · 4,626세대',
    '세교지구': '세교지구 · 5,128세대 계획',
    '신방신흥지구': '신방신흥지구 · 7,594세대 계획',
    '탕정지구': '탕정지구 · 산업 배후 주거축',
    '신방통정지구': '신방통정지구 · 신방신흥지구 인접 생활권'
  };
  function pickDistrict(name) {
    if (!name) return;
    $$('#mapRegion .gm-d').forEach(function (g) {
      g.classList.toggle('is-on', g.getAttribute('data-name') === name);
    });
    $$('#mapRegion .chip').forEach(function (c) {
      c.classList.toggle('is-on', c.getAttribute('data-dist') === name);
    });
    if (mapInfo) mapInfo.textContent = mapDesc[name] || name;
  }
  $$('#mapRegion .gm-d').forEach(function (g) {
    var name = g.getAttribute('data-name');
    g.addEventListener('click', function () { pickDistrict(name); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickDistrict(name); }
    });
  });
  $$('#mapRegion .chip').forEach(function (c) {
    c.addEventListener('click', function () { pickDistrict(c.getAttribute('data-dist')); });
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

  function formatTel() {
    var v = this.value.replace(/[^0-9]/g, '').slice(0, 11);
    if (v.length >= 10) v = v.replace(/(\d{3})(\d{3,4})(\d{4})/, '$1-$2-$3');
    else if (v.length > 6) v = v.replace(/(\d{2,3})(\d{3,4})(\d+)/, '$1-$2-$3');
    this.value = v;
  }

  /* ---------- popup join form ---------- */
  var jf = $('#joinForm');
  if (jf) {
    jf.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#jName').value.trim();
      var tel = $('#jTel').value.replace(/[^0-9]/g, '');
      var type = $('#jType').value;
      var agree = $('#jAgree').checked;
      var err = $('#joinErr');
      if (name.length < 1) { err.textContent = '성함을 입력해 주세요.'; $('#jName').focus(); return; }
      if (tel.length < 9 || tel.length > 11) { err.textContent = '연락처를 정확히 입력해 주세요. (예: 010-0000-0000)'; $('#jTel').focus(); return; }
      if (!agree) { err.textContent = '개인정보 수집·이용에 동의해 주세요.'; $('#jAgree').focus(); return; }
      err.textContent = '';
      $('#regDoneP').innerHTML =
        '<b>' + esc(name) + '</b>님, 남겨주신 내용을 확인했습니다.<br>관심 타입 <b>' + esc(type) + '</b> · 대표번호 <b>1533-9245</b>로 바로 안내드립니다.';
      jf.reset();
      closeModal($('#modalJoin'));
      openModal('modalReg');
    });
    $('#jTel').addEventListener('input', formatTel);
  }

  /* ---------- smart card actions ---------- */
  var toastEl = $('#toast'), toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }
  function fallbackCopy() {
    var ta = document.createElement('textarea');
    ta.value = SITE;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('링크가 복사되었습니다.'); }
    catch (e) { toast('주소창의 링크를 복사해 주세요.'); }
    document.body.removeChild(ta);
  }
  function copyLink() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SITE).then(function () { toast('링크가 복사되었습니다. 붙여넣기로 공유하세요.'); }, fallbackCopy);
    } else fallbackCopy();
  }
  $$('[data-card-copy]').forEach(function (b) { b.addEventListener('click', copyLink); });
  $$('[data-card-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      var data = {
        title: '천안아산역 그랑시티 필하우스',
        text: '천안아산역 그랑시티 필하우스 분양 문의 1533-9245',
        url: SITE
      };
      if (navigator.share) { navigator.share(data).catch(function () {}); }
      else copyLink();
    });
  });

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
    $('#fTel').addEventListener('input', formatTel);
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
