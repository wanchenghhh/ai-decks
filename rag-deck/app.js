(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let current = 0;

  const chapterPill = document.getElementById('chapterPill');
  const headerTitle = document.getElementById('headerTitle');
  const slideCounter = document.getElementById('slideCounter');
  const progressFill = document.getElementById('progressFill');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const notesBar = document.getElementById('notesBar');
  const notesBtn = document.getElementById('notesBtn');
  const tocBtn = document.getElementById('tocBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerPanel = document.getElementById('drawerPanel');
  const tocList = document.getElementById('tocList');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  // Build Table of Contents
  slides.forEach((slide, idx) => {
    const item = document.createElement('div');
    item.className = 'toc-item';
    item.innerHTML = `<span style="font-family:var(--font-mono);color:var(--ink-tertiary);font-size:12px;">${String(idx + 1).padStart(2, '0')}</span><span>${slide.dataset.title || ''}</span>`;
    item.addEventListener('click', () => {
      goTo(idx);
      toggleDrawer(false);
    });
    tocList.appendChild(item);
  });

  function goTo(index) {
    if (index < 0 || index >= total) return;
    slides[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');

    const activeSlide = slides[current];
    chapterPill.textContent = activeSlide.dataset.chapter || '';
    headerTitle.textContent = activeSlide.dataset.title || '';
    slideCounter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    progressFill.style.width = `${((current + 1) / total) * 100}%`;

    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    notesBar.innerHTML = `<strong>演讲提词：</strong>${activeSlide.dataset.notes || '暂无提词'}`;

    Array.from(tocList.children).forEach((el, i) => {
      el.classList.toggle('active', i === current);
    });
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  document.getElementById('startDeckBtn')?.addEventListener('click', () => goTo(1));

  function toggleNotes() {
    const isOpen = notesBar.classList.toggle('open');
    notesBtn.classList.toggle('active', isOpen);
  }

  function toggleDrawer(force) {
    const open = typeof force === 'boolean' ? force : !drawerPanel.classList.contains('open');
    drawerPanel.classList.toggle('open', open);
    drawerBackdrop.classList.toggle('open', open);
    tocBtn.classList.toggle('active', open);
  }

  notesBtn.addEventListener('click', toggleNotes);
  tocBtn.addEventListener('click', () => toggleDrawer());
  drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      if (e.target.tagName !== 'BUTTON') e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key.toLowerCase() === 'n') {
      toggleNotes();
    } else if (e.key.toLowerCase() === 'm') {
      toggleDrawer();
    } else if (e.key.toLowerCase() === 'f') {
      fullscreenBtn.click();
    } else if (e.key === 'Escape') {
      toggleDrawer(false);
    }
  });

  // Slide 2: R / A / G pills
  const ragPills = document.querySelectorAll('.rag-pill');
  const ragBubble = document.getElementById('ragBubble');
  const ragTexts = {
    r: '<strong>拿问题去知识库里，找出最相关的几段</strong><em>就是六格图里的「召回」那一格</em>',
    a: '<strong>把找回的几段和问题拼在一起，塞进提示词</strong><em>这一步不调用模型，只是拼装</em>',
    g: '<strong>模型看着资料组织回答，并标出引用来源</strong><em>答案有出处，可以点回原文核对</em>'
  };
  ragPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const wasActive = pill.classList.contains('active');
      ragPills.forEach((p) => p.classList.remove('active'));
      if (wasActive) {
        ragBubble.classList.remove('open');
        return;
      }
      pill.classList.add('active');
      ragBubble.innerHTML = ragTexts[pill.dataset.rag] || '';
      ragBubble.classList.add('open');
    });
  });

  // Slide 5: click a row to move the highlight
  const playRows = document.querySelectorAll('#playBody .play-row');
  playRows.forEach((row) => {
    const pick = () => {
      playRows.forEach((r) => r.classList.remove('is-hot'));
      row.classList.add('is-hot');
    };
    row.addEventListener('click', pick);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
    });
  });

  goTo(0);
})();
