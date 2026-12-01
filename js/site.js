// ============================================================
// Helvetica : The Sans-ation — 인터랙티브 버전
// 상태는 하나(cur). 스크롤 / 호버 / 클릭 / 키보드 / 타임라인이 모두 cur를 바꾼다.
// 분홍(Helvetica)은 기준, 검정(비교 폰트)만 교체된다.
// ============================================================

// ---------- 콘텐츠 (포스터와 동일) ----------
const FONTS = [
  { name: 'Akzidenz-Grotesk', v: '--f-akzidenz', glyph: 'Rc', year: 1896, maker: 'H. Berthold AG', country: '스위스',
    cx: 90.1, cy: 22.1, cs: 28, gy: '-8.70cqw', tier: 0,
    desc: 'Helvetica의 직계 조상. 1950년대 Berthold에서 가중치를 확장해 체계화했다. 전 세계에서 널리 쓰인 최초의 산세리프로, 볼보와 적십자 등이 사용했다.',
    note: 'R에 헬베티카 특유의 둥근 사각형 꼬리가 없다. 다리가 사선이며, c의 끝처리가 수직으로 이루어진다.' },
  { name: 'Neue Haas Grotesk', v: '--f-haas', glyph: 'Ra', year: 1957, maker: 'Haas Type Foundry', country: '스위스',
    cx: 88, cy: 22.1, cs: 28, gy: '-8.70cqw', tier: 0,
    desc: 'Helvetica의 원형. 1960년대 모회사 Stempel/Linotype이 국제 판매용으로 “Helvetica”로 개명했다.',
    note: 'R은 다리 각도와 곡선이 다소 개성적이고, a에서도 차이가 강하다. 헬베티카에서 a와 R의 꺾인 플레어가 사라졌다.' },
  { name: 'Neue Helvetica', v: '--f-neue-helvetica', glyph: 'ft', year: 1983, maker: 'Linotype', country: '스위스',
    cx: 40.7, cy: 5.6, cs: 28, gy: '-11.26cqw', tier: 0,
    desc: 'Helvetica의 굵기마다 달랐던 모양을 Univers 같은 숫자 체계로 정리하고 자간과 글자 모양을 통일해 재설계한 버전. 디지털 시대 Helvetica의 표준이 되었고, Apple이 사용하던 Helvetica Neue가 이 계열이다.',
    note: 'f와 t의 가로획이 넓어졌다. 디지털 환경을 고려하여 f의 머리 부분, t의 꼬리 부분을 처리하는 방식이 미묘하게 다르다.' },
  { name: 'Univers', v: '--f-univers', glyph: 'Ga', year: 1957, maker: 'Deberny & Peignot', country: '프랑스',
    cx: 46, cy: 49.5, cs: 27, gy: '-11.26cqw', tier: 1,
    desc: '같은 해 등장한 헬베티카의 가장 강한 라이벌. 폭과 굵기를 숫자 두 자리(45, 55, 65…)로 정리한 21개 변형 체계를 최초로 제시했다.',
    note: 'G에 삐침 처리 돌기가 없고, a의 꼬리가 덜 둥글며, 세로가 더 짧다.' },
  { name: 'Arial', v: '--f-arial', glyph: 'Rt', year: 1982, maker: 'Monotype', country: '미국',
    cx: 75.6, cy: 5.4, cs: 27, gy: '-10.17cqw', tier: 1,
    desc: 'Helvetica의 가장 유명한 대체재. 글자 폭이 Helvetica와 호환돼서 PostScript 문서에서 자동 치환이 가능하다. 라이선스 비용 회피 목적이라는 설이 널리 알려졌지만, 설계 의도는 호환성 쪽이 더 정확하다고 알려진다.',
    note: 'R은 다리가 사선으로 뻗고, t는 윗부분이 사선으로 잘린다. 에리얼과 헬베티카를 구분하는 가장 명료한 차이.' },
  { name: 'Nimbus Sans', v: '--f-nimbus', glyph: 'Aa', year: 1988, maker: 'URW++', country: '미국',
    cx: 84.8, cy: 18.9, cs: 27, gy: '-10.53cqw', tier: 0,
    desc: 'PostScript의 기본 35개 폰트(Core 35)를 대체하려고 만든 호환 클론. Ghostscript와 리눅스 계열에서 사실상 기본으로 사용됐다. 오픈 라이선스로 풀린 TeX Gyre Heros의 기반이 되었다.',
    note: '동일한 크기 기준 님부스의 세로가 더 짧다. 글리프의 곡선 처리의 기울기가 미묘하게 다르다.' },
  { name: 'Roboto', v: '--f-roboto', glyph: 'Ga', year: 2011, maker: 'Google', country: '미국',
    cx: 47, cy: 11, cs: 27, gy: '-13.09cqw', tier: 0,
    desc: 'Android 4.0부터 기본 폰트가 된 네오 그로테스크 계열의 폰트. Helvetica의 중립성에 약간의 기하학적 형태가 섞여있다. 오픈 소스라 Google Fonts를 통해 웹에서 가장 많이 쓰이는 폰트 중 하나.',
    note: '헬베티카의 블록 같은 G 대신 작은 턱이 있는 G. 헬베티카는 획 끝을 수평으로 자르는 반면, 로보토는 획 끝 각도가 고르지 않다.' },
  { name: 'San Francisco', v: '--f-sf', glyph: 'Ri', year: 2015, maker: 'Apple', country: '미국',
    cx: 75, cy: 7.7, cs: 27, gy: '-10.90cqw', tier: 0,
    desc: 'Apple Watch에서 먼저 선보이고 이후 서서히 Helvetica를 대체했다. 네오 그로테스크 구조에 열린 구멍을 더해 작은 화면에서 가독성을 높였고, 크기에 따라 자간과 모양이 자동 조정되는 방식을 도입했다.',
    note: '작은 스크린을 고려하여 R을 포함한 글리프들이 매우 단순해졌다. i의 머리가 원형인 것이 헬베티카와 가장 구분되는 점.' },
  { name: 'Inter', v: '--f-inter', glyph: 'Re', year: 2016, maker: 'Rasmus Andersson', country: '스웨덴',
    cx: 90.4, cy: 42.3, cs: 27, gy: '-12.73cqw', tier: 1,
    desc: '화면 UI를 목표로 설계한 오픈 소스 폰트. 세로가 길고 작은 크기에서도 글자가 또렷하다. Figma 같은 디자인 도구와 많은 웹 서비스에서 Helvetica의 후계 대체재로 쓰인다.',
    note: '획 끝이 엄격하게 수평·수직이 아닌, 미묘하게 기울어져 있다. 소문자 e, a, s, g의 개구부가 살짝 열려 있다.' },
];

const CHAPTERS = [
  { en: ['Legacy'], ko: '헬베티카의 계보', items: [0, 1, 2] },
  { en: ['Rivals &', 'Alternatives'], ko: '라이벌과 대체자들', items: [3, 4, 5] },
  { en: ['Descendants'], ko: '후계자들', items: [6, 7, 8] },
];
const chapterOf = (i) => CHAPTERS.findIndex((c) => c.items.includes(i));

// ---------- 유틸 ----------
const N = FONTS.length;
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const YEAR0 = 1896, YEAR1 = 2016;

const params = new URLSearchParams(location.search);
const isStatic = params.has('static');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || isStatic;
const desktop = matchMedia('(min-width: 1001px)');
if (isStatic) document.body.classList.add('static');

const idx = $('#index');
idx.style.setProperty('--n', N);

// Glyphs 모드: Aa Bb … Zz를 칸마다 따로 겹쳐 글리프별로 비교한다 (칸이 독립이라 자폭 차이가 누적되지 않는다)
const GLYPH_CELLS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => c + c.toLowerCase());
const makeGrid = (cls) => {
  const g = el('div', cls);
  GLYPH_CELLS.forEach((t, k) => {
    const cell = el('div', 'cell');
    const font = el('span', 'cg cg--font', t);
    if (k === 0) font.prepend(el('i', 'bl'));   // 베이스라인 위치를 재기 위한 크기 0 마커
    cell.append(el('span', 'cg cg--ref', t), font);
    g.append(cell);
  });
  return g;
};

// ---------- 렌더 ----------
const rows = [], samples = [], lenses = [], lensIns = [], lensGls = [], specs = [], notes = [], marks = [];
const LENS_K = 2;   // Overlay 돋보기 배율
const LENS_K_GLYPHS = 3;   // Glyphs 돋보기 배율
const LENS_HALF_GLYPHS = 0.064;   // Glyphs 모드 돋보기 반변 (스테이지 폭 대비)

// 히어로 챕터 인덱스
const heroNav = $('#heroNav');
CHAPTERS.forEach((c, ci) => {
  const ys = c.items.map((i) => FONTS[i].year);
  const a = el('a', 'hn');
  a.href = '#index';
  a.append(
    el('span', 'hn__en', c.en.join(' ')),
    el('span', 'hn__ko', c.ko),
    el('span', 'hn__yr', `${Math.min(...ys)} — ${Math.max(...ys)}`)
  );
  a.addEventListener('click', (e) => { e.preventDefault(); goto(c.items[0]); });
  heroNav.append(a);
});

// 목록
const list = $('#list');
CHAPTERS.forEach((c) => {
  const h = el('h2', 'chap');
  const en = el('span', 'chap__en');
  c.en.forEach((line, k) => { if (k) en.append(document.createElement('br')); en.append(line); });
  h.append(en, el('span', 'chap__ko', c.ko));
  list.append(h);
  c.items.forEach((i) => {
    const f = FONTS[i];
    const b = el('button', 'row');
    b.type = 'button';
    b.style.setProperty('--sample-font', `var(${f.v})`);
    b.setAttribute('aria-label', `${f.name} ${f.year}`);
    b.append(el('span', 'row__name', f.name), el('span', 'row__year', f.year));
    list.append(b);
    rows[i] = b;
  });
});

// 스테이지(샘플 9개를 겹쳐 둔다) + 정보
const stage = $('#stage');
const lensRing = $('#lensRing');
const info = $('#info');
FONTS.forEach((f, i) => {
  const s = el('div', 'sample');
  s.setAttribute('role', 'img');
  s.setAttribute('aria-label', `${f.name} 샘플 ${f.glyph}`);
  // --zoom: 각주 원이 스테이지 높이(60)의 약 77%가 되는 Detail 배율 (원 위의 번호까지 잘리지 않게)
  s.style.cssText = `--sample-font: var(${f.v}); --cx:${f.cx}; --cy:${f.cy}; --cs:${f.cs}; --gy:${f.gy}; --zoom:${(46 / f.cs).toFixed(3)};`;
  const inner = el('div', 'sample__in');

  const base = el('div', 'layer');
  base.setAttribute('aria-hidden', 'true');
  base.append(el('span', 'glyphs glyphs--ref', f.glyph), el('span', 'glyphs glyphs--font', f.glyph));

  // 돋보기 레이어: 기본 레이어와 같은 구성(분홍 아래, 검정 위)을 커서 기준으로 확대
  const lens = el('div', 'layer layer--lens');
  lens.setAttribute('aria-hidden', 'true');
  const lensIn = el('div', 'lens__in');
  lensIn.append(el('span', 'glyphs glyphs--ref', f.glyph), el('span', 'glyphs glyphs--font', f.glyph));
  const lensGl = makeGrid('lens__gl gridg');   // Glyphs 모드용: 같은 격자를 돋보기 안에 한 벌 더
  lens.append(lensIn, lensGl);

  // 글리프 레이어: 칸마다 헬베티카(분홍)를 뒤에, 비교 폰트(검정)를 앞에 겹친다 (Overlay와 같은 규칙)
  const diff = makeGrid('layer layer--diff gridg');
  diff.setAttribute('aria-hidden', 'true');

  const ring = el('button', 'ring');
  ring.type = 'button';
  ring.setAttribute('aria-label', `각주 ${i + 1}`);
  ring.append(el('span', null, `${i + 1})`));

  inner.append(base, diff, lens, ring);   // 돋보기는 Glyphs 격자 위에 와야 한다
  s.append(inner);
  stage.insertBefore(s, lensRing);
  samples[i] = s;
  lenses[i] = lens;
  lensIns[i] = lensIn;
  lensGls[i] = lensGl;

  const spec = el('div', 'spec');
  const dl = el('dl', 'meta');
  [['제작 시기', f.year], ['제작사', f.maker], ['제작국', f.country]].forEach(([k, v]) => {
    const row = document.createElement('div');
    row.append(el('dt', null, k), el('dd', null, v));
    dl.append(row);
  });
  const note = el('p', 'note', `${i + 1}) ${f.note}`);
  // 구분선은 .col(고정), 내용만 전환 애니메이션을 받는다
  const col = (child) => { const c = el('div', 'col'); c.append(child); return c; };
  spec.append(col(dl), col(el('p', 'desc', f.desc)), col(note));
  info.append(spec);
  specs[i] = spec;
  notes[i] = note;

  // 각주 원 <-> 각주 텍스트 연동 (호버 / 포커스 / 탭). 원을 누르면 Detail 줌도 토글.
  const link = (on) => { ring.classList.toggle('is-active', on); note.classList.toggle('is-active', on); };
  [ring, note].forEach((t) => {
    t.addEventListener('mouseenter', () => link(true));
    t.addEventListener('mouseleave', () => link(false));
  });
  ring.addEventListener('focus', () => link(true));
  ring.addEventListener('blur', () => link(false));
  ring.addEventListener('click', () => { link(!note.classList.contains('is-active')); setZoom(!zoomOn); });
});

// 타임라인
const tl = $('#tl');
{
  const track = el('div', 'tl__track');
  const axis = el('div', 'tl__axis');
  axis.append(el('div', 'tl__fill'));
  track.append(axis);
  FONTS.forEach((f, i) => {
    const m = el('button', `tl__m tl__m--t${f.tier}`);
    m.type = 'button';
    m.style.setProperty('--x', ((f.year - YEAR0) / (YEAR1 - YEAR0)) * 100);
    m.title = `${f.name} ${f.year}`;
    m.setAttribute('aria-label', `${f.name} ${f.year}`);
    m.append(el('span', 'tl__no', f.year), el('span', 'tl__nm', f.name));
    m.addEventListener('click', () => goto(i));
    track.append(m);
    marks[i] = m;
  });
  tl.append(el('span', 'tl__end', YEAR0), track, el('span', 'tl__end tl__end--r', YEAR1));
}

// ---------- 상태 ----------
const namebar = $('#namebar');
const nbName = $('.namebar__name', namebar);
const barChap = $('#barChap');
const zoomBtn = $('#zoomBtn');
const modeBtns = [...document.querySelectorAll('[data-mode]')].filter((b) => b.tagName === 'BUTTON');

let cur = -1;          // 지금 보이는 폰트
let mode = 'overlay';  // overlay | glyphs
let zoomOn = false;    // Detail: 각주 원 지점 확대
let scrollIdx = 0;     // 스크롤 위치가 가리키는 폰트
let preview = null;    // 호버/포커스로 임시 선택된 폰트
let lock = null;       // 프로그램 스크롤 중 목표 폰트
let prevTimer = 0;

function show(i, force) {
  if (i === cur && !force) return;
  const prev = cur;
  cur = i;
  const f = FONTS[i];
  const animate = prev >= 0 && !reduce;
  // 전환 방향은 이동 방향을 따른다: 다음(아래로 스크롤)은 아래→위, 이전(위로 스크롤)은 위→아래
  const dir = prev < 0 ? 1 : Math.sign(i - prev) || 1;
  const from = dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)';
  const rise = dir > 0 ? '0.35em' : '-0.35em';

  rows.forEach((r, k) => {
    r.classList.toggle('is-active', k === i);
    if (k === i) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current');
  });
  marks.forEach((m, k) => m.classList.toggle('is-active', k === i));
  tl.style.setProperty('--p', ((f.year - YEAR0) / (YEAR1 - YEAR0)) * 100);

  // 스테이지: 새 샘플이 닦여 들어오고, 이전 샘플은 그 아래에 남는다
  clearTimeout(prevTimer);
  samples.forEach((s) => s.classList.remove('is-active', 'is-prev'));
  if (prev >= 0 && prev !== i) {
    samples[prev].classList.add('is-prev');
    lenses[prev].style.clipPath = 'polygon(0 0, 0 0, 0 0)';
  }
  samples[i].classList.add('is-active');
  if (animate) {
    samples[i].animate(
      [{ clipPath: from }, { clipPath: 'inset(0 0 0 0)' }],
      { duration: 900, easing: EASE }
    );
  }
  prevTimer = setTimeout(() => samples.forEach((s) => s.classList.remove('is-prev')), 950);

  // 이름
  const ci = chapterOf(i);
  namebar.style.setProperty('--sample-font', `var(${f.v})`);
  nbName.textContent = f.name;
  if (animate) {
    nbName.animate(
      [{ clipPath: from, transform: `translateY(${rise})` }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }],
      { duration: 700, easing: EASE }
    );
  }

  // 정보 3열: 열 단위 순차 (구분선은 제외)
  specs.forEach((s, k) => s.classList.toggle('is-active', k === i));
  if (animate) {
    [...specs[i].children].forEach((c, k) => {
      c.firstElementChild.animate(
        [{ clipPath: from }, { clipPath: 'inset(0 0 0 0)' }],
        { duration: 700, delay: k * 70, easing: EASE, fill: 'backwards' }
      );
    });
  }

  // 상단 바
  barChap.replaceChildren(CHAPTERS[ci].en.join(' '), Object.assign(el('span', 'bar__ko'), { textContent: CHAPTERS[ci].ko }));

  if (L.r > 1) applyLens();
  queueAlign();
}

// ---------- 보기 방식 ----------
// Glyphs 첫 줄(A~G)의 글자 윗선을 왼쪽 목록 첫 행(Akzidenz) 위 구분선에 맞춘다.
// 폰트마다 글자 높이/베이스라인이 달라서 CSS만으로는 맞출 수 없으므로 실제 렌더링을 측정해 보정한다.
let gctx = null;
function alignGlyphTop() {
  if (mode !== 'glyphs' || cur < 0 || !desktop.matches) return;
  const span = samples[cur].querySelector('.layer--diff .cg--font');
  const probe = samples[cur].querySelector('.layer--diff .bl');
  if (!span || !probe) return;
  const cs = getComputedStyle(span);
  gctx = gctx || document.createElement('canvas').getContext('2d');
  gctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const asc = gctx.measureText('A').actualBoundingBoxAscent;           // 'A' 윗끝(잉크)의 베이스라인 위 높이
  const capTop = probe.getBoundingClientRect().bottom - asc;           // 화면상 글자 윗선
  const target = rows[0].getBoundingClientRect().top;                   // 첫 행 위 구분선
  const d = target - capTop;
  if (Math.abs(d) < 0.25) return;
  const prev = parseFloat(stage.style.getPropertyValue('--gshift')) || 0;
  stage.style.setProperty('--gshift', `${prev + d}px`);
}
const queueAlign = () => requestAnimationFrame(alignGlyphTop);
document.fonts && document.fonts.addEventListener('loadingdone', queueAlign);
document.fonts && document.fonts.ready.then(queueAlign);
addEventListener('resize', queueAlign);

function setMode(m) {
  mode = m;
  stage.dataset.mode = m;
  modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
  L.tr = 0; L.r = 0; if (cur >= 0) applyLens();   // 모드가 바뀌면 돋보기는 다음 움직임에서 다시 나타난다
  if (m === 'glyphs' && zoomOn) setZoom(false);   // 글리프 격자에는 각주 위치가 없으므로 Detail은 끈다
  zoomBtn.disabled = m === 'glyphs';
  queueAlign();
}
function setZoom(on) {
  if (on && mode === 'glyphs') return;
  zoomOn = on;
  stage.classList.toggle('is-zoomed', on);
  zoomBtn.setAttribute('aria-pressed', String(on));
  notes.forEach((n) => n.classList.toggle('is-zoomhl', on));
  // 확대 전환 중에도 렌즈가 커서를 따라가도록 잠시 갱신
  const t0 = performance.now();
  (function pump() {
    if (L.r > 1) applyLens();
    if (performance.now() - t0 < 1000) requestAnimationFrame(pump);
  })();
}
modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
zoomBtn.addEventListener('click', () => setZoom(!zoomOn));

// ---------- 스크롤 → 상태 ----------
// 히스테리시스: 현재 폰트에서 0.62칸 이상 벗어나야 다음으로 넘어간다 (살짝 스친 스크롤로는 바뀌지 않음)
let sIdx = null;
function scrollIndex() {
  if (!desktop.matches) { sIdx = null; return null; }
  const r = idx.getBoundingClientRect();
  const total = idx.offsetHeight - innerHeight;
  const f = Math.min(1, Math.max(0, -r.top / total)) * (N - 1);
  if (sIdx == null || Math.abs(f - sIdx) > 0.62) sIdx = Math.round(f);
  return sIdx;
}
function onScroll() {
  document.body.classList.toggle('scrolled', scrollY > innerHeight * 0.55);
  scrollIdx = scrollIndex();
  if (scrollIdx == null) return;
  if (lock != null) {
    if (scrollIdx !== lock) return;   // 목표에 도착하기 전의 중간값은 무시
    lock = null;
  }
  if (preview == null) show(scrollIdx);
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);

function goto(i, instant) {
  i = Math.max(0, Math.min(N - 1, i));
  preview = null;
  if (!desktop.matches) { show(i); return; }
  const total = idx.offsetHeight - innerHeight;
  const top = idx.getBoundingClientRect().top + scrollY + total * (i / (N - 1));
  lock = i;
  setTimeout(() => { if (lock === i) lock = null; }, 1800);
  show(i);
  scrollTo({ top, behavior: instant || reduce ? 'auto' : 'smooth' });
}

// ---------- 입력 ----------
let hoverTimer = 0, releaseTimer = 0;
rows.forEach((r, i) => {
  r.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return;
    clearTimeout(hoverTimer);
    clearTimeout(releaseTimer);   // 다른 행으로 옮겨가는 중이면 복귀하지 않는다
    hoverTimer = setTimeout(() => { preview = i; show(i); }, 70);
  });
  r.addEventListener('focus', () => { clearTimeout(releaseTimer); preview = i; show(i); });
  r.addEventListener('blur', () => { releaseTimer = setTimeout(release, 120); });
  r.addEventListener('click', () => goto(i));
});
// 행 사이를 지나가도 원래 폰트로 깜빡이지 않도록, 목록 전체를 벗어날 때만 약간 늦춰 복귀
list.addEventListener('pointerleave', () => {
  clearTimeout(hoverTimer);
  clearTimeout(releaseTimer);
  releaseTimer = setTimeout(release, 120);
});
function release() {
  clearTimeout(hoverTimer);
  if (preview == null) return;
  preview = null;
  if (scrollIdx != null && lock == null) show(scrollIdx);
}

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'g' || e.key === 'G') { setMode(mode === 'glyphs' ? 'overlay' : 'glyphs'); return; }
  if (e.key === 'z' || e.key === 'Z') { setZoom(!zoomOn); return; }
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const r = idx.getBoundingClientRect();
  if (r.top > innerHeight * 0.5 || r.bottom < innerHeight * 0.5) return;
  e.preventDefault();
  goto(cur + (e.key === 'ArrowRight' ? 1 : -1));
});

// ---------- 커서 렌즈 ----------
// 커서 주변 정사각형 안을 LENS_K배 확대한다. 색과 레이어 순서는 그대로이고, Overlay와 Glyphs 모두에서 같은 돋보기를 쓴다.
const L = { x: 0, y: 0, tx: 0, ty: 0, r: 0, tr: 0, raf: 0, init: false };
// 렌즈는 스테이지 좌표(L.x, L.y, L.r)로 움직이고, 확대(Detail) 중에는 샘플 로컬 좌표로 환산해 클립한다.
function applyLens() {
  const rc = stage.getBoundingClientRect();
  const ic = samples[cur].firstElementChild.getBoundingClientRect();
  const sc = ic.width / stage.offsetWidth || 1;
  const lx = (L.x - (ic.left - rc.left)) / sc;
  const ly = (L.y - (ic.top - rc.top)) / sc;
  const h = L.r / sc;   // 정사각형 렌즈의 반변
  const gs = parseFloat(stage.style.getPropertyValue('--gshift')) || 0;   // Glyphs 격자가 위로 맞춰진 만큼
  lensIns[cur].style.transformOrigin = `${lx}px ${ly}px`;
  lensGls[cur].style.transformOrigin = `${lx}px ${ly - gs}px`;
  lensIns[cur].style.transform = lensGls[cur].style.transform = `scale(${mode === 'glyphs' ? LENS_K_GLYPHS : LENS_K})`;
  lenses[cur].style.clipPath = `polygon(${lx - h}px ${ly - h}px, ${lx + h}px ${ly - h}px, ${lx + h}px ${ly + h}px, ${lx - h}px ${ly + h}px)`;
  lensRing.style.cssText =
    `width:${2 * L.r}px;height:${2 * L.r}px;transform:translate(${L.x - L.r}px,${L.y - L.r}px);opacity:${L.r > 1 ? 1 : 0}`;
}
function stepLens() {
  L.raf = 0;
  const k = reduce ? 1 : 0.26;
  L.x += (L.tx - L.x) * k;
  L.y += (L.ty - L.y) * k;
  L.r += (L.tr - L.r) * (reduce ? 1 : 0.2);
  applyLens();
  if (Math.abs(L.tx - L.x) > 0.3 || Math.abs(L.ty - L.y) > 0.3 || Math.abs(L.tr - L.r) > 0.3) {
    L.raf = requestAnimationFrame(stepLens);
  } else {
    L.x = L.tx; L.y = L.ty; L.r = L.tr;
    applyLens();
  }
}
const kick = () => { if (!L.raf) L.raf = requestAnimationFrame(stepLens); };
stage.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  // 각주 원 위에서는 렌즈를 숨긴다
  if (e.target.closest('.ring')) { L.tr = 0; kick(); return; }
  const rc = stage.getBoundingClientRect();
  L.tx = e.clientX - rc.left;
  L.ty = e.clientY - rc.top;
  // Overlay: 한 변 28cqw(각주 원 지름, 높이 기준). Glyphs: 글자가 작으므로 한 변 약 12.8cqw(글자 크기의 약 1.9배)
  L.tr = mode === 'glyphs' ? rc.width * LENS_HALF_GLYPHS : (rc.height / 0.6) * 0.14;
  if (!L.init || L.r < 1) { L.x = L.tx; L.y = L.ty; L.init = true; }
  kick();
});
stage.addEventListener('pointerleave', () => { L.tr = 0; kick(); });

// ---------- 시작 ----------
show(0, true);
onScroll();
if (params.get('mode') === 'glyphs') setMode('glyphs');
if (params.has('zoom')) setZoom(true);
const start = parseInt(params.get('i'), 10);
if (!Number.isNaN(start)) requestAnimationFrame(() => goto(start - 1, true));
