/* ==========================================================================
   VibeTech|CMD — Estúdio Social v4 (100% Editável + Voz IA/Whisper + 0–6 Tópicos)
   - Microfone com permissão direta (getUserMedia) + SpeechRecognition + Whisper fallback
   - Tópicos dinâmicos (adicionar/remover de 0 a 6) + combinação Imagem + Tópicos
   - Rodapé 100% editável (Site, WhatsApp, @, texto extra) sem textos engessados
   ========================================================================== */
(function () {
  'use strict';

  const PRESETS = {
    quem_somos: {
      layout: 'padrao',
      theme: 'vibetech',
      badge: 'QUEM SOMOS · VIBETECH|CMD',
      title: 'Transformamos ideias em',
      highlight: 'sites e apps de alto nível.',
      subtitle:
        'A VibeTech|CMD é um estúdio de desenvolvimento digital focado em criar presença profissional, rápida e estratégica para marcas em crescimento.',
      bullets: [
        'Identidade visual marcante feita sob medida para o seu negócio',
        'Tecnologia moderna pensada para celular, Google e conversão',
        'Atendimento direto com o desenvolvedor, sem burocracia'
      ],
      caption:
        'Prazer, nós somos a VibeTech|CMD! 🚀🌐\n\nNascemos com um propósito claro: tirar grandes ideias do papel e transformá-las em sites, aplicativos e sistemas web que realmente geram resultado.\n\nAqui você não fala com robôs ou intermediários — você tem atendimento direto com o desenvolvedor, design exclusivo e foco total em fazer sua marca crescer.\n\n🔗 Acesse o link na bio ou visite vibetechcmd.com.br\n📲 Fale direto com o desenvolvedor no WhatsApp: (22) 99916-2793\n\n#VibeTechCMD #QuemSomos #CriacaoDeSites #WebDesign #Aplicativos #PresencaDigital #Macae'
    },
    o_que_fazemos: {
      layout: 'padrao',
      theme: 'vibetech',
      badge: 'SOLUÇÕES DIGITAIS · SOB MEDIDA',
      title: 'Da ideia ao resultado com um',
      highlight: 'site exclusivo.',
      subtitle:
        'Desenvolvemos projetos sob medida, sem templates genéricos, com visual marcante, velocidade extrema no celular e foco real em atrair clientes.',
      bullets: [
        'Sites de Vendas & Landing Pages pensados para converter',
        'Portfólios Profissionais que destacam seu trabalho',
        'Sites Institucionais exclusivos (zero modelos genéricos)',
        'Web Apps & Sistemas sob medida para sua rotina',
        'Otimização para Google (SEO) e carregamento ultrarrápido',
        'Atendimento direto com o desenvolvedor pelo WhatsApp'
      ],
      caption:
        'O que a VibeTech|CMD desenvolve para o seu negócio? 💻⚡\n\n✅ Sites de Vendas e Landing Pages de alta conversão\n✅ Portfólios Profissionais que valorizam sua marca\n✅ Sites Institucionais exclusivos (sem templates genéricos!)\n✅ Web Apps e Sistemas sob medida para automatizar processos\n✅ Estrutura otimizada para o Google e ultrarrápida no celular\n\n🔗 Clique no link da bio ou acesse vibetechcmd.com.br!\n📲 WhatsApp direto com o desenvolvedor: (22) 99916-2793\n\n#VibeTechCMD #OQueFazemos #SiteExclusivo #SitesDeVendas #WebApps #Portfolios #WebDesign'
    },
    por_que_escolher: {
      layout: 'padrao',
      theme: 'emerald',
      badge: 'DIFERENCIAIS · VIBETECH|CMD',
      title: 'Por que escolher a',
      highlight: 'VibeTech|CMD?',
      subtitle:
        'Não entregamos modelos genéricos. Cada projeto é construído com cuidado técnico, visual exclusivo e foco em atrair clientes reais.',
      bullets: [
        'Visual premium 100% personalizado (nada de templates prontos)',
        'Entrega rápida, transparente e com garantia pós-publicação',
        'Suporte direto com quem desenvolveu o seu projeto'
      ],
      caption:
        'Por que confiar o projeto da sua marca à VibeTech|CMD? ✨\n\n1️⃣ Visual único: nada de copiar modelos prontos — seu site tem a cara da sua empresa.\n2️⃣ Performance real: carregamento rápido e navegação impecável no celular.\n3️⃣ Transparência total: você acompanha cada etapa falando direto com o desenvolvedor.\n\n🔗 Clique no link da bio ou acesse vibetechcmd.com.br\n📲 Fale direto no WhatsApp: (22) 99916-2793\n\n#VibeTechCMD #PorQueNosEscolher #WebDesignBrasil #Qualidade #Empreendedorismo #Sites'
    },
    comunicado_aviso: {
      layout: 'comunicado',
      theme: 'vibetech',
      badge: 'COMUNICADO · AGENDA ABERTA',
      title: 'Sua empresa merece mais',
      highlight: 'do que só um perfil social.',
      subtitle:
        'Estamos com agenda aberta para novos sites institucionais, landing pages e sistemas web sob medida. Enquanto o feed passa rápido, um site profissional trabalha 24 horas por dia apresentando sua marca com autoridade no Google e levando clientes direto para o seu WhatsApp.',
      bullets: [],
      caption:
        '📢 Agenda aberta para novos projetos na VibeTech|CMD!\n\nSe você quer tirar o site, landing page ou sistema web da sua empresa do papel com visual exclusivo, carregamento rápido no celular e atendimento direto com o desenvolvedor, esse é o momento.\n\n🔗 Acesse vibetechcmd.com.br ou clique no link da bio\n📲 Fale direto no WhatsApp: (22) 99916-2793\n\n#VibeTechCMD #AgendaAberta #CriacaoDeSites #PresencaDigital #WebDesign #NegociosOnline'
    },
    ferramentas_ideias: {
      layout: 'ferramentas',
      theme: 'deepspace',
      badge: 'FERRAMENTAS & IDEIAS · WEB',
      title: '4 recursos que fazem um',
      highlight: 'site vender todos os dias.',
      subtitle:
        'Não basta colocar uma página no ar. Veja as ferramentas essenciais que aplicamos nos projetos da VibeTech|CMD:',
      bullets: [
        'SEO estruturado para aparecer nas buscas do Google',
        'Briefing rápido conectado direto ao WhatsApp',
        'Design mobile-first ultraleve sem travamentos',
        'Painel interno para orçamentos e gestão de clientes'
      ],
      caption:
        '4 recursos que transformam um site comum em uma máquina de contatos! ⚙️🚀\n\n01. SEO estruturado para ser encontrado no Google\n02. Briefing rápido integrado direto ao WhatsApp\n03. Experiência mobile-first que abre em segundos\n04. Ferramentas sob medida para facilitar sua gestão\n\n🔗 Acesse vibetechcmd.com.br ou clique no link da bio\n📲 WhatsApp direto: (22) 99916-2793\n\n#VibeTechCMD #FerramentasDigitais #WebDesign #SitesModernos #Tecnologia #Empreendedorismo'
    },
    vitrine_site: {
      layout: 'vitrine_site',
      theme: 'emerald',
      badge: 'VITRINE OFICIAL · PROJETO',
      title: 'Projeto desenvolvido',
      highlight: 'no padrão VibeTech|CMD.',
      subtitle:
        'Envie abaixo o print de um site criado por você para apresentar dentro do mockup com marca d\'água protetora da VibeTech.',
      bullets: [],
      caption:
        'Mais um projeto desenvolvido com o padrão visual e técnico da VibeTech|CMD! 💻✨\n\nLayout exclusivo, pensado nos mínimos detalhes para celular e computador, com foco em autoridade e conversão no WhatsApp.\n\n🔗 Acesse vibetechcmd.com.br ou clique no link da bio\n📲 WhatsApp direto com o desenvolvedor: (22) 99916-2793\n\n#VibeTechCMD #Portfolio #VitrineDigital #CriacaoDeSites #WebDesignBrasil #UIUX'
    }
  };

  const FORMATS = {
    square: {
      w: 1080,
      h: 1080,
      label: 'Instagram Feed Quadrado (1080×1080)',
      hint: 'Sem botão clicável · Rodapé limpo e editável · Detalhes e CTA completos na legenda'
    },
    portrait: {
      w: 1080,
      h: 1350,
      label: 'Instagram Feed Retrato 4:5 (1080×1350)',
      hint: 'Maior destaque no feed · Aceita até 5 tópicos ou tópicos + imagem'
    },
    story: {
      w: 1080,
      h: 1920,
      label: 'Instagram Stories (1080×1920)',
      hint: 'Vertical 9:16 com espaço livre no rodapé para Adesivo de Link · Aceita até 6 tópicos ou imagem + tópicos'
    },
    whatsapp_status: {
      w: 1080,
      h: 1920,
      label: 'Status do WhatsApp (1080×1920)',
      hint: 'Vertical 9:16 limpo com site, WhatsApp e @ no rodapé · Aceita até 6 tópicos ou imagem + tópicos'
    }
  };

  const THEMES = {
    vibetech: {
      bgTop: '#050b18',
      bgMid: '#0a192f',
      bgBot: '#040914',
      glowA: 'rgba(8, 123, 255, 0.34)',
      glowB: 'rgba(0, 217, 245, 0.22)',
      glowC: 'rgba(0, 214, 160, 0.16)',
      accent1: '#00D9F5',
      accent2: '#00D6A0',
      badgeBorder: 'rgba(0, 217, 245, 0.45)',
      badgeBg: 'rgba(8, 123, 255, 0.16)',
      badgeText: '#8BE9FD',
      cardBg: 'rgba(9, 24, 48, 0.84)',
      cardBorder: 'rgba(0, 217, 245, 0.28)'
    },
    emerald: {
      bgTop: '#040d16',
      bgMid: '#071f2c',
      bgBot: '#040a12',
      glowA: 'rgba(0, 214, 160, 0.30)',
      glowB: 'rgba(0, 217, 245, 0.22)',
      glowC: 'rgba(8, 123, 255, 0.18)',
      accent1: '#00E5A8',
      accent2: '#00D9F5',
      badgeBorder: 'rgba(0, 214, 160, 0.48)',
      badgeBg: 'rgba(0, 214, 160, 0.14)',
      badgeText: '#8EF7D8',
      cardBg: 'rgba(7, 28, 40, 0.84)',
      cardBorder: 'rgba(0, 214, 160, 0.30)'
    },
    deepspace: {
      bgTop: '#050814',
      bgMid: '#0d152a',
      bgBot: '#040711',
      glowA: 'rgba(56, 189, 248, 0.24)',
      glowB: 'rgba(99, 102, 241, 0.22)',
      glowC: 'rgba(0, 217, 245, 0.14)',
      accent1: '#38BDF8',
      accent2: '#818CF8',
      badgeBorder: 'rgba(129, 140, 248, 0.45)',
      badgeBg: 'rgba(99, 102, 241, 0.16)',
      badgeText: '#C7D2FE',
      cardBg: 'rgba(13, 22, 44, 0.86)',
      cardBorder: 'rgba(120, 170, 235, 0.26)'
    }
  };

  let logoImg = null;
  let uploadedBgImg = null;
  let bulletsList = [];
  let savedPosts = [];
  let initialized = false;
  let freshCreationMode = false;
  let lastAiImagePrompt = '';
  let renderDebounceTimer = null;

  function scheduleRender(delay = 120) {
    if (renderDebounceTimer) clearTimeout(renderDebounceTimer);
    renderDebounceTimer = setTimeout(() => {
      renderDebounceTimer = null;
      requestAnimationFrame(() => renderCanvas());
    }, delay);
  }

  // Estado de gravação (suporta SpeechRecognition contínuo 10s/5s + MediaRecorder/Whisper fallback)
  let recognition = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let audioChunks = [];
  let recordingMode = null; // 'speech' | 'whisper' | null
  let keepListening = false;
  let hasSpokenYet = false;
  let silenceTimer = null;
  let finalTranscriptBuffer = '';
  const INITIAL_WAIT_MS = 10000; // 10s aguardando você começar a falar
  const SILENCE_AFTER_SPEECH_MS = 5000; // 5s de silêncio após parar de falar para concluir

  const $ = (id) => document.getElementById(id);

  function showStudioToast(msg) {
    const t = $('admin-toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 3400);
  }

  async function apiCall(path, options = {}) {
    const res = await fetch(path, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Erro HTTP ${res.status}`);
    return data;
  }

  function loadLogoImage() {
    return new Promise((resolve) => {
      if (logoImg) return resolve(logoImg);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        logoImg = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = '/assets/vibetech-logo.svg';
    });
  }

  /* ==================== LISTA DINÂMICA DE TÓPICOS (0 A 6) ==================== */
  function renderBulletsEditor() {
    const container = $('soc-bullets-list');
    const countEl = $('soc-bullets-count');
    const addBtn = $('btn-soc-add-bullet');
    if (!container) return;

    if (countEl) countEl.textContent = String(bulletsList.length);
    if (addBtn) addBtn.disabled = bulletsList.length >= 6;

    if (!bulletsList.length) {
      container.innerHTML =
        '<p class="muted-empty" style="font-size:.8rem;">Sem tópicos (0/6). Clique em "+ Adicionar Tópico" para inserir cards ou use o modo Comunicado/Imagem.</p>';
      return;
    }

    container.innerHTML = bulletsList
      .map(
        (txt, idx) => `
        <div class="bullet-editor-row">
          <span class="bullet-idx">0${idx + 1}</span>
          <input class="input" data-bullet-idx="${idx}" value="${esc(txt)}" placeholder="Texto do tópico ${idx + 1}">
          <button type="button" class="btn btn-danger btn-sm" data-bullet-del="${idx}" title="Remover tópico">✕</button>
        </div>
      `
      )
      .join('');

    container.querySelectorAll('[data-bullet-idx]').forEach((input) => {
      input.addEventListener('input', () => {
        const i = Number(input.dataset.bulletIdx);
        bulletsList[i] = input.value;
        scheduleRender();
      });
    });

    container.querySelectorAll('[data-bullet-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.bulletDel);
        bulletsList.splice(i, 1);
        renderBulletsEditor();
        renderCanvas();
      });
    });
  }

  function setBullets(arr) {
    bulletsList = Array.isArray(arr) ? arr.map((x) => String(x || '')).slice(0, 6) : [];
    renderBulletsEditor();
  }

  function addBullet(initialText = '') {
    if (bulletsList.length >= 6) {
      showStudioToast('Limite de 6 tópicos por arte atingido.');
      return;
    }
    bulletsList.push(initialText);
    renderBulletsEditor();
    renderCanvas();
    const lastInput = $('soc-bullets-list')?.querySelector(`[data-bullet-idx="${bulletsList.length - 1}"]`);
    if (lastInput) lastInput.focus();
  }

  /* ==================== HELPERS DE CANVAS ==================== */
  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const lines = [];
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
        if (maxLines && lines.length >= maxLines - 1) {
          const rest = [current, ...words.slice(i + 1)].join(' ');
          let trimmed = rest;
          while (trimmed.length > 3 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
            trimmed = trimmed.slice(0, -1).trim();
          }
          lines.push(trimmed === rest ? rest : `${trimmed}…`);
          return lines;
        }
      }
    }
    lines.push(current);
    return lines;
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = 0;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function drawDiagonalWatermark(ctx, x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(-Math.PI / 7);
    ctx.font = '800 32px Montserrat, "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(248, 250, 252, 0.16)';
    ctx.strokeStyle = 'rgba(5, 11, 24, 0.25)';
    ctx.lineWidth = 2;
    for (let py = -h; py <= h; py += 120) {
      for (let px = -w; px <= w; px += 350) {
        ctx.strokeText('VibeTech | CMD', px, py);
        ctx.fillText('VibeTech | CMD', px, py);
      }
    }
    ctx.restore();
  }

  function getEditorData() {
    const cleanBullets = bulletsList.map((v) => String(v || '').trim()).filter(Boolean);
    return {
      format: $('soc-format')?.value || 'square',
      layout_style: $('soc-layout')?.value || 'padrao',
      theme: $('soc-theme')?.value || 'vibetech',
      bgMode: $('soc-bg-mode')?.value || 'card_visual',
      mockupUrl: $('soc-mockup-url')?.value.trim() || 'https://vibetechcmd.com.br',
      watermark: $('soc-watermark') ? $('soc-watermark').checked : true,
      badge: $('soc-badge')?.value.trim() || '',
      title: $('soc-title')?.value.trim() || '',
      highlight: $('soc-highlight')?.value.trim() || '',
      subtitle: $('soc-subtitle')?.value.trim() || '',
      bullets: cleanBullets,
      handle: $('soc-handle')?.value.trim() || '@vibetechcmd',
      footerSite: $('soc-footer-site')?.value.trim() || '',
      footerContact: $('soc-footer-contact')?.value.trim() || '',
      footerNote: $('soc-footer-note')?.value.trim() || '',
      footerShowHandle: $('soc-footer-show-handle') ? $('soc-footer-show-handle').checked : true,
      caption: $('soc-caption')?.value || ''
    };
  }

  async function renderCanvas() {
    const canvas = $('social-canvas');
    if (!canvas) return;
    const data = getEditorData();
    const fmt = FORMATS[data.format] || FORMATS.square;
    const th = THEMES[data.theme] || THEMES.vibetech;

    const hintEl = $('soc-format-hint');
    if (hintEl) hintEl.textContent = fmt.hint;

    canvas.width = fmt.w;
    canvas.height = fmt.h;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const W = fmt.w;
    const H = fmt.h;
    const isVertical = data.format === 'story' || data.format === 'whatsapp_status';
    const isPortrait = data.format === 'portrait';

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready.catch(() => {});
    }
    const logo = await loadLogoImage();

    // 1. Fundo degradê espacial
    const bgGrad = ctx.createLinearGradient(0, 0, W * 0.4, H);
    bgGrad.addColorStop(0, th.bgTop);
    bgGrad.addColorStop(0.52, th.bgMid);
    bgGrad.addColorStop(1, th.bgBot);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 1B. Imagem como Fundo Estilizado (alta nitidez + contraste equilibrado)
    if (uploadedBgImg && data.bgMode === 'backdrop') {
      ctx.save();
      ctx.globalAlpha = 0.42;
      drawCoverImage(ctx, uploadedBgImg, 0, 0, W, H);
      ctx.restore();
      const overlay = ctx.createLinearGradient(0, 0, 0, H);
      overlay.addColorStop(0, 'rgba(5, 11, 24, 0.72)');
      overlay.addColorStop(0.5, 'rgba(7, 19, 38, 0.56)');
      overlay.addColorStop(1, 'rgba(4, 9, 20, 0.86)');
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, W, H);
      if (data.watermark) drawDiagonalWatermark(ctx, 0, 0, W, H);
    }

    // 2. Brilhos radiais
    const drawGlow = (cx, cy, r, color) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(5, 11, 24, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };
    drawGlow(W * 0.88, H * 0.12, W * 0.62, th.glowA);
    drawGlow(W * 0.08, H * 0.45, W * 0.55, th.glowB);
    drawGlow(W * 0.82, H * 0.88, W * 0.52, th.glowC);

    // 3. Grade tecnológica + estrelas
    ctx.save();
    ctx.strokeStyle = 'rgba(120, 170, 235, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 60; x < W; x += 60) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 60; y < H; y += 60) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    [
      [0.12, 0.16, 2.4], [0.28, 0.09, 1.8], [0.74, 0.22, 2.2], [0.91, 0.34, 2.6],
      [0.16, 0.78, 2.0], [0.84, 0.72, 2.2], [0.46, 0.14, 1.6], [0.64, 0.88, 2.0]
    ].forEach(([sx, sy, sr], idx) => {
      ctx.fillStyle = idx % 2 === 0 ? 'rgba(0, 217, 245, 0.45)' : 'rgba(220, 228, 237, 0.35)';
      ctx.beginPath(); ctx.arc(W * sx, H * sy, sr, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    // 4. Planeta decorativo translúcido
    if (logo) {
      ctx.save();
      ctx.globalAlpha = 0.13;
      const decoSize = isVertical ? 440 : 380;
      ctx.drawImage(logo, W - decoSize * 0.62, isVertical ? 110 : -50, decoSize, decoSize);
      ctx.restore();
    }

    const padX = 74;
    const contentW = W - padX * 2;
    const denseMode = data.bullets.length >= 5 || (Boolean(uploadedBgImg) && data.bgMode === 'card_visual' && data.bullets.length >= 3);
    let curY = isVertical ? 180 : isPortrait ? 78 : 56;

    // 5. Cabeçalho da Marca
    const logoSize = isVertical ? 70 : 60;
    if (logo) ctx.drawImage(logo, padX, curY - 4, logoSize, logoSize);
    const brandX = padX + logoSize + 18;
    const brandBaseline = curY + logoSize * 0.64;

    ctx.font = '800 35px Montserrat, "Segoe UI", sans-serif';
    const vibeW = ctx.measureText('Vibe').width;
    const vibeGrad = ctx.createLinearGradient(brandX, 0, brandX + vibeW, 0);
    vibeGrad.addColorStop(0, '#087BFF');
    vibeGrad.addColorStop(1, '#00D9F5');
    ctx.fillStyle = vibeGrad;
    ctx.fillText('Vibe', brandX, brandBaseline);

    ctx.fillStyle = '#F8FAFC';
    const techX = brandX + vibeW;
    ctx.fillText('Tech', techX, brandBaseline);
    const techW = ctx.measureText('Tech').width;

    const barX = techX + techW + 14;
    const barGrad = ctx.createLinearGradient(0, curY + 8, 0, curY + 46);
    barGrad.addColorStop(0, '#00D9F5');
    barGrad.addColorStop(1, '#00D6A0');
    ctx.fillStyle = barGrad;
    ctx.fillRect(barX, curY + 12, 3.5, 34);

    ctx.font = '500 29px Montserrat, "Segoe UI", sans-serif';
    ctx.fillStyle = '#AAB5C4';
    ctx.fillText('CMD', barX + 16, brandBaseline - 1);

    if (data.handle) {
      ctx.font = '600 22px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#8FA8C8';
      ctx.fillText(data.handle, W - padX - ctx.measureText(data.handle).width, brandBaseline - 2);
    }

    curY += logoSize + (isVertical ? 54 : isPortrait ? 40 : 28);

    // 6. Badge Pill (opcional — oculta se vazio)
    if (data.badge) {
      ctx.font = '700 19px Inter, "Segoe UI", sans-serif';
      const bText = data.badge.toUpperCase();
      const bW = Math.min(contentW, ctx.measureText(bText).width + 58);
      const bH = 44;
      roundRectPath(ctx, padX, curY, bW, bH, 999);
      ctx.fillStyle = th.badgeBg;
      ctx.fill();
      ctx.strokeStyle = th.badgeBorder;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = th.accent1;
      ctx.beginPath(); ctx.arc(padX + 22, curY + bH / 2, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = th.badgeText;
      ctx.fillText(bText, padX + 39, curY + 29);
      curY += bH + (denseMode ? 22 : isVertical ? 36 : 24);
    }

    // 7. Título Principal + Destaque maior e mais evidente
    const titleSize = denseMode
      ? isVertical ? 52 : 42
      : data.layout_style === 'vitrine_site'
      ? isVertical ? 54 : 46
      : isVertical ? 60 : isPortrait ? 54 : 48;
    const titleLH = Math.round(titleSize * 1.15);
    ctx.font = `800 ${titleSize}px Montserrat, "Segoe UI", sans-serif`;

    if (data.title) {
      ctx.fillStyle = '#F8FAFC';
      wrapLines(ctx, data.title, contentW, 2).forEach((line) => {
        ctx.fillText(line, padX, curY + titleSize * 0.85);
        curY += titleLH;
      });
    }

    if (data.highlight) {
      const hlSize = titleSize + (isVertical ? 10 : 6);
      const hlLH = Math.round(hlSize * 1.14);
      ctx.font = `800 ${hlSize}px Montserrat, "Segoe UI", sans-serif`;
      const hlGrad = ctx.createLinearGradient(padX, curY, padX + contentW * 0.85, curY);
      hlGrad.addColorStop(0, th.accent1);
      hlGrad.addColorStop(1, th.accent2);
      ctx.fillStyle = hlGrad;
      wrapLines(ctx, data.highlight, contentW, 2).forEach((line) => {
        ctx.fillText(line, padX, curY + hlSize * 0.85);
        curY += hlLH;
      });
    }

    curY += denseMode ? 14 : isVertical ? 24 : 16;

    // 8. Área Central Dinâmica
    const footerReserve = isVertical ? 280 : 148;
    const bottomLimit = H - footerReserve;

    if (data.layout_style === 'comunicado') {
      const hasCardImg = Boolean(uploadedBgImg && data.bgMode === 'card_visual');
      const avail = Math.max(200, bottomLimit - curY);
      const boxH = hasCardImg ? Math.min(avail * 0.48, 340) : Math.min(avail, isVertical ? 640 : isPortrait ? 500 : 370);

      roundRectPath(ctx, padX, curY, contentW, boxH, 26);
      ctx.fillStyle = th.cardBg;
      ctx.fill();
      ctx.strokeStyle = th.cardBorder;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const sideGrad = ctx.createLinearGradient(0, curY + 26, 0, curY + boxH - 26);
      sideGrad.addColorStop(0, th.accent1);
      sideGrad.addColorStop(1, th.accent2);
      ctx.fillStyle = sideGrad;
      roundRectPath(ctx, padX + 24, curY + 26, 7, boxH - 52, 999);
      ctx.fill();

      const bodySize = hasCardImg ? 25 : isVertical ? 34 : isPortrait ? 30 : 28;
      const bodyLH = Math.round(bodySize * 1.46);
      ctx.font = `500 ${bodySize}px Inter, "Segoe UI", sans-serif`;
      ctx.fillStyle = '#E8F0FA';
      const lines = wrapLines(ctx, data.subtitle, contentW - 92, hasCardImg ? 6 : isVertical ? 11 : 7);
      let ty = curY + Math.max(50, (boxH - lines.length * bodyLH) / 2 + bodySize * 0.8);
      lines.forEach((l) => {
        ctx.fillText(l, padX + 54, ty);
        ty += bodyLH;
      });
      curY += boxH + 20;

      if (hasCardImg && bottomLimit - curY > 140) {
        drawInlineImageCard(ctx, uploadedBgImg, padX, curY, contentW, bottomLimit - curY - 12, th, data.watermark);
      }
    } else if (data.layout_style === 'vitrine_site') {
      if (data.subtitle) {
        const subSize = isVertical ? 26 : 22;
        const subLH = Math.round(subSize * 1.4);
        ctx.font = `400 ${subSize}px Inter, "Segoe UI", sans-serif`;
        ctx.fillStyle = '#B7C7DC';
        wrapLines(ctx, data.subtitle, contentW, 2).forEach((l) => {
          ctx.fillText(l, padX, curY + subSize);
          curY += subLH;
        });
        curY += 18;
      }

      const mockH = Math.max(240, bottomLimit - curY - 12);
      const topBarH = 44;

      ctx.save();
      roundRectPath(ctx, padX, curY, contentW, mockH, 22);
      ctx.fillStyle = '#071326';
      ctx.fill();
      ctx.strokeStyle = th.cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.clip();

      ctx.fillStyle = '#0d1e38';
      ctx.fillRect(padX, curY, contentW, topBarH);
      ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.arc(padX + 26 + i * 22, curY + topBarH / 2, 6.5, 0, Math.PI * 2); ctx.fill();
      });

      roundRectPath(ctx, padX + 106, curY + 9, contentW - 140, 26, 999);
      ctx.fillStyle = 'rgba(5, 11, 24, 0.72)';
      ctx.fill();
      ctx.font = '500 15px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#93a8c4';
      ctx.fillText(data.mockupUrl, padX + 124, curY + 27);

      const vpY = curY + topBarH;
      const vpH = mockH - topBarH;

      if (uploadedBgImg && data.bgMode !== 'backdrop') {
        drawCoverImage(ctx, uploadedBgImg, padX, vpY, contentW, vpH);
      } else {
        const phGrad = ctx.createLinearGradient(padX, vpY, padX + contentW, vpY + vpH);
        phGrad.addColorStop(0, '#071a34');
        phGrad.addColorStop(1, '#040b18');
        ctx.fillStyle = phGrad;
        ctx.fillRect(padX, vpY, contentW, vpH);

        ctx.font = '700 26px Montserrat, "Segoe UI", sans-serif';
        ctx.fillStyle = '#DCE4ED';
        const t1 = uploadedBgImg ? 'Imagem aplicada como fundo da arte' : 'Suba o print do seu site ao lado';
        ctx.fillText(t1, padX + (contentW - ctx.measureText(t1).width) / 2, vpY + vpH / 2 - 8);
        ctx.font = '400 19px Inter, "Segoe UI", sans-serif';
        ctx.fillStyle = '#8FA8C8';
        const t2 = 'O mockup enquadra automaticamente com marca d\'água protetora';
        ctx.fillText(t2, padX + (contentW - ctx.measureText(t2).width) / 2, vpY + vpH / 2 + 28);
      }

      if (data.watermark) drawDiagonalWatermark(ctx, padX, vpY, contentW, vpH);

      roundRectPath(ctx, padX + contentW - 250, curY + mockH - 46, 232, 32, 999);
      ctx.fillStyle = 'rgba(5, 11, 24, 0.82)';
      ctx.fill();
      ctx.font = '700 14px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = th.accent1;
      ctx.fillText('🔒 PRÉVIA VIBETECH|CMD', padX + contentW - 228, curY + mockH - 25);
      ctx.restore();
    } else if (data.layout_style === 'ferramentas') {
      if (data.subtitle) {
        const subSize = isVertical ? 26 : 23;
        const subLH = Math.round(subSize * 1.4);
        ctx.font = `400 ${subSize}px Inter, "Segoe UI", sans-serif`;
        ctx.fillStyle = '#B7C7DC';
        wrapLines(ctx, data.subtitle, contentW, 3).forEach((l) => {
          ctx.fillText(l, padX, curY + subSize);
          curY += subLH;
        });
        curY += 20;
      }

      const items = data.bullets.slice(0, 6);
      if (items.length) {
        const gap = 18;
        const cols = 2;
        const rows = Math.ceil(items.length / cols);
        const hasCardImg = Boolean(uploadedBgImg && data.bgMode === 'card_visual');
        const availForGrid = hasCardImg ? (bottomLimit - curY - 24) * 0.56 : bottomLimit - curY - 14;
        const cellW = (contentW - gap) / cols;
        const cellH = Math.min(isVertical ? 225 : 175, Math.max(118, (availForGrid - gap * (rows - 1)) / rows));

        items.forEach((txt, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const cx = padX + col * (cellW + gap);
          const cy = curY + row * (cellH + gap);

          roundRectPath(ctx, cx, cy, cellW, cellH, 20);
          ctx.fillStyle = th.cardBg;
          ctx.fill();
          ctx.strokeStyle = th.cardBorder;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          roundRectPath(ctx, cx + 20, cy + 16, 48, 28, 999);
          ctx.fillStyle = th.badgeBg;
          ctx.fill();
          ctx.font = '800 16px Montserrat, "Segoe UI", sans-serif';
          ctx.fillStyle = th.accent1;
          ctx.fillText(`0${idx + 1}`, cx + 33, cy + 36);

          const fSize = cellH < 145 ? 19 : isVertical ? 24 : 21;
          const fLH = Math.round(fSize * 1.32);
          ctx.font = `600 ${fSize}px Inter, "Segoe UI", sans-serif`;
          ctx.fillStyle = '#EEF4FC';
          let ty = cy + 72;
          wrapLines(ctx, txt, cellW - 40, cellH < 145 ? 2 : 3).forEach((l) => {
            ctx.fillText(l, cx + 20, ty);
            ty += fLH;
          });
        });

        curY += rows * cellH + (rows - 1) * gap + 18;
        if (hasCardImg && bottomLimit - curY > 140) {
          drawInlineImageCard(ctx, uploadedBgImg, padX, curY, contentW, bottomLimit - curY - 12, th, data.watermark);
        }
      }
    } else {
      // ---------- ESTILO 1: PADRÃO (0 A 6 TÓPICOS + IMAGEM OPCIONAL JUNTO!) ----------
      if (data.subtitle) {
        const subSize = denseMode ? 22 : isVertical ? 28 : isPortrait ? 26 : 24;
        const subLH = Math.round(subSize * 1.4);
        ctx.font = `400 ${subSize}px Inter, "Segoe UI", sans-serif`;
        ctx.fillStyle = '#B7C7DC';
        wrapLines(ctx, data.subtitle, contentW, denseMode ? 3 : isVertical ? 4 : 3).forEach((line) => {
          ctx.fillText(line, padX, curY + subSize);
          curY += subLH;
        });
        curY += denseMode ? 16 : isVertical ? 32 : 22;
      }

      const bullets = data.bullets.slice(0, 6);
      const hasCardImg = Boolean(uploadedBgImg && data.bgMode === 'card_visual');
      const availH = Math.max(120, bottomLimit - curY - 12);

      if (bullets.length) {
        const imgReserve = hasCardImg ? Math.min(availH * 0.38, isVertical ? 440 : 230) : 0;
        const listAvail = Math.max(150, availH - imgReserve - (hasCardImg ? 20 : 0));
        const cardGap = isVertical
          ? bullets.length >= 5 ? 18 : 26
          : bullets.length >= 5 ? 11 : 14;
        const maxPerCard = Math.floor((listAvail - cardGap * (bullets.length - 1)) / bullets.length);
        // No 9:16 (Status/Stories), permite cards mais generosos para absorver todo o espaço vertical sem vazio!
        const verticalCap = bullets.length <= 3 ? 168 : bullets.length === 4 ? 148 : bullets.length === 5 ? 130 : 116;
        const cardH = Math.min(isVertical ? verticalCap : 84, Math.max(58, maxPerCard));
        const bFontSize = cardH < 70 ? 20 : isVertical ? (cardH >= 120 ? 28 : 25) : 23;
        const bLH = Math.round(bFontSize * 1.34);

        // Centraliza o bloco de cards no espaço disponível no 9:16 quando não há imagem inline
        const totalBlockH = bullets.length * cardH + (bullets.length - 1) * cardGap;
        if (isVertical && !hasCardImg && listAvail - totalBlockH > 24) {
          curY += Math.min(60, Math.floor((listAvail - totalBlockH) / 2));
        }

        bullets.forEach((bText) => {
          ctx.font = `600 ${bFontSize}px Inter, "Segoe UI", sans-serif`;
          const bLines = wrapLines(ctx, bText, contentW - 96, cardH < 70 ? 1 : 2);

          roundRectPath(ctx, padX, curY, contentW, cardH, 18);
          ctx.fillStyle = th.cardBg;
          ctx.fill();
          ctx.strokeStyle = th.cardBorder;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          const cx = padX + 36;
          const cy = curY + cardH / 2;
          const cr = cardH < 70 ? 14 : 17;
          ctx.fillStyle = 'rgba(0, 214, 160, 0.16)';
          ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = th.accent2;
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(cx - 6, cy + 1);
          ctx.lineTo(cx - 1.5, cy + 5.5);
          ctx.lineTo(cx + 7, cy - 5.5);
          ctx.stroke();

          ctx.fillStyle = '#EEF4FC';
          const textBlockH = bLines.length * bLH;
          let ty = curY + (cardH - textBlockH) / 2 + bFontSize * 0.85;
          bLines.forEach((l) => {
            ctx.fillText(l, padX + 70, ty);
            ty += bLH;
          });
          curY += cardH + cardGap;
        });
      }

      if (hasCardImg && bottomLimit - curY > 120) {
        drawInlineImageCard(ctx, uploadedBgImg, padX, curY + 4, contentW, bottomLimit - curY - 14, th, data.watermark);
      }
    }

    // 9. Rodapé 100% Editável e Limpo (SEM frases engessadas de Status!)
    const divGrad = ctx.createLinearGradient(padX, 0, W - padX, 0);
    divGrad.addColorStop(0, 'rgba(0, 217, 245, 0.45)');
    divGrad.addColorStop(0.5, 'rgba(0, 214, 160, 0.35)');
    divGrad.addColorStop(1, 'rgba(8, 123, 255, 0.08)');

    if (isVertical) {
      // Stories & Status do WhatsApp: contato limpo + @ no rodapé + espaço seguro inferior
      const infoY = H - 235;
      ctx.fillStyle = divGrad;
      ctx.fillRect(padX, infoY - 26, contentW, 2);

      const topLineParts = [data.footerSite, data.footerShowHandle ? data.handle : ''].filter(Boolean);
      if (topLineParts.length) {
        ctx.font = '700 27px Montserrat, "Segoe UI", sans-serif';
        ctx.fillStyle = '#F8FAFC';
        const line1 = topLineParts.join('  ·  ');
        ctx.fillText(line1, (W - ctx.measureText(line1).width) / 2, infoY + 18);
      }

      if (data.footerContact) {
        ctx.font = '600 24px Inter, "Segoe UI", sans-serif';
        ctx.fillStyle = th.accent2;
        ctx.fillText(data.footerContact, (W - ctx.measureText(data.footerContact).width) / 2, infoY + 62);
      }

      if (data.footerNote) {
        ctx.font = '500 20px Inter, "Segoe UI", sans-serif';
        ctx.fillStyle = '#9BB2CE';
        ctx.fillText(data.footerNote, (W - ctx.measureText(data.footerNote).width) / 2, infoY + 102);
      }
    } else {
      // Feed Quadrado e Feed Retrato 4:5
      const footerY = H - 116;
      ctx.fillStyle = divGrad;
      ctx.fillRect(padX, footerY - 22, contentW, 2);

      if (data.footerSite) {
        ctx.font = '700 25px Montserrat, "Segoe UI", sans-serif';
        ctx.fillStyle = '#F8FAFC';
        ctx.fillText(data.footerSite, padX, footerY + 22);
      }
      if (data.footerContact) {
        ctx.font = '500 21px Inter, "Segoe UI", sans-serif';
        ctx.fillStyle = '#9BB2CE';
        ctx.fillText(data.footerContact, padX, footerY + 56);
      }

      if (data.footerNote) {
        ctx.font = '600 20px Inter, "Segoe UI", sans-serif';
        ctx.fillStyle = th.accent1;
        ctx.fillText(data.footerNote, W - padX - ctx.measureText(data.footerNote).width, footerY + 22);
      }
      if (data.footerShowHandle && data.handle) {
        ctx.font = '500 19px Inter, "Segoe UI", sans-serif';
        ctx.fillStyle = '#8FA8C8';
        const rightSub = data.handle;
        ctx.fillText(rightSub, W - padX - ctx.measureText(rightSub).width, footerY + 54);
      }
    }

    ctx.strokeStyle = 'rgba(0, 217, 245, 0.18)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, W - 4, H - 4);
  }

  function drawInlineImageCard(ctx, img, x, y, w, h, th, useWatermark) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 20);
    ctx.fillStyle = '#071326';
    ctx.fill();
    ctx.strokeStyle = th.cardBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.clip();
    drawCoverImage(ctx, img, x, y, w, h);
    if (useWatermark) drawDiagonalWatermark(ctx, x, y, w, h);
    ctx.restore();
  }

  function applyPreset(key) {
    if (key === 'criacao_livre') {
      freshCreationMode = true;
      lastAiImagePrompt = '';
      if ($('soc-layout')) $('soc-layout').value = 'padrao';
      if ($('soc-theme')) $('soc-theme').value = 'vibetech';
      if ($('soc-badge')) $('soc-badge').value = 'NOVA IDEIA · VIBETECH|CMD';
      if ($('soc-title')) $('soc-title').value = 'Pronto para criar do zero';
      if ($('soc-highlight')) $('soc-highlight').value = 'com o Agente de Voz IA.';
      if ($('soc-subtitle')) {
        $('soc-subtitle').value = 'Clique em "Falar Ideia do Post" acima e conte o que você quer divulgar — o agente interpreta sua ideia e monta tudo automaticamente.';
      }
      if ($('soc-caption')) $('soc-caption').value = '';
      if ($('soc-voice-input')) $('soc-voice-input').value = '';
      setBullets([]);
      $('soc-ai-analysis')?.classList.add('is-hidden');
      document.querySelectorAll('.preset-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.preset === key);
      });
      setVoiceStatus('✨ Modo Criação Livre (07) ativo! Fale ou digite sua ideia nova — a IA vai criar 100% do zero.');
      renderCanvas();
      $('soc-voice-input')?.focus();
      showStudioToast('Modo 07 · Criação Livre ativado! Pode falar sua ideia.');
      return;
    }

    freshCreationMode = false;
    const p = PRESETS[key];
    if (!p) return;
    if ($('soc-layout')) $('soc-layout').value = p.layout || 'padrao';
    if ($('soc-theme')) $('soc-theme').value = p.theme || 'vibetech';
    if ($('soc-badge')) $('soc-badge').value = p.badge;
    if ($('soc-title')) $('soc-title').value = p.title;
    if ($('soc-highlight')) $('soc-highlight').value = p.highlight;
    if ($('soc-subtitle')) $('soc-subtitle').value = p.subtitle;
    if ($('soc-caption')) $('soc-caption').value = p.caption || '';
    setBullets(p.bullets || []);
    $('soc-ai-analysis')?.classList.add('is-hidden');

    document.querySelectorAll('.preset-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === key);
    });
    renderCanvas();
  }

  function applyDraftFields(draft, toastText) {
    if (!draft) return;
    if ($('soc-layout') && draft.layout_style) $('soc-layout').value = draft.layout_style;
    if ($('soc-badge') && draft.badge !== undefined) $('soc-badge').value = draft.badge || '';
    if ($('soc-title') && draft.title !== undefined) $('soc-title').value = draft.title || '';
    if ($('soc-highlight') && draft.highlight !== undefined) $('soc-highlight').value = draft.highlight || '';
    if ($('soc-subtitle') && draft.subtitle !== undefined) $('soc-subtitle').value = draft.subtitle || '';
    if ($('soc-theme') && draft.theme && THEMES[draft.theme]) $('soc-theme').value = draft.theme;
    if ($('soc-format') && draft.format && FORMATS[draft.format]) $('soc-format').value = draft.format;
    if ($('soc-footer-note') && draft.footer_note !== undefined) $('soc-footer-note').value = draft.footer_note;
    if ($('soc-caption') && draft.caption !== undefined) $('soc-caption').value = draft.caption || '';
    if (Array.isArray(draft.bullets)) setBullets(draft.bullets);

    document.querySelectorAll('.preset-pill').forEach((btn) => btn.classList.remove('active'));
    renderCanvas();
    if (toastText) showStudioToast(toastText);
  }

  /* ==================== MICROFONE UNIVERSAL (PERMISSÃO DIRETA + SPEECH + WHISPER) ==================== */
  function setVoiceStatus(text, isError = false) {
    const el = $('soc-voice-status');
    if (!el) return;
    el.textContent = text;
    el.style.color = isError ? '#fca5a5' : '#8ef7d8';
  }

  function updateMicUi(recording) {
    const btn = $('btn-soc-mic');
    if (!btn) return;
    btn.classList.toggle('is-recording', recording);
    btn.textContent = recording ? '⏹ Parar e Interpretar Áudio' : '🎙️ Falar Ideia do Post';
  }

  function openMicModal(state) {
    const modal = $('mic-permission-modal');
    const title = $('mic-modal-title');
    const desc = $('mic-modal-desc');
    const allowBtn = $('btn-mic-modal-allow');
    if (!modal) return;

    if (state === 'denied') {
      if (title) title.textContent = 'Microfone bloqueado no navegador';
      if (desc) {
        desc.textContent =
          'Toque no ícone de cadeado ou configurações na barra de endereço lá em cima, mude Microfone para "Permitir", recarregue a página e clique abaixo.';
      }
      if (allowBtn) allowBtn.textContent = '🔄 Tentar Ativar Novamente';
    } else {
      if (title) title.textContent = 'Autorizar acesso ao Microfone';
      if (desc) {
        desc.textContent =
          'Clique no botão abaixo para o navegador solicitar a permissão do microfone e você já falar sua ideia de publicação diretamente para o Agente de IA.';
      }
      if (allowBtn) allowBtn.textContent = '🎙️ Autorizar Microfone Agora';
    }
    modal.classList.remove('is-hidden');
  }

  function closeMicModal() {
    $('mic-permission-modal')?.classList.add('is-hidden');
  }

  async function runVoiceAssistant() {
    const inputEl = $('soc-voice-input');
    const transcript = (inputEl ? inputEl.value : '').trim();
    if (!transcript) {
      setVoiceStatus('Fale no microfone ou escreva o que deseja publicar primeiro.', true);
      return;
    }

    const applyBtn = $('btn-soc-voice-apply');
    if (applyBtn) {
      applyBtn.disabled = true;
      applyBtn.textContent = 'Agente 70B criando arte...';
    }
    setVoiceStatus('🧠 Agente Criativo (Llama 3.3 70B) analisando o conceito e escrevendo copy original...');

    try {
      const tone = $('soc-ai-tone')?.value || 'afiado';
      const res = await apiCall('/api/social-posts/voice-assist', {
        method: 'POST',
        body: JSON.stringify({
          transcript,
          freshMode: freshCreationMode,
          tone,
          current: getEditorData()
        })
      });
      if (res.draft) {
        freshCreationMode = false; // Próximos comandos podem refinar a arte recém-criada
        lastAiImagePrompt = res.draft.image_prompt || '';
        applyDraftFields(res.draft, res.draft.assistant_note || 'Arte e legenda originais criadas pela IA!');
        setVoiceStatus(`✓ ${res.draft.assistant_note || 'Publicação criada! Confira a prévia ou clique em "Gerar Fundo/Imagem IA".'}`);
        const analysisEl = $('soc-ai-analysis');
        if (analysisEl && res.draft.creative_analysis) {
          analysisEl.innerHTML = `<strong>🧠 Leitura Estratégica da IA:</strong> ${esc(res.draft.creative_analysis)}`;
          analysisEl.classList.remove('is-hidden');
        }
      }
    } catch (err) {
      setVoiceStatus(err.message || 'Erro ao interpretar comando.', true);
      showStudioToast(err.message || 'Erro ao interpretar comando.');
    } finally {
      if (applyBtn) {
        applyBtn.disabled = false;
        applyBtn.textContent = '✨ Interpretar e Criar Arte';
      }
    }
  }

  async function generateAiImageWithFlux() {
    const btn = $('btn-soc-gen-image');
    const data = getEditorData();
    if (btn) {
      btn.disabled = true;
      btn.textContent = '🎨 Gerando imagem IA (Flux)...';
    }
    setVoiceStatus('🎨 Gerando visual inédito no padrão VibeTech com Flux 1 Schnell (Cloudflare AI)...');

    try {
      const res = await apiCall('/api/social-posts/generate-image', {
        method: 'POST',
        body: JSON.stringify({
          prompt: lastAiImagePrompt,
          format: data.format,
          topic: `${data.title} ${data.highlight}`.trim()
        })
      });
      if (!res.dataUrl) throw new Error('Nenhuma imagem retornada.');
      const img = new Image();
      img.onload = () => {
        uploadedBgImg = img;
        $('btn-soc-clear-img')?.classList.remove('is-hidden');
        if ($('soc-bg-mode') && $('soc-bg-mode').value === 'mockup') {
          $('soc-bg-mode').value = 'backdrop';
        }
        renderCanvas();
        setVoiceStatus('✓ Imagem gerada pelo Flux IA e aplicada na arte! Você pode trocar o modo (Fundo ou Card + Tópicos).');
        showStudioToast('Imagem IA gerada e aplicada na prévia!');
      };
      img.src = res.dataUrl;
    } catch (err) {
      setVoiceStatus(err.message || 'Erro ao gerar imagem IA.', true);
      showStudioToast(err.message || 'Erro ao gerar imagem IA.');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = '🎨 Gerar Fundo/Imagem IA (Flux)';
      }
    }
  }

  function clearSilenceTimer() {
    if (silenceTimer) {
      clearTimeout(silenceTimer);
      silenceTimer = null;
    }
  }

  function scheduleAutoFinish(ms) {
    clearSilenceTimer();
    silenceTimer = setTimeout(() => {
      if (!recordingMode) return;
      finishRecordingSession();
    }, ms);
  }

  function finishRecordingSession() {
    keepListening = false;
    clearSilenceTimer();
    updateMicUi(false); // Desativa imediatamente o estado vermelho do botão!
    const activeMode = recordingMode;
    if (activeMode === 'speech' && recognition) {
      try { recognition.stop(); } catch {}
    } else if (activeMode === 'whisper' && mediaRecorder && mediaRecorder.state !== 'inactive') {
      try { mediaRecorder.stop(); } catch {}
    } else {
      recordingMode = null;
    }
  }

  function stopAnyRecording() {
    finishRecordingSession();
  }

  function startWhisperAudioRecording(stream) {
    mediaStream = stream;
    audioChunks = [];
    recordingMode = 'whisper';
    keepListening = true;
    const startedAt = Date.now();
    let timerInterval = null;

    try {
      mediaRecorder = new MediaRecorder(stream);
    } catch {
      stream.getTracks().forEach((t) => t.stop());
      recordingMode = null;
      keepListening = false;
      updateMicUi(false);
      setVoiceStatus('Gravação indisponível neste navegador. Digite seu pedido no campo acima.', true);
      return;
    }

    mediaRecorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) audioChunks.push(ev.data);
    };

    mediaRecorder.onstop = async () => {
      if (timerInterval) clearInterval(timerInterval);
      clearSilenceTimer();
      keepListening = false;
      updateMicUi(false);
      recordingMode = null;
      if (mediaStream) {
        mediaStream.getTracks().forEach((t) => t.stop());
        mediaStream = null;
      }
      const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
      if (blob.size < 300) {
        setVoiceStatus('Áudio muito curto. Fale novamente ou digite seu pedido.', true);
        return;
      }
      setVoiceStatus('Transcrevendo seu áudio em português (Whisper Large V3 Turbo)...');
      try {
        const res = await fetch('/api/social-posts/transcribe', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: blob
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.text) throw new Error(data.error || 'Não consegui entender o áudio.');
        if ($('soc-voice-input')) $('soc-voice-input').value = data.text;
        await runVoiceAssistant();
      } catch (err) {
        setVoiceStatus(err.message || 'Erro ao transcrever áudio.', true);
      }
    };

    mediaRecorder.start(250);
    updateMicUi(true);
    timerInterval = setInterval(() => {
      if (recordingMode !== 'whisper') {
        clearInterval(timerInterval);
        return;
      }
      const sec = Math.floor((Date.now() - startedAt) / 1000);
      setVoiceStatus(`🎙️ Gravando áudio (${sec}s)... fale normalmente e clique em "Parar e Interpretar Áudio" ao terminar.`);
    }, 500);
    setVoiceStatus('🎙️ Gravando áudio (0s)... fale normalmente e clique em "Parar e Interpretar Áudio" ao terminar.');
  }

  function startLiveRecordingWithStream(stream) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      startWhisperAudioRecording(stream);
      return;
    }

    // Libera o stream de hardware para o SpeechRecognition usar o microfone sem conflito
    stream.getTracks().forEach((t) => t.stop());

    finalTranscriptBuffer = '';
    hasSpokenYet = false;
    keepListening = true;
    const inputEl = $('soc-voice-input');
    if (inputEl) inputEl.value = '';

    const launchRecognitionInstance = () => {
      if (!keepListening) return;
      let instanceTranscript = '';
      recognition = new SpeechRec();
      recognition.lang = 'pt-BR';
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recordingMode = 'speech';

      recognition.onstart = () => {
        updateMicUi(true);
        if (!hasSpokenYet) {
          setVoiceStatus('🎙️ Ouvindo ao vivo... o texto aparecerá na caixa acima enquanto você fala (encerra após 5s em silêncio).');
          scheduleAutoFinish(INITIAL_WAIT_MS);
        }
      };

      recognition.onresult = (event) => {
        // Reconstrói o texto da instância atual sem duplicar palavras no Android/Chrome
        let fullInstance = '';
        for (let i = 0; i < event.results.length; i++) {
          fullInstance += event.results[i][0].transcript;
        }
        instanceTranscript = fullInstance.trim();
        const combined = `${finalTranscriptBuffer} ${instanceTranscript}`.trim();
        if (combined) {
          hasSpokenYet = true;
          if (inputEl) {
            inputEl.value = combined;
            inputEl.scrollTop = inputEl.scrollHeight;
          }
          setVoiceStatus('🎙️ Transcrevendo ao vivo... concluirá sozinho após 5s de silêncio ou ao clicar em Parar.');
          scheduleAutoFinish(SILENCE_AFTER_SPEECH_MS);
        }
      };

      recognition.onerror = async (event) => {
        const errCode = event && event.error ? event.error : 'unknown';
        if (errCode === 'no-speech' || errCode === 'aborted') {
          return;
        }
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
          keepListening = false;
          clearSilenceTimer();
          recordingMode = null;
          updateMicUi(false);
          openMicModal('denied');
          return;
        }
        if (errCode === 'network' && !hasSpokenYet) {
          keepListening = false;
          clearSilenceTimer();
          recordingMode = null;
          updateMicUi(false);
          try {
            const fallbackStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            startWhisperAudioRecording(fallbackStream);
            return;
          } catch {}
        }
        keepListening = false;
        clearSilenceTimer();
        recordingMode = null;
        updateMicUi(false);
        setVoiceStatus('Falha no ditado nativo. Clique novamente ou digite seu pedido acima.', true);
      };

      recognition.onend = () => {
        // Salva o que foi falado nesta instância antes de reiniciar ou finalizar
        if (instanceTranscript) {
          finalTranscriptBuffer = `${finalTranscriptBuffer} ${instanceTranscript}`.trim();
          instanceTranscript = '';
        }
        if (keepListening) {
          setTimeout(() => {
            if (keepListening) launchRecognitionInstance();
          }, 120);
          return;
        }
        clearSilenceTimer();
        recordingMode = null;
        updateMicUi(false);
        const text = ($('soc-voice-input')?.value || '').trim();
        if (text) {
          runVoiceAssistant();
        } else {
          setVoiceStatus('Nenhuma fala detectada em 10 segundos. Clique em "Falar Ideia do Post" para tentar novamente.');
        }
      };

      try {
        recognition.start();
      } catch {
        keepListening = false;
        clearSilenceTimer();
        recordingMode = null;
        updateMicUi(false);
        setVoiceStatus('Não foi possível iniciar o microfone. Tente novamente.', true);
      }
    };

    launchRecognitionInstance();
  }

  async function requestMicAndRecordDirect() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setVoiceStatus('Microfone não disponível neste navegador/contexto. Use o campo de texto acima.', true);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      closeMicModal();
      startLiveRecordingWithStream(stream);
    } catch (err) {
      const name = err && err.name ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        openMicModal('denied');
        setVoiceStatus('Permissão de microfone negada. Libere no ícone de cadeado da barra de endereço.', true);
      } else {
        setVoiceStatus(`Erro ao acessar microfone (${name || 'verifique se há microfone conectado'}).`, true);
      }
    }
  }

  async function handleMicButtonClick() {
    if (recordingMode) {
      stopAnyRecording();
      return;
    }
    // Dispara getUserMedia diretamente dentro do clique para abrir o pop-up nativo do navegador imediatamente!
    await requestMicAndRecordDirect();
  }

  /* ==================== UPLOAD DE IMAGEM / PRINT ==================== */
  function handleImageUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        uploadedBgImg = img;
        $('btn-soc-clear-img')?.classList.remove('is-hidden');
        renderCanvas();
        showStudioToast('Imagem carregada na arte! Troque o modo de exibição se quiser mockup ou fundo.');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function clearUploadedImage() {
    uploadedBgImg = null;
    if ($('soc-bg-file')) $('soc-bg-file').value = '';
    $('btn-soc-clear-img')?.classList.add('is-hidden');
    renderCanvas();
    showStudioToast('Imagem removida.');
  }

  /* ==================== RADAR DIÁRIO & BIBLIOTECA ==================== */
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderRadarList() {
    const grid = $('social-radar-grid');
    if (!grid) return;
    if (!savedPosts.length) {
      grid.innerHTML =
        '<p class="muted-empty">Nenhuma pauta salva ainda. Clique em <strong>"🔄 Analisar Tendências e Gerar Pauta Agora"</strong> acima ou aguarde o Radar Diário (todo dia às 09h).</p>';
      return;
    }

    grid.innerHTML = savedPosts
      .map((p) => {
        const dt = p.created_at ? new Date(p.created_at).toLocaleDateString('pt-BR') : '';
        const isDone = p.status === 'publicado';
        return `
          <div class="radar-card">
            <div class="radar-card-top">
              <span class="badge-mini ${p.is_auto ? 'auto' : 'manual'}">${p.is_auto ? '🤖 Radar Diário' : '💾 Salvo'}</span>
              <span class="status-pill ${isDone ? 'st-aceito' : 'st-enviado'}">${isDone ? 'Publicado' : 'Pronto p/ Postar'}</span>
            </div>
            <h4>${esc(p.title)} <span style="color:#00d9f5;">${esc(p.highlight)}</span></h4>
            <p>${esc((p.subtitle || '').slice(0, 140))}${(p.subtitle || '').length > 140 ? '…' : ''}</p>
            ${
              p.source_title
                ? `<div class="radar-source">Fonte: ${
                    p.source_url
                      ? `<a href="${esc(p.source_url)}" target="_blank" rel="noopener noreferrer">${esc(p.source_title)} ↗</a>`
                      : esc(p.source_title)
                  }</div>`
                : ''
            }
            <div class="radar-card-foot">
              <small>${dt}</small>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" data-soc-load="${p.id}">Abrir no Estúdio</button>
                <button type="button" class="btn btn-secondary btn-sm" data-soc-toggle="${p.id}" data-next="${isDone ? 'novo' : 'publicado'}">${isDone ? 'Reabrir' : 'Marcar Postado'}</button>
                <button type="button" class="btn btn-danger btn-sm" data-soc-del="${p.id}">✕</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-soc-load]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = savedPosts.find((x) => x.id === btn.dataset.socLoad);
        applyDraftFields(found, 'Pauta carregada no Estúdio! Confira a prévia e baixe o PNG.');
        $('tab-social')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    grid.querySelectorAll('[data-soc-toggle]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await apiCall(`/api/social-posts/${btn.dataset.socToggle}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: btn.dataset.next })
          });
          await loadSavedPosts();
          showStudioToast('Status da publicação atualizado.');
        } catch (err) {
          showStudioToast(err.message);
        }
      });
    });
    grid.querySelectorAll('[data-soc-del]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await apiCall(`/api/social-posts/${btn.dataset.socDel}`, { method: 'DELETE' });
          await loadSavedPosts();
          showStudioToast('Pauta removida.');
        } catch (err) {
          showStudioToast(err.message);
        }
      });
    });
  }

  async function loadSavedPosts() {
    try {
      const res = await apiCall('/api/social-posts');
      savedPosts = res.posts || [];
      renderRadarList();
    } catch {}
  }

  function downloadPng() {
    const canvas = $('social-canvas');
    if (!canvas) return;
    const data = getEditorData();
    const slug = (data.title || 'post')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 36);
    const link = document.createElement('a');
    link.download = `vibetech-${data.format}-${data.layout_style}-${slug || 'arte'}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
    showStudioToast(`Imagem PNG (${FORMATS[data.format]?.label || 'Alta Resolução'}) baixada!`);
  }

  async function copyCaption() {
    const text = $('soc-caption')?.value || '';
    if (!text.trim()) return showStudioToast('Escreva ou escolha um modelo com legenda primeiro.');
    try {
      await navigator.clipboard.writeText(text);
      showStudioToast('Legenda + hashtags copiadas! Cole direto no Instagram ou WhatsApp.');
    } catch {
      showStudioToast('Selecione e copie o texto da legenda manualmente.');
    }
  }

  async function saveCurrentDraft() {
    const data = getEditorData();
    try {
      await apiCall('/api/social-posts', {
        method: 'POST',
        body: JSON.stringify({
          title: data.title || 'Publicação VibeTech',
          highlight: data.highlight,
          badge: data.badge,
          subtitle: data.subtitle,
          bullets: data.bullets,
          cta: '',
          caption: data.caption,
          format: data.format,
          theme: data.theme,
          layout_style: data.layout_style,
          template_key: 'custom'
        })
      });
      await loadSavedPosts();
      showStudioToast('Arte e legenda salvas na sua biblioteca do Estúdio!');
    } catch (err) {
      showStudioToast(err.message);
    }
  }

  async function generateRadarNow() {
    const btn = $('btn-soc-generate');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Analisando tendências da web...';
    }
    try {
      const res = await apiCall('/api/social-posts/generate', { method: 'POST' });
      await loadSavedPosts();
      if (res.post) applyDraftFields(res.post, 'Nova pauta do Radar Diário carregada no Estúdio!');
    } catch (err) {
      showStudioToast(err.message || 'Erro ao gerar pauta.');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = '🔄 Analisar Tendências e Gerar Pauta Agora';
      }
    }
  }

  function initSocialStudio() {
    if (initialized || !$('social-canvas')) return;
    initialized = true;

    document.querySelectorAll('.preset-pill').forEach((btn) => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
    });

    $('soc-format')?.addEventListener('change', () => {
      const fmt = $('soc-format').value;
      const noteEl = $('soc-footer-note');
      if (noteEl) {
        if (fmt === 'whatsapp_status' && noteEl.value === 'Mais detalhes na legenda') {
          noteEl.value = '';
        } else if ((fmt === 'square' || fmt === 'portrait') && !noteEl.value) {
          noteEl.value = 'Mais detalhes na legenda';
        }
      }
      renderCanvas();
    });

    [
      'soc-layout', 'soc-theme', 'soc-bg-mode', 'soc-watermark', 'soc-footer-show-handle'
    ].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('change', () => renderCanvas());
    });

    [
      'soc-mockup-url', 'soc-badge', 'soc-title', 'soc-highlight', 'soc-subtitle', 'soc-handle',
      'soc-footer-site', 'soc-footer-contact', 'soc-footer-note'
    ].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('input', () => scheduleRender());
    });

    $('btn-soc-add-bullet')?.addEventListener('click', () => addBullet(''));
    $('soc-bg-file')?.addEventListener('change', handleImageUpload);
    $('btn-soc-clear-img')?.addEventListener('click', clearUploadedImage);

    $('btn-soc-mic')?.addEventListener('click', handleMicButtonClick);
    $('btn-mic-modal-allow')?.addEventListener('click', requestMicAndRecordDirect);
    $('btn-mic-modal-cancel')?.addEventListener('click', () => {
      closeMicModal();
      $('soc-voice-input')?.focus();
    });
    $('mic-permission-modal')?.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'mic-permission-modal') closeMicModal();
    });

    $('btn-soc-voice-apply')?.addEventListener('click', runVoiceAssistant);
    $('btn-soc-gen-image')?.addEventListener('click', generateAiImageWithFlux);
    $('btn-soc-download')?.addEventListener('click', downloadPng);
    $('btn-soc-copy-caption')?.addEventListener('click', copyCaption);
    $('btn-soc-save')?.addEventListener('click', saveCurrentDraft);
    $('btn-soc-generate')?.addEventListener('click', generateRadarNow);

    applyPreset('quem_somos');

    document.querySelectorAll('[data-tab="social"]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        renderCanvas();
        loadSavedPosts();
      });
    });
  }

  window.VibeTechSocialStudio = {
    init: initSocialStudio,
    refresh: loadSavedPosts,
    render: renderCanvas
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSocialStudio);
  } else {
    initSocialStudio();
  }
})();
