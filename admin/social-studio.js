/* ==========================================================================
   VibeTech|CMD — Estúdio Social (4 Layouts Dinâmicos + Voz IA + Radar Diário)
   - Permissão explícita de microfone via pop-up + getUserMedia
   - 4 estilos: Padrão (Tópicos), Comunicado (Mini Texto), Vitrine de Site (Print + Marca d'água), Grade 2×2 (Ferramentas)
   - 4 formatos: Instagram Feed 1:1, Feed Retrato 4:5, Stories 9:16 e Status WhatsApp 9:16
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
      badge: 'NOSSAS SOLUÇÕES · SOB MEDIDA',
      title: 'Tudo que sua marca precisa',
      highlight: 'para vender no digital.',
      subtitle:
        'Do primeiro site institucional até sistemas completos de gestão — desenvolvemos projetos leves, seguros e prontos para escalar.',
      bullets: [
        'Sites Institucionais & Landing Pages de alta conversão',
        'Aplicativos Web e Sistemas personalizados para sua rotina',
        'Otimização para Google (SEO), celular e integração WhatsApp'
      ],
      caption:
        'O que a VibeTech|CMD desenvolve para o seu negócio? 💻⚡\n\n✅ Sites Institucionais modernos e profissionais\n✅ Landing Pages pensadas para anúncios e captação de clientes\n✅ Aplicativos e Sistemas Web sob medida para automatizar processos\n✅ Design responsivo (perfeito no celular) e estrutura otimizada para o Google\n\n🔗 Clique no link da bio ou acesse vibetechcmd.com.br!\n📲 WhatsApp direto com o desenvolvedor: (22) 99916-2793\n\n#VibeTechCMD #OQueFazemos #SitesProfissionais #LandingPage #SistemasWeb #DesenvolvimentoWeb'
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
        '4 recursos que transformam um site comum em uma máquina de contatos! ⚙️🚀\n\n01. SEO estruturado para ser encontrado no Google\n02. Briefing rápido integrado direto ao WhatsApp\n03. Experiência mobile-first que abre em segundos\n04. Ferramentas sob medida para facilitar sua gestão\n\nQuer implementar isso no seu negócio?\n🔗 Acesse vibetechcmd.com.br ou clique no link da bio\n📲 WhatsApp direto: (22) 99916-2793\n\n#VibeTechCMD #FerramentasDigitais #WebDesign #SitesModernos #Tecnologia #Empreendedorismo'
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
        'Mais um projeto desenvolvido com o padrão visual e técnico da VibeTech|CMD! 💻✨\n\nLayout exclusivo, pensado nos mínimos detalhes para celular e computador, com foco em autoridade e conversão no WhatsApp.\n\nQuer um site ou sistema desse nível para a sua marca?\n🔗 Acesse vibetechcmd.com.br ou clique no link da bio\n📲 WhatsApp direto com o desenvolvedor: (22) 99916-2793\n\n#VibeTechCMD #Portfolio #VitrineDigital #CriacaoDeSites #WebDesignBrasil #UIUX'
    }
  };

  const FORMATS = {
    square: {
      w: 1080,
      h: 1080,
      label: 'Instagram Feed Quadrado (1080×1080)',
      hint: 'Sem botão clicável na arte · Site e WhatsApp limpos no rodapé · Detalhes e CTA na legenda'
    },
    portrait: {
      w: 1080,
      h: 1350,
      label: 'Instagram Feed Retrato 4:5 (1080×1350)',
      hint: 'Maior destaque no feed · Sem botão clicável · Link na bio e detalhes na legenda'
    },
    story: {
      w: 1080,
      h: 1920,
      label: 'Instagram Stories (1080×1920)',
      hint: 'Vertical 9:16 com área livre no rodapé para você colar o Adesivo de Link do Instagram'
    },
    whatsapp_status: {
      w: 1080,
      h: 1920,
      label: 'Status do WhatsApp (1080×1920)',
      hint: 'Vertical 9:16 otimizado para incentivar resposta direta no seu Status do WhatsApp'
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
  let savedPosts = [];
  let initialized = false;
  let recognition = null;
  let isRecording = false;
  let finalTranscriptBuffer = '';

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
      sy = 0; // alinha pelo topo do print do site!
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
    ctx.font = '800 34px Montserrat, "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(248, 250, 252, 0.16)';
    ctx.strokeStyle = 'rgba(5, 11, 24, 0.25)';
    ctx.lineWidth = 2;
    const stepX = 360;
    const stepY = 120;
    for (let py = -h; py <= h; py += stepY) {
      for (let px = -w; px <= w; px += stepX) {
        ctx.strokeText('VibeTech | CMD', px, py);
        ctx.fillText('VibeTech | CMD', px, py);
      }
    }
    ctx.restore();
  }

  function syncEditorVisibility() {
    const layout = $('soc-layout')?.value || 'padrao';
    const bulletsWrap = $('soc-bullets-wrap');
    const b4Wrap = $('soc-b4-wrap');
    if (bulletsWrap) {
      bulletsWrap.classList.toggle('is-hidden', layout === 'comunicado' || layout === 'vitrine_site');
    }
    if (b4Wrap) {
      b4Wrap.classList.toggle('is-hidden', layout !== 'ferramentas');
    }
  }

  function getEditorData() {
    const bullets = [$('soc-b1')?.value, $('soc-b2')?.value, $('soc-b3')?.value, $('soc-b4')?.value]
      .map((v) => String(v || '').trim())
      .filter(Boolean);
    return {
      format: $('soc-format')?.value || 'square',
      layout_style: $('soc-layout')?.value || 'padrao',
      theme: $('soc-theme')?.value || 'vibetech',
      bgMode: $('soc-bg-mode')?.value || 'mockup',
      watermark: $('soc-watermark') ? $('soc-watermark').checked : true,
      badge: $('soc-badge')?.value.trim() || 'VIBETECH|CMD',
      title: $('soc-title')?.value.trim() || 'Sites e aplicativos sob medida',
      highlight: $('soc-highlight')?.value.trim() || '',
      subtitle: $('soc-subtitle')?.value.trim() || '',
      bullets,
      handle: $('soc-handle')?.value.trim() || '@vibetechcmd',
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
    const W = fmt.w;
    const H = fmt.h;
    const isVertical = data.format === 'story' || data.format === 'whatsapp_status';
    const isStory = data.format === 'story';
    const isWaStatus = data.format === 'whatsapp_status';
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

    // 1B. Se usuário subiu imagem e escolheu "Como Fundo Estilizado"
    if (uploadedBgImg && data.bgMode === 'backdrop') {
      ctx.save();
      ctx.globalAlpha = 0.28;
      drawCoverImage(ctx, uploadedBgImg, 0, 0, W, H);
      ctx.restore();
      const overlay = ctx.createLinearGradient(0, 0, 0, H);
      overlay.addColorStop(0, 'rgba(5, 11, 24, 0.72)');
      overlay.addColorStop(0.55, 'rgba(8, 22, 44, 0.64)');
      overlay.addColorStop(1, 'rgba(4, 9, 20, 0.88)');
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, W, H);
      if (data.watermark) drawDiagonalWatermark(ctx, 0, 0, W, H);
    }

    // 2. Brilhos radiais suaves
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

    // 3. Grade tecnológica sutil + estrelas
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

    const padX = 76;
    const contentW = W - padX * 2;
    let curY = isVertical ? 195 : isPortrait ? 84 : 62;

    // 5. Cabeçalho da Marca
    const logoSize = isVertical ? 74 : 64;
    if (logo) ctx.drawImage(logo, padX, curY - 4, logoSize, logoSize);
    const brandX = padX + logoSize + 18;
    const brandBaseline = curY + logoSize * 0.64;

    ctx.font = '800 36px Montserrat, "Segoe UI", sans-serif';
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
    const barGrad = ctx.createLinearGradient(0, curY + 8, 0, curY + 48);
    barGrad.addColorStop(0, '#00D9F5');
    barGrad.addColorStop(1, '#00D6A0');
    ctx.fillStyle = barGrad;
    ctx.fillRect(barX, curY + 12, 3.5, 36);

    ctx.font = '500 30px Montserrat, "Segoe UI", sans-serif';
    ctx.fillStyle = '#AAB5C4';
    ctx.fillText('CMD', barX + 16, brandBaseline - 1);

    if (data.handle) {
      ctx.font = '600 22px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#8FA8C8';
      ctx.fillText(data.handle, W - padX - ctx.measureText(data.handle).width, brandBaseline - 2);
    }

    curY += logoSize + (isVertical ? 70 : isPortrait ? 50 : 34);

    // 6. Badge Pill
    if (data.badge) {
      ctx.font = '700 20px Inter, "Segoe UI", sans-serif';
      const bText = data.badge.toUpperCase();
      const bW = Math.min(contentW, ctx.measureText(bText).width + 62);
      const bH = 46;
      roundRectPath(ctx, padX, curY, bW, bH, 999);
      ctx.fillStyle = th.badgeBg;
      ctx.fill();
      ctx.strokeStyle = th.badgeBorder;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = th.accent1;
      ctx.beginPath(); ctx.arc(padX + 24, curY + bH / 2, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = th.badgeText;
      ctx.fillText(bText, padX + 42, curY + 30);
      curY += bH + (isVertical ? 42 : isPortrait ? 34 : 24);
    }

    // 7. Título Principal + Destaque em Gradiente
    const isShowcase = data.layout_style === 'vitrine_site';
    const titleSize = isShowcase
      ? isVertical ? 56 : 46
      : isVertical ? 66 : isPortrait ? 58 : 52;
    const titleLH = Math.round(titleSize * 1.15);
    ctx.font = `800 ${titleSize}px Montserrat, "Segoe UI", sans-serif`;
    ctx.fillStyle = '#F8FAFC';
    wrapLines(ctx, data.title, contentW, 2).forEach((line) => {
      ctx.fillText(line, padX, curY + titleSize * 0.85);
      curY += titleLH;
    });

    if (data.highlight) {
      const hlGrad = ctx.createLinearGradient(padX, curY, padX + contentW * 0.85, curY);
      hlGrad.addColorStop(0, th.accent1);
      hlGrad.addColorStop(1, th.accent2);
      ctx.fillStyle = hlGrad;
      wrapLines(ctx, data.highlight, contentW, 2).forEach((line) => {
        ctx.fillText(line, padX, curY + titleSize * 0.85);
        curY += titleLH;
      });
    }

    curY += isVertical ? 26 : 16;

    // 8. Área Central Dinâmica conforme o Estilo Visual escolhido!
    const footerReserve = isVertical ? 340 : 155;
    const availableH = Math.max(220, H - curY - footerReserve);

    if (data.layout_style === 'comunicado') {
      // ---------- ESTILO 2: COMUNICADO / MINI TEXTO / AVISO EDITORIAL ----------
      const boxH = Math.min(availableH, isVertical ? 640 : isPortrait ? 520 : 380);
      roundRectPath(ctx, padX, curY, contentW, boxH, 26);
      ctx.fillStyle = th.cardBg;
      ctx.fill();
      ctx.strokeStyle = th.cardBorder;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Barra lateral luminosa
      const sideGrad = ctx.createLinearGradient(0, curY + 26, 0, curY + boxH - 26);
      sideGrad.addColorStop(0, th.accent1);
      sideGrad.addColorStop(1, th.accent2);
      ctx.fillStyle = sideGrad;
      roundRectPath(ctx, padX + 26, curY + 28, 7, boxH - 56, 999);
      ctx.fill();

      const bodySize = isVertical ? 34 : isPortrait ? 31 : 29;
      const bodyLH = Math.round(bodySize * 1.48);
      ctx.font = `500 ${bodySize}px Inter, "Segoe UI", sans-serif`;
      ctx.fillStyle = '#E8F0FA';
      const lines = wrapLines(ctx, data.subtitle, contentW - 96, isVertical ? 10 : 7);
      let ty = curY + Math.max(58, (boxH - lines.length * bodyLH) / 2 + bodySize * 0.8);
      lines.forEach((l) => {
        ctx.fillText(l, padX + 58, ty);
        ty += bodyLH;
      });
    } else if (data.layout_style === 'vitrine_site') {
      // ---------- ESTILO 3: VITRINE DE SITE (PRINT + MOCKUP + MARCA D'ÁGUA) ----------
      if (data.subtitle) {
        const subSize = isVertical ? 27 : 22;
        const subLH = Math.round(subSize * 1.4);
        ctx.font = `400 ${subSize}px Inter, "Segoe UI", sans-serif`;
        ctx.fillStyle = '#B7C7DC';
        wrapLines(ctx, data.subtitle, contentW, 2).forEach((l) => {
          ctx.fillText(l, padX, curY + subSize);
          curY += subLH;
        });
        curY += 20;
      }

      const mockH = Math.max(260, H - curY - footerReserve - 10);
      const topBarH = 44;

      // Sombra + janela de navegador moderna
      ctx.save();
      roundRectPath(ctx, padX, curY, contentW, mockH, 22);
      ctx.fillStyle = '#071326';
      ctx.fill();
      ctx.strokeStyle = th.cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.clip();

      // Barra superior do navegador
      ctx.fillStyle = '#0d1e38';
      ctx.fillRect(padX, curY, contentW, topBarH);
      ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(padX + 26 + i * 22, curY + topBarH / 2, 6.5, 0, Math.PI * 2);
        ctx.fill();
      });
      // Barra de URL
      roundRectPath(ctx, padX + 106, curY + 9, contentW - 140, 26, 999);
      ctx.fillStyle = 'rgba(5, 11, 24, 0.72)';
      ctx.fill();
      ctx.font = '500 15px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#93a8c4';
      ctx.fillText('https://vibetechcmd.com.br', padX + 124, curY + 27);

      const vpY = curY + topBarH;
      const vpH = mockH - topBarH;

      if (uploadedBgImg && data.bgMode === 'mockup') {
        drawCoverImage(ctx, uploadedBgImg, padX, vpY, contentW, vpH);
      } else {
        // Placeholder estilizado VibeTech caso ainda não tenha subido print
        const phGrad = ctx.createLinearGradient(padX, vpY, padX + contentW, vpY + vpH);
        phGrad.addColorStop(0, '#071a34');
        phGrad.addColorStop(1, '#040b18');
        ctx.fillStyle = phGrad;
        ctx.fillRect(padX, vpY, contentW, vpH);

        ctx.font = '700 28px Montserrat, "Segoe UI", sans-serif';
        ctx.fillStyle = '#DCE4ED';
        const t1 = uploadedBgImg ? 'Imagem aplicada como fundo da arte' : 'Suba o print do seu site ao lado';
        ctx.fillText(t1, padX + (contentW - ctx.measureText(t1).width) / 2, vpY + vpH / 2 - 8);
        ctx.font = '400 20px Inter, "Segoe UI", sans-serif';
        ctx.fillStyle = '#8FA8C8';
        const t2 = 'O mockup enquadra automaticamente com marca d\'água protetora';
        ctx.fillText(t2, padX + (contentW - ctx.measureText(t2).width) / 2, vpY + vpH / 2 + 28);
      }

      if (data.watermark) {
        drawDiagonalWatermark(ctx, padX, vpY, contentW, vpH);
      }

      // Selo discreto no canto inferior direito do mockup
      roundRectPath(ctx, padX + contentW - 250, curY + mockH - 46, 232, 32, 999);
      ctx.fillStyle = 'rgba(5, 11, 24, 0.82)';
      ctx.fill();
      ctx.font = '700 14px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = th.accent1;
      ctx.fillText('🔒 PRÉVIA VIBETECH|CMD', padX + contentW - 228, curY + mockH - 25);
      ctx.restore();
    } else if (data.layout_style === 'ferramentas') {
      // ---------- ESTILO 4: GRADE 2×2 (FERRAMENTAS & IDEIAS) ----------
      if (data.subtitle) {
        const subSize = isVertical ? 28 : 24;
        const subLH = Math.round(subSize * 1.42);
        ctx.font = `400 ${subSize}px Inter, "Segoe UI", sans-serif`;
        ctx.fillStyle = '#B7C7DC';
        wrapLines(ctx, data.subtitle, contentW, 3).forEach((l) => {
          ctx.fillText(l, padX, curY + subSize);
          curY += subLH;
        });
        curY += isVertical ? 36 : 22;
      }

      const items = data.bullets.slice(0, 4);
      while (items.length < 4) items.push(`Recurso estratégico 0${items.length + 1}`);
      const gap = 20;
      const cellW = (contentW - gap) / 2;
      const cellH = isVertical ? 235 : isPortrait ? 205 : 165;

      items.forEach((txt, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = padX + col * (cellW + gap);
        const cy = curY + row * (cellH + gap);

        roundRectPath(ctx, cx, cy, cellW, cellH, 22);
        ctx.fillStyle = th.cardBg;
        ctx.fill();
        ctx.strokeStyle = th.cardBorder;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Tag numérica 01..04
        roundRectPath(ctx, cx + 22, cy + 20, 52, 32, 999);
        ctx.fillStyle = th.badgeBg;
        ctx.fill();
        ctx.font = '800 17px Montserrat, "Segoe UI", sans-serif';
        ctx.fillStyle = th.accent1;
        ctx.fillText(`0${idx + 1}`, cx + 36, cy + 42);

        const fSize = isVertical ? 25 : 22;
        const fLH = Math.round(fSize * 1.35);
        ctx.font = `600 ${fSize}px Inter, "Segoe UI", sans-serif`;
        ctx.fillStyle = '#EEF4FC';
        let ty = cy + 84;
        wrapLines(ctx, txt, cellW - 44, 3).forEach((l) => {
          ctx.fillText(l, cx + 22, ty);
          ty += fLH;
        });
      });
    } else {
      // ---------- ESTILO 1: PADRÃO (CARDS COM TÓPICOS) ----------
      if (data.subtitle) {
        const subSize = isVertical ? 30 : isPortrait ? 28 : 25;
        const subLH = Math.round(subSize * 1.44);
        ctx.font = `400 ${subSize}px Inter, "Segoe UI", sans-serif`;
        ctx.fillStyle = '#B7C7DC';
        wrapLines(ctx, data.subtitle, contentW, isVertical ? 5 : 4).forEach((line) => {
          ctx.fillText(line, padX, curY + subSize);
          curY += subLH;
        });
        curY += isVertical ? 44 : isPortrait ? 36 : 24;
      }

      const bullets = data.bullets.slice(0, 3);
      if (bullets.length) {
        const bFontSize = isVertical ? 27 : isPortrait ? 25 : 23;
        const bLH = Math.round(bFontSize * 1.38);
        const cardGap = isVertical ? 22 : isPortrait ? 18 : 15;

        bullets.forEach((bText) => {
          ctx.font = `600 ${bFontSize}px Inter, "Segoe UI", sans-serif`;
          const bLines = wrapLines(ctx, bText, contentW - 102, 2);
          const cardH = Math.max(isVertical ? 96 : 80, bLines.length * bLH + 34);

          roundRectPath(ctx, padX, curY, contentW, cardH, 20);
          ctx.fillStyle = th.cardBg;
          ctx.fill();
          ctx.strokeStyle = th.cardBorder;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          const cx = padX + 38;
          const cy = curY + cardH / 2;
          ctx.fillStyle = 'rgba(0, 214, 160, 0.16)';
          ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = th.accent2;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx - 7, cy + 1);
          ctx.lineTo(cx - 2, cy + 6);
          ctx.lineTo(cx + 8, cy - 6);
          ctx.stroke();

          ctx.fillStyle = '#EEF4FC';
          const textBlockH = bLines.length * bLH;
          let ty = curY + (cardH - textBlockH) / 2 + bFontSize * 0.85;
          bLines.forEach((l) => {
            ctx.fillText(l, padX + 74, ty);
            ty += bLH;
          });
          curY += cardH + cardGap;
        });
      }
    }

    // 9. Rodapé limpo adaptado à rede social (SEM botão clicável fake)
    const divGrad = ctx.createLinearGradient(padX, 0, W - padX, 0);
    divGrad.addColorStop(0, 'rgba(0, 217, 245, 0.45)');
    divGrad.addColorStop(0.5, 'rgba(0, 214, 160, 0.35)');
    divGrad.addColorStop(1, 'rgba(8, 123, 255, 0.08)');

    if (isStory) {
      const infoY = H - 295;
      ctx.fillStyle = divGrad;
      ctx.fillRect(padX, infoY - 30, contentW, 2);

      ctx.font = '700 28px Montserrat, "Segoe UI", sans-serif';
      ctx.fillStyle = '#F8FAFC';
      const siteTxt = 'vibetechcmd.com.br';
      ctx.fillText(siteTxt, (W - ctx.measureText(siteTxt).width) / 2, infoY + 14);

      ctx.font = '500 23px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#9BB2CE';
      const waTxt = 'WhatsApp (22) 99916-2793  ·  Atendimento direto';
      ctx.fillText(waTxt, (W - ctx.measureText(waTxt).width) / 2, infoY + 56);

      ctx.font = '600 21px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = th.accent1;
      const stickerHint = 'Chame no Direct ou clique no link abaixo';
      ctx.fillText(stickerHint, (W - ctx.measureText(stickerHint).width) / 2, infoY + 112);
    } else if (isWaStatus) {
      const infoY = H - 280;
      ctx.fillStyle = divGrad;
      ctx.fillRect(padX, infoY - 30, contentW, 2);

      ctx.font = '700 28px Montserrat, "Segoe UI", sans-serif';
      ctx.fillStyle = th.accent2;
      const replyTxt = 'Responda este Status para pedir seu orçamento';
      ctx.fillText(replyTxt, (W - ctx.measureText(replyTxt).width) / 2, infoY + 16);

      ctx.font = '600 24px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#F8FAFC';
      const contactTxt = 'vibetechcmd.com.br  ·  (22) 99916-2793';
      ctx.fillText(contactTxt, (W - ctx.measureText(contactTxt).width) / 2, infoY + 66);
    } else {
      const footerY = H - 118;
      ctx.fillStyle = divGrad;
      ctx.fillRect(padX, footerY - 22, contentW, 2);

      ctx.font = '700 25px Montserrat, "Segoe UI", sans-serif';
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText('vibetechcmd.com.br', padX, footerY + 22);

      ctx.font = '500 21px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#9BB2CE';
      ctx.fillText('WhatsApp (22) 99916-2793', padX, footerY + 56);

      ctx.font = '600 20px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = th.accent1;
      const rightTop = 'Mais detalhes na legenda';
      ctx.fillText(rightTop, W - padX - ctx.measureText(rightTop).width, footerY + 22);

      ctx.font = '500 19px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#8FA8C8';
      const rightSub = `Link na bio · ${data.handle || '@vibetechcmd'}`;
      ctx.fillText(rightSub, W - padX - ctx.measureText(rightSub).width, footerY + 54);
    }

    ctx.strokeStyle = 'rgba(0, 217, 245, 0.18)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, W - 4, H - 4);
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    if ($('soc-layout')) $('soc-layout').value = p.layout || 'padrao';
    if ($('soc-theme')) $('soc-theme').value = p.theme || 'vibetech';
    if ($('soc-badge')) $('soc-badge').value = p.badge;
    if ($('soc-title')) $('soc-title').value = p.title;
    if ($('soc-highlight')) $('soc-highlight').value = p.highlight;
    if ($('soc-subtitle')) $('soc-subtitle').value = p.subtitle;
    if ($('soc-b1')) $('soc-b1').value = p.bullets[0] || '';
    if ($('soc-b2')) $('soc-b2').value = p.bullets[1] || '';
    if ($('soc-b3')) $('soc-b3').value = p.bullets[2] || '';
    if ($('soc-b4')) $('soc-b4').value = p.bullets[3] || '';
    if ($('soc-caption')) $('soc-caption').value = p.caption || '';

    document.querySelectorAll('.preset-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === key);
    });
    syncEditorVisibility();
    renderCanvas();
  }

  function applyDraftFields(draft, toastText) {
    if (!draft) return;
    const bullets = Array.isArray(draft.bullets) ? draft.bullets : [];
    if ($('soc-layout') && draft.layout_style) $('soc-layout').value = draft.layout_style;
    if ($('soc-badge') && draft.badge !== undefined) $('soc-badge').value = draft.badge || '';
    if ($('soc-title') && draft.title !== undefined) $('soc-title').value = draft.title || '';
    if ($('soc-highlight') && draft.highlight !== undefined) $('soc-highlight').value = draft.highlight || '';
    if ($('soc-subtitle') && draft.subtitle !== undefined) $('soc-subtitle').value = draft.subtitle || '';
    if ($('soc-b1')) $('soc-b1').value = bullets[0] || '';
    if ($('soc-b2')) $('soc-b2').value = bullets[1] || '';
    if ($('soc-b3')) $('soc-b3').value = bullets[2] || '';
    if ($('soc-b4')) $('soc-b4').value = bullets[3] || '';
    if ($('soc-theme') && draft.theme && THEMES[draft.theme]) $('soc-theme').value = draft.theme;
    if ($('soc-format') && draft.format && FORMATS[draft.format]) $('soc-format').value = draft.format;
    if ($('soc-caption') && draft.caption !== undefined) $('soc-caption').value = draft.caption || '';

    document.querySelectorAll('.preset-pill').forEach((btn) => btn.classList.remove('active'));
    syncEditorVisibility();
    renderCanvas();
    if (toastText) showStudioToast(toastText);
  }

  /* ==================== PERMISSÃO DINÂMICA DE MICROFONE + VOZ IA ==================== */
  function setVoiceStatus(text, isError = false) {
    const el = $('soc-voice-status');
    if (!el) return;
    el.textContent = text;
    el.style.color = isError ? '#fca5a5' : '#8ef7d8';
  }

  function updateMicUi(recording) {
    isRecording = recording;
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
      if (title) title.textContent = 'Microfone bloqueado neste navegador';
      if (desc) {
        desc.textContent =
          'O navegador bloqueou o microfone anteriormente. Toque no ícone de cadeado ou configurações na barra de endereço lá em cima, mude Microfone para "Permitir" e clique no botão abaixo.';
      }
      if (allowBtn) allowBtn.textContent = '🔄 Verificar e Ativar Microfone';
    } else {
      if (title) title.textContent = 'Autorizar acesso ao Microfone';
      if (desc) {
        desc.textContent =
          'Ao clicar em "Autorizar Microfone Agora", o aparelho exibirá a confirmação oficial de permissão para você falar sua ideia e a IA montar a publicação automaticamente.';
      }
      if (allowBtn) allowBtn.textContent = '🎙️ Autorizar Microfone Agora';
    }
    modal.classList.remove('is-hidden');
  }

  function closeMicModal() {
    $('mic-permission-modal')?.classList.add('is-hidden');
  }

  async function requestMicHardwarePermission() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return { ok: true }; // fallback direto para SpeechRecognition
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      return { ok: true };
    } catch (err) {
      return { ok: false, name: err && err.name ? err.name : 'NotAllowedError' };
    }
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
      applyBtn.textContent = 'Interpretando com IA...';
    }
    setVoiceStatus('Interpretando sua ideia e adaptando estilo, arte e legenda...');

    try {
      const res = await apiCall('/api/social-posts/voice-assist', {
        method: 'POST',
        body: JSON.stringify({
          transcript,
          current: getEditorData()
        })
      });
      if (res.draft) {
        applyDraftFields(res.draft, res.draft.assistant_note || 'Arte e legenda adaptadas com sucesso!');
        setVoiceStatus(`✓ ${res.draft.assistant_note || 'Publicação pronta! Confira a prévia e baixe o PNG.'}`);
      }
    } catch (err) {
      setVoiceStatus(err.message || 'Erro ao interpretar comando.', true);
      showStudioToast(err.message || 'Erro ao interpretar comando.');
    } finally {
      if (applyBtn) {
        applyBtn.disabled = false;
        applyBtn.textContent = '✨ Interpretar e Montar Arte';
      }
    }
  }

  function startSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceStatus(
        'Este navegador não suporta ditado por voz nativo. Digite sua ideia no campo acima e clique em "Interpretar e Montar Arte".',
        true
      );
      return;
    }

    finalTranscriptBuffer = '';
    const inputEl = $('soc-voice-input');
    if (inputEl) inputEl.value = '';

    recognition = new SpeechRec();
    recognition.lang = 'pt-BR';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      updateMicUi(true);
      setVoiceStatus('🎙️ Ouvindo... fale normalmente o que quer publicar e clique em "Parar" quando terminar.');
    };

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscriptBuffer += `${piece} `;
        } else {
          interim += piece;
        }
      }
      if (inputEl) inputEl.value = `${finalTranscriptBuffer}${interim}`.trim();
    };

    recognition.onerror = (event) => {
      updateMicUi(false);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        openMicModal('denied');
      } else {
        setVoiceStatus('Não consegui captar o áudio. Tente novamente ou digite seu pedido.', true);
      }
    };

    recognition.onend = () => {
      const wasRecording = isRecording;
      updateMicUi(false);
      const text = ($('soc-voice-input')?.value || '').trim();
      if (wasRecording && text) runVoiceAssistant();
    };

    try {
      recognition.start();
    } catch {
      updateMicUi(false);
      setVoiceStatus('Erro ao iniciar o microfone. Tente novamente.', true);
    }
  }

  async function handleMicButtonClick() {
    if (isRecording && recognition) {
      recognition.stop();
      return;
    }

    // Verifica estado atual da permissão de microfone antes de gravar
    let permState = 'prompt';
    if (navigator.permissions && navigator.permissions.query) {
      try {
        const status = await navigator.permissions.query({ name: 'microphone' });
        permState = status.state; // 'granted' | 'prompt' | 'denied'
      } catch {
        permState = 'prompt';
      }
    }

    if (permState === 'granted') {
      startSpeechRecognition();
    } else {
      openMicModal(permState);
    }
  }

  async function handleMicModalAllow() {
    const allowBtn = $('btn-mic-modal-allow');
    if (allowBtn) {
      allowBtn.disabled = true;
      allowBtn.textContent = 'Solicitando permissão ao aparelho...';
    }
    const perm = await requestMicHardwarePermission();
    if (allowBtn) allowBtn.disabled = false;

    if (perm.ok) {
      closeMicModal();
      showStudioToast('Microfone autorizado! Pode falar sua ideia.');
      startSpeechRecognition();
    } else {
      openMicModal('denied');
      setVoiceStatus('Permissão de microfone negada. Libere no ícone de cadeado da barra de endereço.', true);
    }
  }

  /* ==================== UPLOAD DE PRINT / FUNDO ==================== */
  function handleImageUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        uploadedBgImg = img;
        $('btn-soc-clear-img')?.classList.remove('is-hidden');
        // Se estava em padrão e o usuário escolheu mockup, já muda para Vitrine de Site automaticamente
        if ($('soc-bg-mode')?.value === 'mockup' && $('soc-layout')?.value !== 'vitrine_site') {
          $('soc-layout').value = 'vitrine_site';
          syncEditorVisibility();
        }
        renderCanvas();
        showStudioToast('Imagem carregada na arte com marca d\'água VibeTech!');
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
    } catch {
      // Silencioso antes do login
    }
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
          title: data.title,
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

    [
      'soc-format', 'soc-layout', 'soc-theme', 'soc-bg-mode', 'soc-watermark',
      'soc-badge', 'soc-title', 'soc-highlight', 'soc-subtitle',
      'soc-b1', 'soc-b2', 'soc-b3', 'soc-b4', 'soc-handle'
    ].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener('input', () => {
          syncEditorVisibility();
          renderCanvas();
        });
        el.addEventListener('change', () => {
          syncEditorVisibility();
          renderCanvas();
        });
      }
    });

    $('soc-bg-file')?.addEventListener('change', handleImageUpload);
    $('btn-soc-clear-img')?.addEventListener('click', clearUploadedImage);

    $('btn-soc-mic')?.addEventListener('click', handleMicButtonClick);
    $('btn-mic-modal-allow')?.addEventListener('click', handleMicModalAllow);
    $('btn-mic-modal-cancel')?.addEventListener('click', () => {
      closeMicModal();
      $('soc-voice-input')?.focus();
    });
    $('mic-permission-modal')?.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'mic-permission-modal') closeMicModal();
    });

    $('btn-soc-voice-apply')?.addEventListener('click', runVoiceAssistant);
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
