/* ============================================================
   MAPA MENTAL — ADS | UNIASSELVI
   script.js
   ============================================================ */

'use strict';

/* ── DATA ───────────────────────────────────────────────────── */
const BRANCHES = [
  {
    id: 'web',
    label: 'Desenvolvimento\nWeb',
    icon: '🖥️',
    color: '#6366f1',
    chipBg: 'rgba(99,102,241,.18)',
    chipColor: '#a5b4fc',
    area: 'Front-end · Back-end · Full Stack',
    desc: 'Criação de sites, sistemas e aplicações acessadas via navegador. Abrange o design de interfaces (front-end), a lógica de servidor (back-end) e APIs REST/GraphQL. O desenvolvedor web constrói desde landing pages até plataformas corporativas completas e e-commerces de grande escala.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Vue', 'Angular', 'Node.js', 'PHP', 'REST API', 'GraphQL', 'UX/UI'],
    sub: [
      { label: 'Front-end', color: '#818cf8' },
      { label: 'Back-end',  color: '#818cf8' },
      { label: 'UX / UI',   color: '#818cf8' },
    ],
  },
  {
    id: 'mobile',
    label: 'Desenvolvimento\nMobile',
    icon: '📱',
    color: '#10b981',
    chipBg: 'rgba(16,185,129,.18)',
    chipColor: '#6ee7b7',
    area: 'Android · iOS · Cross-platform',
    desc: 'Desenvolvimento de aplicativos para smartphones e tablets. O profissional pode atuar com desenvolvimento nativo (Kotlin para Android, Swift para iOS) ou multiplataforma com Flutter e React Native, entregando soluções para saúde, finanças, educação e comércio eletrônico.',
    skills: ['Flutter', 'React Native', 'Kotlin', 'Swift', 'Dart', 'Firebase', 'Push Notifications', 'SQLite', 'App Store', 'Google Play'],
    sub: [
      { label: 'Android',       color: '#34d399' },
      { label: 'iOS',           color: '#34d399' },
      { label: 'Cross-platform',color: '#34d399' },
    ],
  },
  {
    id: 'data',
    label: 'Banco de\nDados',
    icon: '🗄️',
    color: '#3b82f6',
    chipBg: 'rgba(59,130,246,.18)',
    chipColor: '#93c5fd',
    area: 'Modelagem · SQL · NoSQL · BI · Data Warehouse',
    desc: 'Projeto, manutenção e otimização de estruturas de armazenamento de dados. Envolve modelagem relacional, consultas SQL avançadas, bancos NoSQL para dados não estruturados, estratégias de backup e recuperação, além de análise de dados e Business Intelligence para apoio à decisão.',
    skills: ['SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle', 'DER', 'Normalização', 'Power BI', 'Data Warehouse', 'ETL'],
    sub: [
      { label: 'Relacional',      color: '#60a5fa' },
      { label: 'NoSQL',           color: '#60a5fa' },
      { label: 'Business Intel.', color: '#60a5fa' },
    ],
  },
  {
    id: 'sec',
    label: 'Segurança da\nInformação',
    icon: '🔐',
    color: '#ef4444',
    chipBg: 'rgba(239,68,68,.18)',
    chipColor: '#fca5a5',
    area: 'CIA · ISO 27001 · LGPD · Pentest · SOC',
    desc: 'Proteção de sistemas, redes e dados contra acessos não autorizados, ataques e vazamentos. Trabalha com os pilares Confidencialidade, Integridade e Disponibilidade (Tríade CIA), criptografia, normas ISO 27001/27002, conformidade com a LGPD e análise de vulnerabilidades.',
    skills: ['Criptografia', 'ISO 27001', 'LGPD', 'Firewalls', 'Pentest', 'VPN', 'MFA', 'SOC', 'SIEM', 'Hardening', 'Zero Trust', 'OWASP'],
    sub: [
      { label: 'Redes & Infra',  color: '#f87171' },
      { label: 'Pentest',        color: '#f87171' },
      { label: 'Conformidade',   color: '#f87171' },
    ],
  },
  {
    id: 'ai',
    label: 'Inteligência\nArtificial',
    icon: '🤖',
    color: '#a855f7',
    chipBg: 'rgba(168,85,247,.18)',
    chipColor: '#d8b4fe',
    area: 'Machine Learning · NLP · Automação · LLMs',
    desc: 'Desenvolvimento de sistemas capazes de aprender, raciocinar e tomar decisões de forma autônoma. O profissional de ADS integra APIs de IA, cria chatbots inteligentes, modelos preditivos e sistemas de visão computacional aplicados a negócios reais, aumentando produtividade e inovação.',
    skills: ['Python', 'Machine Learning', 'Deep Learning', 'NLP', 'LLM APIs', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'RPA', 'Chatbots', 'Computer Vision', 'Prompt Engineering'],
    sub: [
      { label: 'Machine Learning', color: '#c084fc' },
      { label: 'NLP / LLMs',      color: '#c084fc' },
      { label: 'Automação RPA',   color: '#c084fc' },
    ],
  },
  {
    id: 'cloud',
    label: 'Computação\nem Nuvem',
    icon: '☁️',
    color: '#f59e0b',
    chipBg: 'rgba(245,158,11,.18)',
    chipColor: '#fcd34d',
    area: 'AWS · Azure · GCP · DevOps · Containers',
    desc: 'Gerenciamento de servidores, armazenamento e serviços hospedados em plataformas de nuvem pública, privada ou híbrida. Inclui deploy de aplicações, escalabilidade automática, monitoramento contínuo e boas práticas de DevOps com pipelines CI/CD para entregas ágeis e confiáveis.',
    skills: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'Linux', 'Nginx', 'Serverless', 'IaC', 'Prometheus'],
    sub: [
      { label: 'IaaS / PaaS', color: '#fbbf24' },
      { label: 'DevOps',      color: '#fbbf24' },
      { label: 'Containers',  color: '#fbbf24' },
    ],
  },
  {
    id: 'gest',
    label: 'Gestão de\nProjetos',
    icon: '📋',
    color: '#06b6d4',
    chipBg: 'rgba(6,182,212,.18)',
    chipColor: '#67e8f9',
    area: 'Scrum · Kanban · UML · BPMN · PMO',
    desc: 'Levantamento de requisitos, modelagem de processos e gerenciamento de projetos de software. O analista é o elo entre cliente e equipe técnica, garantindo que o sistema entregue valor real ao negócio dentro do prazo e do orçamento, utilizando metodologias ágeis e tradicionais.',
    skills: ['UML', 'BPMN', 'Scrum', 'Kanban', 'PMBOK', 'Casos de Uso', 'Prototipação', 'Jira', 'Confluence', 'OKR', 'Notion', 'Trello'],
    sub: [
      { label: 'Ágil / Scrum', color: '#22d3ee' },
      { label: 'Requisitos',   color: '#22d3ee' },
      { label: 'Documentação', color: '#22d3ee' },
    ],
  },
  {
    id: 'redes',
    label: 'Redes &\nInfraestrutura',
    icon: '🌐',
    color: '#f97316',
    chipBg: 'rgba(249,115,22,.18)',
    chipColor: '#fdba74',
    area: 'TCP/IP · Protocolos · Cabeamento · VPN · Wi-Fi',
    desc: 'Configuração, manutenção e monitoramento de redes de computadores. Envolve roteamento, switching, protocolos de comunicação, Wi-Fi corporativo, VPN, VLAN e toda a infraestrutura física e lógica que sustenta os sistemas de informação de uma organização.',
    skills: ['TCP/IP', 'DNS', 'HTTP/S', 'Roteadores', 'Switches', 'Wi-Fi 6', 'VPN', 'VLAN', 'Subnetting', 'Wireshark', 'Cisco', 'Zabbix'],
    sub: [
      { label: 'Protocolos',   color: '#fb923c' },
      { label: 'Hardware',     color: '#fb923c' },
      { label: 'Monitoramento',color: '#fb923c' },
    ],
  },
  {
    id: 'qa',
    label: 'Qualidade &\nTestes',
    icon: '✅',
    color: '#84cc16',
    chipBg: 'rgba(132,204,22,.18)',
    chipColor: '#bef264',
    area: 'QA · Testes Automatizados · BDD · TDD · DevQA',
    desc: 'Garantia da qualidade do software por meio de estratégias de teste manual e automatizado. Abrange testes unitários, de integração, de carga e de aceitação, além de métricas de cobertura de código, rastreamento de bugs e processos de QA contínuo integrado ao pipeline DevOps.',
    skills: ['Selenium', 'Cypress', 'Jest', 'JUnit', 'Postman', 'Load Testing', 'BDD', 'TDD', 'Bug Tracking', 'SonarQube', 'k6', 'Playwright'],
    sub: [
      { label: 'Testes Manuais', color: '#a3e635' },
      { label: 'Automação QA',   color: '#a3e635' },
      { label: 'Performance',    color: '#a3e635' },
    ],
  },
];

/* ── PARTICLES ──────────────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, dots = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function randomDot() {
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      r:  Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      a:  Math.random() * 0.5 + 0.1,
    };
  }

  function init() {
    resize();
    dots = Array.from({ length: 120 }, randomDot);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0) d.x = W;
      if (d.x > W) d.x = 0;
      if (d.y < 0) d.y = H;
      if (d.y > H) d.y = 0;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(160,170,255,${d.a})`;
      ctx.fill();
    });

    // Draw faint connection lines between close dots
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 90) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = `rgba(99,102,241,${0.06 * (1 - dist / 90)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  init();
  draw();
  window.addEventListener('resize', init);
})();

/* ── SVG MIND MAP ───────────────────────────────────────────── */
const NS  = 'http://www.w3.org/2000/svg';
const svg = document.getElementById('map-svg');

// Track all branch SVG groups for dimming
const branchGroups = {};

function svgEl(tag, attrs = {}) {
  const e = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

function glowFilter(id, color) {
  const f = svgEl('filter', { id, x: '-60%', y: '-60%', width: '220%', height: '220%' });
  f.appendChild(svgEl('feDropShadow', {
    dx: '0', dy: '0', stdDeviation: '7',
    'flood-color': color, 'flood-opacity': '0.85',
  }));
  return f;
}

function drawMap() {
  svg.innerHTML = '';

  const W      = svg.parentElement.offsetWidth - 32;
  const ORBIT  = Math.min(W * 0.34, 230);
  const SUB_D  = 82;
  const CR     = 62; // center radius
  const maxR   = ORBIT + SUB_D + 44;
  const totalH = maxR * 2 + (W > 700 ? 100 : 160);
  const CX = W / 2;
  const CY = totalH / 2;

  svg.setAttribute('viewBox', `0 0 ${W} ${totalH}`);
  svg.setAttribute('height', totalH);

  /* ── DEFS ─── */
  const defs = svgEl('defs');
  BRANCHES.forEach(b => defs.appendChild(glowFilter('glow-' + b.id, b.color)));
  defs.appendChild(glowFilter('glow-center', '#6366f1'));

  const grad = svgEl('radialGradient', { id: 'cgrad', cx: '50%', cy: '50%', r: '50%' });
  grad.innerHTML = `
    <stop offset="0%"   stop-color="#818cf8"/>
    <stop offset="100%" stop-color="#4338ca"/>
  `;
  defs.appendChild(grad);
  svg.appendChild(defs);

  /* ── PULSE RINGS ─── */
  [CR + 20, CR + 38, CR + 58].forEach((r, i) => {
    const ring = svgEl('circle', {
      cx: CX, cy: CY, r,
      fill: 'none',
      stroke: `rgba(99,102,241,${0.1 - i * 0.025})`,
      'stroke-width': '1',
    });
    svg.appendChild(ring);
  });

  /* ── BRANCHES ─── */
  BRANCHES.forEach((branch, i) => {
    const angle  = (2 * Math.PI * i / BRANCHES.length) - Math.PI / 2;
    const bx     = CX + ORBIT * Math.cos(angle);
    const by     = CY + ORBIT * Math.sin(angle);
    const cosA   = Math.cos(angle);
    const sinA   = Math.sin(angle);

    const group = svgEl('g', { 'data-id': branch.id, class: 'branch-group' });
    branchGroups[branch.id] = group;

    /* Main line center → branch */
    const startX = CX + (CR + 20) * cosA;
    const startY = CY + (CR + 20) * sinA;
    const endX   = bx - 40 * cosA;
    const endY   = by - 40 * sinA;
    const midX   = (startX + endX) / 2 - sinA * 18;
    const midY   = (startY + endY) / 2 + cosA * 18;

    const path = svgEl('path', {
      d: `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`,
      stroke: branch.color,
      'stroke-width': '2',
      'stroke-opacity': '0.55',
      fill: 'none',
      'stroke-linecap': 'round',
    });
    group.appendChild(path);

    /* Sub-nodes */
    const subCount = branch.sub.length;
    branch.sub.forEach((sub, si) => {
      const spread   = 0.36;
      const subAngle = angle + (si - (subCount - 1) / 2) * spread;
      const sx = bx + SUB_D * Math.cos(subAngle);
      const sy = by + SUB_D * Math.sin(subAngle);

      const subLine = svgEl('line', {
        x1: bx, y1: by, x2: sx, y2: sy,
        stroke: branch.color,
        'stroke-width': '1.2',
        'stroke-opacity': '0.32',
        'stroke-dasharray': '4 3',
      });
      group.appendChild(subLine);

      const dot = svgEl('circle', {
        cx: sx, cy: sy, r: '5',
        fill: branch.color, 'fill-opacity': '0.65',
      });
      group.appendChild(dot);

      // Sub label
      const cosS = Math.cos(subAngle);
      const sinS = Math.sin(subAngle);
      const anchor = cosS > 0.12 ? 'start' : cosS < -0.12 ? 'end' : 'middle';
      const offX = cosS > 0.12 ? 10 : cosS < -0.12 ? -10 : 0;
      const offY = Math.abs(cosS) < 0.12 ? (sinS > 0 ? 14 : -14) : 1;

      const sLbl = svgEl('text', {
        x: sx + offX,
        y: sy + offY,
        'text-anchor': anchor,
        'dominant-baseline': 'middle',
        fill: '#8b99bb',
        'font-family': 'Space Grotesk, sans-serif',
        'font-size': '9.5',
        'font-weight': '500',
      });
      sLbl.textContent = sub.label;
      group.appendChild(sLbl);
    });

    /* Glow halo */
    group.appendChild(svgEl('circle', {
      cx: bx, cy: by, r: '46',
      fill: branch.color, 'fill-opacity': '0.07',
    }));

    /* Bubble */
    const bubble = svgEl('circle', {
      cx: bx, cy: by, r: '38',
      fill: '#0a0f1e',
      stroke: branch.color,
      'stroke-width': '2',
      style: `cursor:pointer; filter:url(#glow-${branch.id}); transition: r .2s;`,
    });

    bubble.addEventListener('mouseenter', () => {
      bubble.setAttribute('r', '42');
      bubble.setAttribute('stroke-width', '2.5');
    });
    bubble.addEventListener('mouseleave', () => {
      bubble.setAttribute('r', '38');
      bubble.setAttribute('stroke-width', '2');
    });
    bubble.addEventListener('click', () => openModal(branch.id));
    group.appendChild(bubble);

    /* Icon */
    const iconEl = svgEl('text', {
      x: bx, y: by - 11,
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      'font-size': '18',
      style: 'pointer-events:none',
    });
    iconEl.textContent = branch.icon;
    group.appendChild(iconEl);

    /* Label lines */
    branch.label.split('\n').forEach((ln, li) => {
      const lbl = svgEl('text', {
        x: bx, y: by + 5 + li * 13,
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        fill: '#f0f4ff',
        'font-family': 'Space Grotesk, sans-serif',
        'font-size': '9.5',
        'font-weight': '600',
        style: 'pointer-events:none',
      });
      lbl.textContent = ln;
      group.appendChild(lbl);
    });

    /* Invisible click zone on top */
    const zone = svgEl('circle', {
      cx: bx, cy: by, r: '40',
      fill: 'transparent',
      style: 'cursor:pointer',
    });
    zone.addEventListener('click', () => openModal(branch.id));
    group.appendChild(zone);

    svg.appendChild(group);
  });

  /* ── CENTER NODE ─── */
  const center = svgEl('g');

  center.appendChild(svgEl('circle', {
    cx: CX, cy: CY, r: CR,
    fill: 'url(#cgrad)',
    style: 'filter:url(#glow-center)',
  }));

  const cIcon = svgEl('text', {
    x: CX, y: CY - 18,
    'text-anchor': 'middle',
    'dominant-baseline': 'middle',
    'font-size': '28',
  });
  cIcon.textContent = '💻';
  center.appendChild(cIcon);

  [
    { text: 'ADS',              y: CY + 14, size: '14', weight: '700', fill: '#fff' },
    { text: 'Análise e Desenv.',y: CY + 28, size: '7.5',weight: '400', fill: 'rgba(255,255,255,.55)' },
  ].forEach(({ text, y, size, weight, fill }) => {
    const t = svgEl('text', {
      x: CX, y,
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      fill,
      'font-family': 'Space Grotesk, sans-serif',
      'font-size': size,
      'font-weight': weight,
    });
    t.textContent = text;
    center.appendChild(t);
  });

  svg.appendChild(center);
}

/* ── MODAL ──────────────────────────────────────────────────── */
const dataMap = Object.fromEntries(BRANCHES.map(b => [b.id, b]));
const overlay = document.getElementById('overlay');

function openModal(id) {
  const d = dataMap[id];

  const chip = document.getElementById('modal-chip');
  chip.textContent  = d.icon + '  ' + d.id.toUpperCase();
  chip.style.cssText = `background:${d.chipBg};color:${d.chipColor};border:1px solid ${d.color}55;`;

  document.getElementById('modal-title').textContent   = d.label.replace('\n', ' ');
  document.getElementById('modal-area').textContent    = d.area;
  const descEl = document.getElementById('modal-desc');
  descEl.textContent         = d.desc;
  descEl.style.borderLeftColor = d.color;

  // Skills
  const sl = document.getElementById('skill-list');
  sl.innerHTML = '';
  d.skills.forEach(s => {
    const sp = document.createElement('span');
    sp.className   = 'stag';
    sp.textContent = s;
    sl.appendChild(sp);
  });

  // Sub-areas
  const subList = document.getElementById('sub-list');
  subList.innerHTML = '';
  d.sub.forEach(sub => {
    const div  = document.createElement('div');
    div.className = 'sub-tag';
    const dot  = document.createElement('span');
    dot.className = 'sub-dot';
    dot.style.background = sub.color;
    div.appendChild(dot);
    div.appendChild(document.createTextNode(sub.label));
    subList.appendChild(div);
  });

  overlay.classList.add('open');
  document.getElementById('modal').scrollTop = 0;
  document.getElementById('modal-close').focus();
}

function closeModal(e) {
  if (!e || e.target === overlay || e.currentTarget.id === 'modal-close') {
    overlay.classList.remove('open');
  }
}

overlay.addEventListener('click', closeModal);
document.getElementById('modal-close').addEventListener('click', closeModal);

// Keyboard: Escape closes
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ── SEARCH ──────────────────────────────────────────────────── */
const searchInput = document.getElementById('search');
const searchClear = document.getElementById('search-clear');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  searchClear.style.display = q ? 'block' : 'none';

  if (!q) {
    // Reset all
    Object.values(branchGroups).forEach(g => {
      g.style.opacity = '';
      g.classList.remove('node-dimmed', 'node-highlight');
    });
    return;
  }

  BRANCHES.forEach(b => {
    const haystack = [
      b.label, b.area, b.desc,
      ...b.skills,
      ...b.sub.map(s => s.label),
    ].join(' ').toLowerCase();

    const match = haystack.includes(q);
    const g = branchGroups[b.id];
    if (match) {
      g.style.opacity = '1';
      g.classList.remove('node-dimmed');
      g.classList.add('node-highlight');
    } else {
      g.style.opacity = '0.15';
      g.classList.add('node-dimmed');
      g.classList.remove('node-highlight');
    }
  });
});

searchClear.addEventListener('click', () => {
  searchInput.value = '';
  searchClear.style.display = 'none';
  searchInput.dispatchEvent(new Event('input'));
  searchInput.focus();
});

/* ── TOAST ───────────────────────────────────────────────────── */
function showToast(msg, duration = 2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

/* ── SKILL TAG COPY ──────────────────────────────────────────── */
document.getElementById('skill-list').addEventListener('click', e => {
  if (e.target.classList.contains('stag')) {
    navigator.clipboard.writeText(e.target.textContent).then(() => {
      showToast(`📋 "${e.target.textContent}" copiado!`);
    }).catch(() => {});
  }
});

/* ── INIT ────────────────────────────────────────────────────── */
drawMap();
window.addEventListener('resize', drawMap);

/* Entrance animation hint */
setTimeout(() => showToast('💡 Clique nos nós para explorar cada área!', 3200), 1000);
