/* ==========================================================================
   VibeTech|CMD — Estúdio Social (PNG 1080p + Assistente por Voz IA + Radar)
   Layouts dedicados: Instagram Feed, Retrato 4:5, Stories e Status WhatsApp
   ========================================================================== */
(function () {
  'use strict';

  const PRESETS = {
    quem_somos: {
      label: '01 · Quem Somos',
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
      theme: 'vibetech',
      caption:
        'Prazer, nós somos a VibeTech|CMD! 🚀🌐\n\nNascemos com um propósito claro: tirar grandes ideias do papel e transformá-las em sites, aplicativos e sistemas web que realmente geram resultado.\n\nAqui você não fala com robôs ou intermediários — você tem atendimento direto com o desenvolvedor, design exclusivo e foco total em fazer sua marca crescer.\n\n👉 Quer conhecer nossos projetos ou pedir um orçamento?\n🔗 Acesse o link na bio ou visite vibetechcmd.com.br\n📲 Fale direto com o desenvolvedor no WhatsApp: (22) 99916-2793\n\n#VibeTechCMD #QuemSomos #CriacaoDeSites #WebDesign #Aplicativos #PresencaDigital #Macae'
    },
    o_que_fazemos: {
      label: '02 · O Que Fazemos',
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
      theme: 'vibetech',
      caption:
        'O que a VibeTech|CMD desenvolve para o seu negócio? 💻⚡\n\n✅ Sites Institucionais modernos e profissionais\n✅ Landing Pages pensadas para anúncios e captação de clientes\n✅ Aplicativos e Sistemas Web sob medida para automatizar processos\n✅ Design responsivo (perfeito no celular) e estrutura otimizada para o Google\n\nQual dessas soluções faz mais sentido para a sua empresa hoje?\n\n💬 Comente aqui, clique no link da bio ou acesse vibetechcmd.com.br!\n📲 WhatsApp direto com o desenvolvedor: (22) 99916-2793\n\n#VibeTechCMD #OQueFazemos #SitesProfissionais #LandingPage #SistemasWeb #DesenvolvimentoWeb'
    },
    por_que_escolher: {
      label: '03 · Por Que Nos Escolher',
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
      theme: 'emerald',
      caption:
        'Por que confiar o projeto da sua marca à VibeTech|CMD? ✨\n\n1️⃣ Visual único: nada de copiar modelos prontos — seu site tem a cara da sua empresa.\n2️⃣ Performance real: carregamento rápido e navegação impecável no celular.\n3️⃣ Transparência total: você acompanha cada etapa falando direto com o desenvolvedor.\n\nSua marca merece uma presença digital à altura do trabalho que você entrega.\n\n🔗 Clique no link da bio ou acesse vibetechcmd.com.br\n📲 Fale direto no WhatsApp: (22) 99916-2793\n\n#VibeTechCMD #PorQueNosEscolher #WebDesignBrasil #Qualidade #Empreendedorismo #Sites'
    },
    orcamento_cta: {
      label: '04 · Chamada Orçamento',
      badge: 'VAGAS ABERTAS · NOVOS PROJETOS',
      title: 'Pronto para profissionalizar',
      highlight: 'sua presença online?',
      subtitle:
        'Se o seu cliente procura você no Google ou no Instagram hoje, o que ele encontra? Vamos criar um site que gera confiança na hora.',
      bullets: [
        'Briefing rápido online em menos de 3 minutos',
        'Orçamento claro, sem letras miúdas e sem mensalidades abusivas',
        'Site pronto para receber clientes no seu WhatsApp'
      ],
      theme: 'emerald',
      caption:
        'Chegou a hora de tirar o site da sua empresa do papel! 🚀\n\nCom um site profissional da VibeTech|CMD, sua marca transmite credibilidade 24h por dia e transforma visitantes em mensagens no seu WhatsApp.\n\n🔗 Acesse o link na bio ou visite vibetechcmd.com.br\n📲 Peça seu orçamento direto no WhatsApp: (22) 99916-2793\n\n#VibeTechCMD #Orcamento #CriacaoDeSites #NegociosLocais #MarketingDigital #SiteProprio'
    },
    case_destaque: {
      label: '05 · Destaque de Projeto',
      badge: 'PORTFÓLIO OFICIAL · CASE REAL',
      title: 'Mais um projeto entregue',
      highlight: 'com padrão VibeTech.',
      subtitle:
        'Design sob medida, navegação intuitiva no celular e estrutura preparada para destacar a marca e converter novos clientes.',
      bullets: [
        'Layout exclusivo criado do zero para a identidade do cliente',
        'Carregamento leve e adaptado para qualquer tela',
        'Botões estratégicos conectados direto ao WhatsApp'
      ],
      theme: 'deepspace',
      caption:
        'Mais um projeto entregue com o padrão de qualidade VibeTech|CMD! 🔥💻\n\nCada detalhe foi pensado para unir estética moderna, velocidade no celular e foco em conversão.\n\nQuer ver seu negócio com esse nível de apresentação digital?\n\n🔗 Confira mais no link da bio ou em vibetechcmd.com.br\n📲 WhatsApp direto: (22) 99916-2793\n\n#VibeTechCMD #Portfolio #WebDesign #CaseDeSucesso #CriacaoDeSites #UXUI'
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

  function getEditorData() {
    const bullets = [$('soc-b1')?.value, $('soc-b2')?.value, $('soc-b3')?.value]
      .map((v) => String(v || '').trim())
      .filter(Boolean);
    return {
      format: $('soc-format')?.value || 'square',
      theme: $('soc-theme')?.value || 'vibetech',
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
    ctx.strokeStyle = 'rgba(120, 170, 235, 0.055)';
    ctx.lineWidth = 1;
    const step = 60;
    for (let x = step; x < W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = step; y < H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    const starCoords = [
      [0.12, 0.16, 2.4], [0.28, 0.09, 1.8], [0.74, 0.22, 2.2], [0.91, 0.34, 2.6],
      [0.16, 0.78, 2.0], [0.84, 0.72, 2.2], [0.46, 0.14, 1.6], [0.64, 0.88, 2.0],
      [0.07, 0.54, 1.9], [0.93, 0.58, 1.7]
    ];
    starCoords.forEach(([sx, sy, sr], idx) => {
      ctx.fillStyle = idx % 2 === 0 ? 'rgba(0, 217, 245, 0.45)' : 'rgba(220, 228, 237, 0.35)';
      ctx.beginPath();
      ctx.arc(W * sx, H * sy, sr, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // 4. Planeta decorativo translúcido
    if (logo) {
      ctx.save();
      ctx.globalAlpha = 0.14;
      const decoSize = isVertical ? 440 : 380;
      ctx.drawImage(logo, W - decoSize * 0.62, isVertical ? 110 : -50, decoSize, decoSize);
      ctx.restore();
    }

    const padX = 76;
    const contentW = W - padX * 2;
    let curY = isVertical ? 200 : isPortrait ? 86 : 64;

    // 5. Cabeçalho da Marca (Planeta + VibeTech | CMD + @handle)
    const logoSize = isVertical ? 74 : 64;
    if (logo) {
      ctx.drawImage(logo, padX, curY - 4, logoSize, logoSize);
    }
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
      const hw = ctx.measureText(data.handle).width;
      ctx.fillText(data.handle, W - padX - hw, brandBaseline - 2);
    }

    curY += logoSize + (isVertical ? 76 : isPortrait ? 56 : 38);

    // 6. Badge Pill
    if (data.badge) {
      ctx.font = '700 20px Inter, "Segoe UI", sans-serif';
      const bText = data.badge.toUpperCase();
      const bW = Math.min(contentW, ctx.measureText(bText).width + 62);
      const bH = 48;
      roundRectPath(ctx, padX, curY, bW, bH, 999);
      ctx.fillStyle = th.badgeBg;
      ctx.fill();
      ctx.strokeStyle = th.badgeBorder;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = th.accent1;
      ctx.beginPath();
      ctx.arc(padX + 24, curY + bH / 2, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = th.badgeText;
      ctx.fillText(bText, padX + 42, curY + 31);
      curY += bH + (isVertical ? 46 : isPortrait ? 38 : 28);
    }

    // 7. Título Principal + Destaque em Gradiente
    const titleSize = isVertical ? 66 : isPortrait ? 60 : 54;
    const titleLH = Math.round(titleSize * 1.15);
    ctx.font = `800 ${titleSize}px Montserrat, "Segoe UI", sans-serif`;
    ctx.fillStyle = '#F8FAFC';
    const titleLines = wrapLines(ctx, data.title, contentW, 3);
    titleLines.forEach((line) => {
      ctx.fillText(line, padX, curY + titleSize * 0.85);
      curY += titleLH;
    });

    if (data.highlight) {
      const hlLines = wrapLines(ctx, data.highlight, contentW, 2);
      const hlGrad = ctx.createLinearGradient(padX, curY, padX + contentW * 0.85, curY);
      hlGrad.addColorStop(0, th.accent1);
      hlGrad.addColorStop(1, th.accent2);
      ctx.fillStyle = hlGrad;
      hlLines.forEach((line) => {
        ctx.fillText(line, padX, curY + titleSize * 0.85);
        curY += titleLH;
      });
    }

    curY += isVertical ? 30 : 20;

    // 8. Subtítulo
    if (data.subtitle) {
      const subSize = isVertical ? 30 : isPortrait ? 28 : 25;
      const subLH = Math.round(subSize * 1.45);
      ctx.font = `400 ${subSize}px Inter, "Segoe UI", sans-serif`;
      ctx.fillStyle = '#B7C7DC';
      const subLines = wrapLines(ctx, data.subtitle, contentW, isVertical ? 5 : 4);
      subLines.forEach((line) => {
        ctx.fillText(line, padX, curY + subSize);
        curY += subLH;
      });
      curY += isVertical ? 48 : isPortrait ? 40 : 28;
    }

    // 9. Cards de Tópicos (Bullets)
    const bullets = data.bullets.slice(0, 3);
    if (bullets.length) {
      const bFontSize = isVertical ? 27 : isPortrait ? 25 : 23;
      const bLH = Math.round(bFontSize * 1.38);
      const cardGap = isVertical ? 24 : isPortrait ? 20 : 16;

      bullets.forEach((bText) => {
        ctx.font = `600 ${bFontSize}px Inter, "Segoe UI", sans-serif`;
        const bLines = wrapLines(ctx, bText, contentW - 102, 2);
        const cardH = Math.max(isVertical ? 98 : 82, bLines.length * bLH + 34);

        roundRectPath(ctx, padX, curY, contentW, cardH, 20);
        ctx.fillStyle = th.cardBg;
        ctx.fill();
        ctx.strokeStyle = th.cardBorder;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const cx = padX + 38;
        const cy = curY + cardH / 2;
        ctx.fillStyle = 'rgba(0, 214, 160, 0.16)';
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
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

    // 10. Rodapé limpo adaptado à rede social (SEM botão clicável falso!)
    const divGrad = ctx.createLinearGradient(padX, 0, W - padX, 0);
    divGrad.addColorStop(0, 'rgba(0, 217, 245, 0.45)');
    divGrad.addColorStop(0.5, 'rgba(0, 214, 160, 0.35)');
    divGrad.addColorStop(1, 'rgba(8, 123, 255, 0.08)');

    if (isStory) {
      // Instagram Stories: deixa área inferior segura para o Adesivo de Link nativo do Instagram
      const infoY = H - 300;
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

      // Indicação discreta da área do adesivo de link / direct
      ctx.font = '600 21px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = th.accent1;
      const stickerHint = 'Chame no Direct ou clique no link abaixo';
      ctx.fillText(stickerHint, (W - ctx.measureText(stickerHint).width) / 2, infoY + 114);
    } else if (isWaStatus) {
      // Status do WhatsApp: convida a responder o próprio Status
      const infoY = H - 285;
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
      // Instagram Feed (Quadrado 1:1 e Retrato 4:5): 100% editorial, SEM botão clicável fake
      const footerY = H - 120;
      ctx.fillStyle = divGrad;
      ctx.fillRect(padX, footerY - 22, contentW, 2);

      ctx.font = '700 25px Montserrat, "Segoe UI", sans-serif';
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText('vibetechcmd.com.br', padX, footerY + 22);

      ctx.font = '500 21px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#9BB2CE';
      ctx.fillText('WhatsApp (22) 99916-2793', padX, footerY + 56);

      // Lado direito: apenas referência limpa (link na bio / legenda), sem formato de botão
      ctx.font = '600 20px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = th.accent1;
      const rightTop = 'Mais detalhes na legenda';
      ctx.fillText(rightTop, W - padX - ctx.measureText(rightTop).width, footerY + 22);

      ctx.font = '500 19px Inter, "Segoe UI", sans-serif';
      ctx.fillStyle = '#8FA8C8';
      const rightSub = `Link na bio · ${data.handle || '@vibetechcmd'}`;
      ctx.fillText(rightSub, W - padX - ctx.measureText(rightSub).width, footerY + 54);
    }

    // Borda externa sutil
    ctx.strokeStyle = 'rgba(0, 217, 245, 0.18)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, W - 4, H - 4);
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    if ($('soc-badge')) $('soc-badge').value = p.badge;
    if ($('soc-title')) $('soc-title').value = p.title;
    if ($('soc-highlight')) $('soc-highlight').value = p.highlight;
    if ($('soc-subtitle')) $('soc-subtitle').value = p.subtitle;
    if ($('soc-b1')) $('soc-b1').value = p.bullets[0] || '';
    if ($('soc-b2')) $('soc-b2').value = p.bullets[1] || '';
    if ($('soc-b3')) $('soc-b3').value = p.bullets[2] || '';
    if ($('soc-theme')) $('soc-theme').value = p.theme || 'vibetech';
    if ($('soc-caption')) $('soc-caption').value = p.caption || '';

    document.querySelectorAll('.preset-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === key);
    });
    renderCanvas();
  }

  function applyDraftFields(draft, toastText) {
    if (!draft) return;
    const bullets = Array.isArray(draft.bullets) ? draft.bullets : [];
    if ($('soc-badge') && draft.badge !== undefined) $('soc-badge').value = draft.badge || '';
    if ($('soc-title') && draft.title !== undefined) $('soc-title').value = draft.title || '';
    if ($('soc-highlight') && draft.highlight !== undefined) $('soc-highlight').value = draft.highlight || '';
    if ($('soc-subtitle') && draft.subtitle !== undefined) $('soc-subtitle').value = draft.subtitle || '';
    if ($('soc-b1')) $('soc-b1').value = bullets[0] || '';
    if ($('soc-b2')) $('soc-b2').value = bullets[1] || '';
    if ($('soc-b3')) $('soc-b3').value = bullets[2] || '';
    if ($('soc-theme') && draft.theme && THEMES[draft.theme]) $('soc-theme').value = draft.theme;
    if ($('soc-format') && draft.format && FORMATS[draft.format]) $('soc-format').value = draft.format;
    if ($('soc-caption') && draft.caption !== undefined) $('soc-caption').value = draft.caption || '';

    document.querySelectorAll('.preset-pill').forEach((btn) => btn.classList.remove('active'));
    renderCanvas();
    if (toastText) showStudioToast(toastText);
  }

  /* ==================== ASSISTENTE POR ÁUDIO (WEB SPEECH + WORKERS AI) ==================== */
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
    setVoiceStatus('Interpretando sua ideia e adaptando a arte + legenda...');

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

  function toggleVoiceRecording() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceStatus(
        'Seu navegador não liberou gravação de voz nativa. Digite sua ideia no campo ao lado e clique em "Interpretar e Montar Arte".',
        true
      );
      return;
    }

    if (isRecording && recognition) {
      recognition.stop();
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
      setVoiceStatus('🎙️ Ouvindo... fale naturalmente o que quer divulgar (ex.: "Cria um post pro feed sobre sites para clínicas").');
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
      if (inputEl) {
        inputEl.value = `${finalTranscriptBuffer}${interim}`.trim();
      }
    };

    recognition.onerror = (event) => {
      updateMicUi(false);
      if (event.error === 'not-allowed') {
        setVoiceStatus('Permissão do microfone bloqueada. Libere o microfone no navegador ou digite sua ideia.', true);
      } else {
        setVoiceStatus('Não consegui captar o áudio. Tente falar novamente ou digite o comando.', true);
      }
    };

    recognition.onend = () => {
      const wasRecording = isRecording;
      updateMicUi(false);
      const text = ($('soc-voice-input')?.value || '').trim();
      if (wasRecording && text) {
        runVoiceAssistant();
      }
    };

    try {
      recognition.start();
    } catch {
      updateMicUi(false);
      setVoiceStatus('Erro ao iniciar o microfone. Tente novamente.', true);
    }
  }

  /* ==================== RADAR & BIBLIOTECA ==================== */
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
        '<p class="muted-empty">Nenhuma pauta automática salva ainda. Clique em <strong>"🔄 Gerar Nova Pauta Agora"</strong> acima ou aguarde o ciclo automático a cada 2 dias.</p>';
      return;
    }

    grid.innerHTML = savedPosts
      .map((p) => {
        const dt = p.created_at ? new Date(p.created_at).toLocaleDateString('pt-BR') : '';
        const isDone = p.status === 'publicado';
        return `
          <div class="radar-card">
            <div class="radar-card-top">
              <span class="badge-mini ${p.is_auto ? 'auto' : 'manual'}">${p.is_auto ? '🤖 Radar 2 dias' : '💾 Salvo'}</span>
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
        applyDraftFields(found, 'Pauta carregada no Estúdio! Agora basta baixar o PNG e copiar a legenda.');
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
    link.download = `vibetech-${data.format}-${slug || 'arte'}.png`;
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
      if (res.post) applyDraftFields(res.post, 'Nova pauta gerada pelo Radar Digital e carregada no Estúdio!');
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
      'soc-format', 'soc-theme', 'soc-badge', 'soc-title', 'soc-highlight',
      'soc-subtitle', 'soc-b1', 'soc-b2', 'soc-b3', 'soc-handle'
    ].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener('input', renderCanvas);
        el.addEventListener('change', renderCanvas);
      }
    });

    $('btn-soc-mic')?.addEventListener('click', toggleVoiceRecording);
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
