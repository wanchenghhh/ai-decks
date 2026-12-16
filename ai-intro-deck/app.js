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

  // Slide 3: Definition cards (人工=数据 / 智能=学习)
  const defCards = document.querySelectorAll('[data-def-card]');
  const defDetail = document.getElementById('defDetail');
  const defTexts = {
    data: '<strong>人工 = 数据：</strong>机器认的不是「世界」，是数据。真实世界 80% 的数据是图片、语音、聊天记录这种非结构化数据，机器读不懂——所以必须有人当「翻译官」，一张张标出来。有多少人工，就有多少智能。',
    learn: '<strong>智能 = 学习：</strong>最早人们想用规则描述世界（猫识别系统），结果补丁越打越多、规则永远写不完——组合爆炸。Hinton 指出：世界是混沌的，只能用「学习」代替「规则」。没有 Hinton，就没有后来的生成式 AI。'
  };
  defCards.forEach((card) => {
    card.addEventListener('click', () => {
      defCards.forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      defDetail.innerHTML = defTexts[card.dataset.defCard] || '';
    });
  });

  // Slide 4: Structured vs Unstructured toggle
  const dataTabs = document.querySelectorAll('[data-data-tab]');
  const dataPanel = document.getElementById('dataComparePanel');
  const dataContents = {
    structured: `
      <div class="grid-2" style="gap:16px;">
        <div class="card" style="background:var(--accent-soft);border-color:rgba(5,150,105,0.25);">
          <div class="eyebrow">机器视角 · 直接可读</div>
          <h3 style="font-size:20px;margin-bottom:8px;">有规律，机器能识别</h3>
          <p style="font-size:14px;color:var(--ink-secondary);line-height:1.6;">订单表、库存数、传感器读数。有行有列、字段明确，每个数字代表什么，机器一眼就懂。</p>
        </div>
        <div class="card" style="font-family:var(--font-mono);font-size:12px;line-height:1.8;">
          <div>| order_id | item | amount | status |</div>
          <div style="color:var(--ink-tertiary);">| #10492 | GPU-A | ¥24,000 | paid |</div>
          <div style="color:var(--ink-tertiary);">| #10493 | SSD-2 | ¥1,280 | ship |</div>
        </div>
      </div>`,
    unstructured: `
      <div class="grid-2" style="gap:16px;">
        <div class="card" style="background:var(--amber-soft);border-color:rgba(217,119,6,0.25);">
          <div class="eyebrow" style="color:var(--amber);">机器视角 · 混沌像素</div>
          <h3 style="font-size:20px;margin-bottom:8px;">数据复杂混沌，没有规律可循</h3>
          <p style="font-size:14px;color:var(--ink-secondary);line-height:1.6;">图片、视频、音频、聊天记录、朋友圈内容、PDF——机器只看到一堆像素和波形，不知道哪块是猫、哪块是沙发。</p>
        </div>
        <div class="card" style="display:flex;flex-wrap:wrap;gap:8px;align-content:center;">
          <span class="tag-btn">📷 宠物照片.jpg</span>
          <span class="tag-btn">🎙️ 客服投诉录音.mp3</span>
          <span class="tag-btn">📄 200页扫描合同.pdf</span>
          <span class="tag-btn">🚗 自动驾驶点云流</span>
        </div>
      </div>`
  };
  dataTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dataTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      dataPanel.innerHTML = dataContents[tab.dataset.dataTab] || '';
    });
  });

  // Slide 5: Cat rule breaker
  const catBtns = document.querySelectorAll('[data-cat-case]');
  const catFeedback = document.getElementById('catFeedback');
  const catInfo = {
    sphynx: '<strong>无毛猫：</strong>打破「有毛」规则！难道无毛猫就不是猫了吗？',
    threeleg: '<strong>三脚猫：</strong>受伤的猫只有三条腿，打破「四条腿」规则！',
    toy: '<strong>玩具猫：</strong>有毛、四条腿、有尾巴，但它不会叫也不是真猫！',
    furball: '<strong>沙发上的一坨毛：</strong>你甚至看不出腿和尾巴，只是一团模糊的轮廓！'
  };
  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      catBtns.forEach((b) => b.classList.remove('broken'));
      btn.classList.add('broken');
      catFeedback.innerHTML = catInfo[btn.dataset.catCase] || '';
    });
  });

  // Slide 7: ANI / AGI / ASI Coordinate Selector
  const coordSegs = document.querySelectorAll('.coord-seg');
  const coordDetail = document.getElementById('coordDetail');
  const coordTexts = {
    ani: '<strong>ANI（弱人工智能）· 当前位置：</strong>只会干特定任务的专才——会下棋的不会聊天，会聊天的不会开车。今天所有 AI 产品都在这一档，只是天花板越顶越高。',
    agi: '<strong>AGI（强人工智能）· 行业热点：</strong>红杉资本的博客里，各行各业的大佬都在讨论 AGI 到底是什么，但每个人观点都不一样——连定义都没有共识，说明 AGI 的时代远没有到来。',
    asi: '<strong>ASI（超人工智能）· 远期设想：</strong>全面超越人类。到那时可能所有人都不用干活了，机器在干活——完全的机械时代。目前只停留在设想阶段。'
  };
  const coordExtras = {
    ani: {
      bar: '只在<strong>特定任务</strong>上达到或超过人，换个任务就不行',
      ex: '下棋的 AlphaGo、人脸识别、垃圾邮件过滤、推荐算法、语音助手'
    },
    agi: {
      bar: '在<strong>几乎所有智力工作</strong>上都达到人类水平，并且能自主学习、推理、<strong>可靠地</strong>完成任务',
      ex: '理论上：一个能像人一样上岗、自己学新技能、独立干完一整份工作的系统'
    },
    asi: {
      bar: '在<strong>几乎所有领域</strong>（科学创造力、通识、社交能力）都<strong>远超</strong>最优秀的人类大脑',
      ex: '可能通过递归自我改进“智力爆炸”达到，属推测'
    }
  };
  function coordDetailHTML(tier) {
    const base = coordTexts[tier] || '';
    const extra = coordExtras[tier];
    if (!extra) return base;
    const labelStyle = 'display:block;font-family:var(--font-mono);font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--accent);margin-bottom:4px;';
    return base +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 20px;margin-top:12px;padding-top:12px;border-top:1px dashed var(--border-hairline);font-size:14px;">' +
        '<div><span style="' + labelStyle + '">判断标准</span>' + extra.bar + '</div>' +
        '<div><span style="' + labelStyle + '">例子</span>' + extra.ex + '</div>' +
      '</div>';
  }
  coordSegs.forEach((seg) => {
    seg.addEventListener('click', () => {
      coordSegs.forEach((s) => s.classList.remove('active'));
      seg.classList.add('active');
      coordDetail.innerHTML = coordDetailHTML(seg.dataset.tier);
    });
  });

  // Slide: Formula cards (AI ≈ 数据 × 学习 × 算力)
  const formulaCards = document.querySelectorAll('[data-formula-card]');
  const formulaDetail = document.getElementById('formulaDetail');
  const formulaTexts = {
    data: '<strong>人工 = 数据（见识）：</strong>模型学到的每一条规律，源头都是人准备和标注的数据。数据决定 AI 的天花板。',
    learn: '<strong>智能 = 学习（形态）：</strong>不再由人一条条写死规则，而是让机器从海量样本中自己总结、逐层抽象出规律。',
    compute: '<strong>算力（速度）：</strong>GPU 集群与并行计算决定「喂」数据的规模和迭代速度，让理论变成现实。'
  };
  formulaCards.forEach((card) => {
    card.addEventListener('click', () => {
      formulaCards.forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      formulaDetail.innerHTML = formulaTexts[card.dataset.formulaCard] || '';
    });
  });

  // Slide: Milestone timeline
  const msSegs = document.querySelectorAll('.milestone-seg');
  const msDetail = document.getElementById('msDetail');
  const msTexts = {
    turing: '<strong>1950 · 图灵「提出想法」：</strong>计算机科学之父。第一阶段 AI = 代替人类计算——无需争论机器是否思考，投喂数据、分析重排、算出结果。图灵测试、图灵机、二战破解恩尼格玛的「炸弹机」都是这一阶段的产物。',
    deepblue: '<strong>1997 · 深蓝「暴力美学」：</strong>穷举法打败国际象棋世界冠军卡斯帕罗夫。不是学习，是暴力计算。穷举的三个前提：规则明确、边界清晰、变化有限。',
    alphago: '<strong>2016 · AlphaGo「顿悟时刻」：</strong>只喂围棋规则，自己跟自己下几万场，突然变聪明——量变引起质变，叫「涌现」。深蓝是人教机器，AlphaGo 是自学；人类经验有时不是起点，而是天花板。',
    chatgpt: '<strong>2022 · ChatGPT「通用爆发」：</strong>之前的 AI 全是垂直专才。传统 AI 只能「找答案」（人脸识别是匹配），生成式 AI 开始「造答案」——给出的内容可能是世界上第一次出现的新组合。'
  };
  msSegs.forEach((seg) => {
    seg.addEventListener('click', () => {
      msSegs.forEach((s) => s.classList.remove('active'));
      seg.classList.add('active');
      msDetail.innerHTML = msTexts[seg.dataset.ms] || '';
    });
  });

  // Slide 12: Find vs Create switcher
  const eraTabs = document.querySelectorAll('[data-era-tab]');
  const eraDetail = document.getElementById('eraDetail');
  const eraTexts = {
    find: '<strong>传统 AI ·「找答案」：</strong>能计算、统计、分析，但不能生成。比如人脸识别，是在千万张人脸的数据库里做匹配——没有产生任何新数据，只是比对和映射。',
    create: '<strong>生成式 AI ·「造答案」：</strong>ChatGPT 给你的这段话、这张图，可能是这个世界上第一次出现的新组合。从「找答案」到「造答案」，是真正的分水岭。'
  };
  eraTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      eraTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      eraDetail.innerHTML = eraTexts[tab.dataset.eraTab] || '';
    });
  });

  goTo(0);
})();
