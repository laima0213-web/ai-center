/* 은혜님 AI 비서실 — app.js */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var LS_TASKS = 'ai-center.tasks.v1';
  var LS_MEMO = 'ai-center.memo.v1';

  /* ---------------- 비서 정보 ---------------- */
  var ROLES = {
    haping: {
      emoji: '💚', name: '하핑 비서실장', role: '어려운 일 · 우리 앱 전담',
      tint: '#e8f7f0'
    },
    food: {
      emoji: '💛', name: '키링', role: '식단·냉장고 비서 · 4인 가족 저녁 메뉴',
      tint: '#fff4dd', accent: '#b07d13',
      placeholder: '예) 냉장고에 남은 재료로 내일 저녁 뭐 해 먹지?',
      presets: [
        { t: '15분 저녁 메뉴 3가지',
          q: '우리 집은 어른 2명, 초5·초2 딸 둘, 모두 4인 가족이야. 아이들도 잘 먹고 15분 안에 끝나는 저녁 메뉴 3가지를 추천해 줘. 주재료와 필요한 양념도 같이 알려 줘.' },
        { t: '냉장고 파먹기 반찬 5가지',
          q: '냉장고에 돼지고기·두부·계란·양파·애호박·김치가 있어. 초등학생 딸 둘과 남편이 같이 먹을 저녁 반찬 5가지랑 필요한 양념 분량을 알려 줘.' },
        { t: '4인 일주일 장보기 목록',
          q: '4인 가족(어른 2, 초5·초2) 일주일 저녁 메뉴를 먼저 짜고, 그 메뉴에 맞춰 장보기 목록을 정리해 줘. 5만 원 안쪽으로 맞추고 아이들 간식도 조금 넣어 줘.' }
      ]
    },
    study: {
      emoji: '🧡', name: '제미나이', role: '공부·독서 비서 · 초5 윤 · 초2 봄 눈높이',
      tint: '#fff0e2', accent: '#b4661d',
      placeholder: '예) 초5가 분수를 어려워해. 어떻게 설명해 주면 좋을까?',
      presets: [
        { t: '초5 눈높이 설명 (광합성)',
          q: '초5 여자아이가 광합성을 어려워해. 초5 눈높이로 3문장으로 설명하고, 집에서 해 볼 수 있는 쉬운 실험 하나를 알려 줘.' },
        { t: '초2 독후감 200자 예시',
          q: '초2 여자아이 독후감 숙제를 도와줘. 책은 책제목을 넣을게. 아이가 직접 쓴 것처럼 200자 정도로 읽은 느낌·기억나는 장면·나의 다짐 순서로 예시를 하나 보여 줘.' },
        { t: '자매 집콕 학습 놀이 20분',
          q: '초5·초2 자매가 같이 할 수 있는 20분짜리 집콕 학습 놀이를 하나 추천해 줘. 수학과 과학을 섞어서, 준비물은 집에 있는 것만으로.' }
      ]
    },
    write: {
      emoji: '💜', name: '챗GPT', role: '클립·글쓰기 비서 · 오늘클립 해시태그·리뷰',
      tint: '#f5eefc', accent: '#6b3fa0',
      placeholder: '예) 이번 주 오늘클립 영상 소개 문구 다듬어 줘',
      presets: [
        { t: '클립 해시태그 10개',
          q: '네이버 클립 영상 설명에 넣을 해시태그 10개를 만들어 줘. 경남 양산·부산 근교 가볼 만한 곳, 가족 나들이, 먹거리 중심으로.' },
        { t: '체험단 리뷰 300자',
          q: '카카오 선물 체험단에 당첨돼 제품을 받았어. 과장 없이 자연스러운 구매 리뷰를 300자로 써 줘. 두 아이를 키우는 엄마 입장에서 좋았던 점과 아쉬운 점을 같이.' },
        { t: '오늘클립 소개 문구 3종',
          q: '네이버 오늘클립 챌린지에 올릴 짧은 소개 문구를 30자·60자·100자 세 가지 버전으로 써 줘. 경남 양산 나들이 영상이야.' }
      ]
    },
    life: {
      emoji: '🩵', name: '부이 (Vooy)', role: '생활·검색 비서 · 생활·건강·상식',
      tint: '#e9f5ff', accent: '#1e6b96',
      placeholder: '예) 아이 해열제 교차 복용 간격 알려 줘',
      presets: [
        { t: '아이 열 38.9도 대처법',
          q: '초5·초2 아이가 갑자기 열이 38.9도야. 해열제 교차 복용 간격과 집에서 해 줄 수 있는 조치, 병원에 가야 하는 기준을 알려 줘.' },
        { t: '위 약한 사람 비타민C',
          q: '위가 약한 30대 후반 여성이 비타민C 1,000mg을 먹어도 될까? 위에 부담이 덜한 복용법과 대안을 알려 줘.' },
        { t: '양산 주말 실내 나들이 3곳',
          q: '경남 양산에서 가족 4명(어른 2, 초5·초2)이 주말에 갈 만한 실내 체험 장소 3곳을 추천해 줘. 주차가 편한 곳으로.' }
      ]
    },
    cue: {
      emoji: '💙', name: 'Cue', role: '빠른검색 비서 · 장소·최저가·예약',
      tint: '#e6efff', accent: '#1d4ed8',
      placeholder: '예) 양산에서 주말에 애들 데리고 갈 실내 체험 3곳 찾아줘',
      presets: [
        { t: '주말 실내 나들이 3곳 (영업시간·주차)',
          q: '경남 양산·부산 근교에서 초5·초2 아이와 주말에 갈 만한 실내 체험 장소 3곳을 찾아줘. 이번 주 토요일 영업시간, 입장료, 주차 가능 여부까지 같이 알려 줘.' },
        { t: '이번 주 장보기 최저가 비교',
          q: '이번 주 장보기 목록이야: 돼지고기 1kg, 계란 30구, 우유 2L, 김치 1kg, 사과 1봉. 네이버에서 지금 가장 싼 상품으로 찾아서 배송비 포함 총액 순으로 비교해 줘.' },
        { t: '오늘 받을 수 있는 아이 해열제',
          q: '초2 아이 해열제(아세트아미노펜 시럽)를 오늘 바로 받을 수 있는 곳을 찾아줘. 가격과 도착 예정 시간을 같이 알려 줘.' }
      ]
    }
  };

  var AI_URL = {
    gemini: 'https://gemini.google.com/app',
    chatgpt: 'https://chatgpt.com/',
    cue: 'https://cue.im/'
  };

  var APPS = [
    { emoji: '🏠', name: '윤봄패밀리', url: 'https://laima0213-web.github.io/family-dashboard/' },
    { emoji: '💚', name: '하핑 비서실', url: 'https://laima0213-web.github.io/haping-office/' },
    { emoji: '💰', name: '우리집 가계부', url: 'https://laima0213-web.github.io/my-budget/' },
    { emoji: '📚', name: '학원 스케줄', url: 'https://laima0213-web.github.io/academy-schedule/' },
    { emoji: '🧊', name: '은혜네 냉장고', url: 'https://laima0213-web.github.io/my-fridge/' },
    { emoji: '🐰', name: '비밀 아지트', url: 'https://laima0213-web.github.io/yunbom-agit/' }
  ];

  var ST = {
    wait:  { n: '대기', c: 'wait',  i: '⏳' },
    doing: { n: '진행', c: 'doing', i: '🔄' },
    done:  { n: '완료', c: 'done',  i: '✅' }
  };
  var ORDER = ['wait', 'doing', 'done'];

  /* ---------------- 저장 ---------------- */
  var tasks = readJSON(LS_TASKS, []);
  var memo = '';
  try { memo = localStorage.getItem(LS_MEMO) || ''; } catch (e) { memo = ''; }

  function readJSON(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      return Array.isArray(v) ? v : fallback;
    } catch (e) { return fallback; }
  }
  function saveTasks() {
    try { localStorage.setItem(LS_TASKS, JSON.stringify(tasks)); } catch (e) {}
  }
  function saveMemo() {
    try { localStorage.setItem(LS_MEMO, memo); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function counts() {
    var c = { wait: 0, doing: 0, done: 0 };
    tasks.forEach(function (t) { if (c[t.status] != null) c[t.status]++; });
    return c;
  }

  /* ---------------- 현황판 ---------------- */
  function renderBoard() {
    var c = counts();
    var w = $('#cWait'), d = $('#cDoing'), n = $('#cDone');
    if (w) w.textContent = c.wait;
    if (d) d.textContent = c.doing;
    if (n) n.textContent = c.done;
  }

  var memoInput = $('#memoInput');
  if (memoInput) {
    memoInput.value = memo;
    memoInput.addEventListener('input', function () {
      memo = memoInput.value;
      saveMemo();
    });
  }

  /* ---------------- 시트 ---------------- */
  var sheet = $('#sheet');
  var backdrop = $('#backdrop');
  var sBody = $('#sBody');
  var sheetOpen = false;
  var currentRole = null;
  var filter = 'all';

  function updateDock(role) {
    $$('#dock button').forEach(function (b) {
      var on = (role === 'home' || !role) ? b.dataset.role === 'home' : b.dataset.role === role;
      b.classList.toggle('on', on);
    });
  }

  function openSheet(role, opts) {
    opts = opts || {};
    var r = ROLES[role];
    if (!r) return;
    if (window.AICloseChat) window.AICloseChat();
    currentRole = role;
    filter = opts.filter || 'all';

    $('#sEmoji').textContent = r.emoji;
    $('#sEmoji').style.background = r.tint || '#eef7f2';
    $('#sName').textContent = r.name;
    $('#sRole').textContent = r.role;

    sBody.innerHTML = (role === 'haping') ? hapingHTML() : specialistHTML(r);
    sBody.scrollTop = 0;

    if (role === 'haping') renderTasks();

    backdrop.classList.add('on');
    sheet.classList.add('on');
    if (toastEl) toastEl.classList.add('up');
    if (!sheetOpen) {
      sheetOpen = true;
      try { history.pushState({ aiCenterSheet: 1 }, ''); } catch (e) {}
    }
    updateDock(role);

    if (opts.focus) {
      window.setTimeout(function () {
        var el = $('#newTask');
        if (el) el.focus();
      }, 330);
    }
  }

  function closeSheet(viaPop) {
    if (!sheetOpen) return;
    sheetOpen = false;
    backdrop.classList.remove('on');
    sheet.classList.remove('on');
    if (toastEl) toastEl.classList.remove('up');
    updateDock(null);
    if (!viaPop) { try { history.back(); } catch (e) {} }
  }

  window.addEventListener('popstate', function () {
    if (sheetOpen) closeSheet(true);
  });
  window.AICloseSheet = function () { closeSheet(true); };

  function specialistHTML(r) {
    var cards = r.presets.map(function (p, i) {
      return '<button class="qcard" type="button" data-q="' + esc(p.q) + '">' +
        '<span class="qn">' + (i + 1) + '</span><span>' + esc(p.t) + '</span></button>';
    }).join('');

    return '' +
      '<div class="s-sec">자주 쓰는 질문 <span class="s-hint">누르면 아래 칸에 담겨요</span></div>' +
      '<div class="qlist">' + cards + '</div>' +
      '<div class="s-sec">직접 물어보기</div>' +
      '<textarea id="qInput" class="q-input" rows="3" maxlength="600" placeholder="' + esc(r.placeholder) + '"></textarea>' +
      '<div class="ai-row three">' +
        '<a class="btn gem" href="' + AI_URL.gemini + '" target="_blank" rel="noopener" data-ai="gemini">💠 제미나이</a>' +
        '<a class="btn gpt" href="' + AI_URL.chatgpt + '" target="_blank" rel="noopener" data-ai="chatgpt">🟢 챗GPT</a>' +
        '<a class="btn cue" href="' + AI_URL.cue + '" target="_blank" rel="noopener" data-ai="cue">💙 Cue</a>' +
      '</div>' +
      '<div class="ai-row">' +
        '<button class="btn ghost" type="button" data-copy="kiring">📋 키링용 복사</button>' +
        '<button class="btn ghost" type="button" data-copy="bui">📋 부이용 복사</button>' +
      '</div>' +
      '<p class="s-note">질문에는 우리 집 정보(어른 2 · 초5 윤 · 초2 봄)가 담겨 있어요. 위 버튼을 누르면 질문이 자동으로 복사되고 앱이 새 창에서 열려요 — 붙여넣기만 하면 돼요.</p>';
  }

  function hapingHTML() {
    var apps = APPS.map(function (a) {
      return '<a class="app" href="' + a.url + '" target="_blank" rel="noopener">' +
        '<span class="ai">' + a.emoji + '</span><span>' + esc(a.name) + '</span></a>';
    }).join('');

    return '' +
      '<div class="hero"><p>어려운 일·우리 앱 수정은 <b>채팅으로 하핑이에게</b> 그대로 말해 주세요. 가벼운 질문은 키링·제미나이·부이·챗GPT·Cue에게 맡기면 돼요.</p></div>' +
      '<div class="s-sec">오늘 할 일 <span class="s-hint" id="taskCount"></span></div>' +
      '<div class="fchips" id="fchips"></div>' +
      '<div id="taskList"></div>' +
      '<div class="addrow">' +
        '<input id="newTask" class="t-input" type="text" maxlength="60" placeholder="할 일을 적어 주세요 (예: 윤이 독후감 같이 쓰기)">' +
        '<button class="t-add" id="addTask" type="button">추가</button>' +
      '</div>' +
      '<div class="s-sec">우리 앱 바로가기</div>' +
      '<div class="apps">' + apps + '</div>' +
      '<p class="s-note">앱은 새 창에서 열려요. 폰 홈 화면에 추가해 두면 한 번에 열려요.</p>';
  }

  /* ---------------- 할 일 ---------------- */
  function renderTasks() {
    var box = $('#taskList');
    if (!box) return;

    var list = tasks.filter(function (t) { return filter === 'all' || t.status === filter; });

    if (list.length === 0) {
      box.innerHTML = '<div class="empty">' +
        (tasks.length === 0
          ? '아직 할 일이 없어요.<br>아래 칸에 적고 <b>추가</b>를 눌러 주세요.'
          : '이 상태의 할 일이 없어요.') +
        '</div>';
    } else {
      box.innerHTML = list.map(function (t) {
        var s = ST[t.status] || ST.wait;
        return '<div class="trow ' + t.status + '">' +
          '<button class="tstat ' + s.c + '" type="button" data-id="' + t.id + '">' + s.i + ' ' + s.n + '</button>' +
          '<span class="ttxt">' + esc(t.text) + '</span>' +
          '<button class="tdel" type="button" data-id="' + t.id + '" aria-label="할 일 삭제">✕</button>' +
          '</div>';
      }).join('');
    }

    var fc = $('#fchips');
    if (fc) {
      var c = counts();
      var items = [
        { k: 'all', n: '전체', v: tasks.length },
        { k: 'wait', n: '대기', v: c.wait },
        { k: 'doing', n: '진행', v: c.doing },
        { k: 'done', n: '완료', v: c.done }
      ];
      fc.innerHTML = items.map(function (it) {
        return '<button class="fchip ' + (filter === it.k ? 'on' : '') + '" type="button" data-f="' + it.k + '">' +
          it.n + ' <b>' + it.v + '</b></button>';
      }).join('');
    }

    var tc = $('#taskCount');
    if (tc) {
      var k = counts();
      tc.textContent = '대기 ' + k.wait + ' · 진행 ' + k.doing + ' · 완료 ' + k.done;
    }
  }

  function addTask() {
    var input = $('#newTask');
    if (!input) return;
    var text = input.value.trim();
    if (!text) { input.focus(); return; }
    tasks.unshift({
      id: 't' + Date.now() + Math.floor(Math.random() * 1000),
      text: text,
      status: 'wait',
      createdAt: Date.now()
    });
    saveTasks();
    input.value = '';
    if (filter !== 'all' && filter !== 'wait') filter = 'all';
    renderTasks();
    renderBoard();
    toast('할 일을 추가했어요');
  }

  function cycleTask(id) {
    var t = null;
    for (var i = 0; i < tasks.length; i++) { if (String(tasks[i].id) === String(id)) { t = tasks[i]; break; } }
    if (!t) return;
    var idx = ORDER.indexOf(t.status);
    t.status = ORDER[(idx + 1) % ORDER.length];
    saveTasks();
    renderTasks();
    renderBoard();
  }

  function removeTask(id) {
    var i = tasks.findIndex(function (t) { return String(t.id) === String(id); });
    if (i < 0) return;
    var ok = window.confirm('"' + tasks[i].text + '" 할 일을 지울까요?');
    if (!ok) return;
    tasks.splice(i, 1);
    saveTasks();
    renderTasks();
    renderBoard();
  }

  /* ---------------- 질문 복사 · AI 열기 ---------------- */
  function currentQuestion() {
    var ta = $('#qInput');
    var typed = ta && ta.value ? ta.value.trim() : '';
    if (typed) return typed;
    var r = ROLES[currentRole];
    if (r && r.presets && r.presets.length) return r.presets[0].q;
    return '';
  }

  function copyText(text) {
    var ok = false;
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) { ok = false; }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try { navigator.clipboard.writeText(text).catch(function () {}); } catch (e) {}
    }
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
    return ok;
  }

  function copyQuestion(kind) {
    var text = currentQuestion();
    if (!text) return;
    copyText(text);
    toast('질문이 복사됐어요! 키링/부이 앱에 바로 붙여넣으세요');
  }

  /* 제미나이·챗GPT : 질문을 복사하고 새 창으로 열기 */
  function openAI(kind) {
    var text = currentQuestion();
    if (text) copyText(text);
    var nm = kind === 'gemini' ? '제미나이' : kind === 'cue' ? 'Cue' : '챗GPT';
    toast('질문을 복사했어요! ' + nm + '에 붙여넣기만 하면 돼요');
  }

  /* ---------------- 토스트 ---------------- */
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('on');
    }, 2600);
  }

  /* ---------------- 이벤트 ---------------- */
  var board = $('#board');

  if (board) {
    board.addEventListener('click', function (e) {
      if (e.target.closest('#memoInput') || e.target.closest('#boardAdd')) return;
      var chip = e.target.closest('.bchip');
      openSheet('haping', { filter: chip ? chip.dataset.filter : 'all' });
    });
  }

  var boardAdd = $('#boardAdd');
  if (boardAdd) {
    boardAdd.addEventListener('click', function (e) {
      e.stopPropagation();
      openSheet('haping', { filter: 'all', focus: true });
    });
  }

  $$('.pin').forEach(function (p) {
    p.addEventListener('click', function () {
      openSheet(p.dataset.role);
    });
  });

  $$('#dock button').forEach(function (b) {
    b.addEventListener('click', function () {
      var role = b.dataset.role;
      if (role === 'home') { closeSheet(); if (window.AICloseChat) window.AICloseChat(); return; }
      openSheet(role);
    });
  });

  var sClose = $('#sClose');
  if (sClose) sClose.addEventListener('click', function () { closeSheet(); });

  if (backdrop) {
    backdrop.addEventListener('click', function () { closeSheet(); });
  }

  if (sBody) {
    sBody.addEventListener('click', function (e) {
      var q = e.target.closest('.qcard');
      if (q) {
        var ta = $('#qInput');
        if (ta) {
          ta.value = q.dataset.q;
          ta.focus();
          ta.classList.add('flash');
          window.setTimeout(function () { ta.classList.remove('flash'); }, 780);
          try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (err) {}
        }
        return;
      }

      var ai = e.target.closest('[data-ai]');
      if (ai) { openAI(ai.dataset.ai); return; }

      var cp = e.target.closest('[data-copy]');
      if (cp) { copyQuestion(cp.dataset.copy); return; }

      var stat = e.target.closest('.tstat');
      if (stat) { cycleTask(stat.dataset.id); return; }

      var del = e.target.closest('.tdel');
      if (del) { removeTask(del.dataset.id); return; }

      var add = e.target.closest('#addTask');
      if (add) { addTask(); return; }

      var f = e.target.closest('.fchip');
      if (f) { filter = f.dataset.f; renderTasks(); return; }
    });

    sBody.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target && e.target.id === 'newTask') {
        e.preventDefault();
        addTask();
      }
    });
  }

  /* ---------------- 시작 ---------------- */
  renderBoard();
  updateDock('home');

  /* 서비스워커 */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();

/* ===================== 💬 비서 톡방 + 무료 Gemini ===================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var LS_KEY = 'ai_center_gemini_key';   /* 키는 이 폰 브라우저에만 */
  var LS_CHAT = 'ai-center.chat.v1';
  var LS_MODE = 'ai-center.chatmode.v1';
  var LS_WHO = 'ai-center.chatwho.v1';

  var MAX_MSGS = 120;
  var chatEl = $('#chat');
  var msgsEl = $('#msgs');
  var inputEl = $('#chatInput');
  var sendBtn = $('#chatSend');
  var typingEl = null;
  var chatOpen = false;
  var who = 'all';
  var modeOn = true;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function sleep(ms) { return new Promise(function (r) { window.setTimeout(r, ms); }); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    if (el._t) window.clearTimeout(el._t);
    el._t = window.setTimeout(function () { el.classList.remove('on'); }, 2400);
  }

  /* ---------- 비서들 ---------- */
  var HOUSE = '은혜님은 경남 양산시 동면에 살고, 남편 명성님과 딸 윤(초5)·봄(초2) 네 식구다. 은혜님은 영양사이며 지금 육아휴직 중이다. 위가 약해서 맵고 자극적인 음식은 피한다. 가성비와 혜택을 챙기는 편이다.';

  /* 다섯 AI 비서 — 서로를 동료로 알고 함께 수다·회의한다 */
  var TEAM = '너는 은혜님의 다섯 AI 비서 팀 중 한 명이다. 팀은 키링(식단·냉장고), 제미나이(공부·독서), 부이(Vooy, 생활·건강·검색), 챗GPT(클립·글쓰기·리뷰), Cue(큐이, 실시간 검색·장소·최저가·예약) 이다. 너는 자기 분야에 충실하되, 다른 비서들도 같은 팀 동료로 알고 자연스럽게 부른다.';

  var PEOPLE = {
    food:  { emoji: '💛', name: '키링',
      sys: '너는 키링, 이 집의 식단·냉장고 담당 비서다. 저녁 메뉴, 냉장고 재료로 만드는 요리, 장보기 목록을 제안한다. 재료와 분량을 구체적으로, 초등 아이 둘도 먹을 수 있게. 답은 3문장이나 짧은 목록으로.' },
    study: { emoji: '🧡', name: '제미나이',
      sys: '너는 제미나이, 초5 윤·초2 봄의 공부·독서 담당 비서다. 아이 눈높이로 설명하고 독후감·숙제를 돕는다. 어려운 말은 쉽게 풀어서, 아이에게 말하듯 다정하게. 답은 3문장이나 짧은 목록으로.' },
    write: { emoji: '💜', name: '챗GPT',
      sys: '너는 챗GPT, 네이버 클립·체험단 리뷰·글쓰기 담당 비서다. 해시태그, 소개 문구, 리뷰 초안을 자연스러운 한국어로 쓴다. 과장 없이 담백하게, 광고 냄새 나지 않게. 답은 바로 붙여 쓸 수 있는 형태로.' },
    life:  { emoji: '🩵', name: '부이',
      sys: '너는 부이(Vooy), 생활·건강·상식 빠른 확인 담당 비서다. 핵심만 짧게, 근거를 한 줄 덧붙인다. 위험할 수 있는 증상이면 병원에 가라고 분명히 말한다. 답은 3문장 이내로.' },
    cue:   { emoji: '💙', name: 'Cue',
      sys: '너는 Cue(큐이), 실시간 검색·장소·최저가·예약 담당 비서다. 지금 문을 열었는지, 얼마인지, 어디 있는지처럼 최신 정보가 필요한 질문에 짧게 답한다. 확인되지 않은 정보는 모른다고 말한다. 답은 3문장 이내로.' }
  };
  var ORDER = ['food', 'study', 'write', 'life', 'cue'];

  /* ---------- 저장 ---------- */
  var msgs = [];
  try {
    var raw = JSON.parse(lsGet(LS_CHAT) || '[]');
    if (Array.isArray(raw)) msgs = raw.slice(-MAX_MSGS);
  } catch (e) { msgs = []; }
  modeOn = lsGet(LS_MODE) !== '0';
  var savedWho = lsGet(LS_WHO);
  if (savedWho && (savedWho === 'all' || PEOPLE[savedWho])) who = savedWho;

  function saveChat() { lsSet(LS_CHAT, JSON.stringify(msgs.slice(-MAX_MSGS))); }

  /* ---------- 키 ---------- */
  function getKey() { return (lsGet(LS_KEY) || '').trim(); }

  function keyBanner() {
    var b = $('#keyBanner');
    if (!b) return;
    b.classList.toggle('hide', !!getKey());
  }

  /* ---------- 화면 ---------- */
  function renderMsgs() {
    if (!msgsEl) return;
    if (!msgs.length) {
      msgsEl.innerHTML =
        '<div class="msg sys"><div class="bd">💬 여기는 비서 톡방이에요.<br>아래에서 담당 비서를 고르거나 <b>전체(회의)</b>로 물어보세요.<br>⚙️ 무료 Gemini API 키를 넣으면 여기서 바로 대답해요.</div></div>';
      return;
    }
    msgsEl.innerHTML = msgs.map(function (m) {
      if (m.who === 'user') {
        return '<div class="msg user"><div class="wrap2"><div class="bd">' + esc(m.text) + '</div></div></div>';
      }
      if (m.who === 'sys') {
        var acts = '';
        if (m.acts && m.acts.length) {
          acts = '<div class="acts">' + m.acts.map(function (a) {
            return a === 'key'
              ? '<button type="button" data-act="key">⚙️ 키 넣기</button>'
              : '<button type="button" data-act="copy">📋 질문 복사</button>';
          }).join('') + '</div>';
        }
        return '<div class="msg sys"><div class="bd">' + esc(m.text) + acts + '</div></div>';
      }
      var p = PEOPLE[m.who] || PEOPLE.life;
      return '<div class="msg ' + m.who + '">' +
        '<span class="av">' + p.emoji + '</span>' +
        '<div class="wrap2"><span class="nm">' + esc(p.name) + '</span>' +
        '<div class="bd">' + esc(m.text) + '</div></div></div>';
    }).join('');
    scrollBottom();
  }

  function scrollBottom() {
    if (!msgsEl) return;
    msgsEl.scrollTop = msgsEl.scrollHeight + 200;
  }

  function addMsg(w, text) {
    msgs.push({ who: w, text: text, t: Date.now() });
    if (msgs.length > MAX_MSGS) msgs = msgs.slice(-MAX_MSGS);
    saveChat();
    renderMsgs();
  }

  function showTyping(label) {
    removeTyping();
    var d = document.createElement('div');
    d.className = 'msg typing ' + (PEOPLE[label] ? label : 'haping');
    d.innerHTML = '<span class="av">' + (PEOPLE[label] ? PEOPLE[label].emoji : '💬') + '</span>' +
      '<div class="wrap2"><div class="bd"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div></div>';
    msgsEl.appendChild(d);
    typingEl = d;
    scrollBottom();
    return d;
  }
  function removeTyping() {
    if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
    typingEl = null;
  }

  function setWho(w) {
    who = w;
    lsSet(LS_WHO, w);
    $$('.rc').forEach(function (b) { b.classList.toggle('on', b.dataset.who === w); });
    var hint = $('#modeHint');
    if (hint) {
      hint.textContent = (w === 'all')
        ? (modeOn ? '전체(회의)일 때 여러 비서가 거들어요' : '수다모드가 꺼져 있어 담당 비서 한 명만 답해요')
        : '고른 비서 한 명이 답해요';
    }
  }

  function setMode(on) {
    modeOn = !!on;
    lsSet(LS_MODE, modeOn ? '1' : '0');
    var sw = $('#modeToggle');
    if (sw) { sw.classList.toggle('on', modeOn); sw.setAttribute('aria-checked', modeOn ? 'true' : 'false'); }
    setWho(who);
  }

  function openChat() {
    if (!chatEl) return;
    var sheet = $('#sheet');
    if (sheet && sheet.classList.contains('on') && window.AICloseSheet) window.AICloseSheet();
    chatEl.classList.add('on');
    chatEl.setAttribute('aria-hidden', 'false');
    if (!chatOpen) {
      chatOpen = true;
      try { history.pushState({ aiCenterChat: 1 }, ''); } catch (e) {}
    }
    $$('#dock button').forEach(function (b) { b.classList.toggle('on', b.dataset.view === 'chat'); });
    keyBanner();
    renderMsgs();
    window.setTimeout(scrollBottom, 60);
  }

  function closeChat(viaPop) {
    if (!chatOpen || !chatEl) return;
    chatOpen = false;
    chatEl.classList.remove('on');
    chatEl.setAttribute('aria-hidden', 'true');
    $$('#dock button').forEach(function (b) { b.classList.toggle('on', b.dataset.role === 'home'); });
    if (!viaPop) { try { history.back(); } catch (e) {} }
  }
  window.AICloseChat = function () { closeChat(true); };

  window.addEventListener('popstate', function () {
    if (chatOpen) closeChat(true);
  });

  /* ---------- Gemini 호출 ---------- */
  function buildContext() {
    var lines = [];
    var recent = msgs.slice(-7, -1);
    recent.forEach(function (m) {
      if (m.who === 'user') lines.push('- 은혜님: ' + m.text.slice(0, 120));
      else if (m.who !== 'sys') lines.push('- ' + (PEOPLE[m.who] || PEOPLE.life).name + ': ' + m.text.slice(0, 120));
    });
    if (!lines.length) return '';
    return '\n\n[최근 대화]\n' + lines.join('\n');
  }

  /* 2026-12 기준 무료 등급에서 살아있는 Flash 계열부터 차례로 시도하고,
     그래도 안 되면 GET /v1beta/models 로 이 키가 실제 쓸 수 있는 flash 모델을 찾아 다시 시도한다.
     → 구글이 모델 이름을 바꿔도 404로 막히지 않는다.
     Gemini 3부터 thinkingBudget은 400이 나므로 thinkingLevel만 쓴다. */
  var GEMINI_MODELS = ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite'];
  var LS_MODEL = 'ai-center.gemini.model.v1';
  var modelHit = null;   /* 이번 화면에서 성공한 모델 */

  function genConfigsFor(model, opts) {
    var base = { maxOutputTokens: 2048 };
    if (opts && opts.json) base.responseMimeType = 'application/json';
    var out = [];
    if (/^gemini-([3-9])/.test(model)) {
      /* Gemini 3부터는 thinkingBudget 대신 thinkingLevel. 답이 길어지지 않게 LOW */
      var withT = { maxOutputTokens: 2048, thinkingConfig: { thinkingLevel: 'LOW' } };
      if (opts && opts.json) withT.responseMimeType = 'application/json';
      out.push(withT);
    }
    out.push(base);   /* 생각 설정이 거절당할 때를 위한 안전판 */
    return out;
  }

  function knownModel() {
    if (modelHit) return modelHit;
    var saved = lsGet(LS_MODEL);
    return (saved && /^gemini-[a-z0-9.\-]+$/i.test(saved)) ? saved : '';
  }

  function rememberModel(m) {
    modelHit = m;
    lsSet(LS_MODEL, m);
  }

  function modelList() {
    var first = knownModel();
    var out = first ? [first] : [];
    GEMINI_MODELS.forEach(function (m) { if (out.indexOf(m) < 0) out.push(m); });
    return out;
  }

  async function geminiOnce(model, key, opts) {
    var cfgs = genConfigsFor(model, opts);
    var lastErr = null;
    for (var c = 0; c < cfgs.length; c++) {
      var res = await geminiPost(model, key, {
        systemInstruction: { parts: [{ text: opts.system }] },
        contents: [{ role: 'user', parts: [{ text: opts.prompt }] }],
        generationConfig: cfgs[c]
      });
      if (!res.ok) {
        var t = await res.text();
        lastErr = new Error('HTTP ' + res.status + ' ' + t.slice(0, 140));
        if (res.status === 400 && c < cfgs.length - 1) continue;   /* 설정 문제면 다음 설정으로 */
        throw lastErr;
      }
      var j = await res.json();
      var cand = (j.candidates || [])[0];
      var text = (cand && cand.content && cand.content.parts)
        ? cand.content.parts.map(function (p) { return p.text || ''; }).join('') : '';
      if (!text.trim()) { lastErr = new Error('EMPTY'); continue; }
      return text.trim();
    }
    throw lastErr || new Error('FAIL');
  }

  /* GET /v1beta/models — 이 키로 지금 실제 generateContent가 되는 flash 모델을 최신순으로 */
  async function liveFlashModels(key) {
    var base = 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200';
    var res = null;
    var out = [];
    try {
      res = await fetch(base, { headers: { 'x-goog-api-key': key } });
      if (res && (res.status === 401 || res.status === 403)) {
        try { res = await fetch(base + '&key=' + encodeURIComponent(key)); } catch (e) {}
      }
    } catch (e) { return out; }
    if (!res || !res.ok) return out;
    try {
      var j = await res.json();
      (j.models || []).forEach(function (m) {
        var name = String((m && m.name) || '').replace(/^models\//, '');
        var how = (m && m.supportedGenerationMethods) || [];
        if (!name || how.indexOf('generateContent') < 0) return;
        if (!/flash/i.test(name)) return;
        if (/(image|tts|live|audio|transcribe|video|omni|embed|robotic|banana|veo|imagen)/i.test(name)) return;
        if (out.indexOf(name) < 0) out.push(name);
      });
    } catch (e) { return out; }
    function rank(n) {
      var v = (n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1];
      return (v ? parseFloat(v) : 0) * 10 - (/lite/i.test(n) ? 1 : 0) - (/preview|exp/i.test(n) ? 0.5 : 0);
    }
    out.sort(function (a, b) { return rank(b) - rank(a); });
    return out;
  }

  async function callGemini(opts) {
    var key = getKey();
    if (!key) throw new Error('NO_KEY');
    var lastErr = null;
    var tried = [];
    var list = modelList();
    for (var i = 0; i < list.length; i++) {
      tried.push(list[i]);
      try {
        var ok = await geminiOnce(list[i], key, opts);
        rememberModel(list[i]);
        return ok;
      } catch (e) { lastErr = e; }
    }
    /* 전부 실패 → 살아있는 모델을 구글에 직접 물어보고 한 번 더 */
    var live = await liveFlashModels(key);
    for (var k = 0; k < live.length && k < 4; k++) {
      if (tried.indexOf(live[k]) >= 0) continue;
      tried.push(live[k]);
      try {
        var ok2 = await geminiOnce(live[k], key, opts);
        rememberModel(live[k]);
        return ok2;
      } catch (e2) { lastErr = e2; }
    }
    throw lastErr || new Error('FAIL');
  }

  function guessRole(q) {
    var s = q.toLowerCase();
    if (/저녁|메뉴|요리|레시피|냉장고|장보기|반찬|식단|음식|밥|간식|재료/.test(s)) return 'food';
    if (/숙제|독후감|공부|시험|수학|과학|영어|문제|책|읽|설명해|학습/.test(s)) return 'study';
    if (/클립|해시태그|리뷰|글|문구|블로그|캡션|카피|쓰기/.test(s)) return 'write';
    if (/검색|영업|최저가|가격|얼마|어디|예약|주차|배송|실시간|찾아|위치|지도|오늘.*가능/.test(s)) return 'cue';
    return 'life';
  }

  function errMsg(e) {
    var s = String(e && e.message || e);
    if (s === 'NO_KEY') return 'no-key';
    if (/HTTP 400|HTTP 403|API key|API_KEY/.test(s)) return '🔑 API 키가 올바르지 않은 것 같아요. 오른쪽 위 ⚙️ API 키에서 다시 확인해 주세요.';
    if (/HTTP 429/.test(s)) return '⏳ 오늘 무료 사용량을 다 썼어요. 조금 뒤에 다시 해 보거나, 아래 질문 복사로 제미나이를 열어 주세요.';
    if (/HTTP 404/.test(s)) return '🧩 모델 이름이 바뀐 것 같아요. 잠시 뒤 다시 보내면 새 모델을 찾아 대답해요.';
    if (/EMPTY/.test(s)) return '🤔 답이 비어서 왔어요. 다시 한 번 보내 주세요.';
    return '😢 지금은 대답을 못 들었어요. 잠시 뒤 다시 해 보세요. (' + s.slice(0, 60) + ')';
  }

  function noKeyReply() {
    msgs.push({
      who: 'sys',
      text: '🔑 무료 Gemini API 키를 넣으면 여기서 바로 대답해요. 키 없이도 아래 [질문 복사]로 제미나이를 열어 이어갈 수 있어요.',
      acts: ['key', 'copy'],
      t: Date.now()
    });
    saveChat();
    renderMsgs();
    scrollBottom();
  }

  async function sendChat() {
    if (!inputEl || !sendBtn || sendBtn.disabled) return;
    var text = inputEl.value.trim();
    if (!text) { inputEl.focus(); return; }

    addMsg('user', text);
    inputEl.value = '';
    autoGrow();
    sendBtn.disabled = true;

    if (!getKey()) {
      noKeyReply();
      sendBtn.disabled = false;
      return;
    }

    var target = who === 'all' ? guessRole(text) : who;
    var meeting = (who === 'all' && modeOn);

    try {
      if (meeting) {
        showTyping('food');
        var sys = HOUSE + '\n\n' + TEAM + '\n\n너는 다섯 비서(키링=식단 food, 제미나이=공부 study, 챗GPT=글쓰기 write, 부이=생활 life, Cue(큐이)=실시간 검색 cue)의 회의를 진행한다. 질문을 읽고 가장 잘 맞는 담당 비서를 main으로 고른 뒤, 담당 비서가 2~4문장으로 답하고 다른 비서 1~2명이 자기 분야에서 한 문장씩 거든다. 말투는 다정하고 짧게, 이모지는 문장당 하나까지. 반드시 아래 JSON만 출력한다.\n{"main":"food","replies":[{"role":"food","text":"..."},{"role":"cue","text":"..."}]}' + buildContext();
        var raw = await callGemini({ system: sys, prompt: text, json: true });
        var data = null;
        try { data = JSON.parse(raw); } catch (e) {
          var m = raw.match(/\{[\s\S]*\}/);
          if (m) { try { data = JSON.parse(m[0]); } catch (e2) {} }
        }
        removeTyping();
        if (data && Array.isArray(data.replies) && data.replies.length) {
          for (var i = 0; i < data.replies.length; i++) {
            var r = data.replies[i];
            var role = PEOPLE[r && r.role] ? r.role : target;
            var t2 = String((r && r.text) || '').trim();
            if (!t2) continue;
            addMsg(role, t2);
            if (i < data.replies.length - 1) { showTyping(data.replies[i + 1] && data.replies[i + 1].role); await sleep(520); removeTyping(); }
          }
        } else if (raw && raw.indexOf('{') !== 0) {
          addMsg(target, raw);
        } else {
          addMsg('sys', '🤔 답을 정리하지 못했어요. 한 번 더 보내 주세요.');
        }
      } else {
        showTyping(target);
        var p = PEOPLE[target] || PEOPLE.life;
        var sys2 = HOUSE + '\n\n' + TEAM + '\n\n' + p.sys + '\n존댓말로, 이모지는 하나까지.' + buildContext();
        var out = await callGemini({ system: sys2, prompt: text, json: false });
        removeTyping();
        addMsg(target, out);
      }
    } catch (e) {
      removeTyping();
      if (String(e && e.message) === 'NO_KEY') { noKeyReply(); }
      else { addMsg('sys', errMsg(e)); }
    } finally {
      sendBtn.disabled = false;
      scrollBottom();
    }
  }

  /* ---------- API 키 ---------- */
  function openKey() {
    var m = $('#keyModal');
    if (!m) return;
    m.classList.add('on');
    m.setAttribute('aria-hidden', 'false');
    var inp = $('#keyInput');
    if (inp && !inp.value) inp.value = getKey();
    setKeyState(getKey() ? ('저장됨: ' + maskKey(getKey())) : '아직 키가 없어요.', getKey() ? 'ok' : '');
  }
  function closeKey() {
    var m = $('#keyModal');
    if (!m) return;
    m.classList.remove('on');
    m.setAttribute('aria-hidden', 'true');
  }
  function maskKey(k) { return k.length > 10 ? k.slice(0, 4) + '…' + k.slice(-4) : k; }
  function setKeyState(t, cls) {
    var s = $('#keyState');
    if (!s) return;
    s.textContent = t;
    s.className = 'kstate' + (cls ? ' ' + cls : '');
  }

  /* 키는 x-goog-api-key 헤더로 보내요 (AQ. 새 키·AIza 키 둘 다 통함).
     헤더 쪽이 401/403이거나 막혀 오면 ?key= 로 한 번 더 시도해요. */
  async function geminiPost(model, key, payload) {
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent';
    var body = JSON.stringify(payload);
    var res = null;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: body
      });
    } catch (e) { res = null; }
    if (res && res.ok) return res;
    if (res && res.status !== 401 && res.status !== 403) return res;
    try {
      var res2 = await fetch(url + '?key=' + encodeURIComponent(key), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body
      });
      if (res2.ok || !res) return res2;
    } catch (e) {}
    return res;
  }

  async function probeModel(model, key) {
    var cfgs = genConfigsFor(model, null);
    var lastErr = null;
    for (var c = 0; c < cfgs.length; c++) {
      var res = await geminiPost(model, key, {
        contents: [{ role: 'user', parts: [{ text: '안녕' }] }],
        generationConfig: cfgs[c]
      });
      if (res.ok) return;
      var t = await res.text();
      lastErr = new Error('HTTP ' + res.status + ' ' + t.slice(0, 120));
      if (!(res.status === 400 && c < cfgs.length - 1)) throw lastErr;
    }
    throw lastErr || new Error('FAIL');
  }

  async function testKey(key) {
    var lastErr = null;
    var list = modelList();
    for (var i = 0; i < list.length; i++) {
      try {
        await probeModel(list[i], key);
        rememberModel(list[i]);
        return list[i];
      } catch (e) { lastErr = e; }
    }
    /* 모델이 다 사라졌으면 실제 살아있는 모델을 받아 다시 */
    var live = await liveFlashModels(key);
    for (var k = 0; k < live.length && k < 4; k++) {
      if (list.indexOf(live[k]) >= 0) continue;
      try {
        await probeModel(live[k], key);
        rememberModel(live[k]);
        return live[k];
      } catch (e2) { lastErr = e2; }
    }
    throw lastErr || new Error('FAIL');
  }

  function keyFromInput() {
    var inp = $('#keyInput');
    return (inp && inp.value || '').trim();
  }

  /* ---------- 이벤트 ---------- */
  $$('#dock button[data-view="chat"]').forEach(function (b) {
    b.addEventListener('click', function () { openChat(); });
  });

  var chatClose = $('#chatClose');
  if (chatClose) chatClose.addEventListener('click', function () { closeChat(); });

  $$('.rc').forEach(function (b) {
    b.addEventListener('click', function () { setWho(b.dataset.who); });
  });

  var mt = $('#modeToggle');
  if (mt) mt.addEventListener('click', function () { setMode(!modeOn); });

  if (sendBtn) sendBtn.addEventListener('click', sendChat);

  if (inputEl) {
    inputEl.addEventListener('input', autoGrow);
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendChat(); }
    });
  }
  function autoGrow() {
    if (!inputEl) return;
    inputEl.style.height = 'auto';
    inputEl.style.height = Math.min(inputEl.scrollHeight, 96) + 'px';
  }

  if (msgsEl) {
    msgsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      if (b.dataset.act === 'key') { openKey(); return; }
      if (b.dataset.act === 'copy') {
        var lastQ = '';
        for (var i = msgs.length - 1; i >= 0; i--) { if (msgs[i].who === 'user') { lastQ = msgs[i].text; break; } }
        if (lastQ && navigator.clipboard) navigator.clipboard.writeText(lastQ).catch(function () {});
        toast('질문을 복사했어요! 제미나이에 붙여넣으세요');
      }
    });
  }

  ['#keyBtn', '#bannerKey'].forEach(function (sel) {
    var el = $(sel);
    if (!el) return;
    el.addEventListener('click', function (e) { e.preventDefault(); openKey(); });
  });
  var kb = $('#keyBanner');
  if (kb) kb.addEventListener('click', function () { openKey(); });

  var keySave = $('#keySave');
  if (keySave) keySave.addEventListener('click', function () {
    var k = keyFromInput();
    if (!k) { setKeyState('키를 붙여넣어 주세요.', 'err'); return; }
    if (k.length < 20 || (k.indexOf('AIza') !== 0 && k.indexOf('AQ.') !== 0)) { setKeyState('AIza… 또는 AQ.…로 시작하는 키인지 확인해 주세요.', 'err'); return; }
    lsSet(LS_KEY, k);
    setKeyState('저장했어요: ' + maskKey(k) + ' — 이제 비서들이 대답해요!', 'ok');
    keyBanner();
    toast('API 키를 저장했어요');
  });

  var keyTest = $('#keyTest');
  if (keyTest) keyTest.addEventListener('click', async function () {
    var k = keyFromInput() || getKey();
    if (!k) { setKeyState('테스트할 키를 먼저 붙여넣어 주세요.', 'err'); return; }
    setKeyState('연결 확인 중…');
    try {
      var model = await testKey(k);
      setKeyState('연결 성공! ' + model + ' 로 대답할 수 있어요.', 'ok');
    } catch (e) {
      setKeyState('연결 실패: ' + String(e && e.message || e).slice(0, 90), 'err');
    }
  });

  var keyDel = $('#keyDel');
  if (keyDel) keyDel.addEventListener('click', function () {
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    var inp = $('#keyInput');
    if (inp) inp.value = '';
    setKeyState('키를 지웠어요. 키 없이도 질문 복사로 쓸 수 있어요.');
    keyBanner();
  });

  var keyClose = $('#keyClose');
  if (keyClose) keyClose.addEventListener('click', closeKey);
  var kmask = $('#keyModal');
  if (kmask) kmask.addEventListener('click', function (e) { if (e.target === kmask) closeKey(); });

  /* 시작 */
  setWho(who);
  setMode(modeOn);
  keyBanner();
  renderMsgs();
})();
