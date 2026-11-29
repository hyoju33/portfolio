'use strict';

const boards = {
  concept: {
    title: '수학 개념 노트',
    categories: ['공수1', '공수2', '대수', '미적분', '확률과통계', '기하'],
    fields: [['content', '핵심 개념'], ['formulas', '핵심 공식'], ['tip', '예비 교사의 쉽게 가르치는 꿀팁']]
  },
  career: {
    title: '진로 탐색 & 학습지',
    categories: ['진로 활동지', '탐구 보고서', '수업 프린트'],
    fields: [['content', '활동 내용'], ['reflection', '탐구 소감']]
  },
  reading: {
    title: '수학·교육 독서 기록장',
    categories: ['수학 교양', '교육'],
    fields: [['author', '저자'], ['rating', '별점'], ['quote', '핵심 인용구'], ['content', '독서 메모'], ['application', '미래의 수학 교사로서 수업에 적용할 점']]
  },
  project: {
    title: '수학·교육 프로젝트',
    categories: ['수학 교구', '코딩·시각화', '또래 멘토링'],
    fields: [['content', '프로젝트 개요'], ['process', '진행 과정'], ['result', '결과물'], ['reflection', '느낀 점']]
  }
};

const careerPrints = [
  { id: 'print-strengths', title: '나의 강점은 어떻게 활용될까?', pages: ['202543_01', '202543_11'] },
  { id: 'print-ai', title: 'AI 강점 분석 리포트', pages: ['202544_21', '202545_31'] },
  { id: 'print-choice', title: '나의 직업 선택 기준은?', pages: ['202545_41'] },
  { id: 'print-jobs', title: '직업 가치와 관심 직업 탐색', pages: ['202545_51', '202546_61'] },
  { id: 'print-major', title: '학과 탐색 활동 · 수학과', pages: ['202546_71'] },
  { id: 'print-admissions', title: '대입전형의 기본 이해', pages: ['202547_81', '202547_91'] },
  { id: 'print-plan', title: '디지털 진로포트폴리오 기획서', pages: ['202548_101'] }
].map((post) => ({ ...post, category: '진로 활동지' }));

const commonMathNotes = [
  {
    id: 'math1-polynomials', category: '공수1', title: '다항식',
    content: '다항식의 연산과 곱셈 공식, 다항식의 나눗셈을 정리한다. 항등식의 성질, 나머지정리와 인수정리를 활용해 고차식을 인수분해한다.',
    formulas: [
      '곱셈 공식  (a ± b)² = a² ± 2ab + b², (a + b)(a − b) = a² − b²',
      '세제곱의 합·차  a³ ± b³ = (a ± b)(a² ∓ ab + b²)',
      '나눗셈  P(x) = D(x)Q(x) + R(x). 나머지가 0이 아니면 deg R < deg D.',
      '항등식  식이 모든 x에서 같으면 같은 차수의 항끼리 계수가 같다.',
      '나머지정리  P(x)를 x − a로 나눈 나머지는 P(a).',
      '인수정리  P(a) = 0 ⇔ x − a가 P(x)의 인수이다.'
    ]
  },
  {
    id: 'math1-equations', category: '공수1', title: '방정식과 부등식',
    content: '복소수와 이차방정식의 판별식, 근과 계수의 관계를 다룬다. 이차함수와 직선의 위치 관계, 최대·최소를 살펴보고 삼·사차방정식, 연립방정식, 연립일차부등식과 이차부등식을 푼다.',
    formulas: [
      '허수단위  i² = −1. 복소수는 실수 a, b에 대해 a + bi로 나타낸다.',
      '근의 공식  ax² + bx + c = 0 (a ≠ 0)의 근은 x = (−b ± √(b² − 4ac))/(2a).',
      '판별식  D = b² − 4ac. D > 0이면 서로 다른 두 실근, D = 0이면 중근, D < 0이면 서로 다른 두 비실근.',
      '근과 계수  두 근을 α, β라 하면 α + β = −b/a, αβ = c/a.',
      '꼭짓점  y = a(x − p)² + q의 꼭짓점은 (p, q). 전체 실수에서 a > 0이면 최솟값 q, a < 0이면 최댓값 q.',
      '직선과 포물선  그래프의 두 식을 같게 놓아 얻은 이차방정식에서 D > 0, D = 0, D < 0이면 교점이 각각 2개, 1개, 0개다.',
      '삼·사차방정식  인수분해한 뒤 AB = 0 ⇔ A = 0 또는 B = 0을 활용한다. x⁴, x²만 있으면 t = x²로 치환할 수 있다.',
      '연립과 부등식  연립식은 공통해를 구한다. a(x − α)(x − β) (a > 0, α < β)는 두 근 사이에서 음수, 두 근 바깥에서 양수다.'
    ]
  },
  {
    id: 'math1-counting', category: '공수1', title: '경우의 수',
    content: '합의 법칙과 곱의 법칙을 구분하고, 순서를 고려하는 순열과 순서를 고려하지 않는 조합을 활용한다.',
    formulas: [
      '합의 법칙  두 경우가 서로 겹치지 않으면 m + n가지.',
      '곱의 법칙  첫 단계가 m가지이고 각 선택마다 다음 단계가 n가지이면 m × n가지.',
      '팩토리얼  n! = n × (n − 1) × ⋯ × 1, 0! = 1.',
      '순열  ₙPᵣ = n!/(n − r)!. 서로 다른 n개에서 r개를 골라 순서 있게 배열한다.',
      '조합  ₙCᵣ = n!/[r!(n − r)!] = ₙPᵣ/r!. 서로 다른 n개에서 순서 없이 r개를 고른다. 두 공식 모두 0 ≤ r ≤ n.'
    ]
  },
  {
    id: 'math1-matrices', category: '공수1', title: '행렬',
    content: '행과 열로 수를 배열한 행렬의 뜻, 덧셈·뺄셈·실수배와 행렬의 곱셈을 정리한다.',
    formulas: [
      '덧셈·뺄셈  같은 크기의 행렬끼리 대응하는 성분을 더하거나 뺀다. (A ± B)ᵢⱼ = aᵢⱼ ± bᵢⱼ.',
      '실수배  (kA)ᵢⱼ = k × aᵢⱼ.',
      '곱셈  A가 m × n, B가 n × p이면 AB는 m × p이며, (AB)ᵢⱼ = Σₖ aᵢₖbₖⱼ (k = 1부터 n까지).',
      '곱셈의 성질  (AB)C = A(BC). AB와 BA가 모두 정의되어도 일반적으로 AB ≠ BA.'
    ]
  },
  {
    id: 'math2-geometry', category: '공수2', title: '도형의 방정식',
    content: '평면에서 두 점 사이의 거리와 선분의 내분점을 구한다. 직선의 평행·수직, 점과 직선 사이의 거리, 원과 직선의 위치 관계와 접선을 살펴본다. 도형을 평행이동하거나 x축, y축, 원점, y = x에 대칭이동한다.',
    formulas: [
      '두 점 사이의 거리  √[(x₂ − x₁)² + (y₂ − y₁)²].',
      '내분점  AP : PB = m : n이면 P = ((nx₁ + mx₂)/(m + n), (ny₁ + my₂)/(m + n)).',
      '직선  y − y₁ = m(x − x₁). 기울기가 있는 두 직선은 서로 다르고 기울기가 같으면 평행, 기울기의 곱이 −1이면 수직이다. 수평선과 수직선도 서로 수직이다.',
      '점과 직선 사이의 거리  점 (x₀, y₀)에서 ax + by + c = 0까지 d = |ax₀ + by₀ + c|/√(a² + b²).',
      '원  중심 (a, b), 반지름 r이면 (x − a)² + (y − b)² = r². 중심에서 직선까지 거리 d가 r보다 작으면 두 점에서 만나고, 같으면 접하고, 크면 만나지 않는다.',
      '접선  원 위의 점 (x₁, y₁)에서 (x₁ − a)(x − a) + (y₁ − b)(y − b) = r².',
      '평행이동  (x, y) → (x + p, y + q). 대칭이동  x축 (x, −y), y축 (−x, y), 원점 (−x, −y), y = x에 대해 (y, x).'
    ]
  },
  {
    id: 'math2-logic', category: '공수2', title: '집합과 명제',
    content: '부분집합과 합집합·교집합·여집합·차집합의 연산, 드모르간 법칙을 정리한다. 명제의 역과 대우, 충분조건과 필요조건, 산술·기하평균을 다룬다.',
    formulas: [
      '부분집합  A ⊆ B ⇔ A ∩ B = A. 차집합  A ∖ B = A ∩ Bᶜ.',
      '드모르간 법칙  (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ, (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ.',
      '명제 p ⇒ q의 역은 q ⇒ p, 대우는 ¬q ⇒ ¬p. 원래 명제와 대우의 참·거짓은 같다.',
      'p ⇒ q가 참이면 p는 q의 충분조건, q는 p의 필요조건이다. 양방향이 참이면 필요충분조건이다.',
      '산술·기하평균  a, b ≥ 0이면 (a + b)/2 ≥ √(ab). 등호는 a = b일 때 성립한다.'
    ]
  },
  {
    id: 'math2-functions', category: '공수2', title: '함수와 그래프',
    content: '일대일대응, 합성함수와 역함수를 정리한다. 유리식과 무리식의 조건을 확인하고, 유리함수와 무리함수 그래프의 정의역·치역 및 유리함수의 점근선을 살핀다.',
    formulas: [
      '합성함수  (g ∘ f)(x) = g(f(x)). f(x)는 g의 정의역에 속해야 한다.',
      '역함수  f가 일대일대응이면 f(x) = y ⇔ f⁻¹(y) = x. 두 그래프는 y = x에 대해 대칭이다.',
      '유리식의 조건  분모 ≠ 0. 약분하기 전의 분모 조건을 유지한다.',
      '유리함수  y = a/(x − p) + q (a ≠ 0). 정의역 x ≠ p, 치역 y ≠ q, 점근선 x = p와 y = q.',
      '무리함수  y = a√(x − p) + q (a ≠ 0). 정의역 x ≥ p. a > 0이면 치역 y ≥ q, a < 0이면 y ≤ q. √(p − x)이면 정의역 x ≤ p.'
    ]
  }
];

const commonMathDescriptions = {
  공수1: '식과 방정식의 기초를 다지고, 경우의 수와 행렬을 통해 논리적 사고와 데이터 구조화의 기본을 익힌다.',
  공수2: '좌표평면에서 도형을 식으로 해석하고, 집합과 명제, 함수를 통해 수학적 관계를 살펴본다.'
};

const mathGame = {
  id: 'project-math-game',
  title: '수학 게임',
  category: '코딩·시각화',
  link: 'https://hyoju33.github.io/math-game/',
  linkLabel: '수학 게임 열기'
};

const rockPaperScissors = {
  id: 'project-rock-paper-scissors',
  title: '가위바위보 게임',
  category: '코딩·시각화',
  link: 'https://hyoju33.github.io/rock-sissors-paper/',
  linkLabel: '가위바위보 게임 열기'
};

const initialPosts = { concept: commonMathNotes, career: careerPrints, reading: [], project: [mathGame, rockPaperScissors] };

const page = document.querySelector('#page');
const account = document.querySelector('#account');
const status = document.querySelector('#status');
const modal = document.querySelector('#modal');
const modalTitle = document.querySelector('#modal-title');
const modalBody = document.querySelector('#modal-body');
const closeButton = document.querySelector('#close');
const storageKey = 'math-teaching-notebook-v1';

let state = { role: '', posts: initialPosts, careerPrintsAdded: true, commonMathOutlineAdded: true, mathGameAdded: true, rockPaperScissorsAdded: true };
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored && Object.keys(boards).every((key) => Array.isArray(stored.posts?.[key]))) {
    const posts = { ...stored.posts };
    if (!stored.careerPrintsAdded) {
      const existingIds = new Set(posts.career.map((post) => post.id));
      posts.career = [...careerPrints.filter((post) => !existingIds.has(post.id)), ...posts.career];
    }
    const exampleIds = new Set([
      'n1', 'n2', 'n3', 'common1-factor', 'common1-count', 'common2-circle', 'common2-logic',
      'c1', 'c2', 'c3', 'r1', 'r2', 'p1', 'p2', 'p3'
    ]);
    for (const key of Object.keys(boards)) {
      posts[key] = posts[key].filter((post) => !exampleIds.has(post.id));
    }
    posts.career = posts.career.map((post) => careerPrints.find((print) => print.id === post.id) ?? post);
    if (!stored.commonMathOutlineAdded) {
      const existingIds = new Set(posts.concept.map((post) => post.id));
      posts.concept = [...posts.concept, ...commonMathNotes.filter((post) => !existingIds.has(post.id))];
    }
    if (!stored.mathGameAdded && !posts.project.some((post) => post.id === mathGame.id || post.link === mathGame.link)) {
      posts.project = [mathGame, ...posts.project];
    }
    if (!stored.rockPaperScissorsAdded && !posts.project.some((post) => post.id === rockPaperScissors.id || post.link === rockPaperScissors.link)) {
      posts.project = [...posts.project, rockPaperScissors];
    }
    state = { posts, role: ['guest', 'admin'].includes(stored.role) ? stored.role : '', careerPrintsAdded: true, commonMathOutlineAdded: true, mathGameAdded: true, rockPaperScissorsAdded: true };
  }
} catch {
  status.textContent = '저장된 기록을 읽을 수 없어 예시 데이터를 표시합니다.';
}

let activePage;
let filter = '전체';
let modalOpener;

function save(nextState) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(nextState));
  } catch {
    return false;
  }
  state = nextState;
  return true;
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function button(label, action, className) {
  const node = element('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function link(label, url, className) {
  const node = element('a', className, label);
  node.href = url;
  return node;
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function section(title, content, className = 'detail-section') {
  const block = element('section', className);
  block.append(element('h3', '', title), element('p', '', content));
  return block;
}

function openModal(title, content) {
  if (!modal.open) modalOpener = document.activeElement;
  modalTitle.textContent = title;
  modalBody.replaceChildren(content);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  closeButton.focus();
}

function closeModal() {
  modal.close();
}

closeButton.addEventListener('click', closeModal);
modal.addEventListener('close', () => {
  if (modalOpener?.isConnected) modalOpener.focus();
  else page.querySelector('h1')?.focus();
});

function renderAbout() {
  const profile = element('section', 'paper');
  profile.append(element('h1', '', '양효주'), element('p', '', '수학교육과 진학 희망'));
  profile.append(element('p', '', '코드로 수학의 원리를 시각화해, 누구나 쉽고 재미있게 이해하는 교실을 만드는 예비 수학 교사 양효주입니다.'));
  const philosophy = element('div', 'philosophy');
  philosophy.append(
    section('수학 선생님이 되고 싶은 이유',
      '친구들에게 수학을 알려주다 보니 수학 문제를 푸는 것도, 친구들에게 풀이를 설명하는 것도 좋아졌습니다. 그래서 수학 선생님이 되고 싶습니다.', 'paper'),
    section('#쉽고_재미있는_수학',
      '공식을 외우게 하기보다 “왜 그럴까?”를 함께 발견하며 성취감을 느끼는 수업', 'paper'),
    section('#코딩으로_여는_직관',
      '파이썬 시뮬레이션으로 정적인 수식에 움직임을 더해 눈으로 이해하는 시각화 교육', 'paper'),
    section('#눈높이_맞춤_소통',
      '학생의 오개념 원인을 먼저 살피고, 이해될 때까지 함께 고민하는 따뜻한 멘토링', 'paper')
  );

  const stats = element('div', 'stats');
  for (const [key, boardInfo] of Object.entries(boards)) {
    const stat = link(boardInfo.title, '#' + key, 'stat paper');
    stat.append(element('strong', '', state.posts[key].length + '편'));
    stats.append(stat);
  }
  page.append(profile, philosophy, element('h2', 'stats-title', '아카이브 현황'), stats);
}

function worksheet(post, large = false) {
  const sheet = element('div', large ? 'worksheet detail-sheet' : 'worksheet');
  sheet.append(element('span', '', post.category), element('strong', '', post.title));
  for (const line of post.sheet ?? ['활동 내용과 소감을 확인하세요.']) {
    sheet.append(element('span', 'formula', line));
  }
  return sheet;
}

function image(post, className, localPage, pageNumber) {
  const node = element('img', className);
  node.alt = localPage ? post.title + ' ' + pageNumber + '쪽' : post.title + ' 자료';
  node.loading = 'lazy';
  node.addEventListener('error', () => {
    node.replaceWith(element('p', '', '이미지를 불러올 수 없습니다.'));
  }, { once: true });
  node.src = localPage ? printPath(localPage) : safeUrl(post.image);
  return node;
}

function printPath(localPage) {
  return /^\d{6}_\d{2,3}$/.test(localPage) ? 'prints/' + localPage + '.jpg' : '';
}

function rating(post) {
  const count = Number(post.rating);
  const stars = element('span', 'pill', '★'.repeat(count) + '☆'.repeat(5 - count));
  stars.setAttribute('aria-label', '별점 5점 만점에 ' + count + '점');
  return stars;
}

function showDetail(key, post) {
  const article = element('article');
  article.append(element('p', 'pill', post.category));
  if (post.pages?.length) {
    for (const [index, localPage] of post.pages.entries()) {
      const figure = element('figure', 'print-page');
      const original = link('원본 열기', printPath(localPage));
      original.target = '_blank';
      original.rel = 'noopener noreferrer';
      const caption = element('figcaption', '', (index + 1) + ' / ' + post.pages.length + '쪽 · ');
      caption.append(original);
      figure.append(image(post, 'detail-image', localPage, index + 1), caption);
      article.append(figure);
    }
  } else if (safeUrl(post.image)) article.append(image(post, 'detail-image'));
  else if (key === 'career') article.append(worksheet(post, true));
  if (key === 'reading') article.append(element('p', '', post.author + ' · '), rating(post));
  for (const [name, label] of boards[key].fields) {
    if (name === 'rating' || name === 'author') continue;
    if (!post[name]) continue;
    if (name === 'formulas' && Array.isArray(post.formulas)) {
      const formulas = element('section', 'detail-section');
      const list = element('ul', 'formula-list');
      for (const formula of post.formulas) list.append(element('li', '', formula));
      formulas.append(element('h3', '', label), list);
      article.append(formulas);
    } else if (name === 'quote') {
      article.append(element('h3', 'detail-section', post.paraphrase ? '핵심 문장 · 요약' : label), element('blockquote', '', post.quote));
    } else {
      article.append(section(label, post[name]));
    }
  }
  const resource = safeUrl(post.link);
  if (resource) {
    const resultLink = link(post.linkLabel || '결과물 링크 열기', resource);
    resultLink.target = '_blank';
    resultLink.rel = 'noopener noreferrer';
    const row = element('p', 'detail-section');
    row.append(resultLink);
    article.append(row);
  }
  openModal(post.title, article);
}

function showDelete(key, post) {
  if (state.role !== 'admin') return;
  const content = element('div', 'account-options');
  const error = element('p', 'form-error');
  error.setAttribute('role', 'alert');
  const actions = element('div', 'actions');
  actions.append(button('취소', closeModal), button('삭제', () => {
    if (state.role !== 'admin') return;
    const nextPosts = state.posts[key].filter((item) => item.id !== post.id);
    if (!save({ ...state, posts: { ...state.posts, [key]: nextPosts } })) {
      error.textContent = '저장소에 접근할 수 없어 글을 삭제하지 못했습니다.';
      return;
    }
    render();
    closeModal();
    status.textContent = post.title + ' 게시물을 삭제했습니다.';
  }, 'delete'));
  content.append(element('p', '', '“' + post.title + '” 글을 삭제할까요?'), actions, error);
  openModal('글 삭제', content);
}

function makeCard(key, post) {
  const article = element('article', 'card');
  const open = () => showDetail(key, post);
  if (key === 'career' || safeUrl(post.image)) {
    const preview = button('', open, 'preview');
    preview.setAttribute('aria-label', post.title + ' 자료 확대');
    if (post.pages?.length) {
      preview.classList.add('print-preview');
      preview.append(image(post, '', post.pages[0], 1));
    } else {
      preview.append(safeUrl(post.image) ? image(post) : worksheet(post));
    }
    article.append(preview);
  }
  article.append(element('span', 'pill', post.category));
  if (post.pages?.length) article.append(element('span', 'print-count', post.pages.length + '쪽'));
  const title = element('h3');
  title.append(button(post.title, open));
  article.append(title);
  if (key === 'reading') {
    article.append(element('p', '', post.author), rating(post),
      element('p', '', post.paraphrase ? '핵심 문장 · 요약' : '핵심 인용구'),
      element('blockquote', '', post.quote),
      section('수업에 적용할 점', post.application));
  } else if (post.content) {
    const summary = post.content.length > 120 ? post.content.slice(0, 119) + '…' : post.content;
    article.append(element('p', '', summary));
  }
  const actions = element('div', 'actions');
  actions.append(button(key === 'career' ? '자료 크게 보기' : '상세 보기', open));
  if (key === 'project' && safeUrl(post.link)) {
    const projectLink = link(post.linkLabel || '결과물 열기', safeUrl(post.link));
    projectLink.target = '_blank';
    projectLink.rel = 'noopener noreferrer';
    actions.append(projectLink);
  }
  if (state.role === 'admin') actions.append(button('삭제', () => showDelete(key, post), 'delete'));
  article.append(actions);
  return article;
}

function renderCards(key, container) {
  const posts = state.posts[key].filter((post) => key !== 'concept' || filter === '전체' || post.category === filter);
  container.replaceChildren(...posts.map((post) => makeCard(key, post)));
  if (!posts.length) {
    const message = key === 'reading' ? '아직 작성한 독서 기록이 없습니다.' : '아직 등록된 글이 없습니다.';
    container.append(element('p', 'paper', message));
  }
}

function renderBoard(key) {
  const boardInfo = boards[key];
  const header = element('header', 'page-head');
  const title = element('div');
  title.append(element('h1', '', boardInfo.title));
  header.append(title);
  if (state.role === 'admin') header.append(button('+ 새 글 작성', () => showEditor(key), 'primary'));
  page.append(header);
  const cards = element('div', 'cards');
  if (key === 'concept') {
    const filters = element('div', 'filters');
    const description = element('p', 'course-description');
    const describeCourse = () => {
      description.textContent = commonMathDescriptions[filter] || '';
      description.hidden = !description.textContent;
    };
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', '단원별 필터');
    for (const category of ['전체', ...boardInfo.categories]) {
      const option = button('#' + category, () => {
        filter = category;
        describeCourse();
        for (const peer of filters.children) peer.setAttribute('aria-pressed', String(peer === option));
        renderCards(key, cards);
        status.textContent = category + ' 단원 필터를 적용했습니다.';
      });
      option.setAttribute('aria-pressed', String(filter === category));
      filters.append(option);
    }
    describeCourse();
    page.append(filters, description);
  }
  renderCards(key, cards);
  page.append(cards);
}

function render(moveFocus = false) {
  page.replaceChildren();
  account.textContent = { guest: '게스트', admin: '관리자' }[state.role] || '로그인';
  for (const item of document.querySelectorAll('nav a')) {
    if (item.getAttribute('href') === '#' + activePage) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  if (activePage === 'about') renderAbout();
  else renderBoard(activePage);
  const heading = page.querySelector('h1');
  heading.tabIndex = -1;
  if (moveFocus) {
    window.scrollTo(0, 0);
    heading.focus({ preventScroll: true });
    if (typeof page.animate === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      page.animate([{ opacity: 0.5, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], 240);
    }
  }
}

function field(form, name, label, { type = 'text', choices, required = true } = {}) {
  const wrapper = element('label', '', label);
  const input = element(choices ? 'select' : type === 'textarea' ? 'textarea' : 'input');
  input.name = name;
  input.required = required;
  if (choices) {
    for (const choice of choices) {
      const option = element('option', '', choice);
      option.value = choice;
      input.append(option);
    }
  } else if (type === 'textarea') {
    input.rows = 3;
    input.maxLength = 3500;
  } else {
    input.type = type;
    input.maxLength = name === 'title' ? 100 : 1000;
  }
  wrapper.append(input);
  form.append(wrapper);
  return input;
}

function showEditor(key) {
  if (state.role !== 'admin') return;
  const boardInfo = boards[key];
  const form = element('form');
  field(form, 'title', '제목');
  const category = field(form, 'category', '카테고리', { choices: boardInfo.categories });
  if (key === 'concept' && filter !== '전체') category.value = filter;
  for (const [name, label] of boardInfo.fields) {
    const options = name === 'rating' ? { choices: ['5', '4', '3', '2', '1'] } : { type: name === 'author' ? 'text' : 'textarea', required: name !== 'formulas' };
    field(form, name, label, options);
  }
  field(form, 'image', '이미지 URL (선택)', { type: 'url', required: false });
  if (key === 'project') field(form, 'link', '결과물 링크 (선택)', { type: 'url', required: false });
  const error = element('p', 'form-error');
  error.setAttribute('role', 'alert');
  const submit = element('button', 'primary', '게시하기');
  submit.type = 'submit';
  form.append(error, submit);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (state.role !== 'admin') return;
    const post = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]));
    if ([...form.elements].some((input) => input.required && !post[input.name])) {
      error.textContent = '필수 입력란을 채워 주세요.';
      return;
    }
    if ([post.image, post.link].some((value) => value && !safeUrl(value))) {
      error.textContent = '이미지와 결과물에는 http 또는 https 주소를 입력해 주세요.';
      return;
    }
    post.id = globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2);
    if (!save({ ...state, posts: { ...state.posts, [key]: [post, ...state.posts[key]] } })) {
      error.textContent = '브라우저 저장소를 사용할 수 없어 글을 저장하지 못했습니다.';
      return;
    }
    if (key === 'concept' && filter !== '전체') filter = post.category;
    render();
    closeModal();
    status.textContent = post.title + ' 게시물을 저장했습니다.';
  });
  openModal('새 글 작성', form);
}

function showAccount() {
  const content = element('div', 'account-options');
  const error = element('p', 'form-error');
  error.setAttribute('role', 'alert');
  function setRole(role) {
    if (!save({ ...state, role })) {
      error.textContent = '브라우저 저장소에 접근할 수 없어 로그인 상태를 변경하지 못했습니다.';
      return;
    }
    render();
    closeModal();
    status.textContent = role === 'admin' ? '관리자로 로그인했습니다.' : role === 'guest' ? '게스트로 입장했습니다.' : '로그아웃했습니다.';
  }
  if (!state.role) content.append(element('p', '', '게스트로 둘러보거나 관리자 모드에서 글을 작성할 수 있습니다.'));
  if (state.role !== 'guest') content.append(button('선생님·평가자용 원클릭 입장', () => setRole('guest')));
  if (state.role !== 'admin') {
    const form = element('form');
    const password = field(form, 'password', '관리자 비밀번호', { type: 'password' });
    password.autocomplete = 'current-password';
    const submit = element('button', 'primary', '관리자 로그인');
    submit.type = 'submit';
    form.append(submit);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (password.value === '0303') setRole('admin');
      else {
        error.textContent = '비밀번호가 올바르지 않습니다.';
        password.focus();
        password.select();
      }
    });
    content.append(form);
  }
  if (state.role) content.append(button('로그아웃', () => setRole('')));
  content.append(error);
  openModal(state.role ? '계정' : '로그인', content);
}

function route(moveFocus = false) {
  const key = location.hash.slice(1);
  const nextPage = Object.hasOwn(boards, key) ? key : 'about';
  if (activePage === nextPage) return;
  activePage = nextPage;
  render(moveFocus);
}

account.addEventListener('click', showAccount);
window.addEventListener('hashchange', () => {
  if (location.hash !== '#main') route(true);
});
route();

