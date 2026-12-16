// 온유 발표 페이지: 페이지 점 네비게이션, 쪽수 표시, AI 음성 주문 데모
(function () {
  const scroller = document.getElementById('scroller');
  const slides = Array.from(scroller.querySelectorAll('.slide'));
  const dotsNav = document.getElementById('dots');
  const pageLabel = document.getElementById('page-label');
  const total = slides.length;
  const names = ['표지', '문제 정의', '시니어 문제', '인터뷰 핵심 질문', '개선점 답변', '가로형 분할', 'AI 대화형', '결합 데모', 'IA', 'User Flow', '디자인 시스템', '해결한 문제', '소개 영상'];

  const goTo = (i) => slides[Math.max(0, Math.min(total - 1, i))].scrollIntoView({ behavior: 'smooth' });

  // 페이지 점
  const dots = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dot';
    b.setAttribute('aria-label', (i + 1) + '. ' + (names[i] || '슬라이드'));
    b.addEventListener('click', () => goTo(i));
    dotsNav.appendChild(b);
    return b;
  });

  // 현재 장 추적
  let current = -1;
  const setPage = (i) => {
    if (i === current) return;
    current = i;
    dots.forEach((d, j) => {
      d.classList.toggle('is-active', j === i);
      if (j === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
    });
    pageLabel.textContent = String(i + 1).padStart(2, '0') + ' / ' + total;
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setPage(slides.indexOf(e.target)); });
  }, { root: scroller, threshold: 0.6 });
  slides.forEach((s) => io.observe(s));
  setPage(0);

  // 키보드: 방향키·PageUp/Down·Space로 한 장씩
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); goTo(current + 1); }
    if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); goTo(current - 1); }
    if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    if (e.key === 'End') { e.preventDefault(); goTo(total - 1); }
  });

  // 표지 버튼
  document.querySelectorAll('[data-go="video"]').forEach((b) => b.addEventListener('click', () => goTo(total - 1)));

  // AI 음성 주문 데모
  const chatEl = document.getElementById('demo-chat');
  const itemsEl = document.getElementById('demo-items');
  const emptyEl = document.getElementById('demo-empty');
  const countEl = document.getElementById('demo-count');
  const totalEl = document.getElementById('demo-total');
  const labelEl = document.getElementById('demo-label');
  const won = (n) => n.toLocaleString('ko-KR') + '원';
  const steps = [
    { chat: [['ai', '주문을 말씀해 주세요.']], items: [] },
    { chat: [['user', '따뜻한 아메리카노 한 잔 주세요'], ['ai', '아메리카노 따뜻하게 1잔 담았어요.']], items: [['아메리카노', false, 3500]] },
    { chat: [['user', '아니, 아이스로 바꿔줘'], ['ai', '차갑게로 바꿨어요.']], items: [['아메리카노', true, 3500]] },
    { chat: [['user', '카페라떼도 하나 추가해 줘'], ['ai', '카페라떼 차갑게 1잔 추가했어요.']], items: [['아메리카노', true, 3500], ['카페라떼', true, 4000]] }
  ];
  let step = 0;
  const render = () => {
    const s = steps[step];
    chatEl.replaceChildren(...s.chat.map(([who, text]) => {
      const d = document.createElement('div');
      d.className = 'chat-line ' + who;
      d.textContent = text;
      return d;
    }));
    itemsEl.replaceChildren(...s.items.map(([name, cold, price]) => {
      const row = document.createElement('div');
      row.className = 'receipt-row';
      row.style.cssText = 'border-bottom: 1px dashed #CFCBBB; padding-bottom: 10px; display: flex; flex-direction: column; gap: 2px';
      const n = document.createElement('span'); n.style.cssText = 'font-size: 17px; font-weight: 500'; n.textContent = name;
      const t = document.createElement('span'); t.style.fontSize = '15px';
      const temp = document.createElement('span'); temp.className = cold ? 'cold' : 'warm'; temp.textContent = cold ? '차갑게' : '따뜻하게';
      t.append(temp, ' · 1잔');
      const p = document.createElement('span'); p.style.cssText = 'font-size: 15px; align-self: flex-end'; p.textContent = won(price);
      row.append(n, t, p);
      return row;
    }));
    emptyEl.hidden = s.items.length > 0;
    countEl.textContent = s.items.length;
    totalEl.textContent = won(s.items.reduce((a, x) => a + x[2], 0));
    labelEl.textContent = step === 0 ? 'AI 음성 주문 시작' : step === steps.length - 1 ? '처음부터 다시 보기' : '다음 말하기';
  };
  document.getElementById('demo-button').addEventListener('click', () => { step = (step + 1) % steps.length; render(); });
  render();
})();
