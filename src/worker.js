/**
 * VibeTech|CMD — Cloudflare Worker (Static Assets + Ecossistema Interno + D1)
 * - Serve o site público + /briefing via env.ASSETS
 * - Aceita envio público em POST /api/public/briefing (grava Briefing + Lead CRM + Kanban)
 * - Protege /api/* (demais rotas) exclusivamente para cleisson.md@gmail.com
 * - Persiste Clientes, Briefings, Propostas/Contratos, Kanban, Manutenção e Configurações no D1
 */

import { EmailMessage } from 'cloudflare:email';

const MASTER_EMAIL = 'cleisson.md@gmail.com';
const NOTIFY_FROM = 'notificacoes@vibetechcmd.com.br';
const SESSION_COOKIE = 'vt_master_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 dias

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(String(str || ''));
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function foldBase64(b64) {
  return b64.replace(/.{1,76}/g, '$&\r\n').trimEnd();
}

function escapeHtmlEmail(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function sendOwnerNotificationEmail(env, { subject, textBody, htmlBody, replyTo }) {
  if (!env.NOTIFY_EMAIL) return { sent: false, reason: 'binding_unavailable' };
  try {
    const boundary = `vt_${crypto.randomUUID().replace(/-/g, '')}`;
    const cleanReplyTo =
      replyTo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(replyTo).trim()) ? String(replyTo).trim() : '';

    const headers = [
      `From: VibeTech|CMD <${NOTIFY_FROM}>`,
      `To: <${MASTER_EMAIL}>`,
      ...(cleanReplyTo ? [`Reply-To: <${cleanReplyTo}>`] : []),
      `Subject: =?UTF-8?B?${toBase64Utf8(subject)}?=`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@vibetechcmd.com.br>`,
      'MIME-Version: 1.0',
      `Content-Type: multipart/alternative; boundary="${boundary}"`
    ];

    const raw = [
      ...headers,
      '',
      `--${boundary}`,
      'Content-Type: text/plain; charset="UTF-8"',
      'Content-Transfer-Encoding: base64',
      '',
      foldBase64(toBase64Utf8(textBody)),
      '',
      `--${boundary}`,
      'Content-Type: text/html; charset="UTF-8"',
      'Content-Transfer-Encoding: base64',
      '',
      foldBase64(toBase64Utf8(htmlBody)),
      '',
      `--${boundary}--`,
      ''
    ].join('\r\n');

    const msg = new EmailMessage(NOTIFY_FROM, MASTER_EMAIL, raw);
    await env.NOTIFY_EMAIL.send(msg);
    return { sent: true };
  } catch (err) {
    return { sent: false, reason: String(err && err.message ? err.message : err) };
  }
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      ...extraHeaders
    }
  });
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function fromHex(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

async function hashPassword(password, saltHex) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: fromHex(saltHex), iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  return toHex(bits);
}

async function signValue(value, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign'
  ]);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(value));
  return toHex(sig);
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

async function getSetting(db, key) {
  const row = await db.prepare('SELECT value FROM settings WHERE key = ?').bind(key).first();
  return row ? row.value : null;
}

async function setSetting(db, key, value) {
  const now = new Date().toISOString();
  await db
    .prepare(
      'INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at'
    )
    .bind(key, value, now)
    .run();
}

async function getOrCreateSessionSecret(db) {
  let secret = await getSetting(db, 'session_secret');
  if (!secret) {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    secret = toHex(bytes);
    await setSetting(db, 'session_secret', secret);
  }
  return secret;
}

async function createSessionCookie(db, email, isHttps) {
  const secret = await getOrCreateSessionSecret(db);
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `${email.toLowerCase()}|${exp}`;
  const sig = await signValue(payload, secret);
  const token = `${payload}|${sig}`;
  const secureFlag = isHttps ? 'Secure; ' : '';
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; ${secureFlag}SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}`;
}

async function authenticateRequest(request, env) {
  const cfEmail = request.headers.get('Cf-Access-Authenticated-User-Email');
  if (cfEmail) {
    if (cfEmail.trim().toLowerCase() === MASTER_EMAIL) {
      return { ok: true, email: MASTER_EMAIL, authMode: 'cloudflare-access' };
    }
    return { ok: false, forbidden: true, email: cfEmail };
  }

  const cookies = parseCookies(request.headers.get('Cookie'));
  const token = cookies[SESSION_COOKIE];
  if (!token || !env.DB) return { ok: false };

  const parts = token.split('|');
  if (parts.length !== 3) return { ok: false };
  const [email, expStr, sig] = parts;
  const exp = Number(expStr);
  if (email !== MASTER_EMAIL || !Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return { ok: false };
  }

  const secret = await getSetting(env.DB, 'session_secret');
  if (!secret) return { ok: false };

  const expectedSig = await signValue(`${email}|${expStr}`, secret);
  if (!timingSafeEqual(sig, expectedSig)) return { ok: false };

  return { ok: true, email: MASTER_EMAIL, authMode: 'master-session' };
}

async function generateProposalCode(db) {
  const row = await db.prepare('SELECT COUNT(*) as total FROM proposals').first();
  const nextNum = Number(row?.total || 0) + 1;
  return `ORC-${String(nextNum).padStart(3, '0')}`;
}

async function generateContractNumber(db) {
  const row = await db
    .prepare("SELECT COUNT(*) as total FROM proposals WHERE contract_number IS NOT NULL AND contract_number != ''")
    .first();
  const nextNum = Number(row?.total || 0) + 1;
  return `CTR-${String(nextNum).padStart(3, '0')}`;
}

function getQuotaForPlan(plan) {
  if (plan === 'basico') return 2;
  if (plan === 'medio') return 4;
  if (plan === 'avancado') return 10;
  return 0;
}

async function handleApi(request, env, url) {
  const path = url.pathname;
  const method = request.method.toUpperCase();
  const isHttps = url.protocol === 'https:';

  if (!env.DB) return jsonResponse({ error: 'Banco de dados D1 não configurado.' }, 500);

  /* ==================== ROTA PÚBLICA: BRIEFING INTERATIVO ==================== */
  if (path === '/api/public/briefing' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const clientName = String(body.client_name || '').trim();
    const clientCompany = String(body.client_company || '').trim();
    const clientWhatsapp = String(body.client_whatsapp || '').trim();
    const clientEmail = String(body.client_email || '').trim();
    const track = String(body.track || 'ideia').trim();
    const answers = body.answers && typeof body.answers === 'object' ? body.answers : {};
    const brainstormSummary = String(body.brainstorm_summary || '').trim();

    if (!clientName || !clientWhatsapp) {
      return jsonResponse({ error: 'Informe seu nome e WhatsApp para enviar o briefing.' }, 400);
    }

    const now = new Date().toISOString();
    const clientId = crypto.randomUUID();
    const briefingId = crypto.randomUUID();
    const projectId = crypto.randomUUID();
    const folderSlug = (clientCompany || clientName)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 32);

    // 1. Cria lead no CRM (clients)
    await env.DB.prepare(
      `INSERT INTO clients (
        id, name, company, document, whatsapp, email, address, domain, hosting,
        folder_ref, maintenance_plan, monthly_quota, bonus_credits, notes, created_at, updated_at
      ) VALUES (?, ?, ?, '', ?, ?, '', ?, '', ?, 'nenhum', 0, 0, ?, ?, ?)`
    )
      .bind(
        clientId,
        clientName,
        clientCompany,
        clientWhatsapp,
        clientEmail,
        String(answers.current_url || answers.domain_info || '').trim(),
        folderSlug ? `clientes/${folderSlug} (01-Briefing, 02-Contrato-Comprovantes, 03-Materiais-Cliente, 04-Entrega-Backup)` : '',
        `Lead captado via Briefing Interativo (Trilha: ${track}).`,
        now,
        now
      )
      .run();

    // 2. Salva o Briefing estruturado
    await env.DB.prepare(
      `INSERT INTO briefings (
        id, client_id, track, client_name, client_company, client_whatsapp, client_email,
        answers_json, brainstorm_summary, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'novo', ?)`
    )
      .bind(
        briefingId,
        clientId,
        track,
        clientName,
        clientCompany,
        clientWhatsapp,
        clientEmail,
        JSON.stringify(answers),
        brainstormSummary,
        now
      )
      .run();

    // 3. Cria cartão automático no Kanban (Lead / Briefing)
    const trackLabel =
      track === 'redesign' ? 'Redesign' : track === 'base' ? 'Projeto com Base' : 'Novo Projeto';
    await env.DB.prepare(
      `INSERT INTO projects (
        id, client_id, proposal_id, title, client_name, stage, value, published_at, followup_15_done, notes, created_at, updated_at
      ) VALUES (?, ?, NULL, ?, ?, 'lead_briefing', 0, NULL, 0, ?, ?, ?)`
    )
      .bind(
        projectId,
        clientId,
        `${trackLabel} — ${clientCompany || clientName}`,
        clientName,
        brainstormSummary.slice(0, 400),
        now,
        now
      )
      .run();

    // 4. Notifica o proprietário por e-mail via Cloudflare Email Routing
    const dateBr = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    const subject = `[VibeTech|CMD] Novo Briefing Recebido — ${clientCompany || clientName} (${trackLabel})`;
    const textBody = [
      'Novo Briefing Interativo recebido no site VibeTech|CMD!',
      '',
      `Data/Hora: ${dateBr}`,
      `Trilha: ${trackLabel}`,
      `Cliente: ${clientName}`,
      `Empresa / Projeto: ${clientCompany || 'Não informado'}`,
      `WhatsApp: ${clientWhatsapp}`,
      `E-mail: ${clientEmail || 'Não informado'}`,
      '',
      '--- RESUMO DO BRIEFING ---',
      brainstormSummary || 'Sem resumo adicional.',
      '',
      'Acesse o painel Master para gerar o orçamento ou acompanhar no Kanban:',
      'https://vibetechcmd.com.br/admin/'
    ].join('\n');

    const htmlBody = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#f8fafc;padding:24px;border-radius:12px;color:#0f172a;">
        <div style="background:#050b18;color:#f8fafc;padding:18px 22px;border-radius:10px;margin-bottom:18px;">
          <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#00d9f5;font-weight:700;">VibeTech|CMD · Notificação Automática</div>
          <h2 style="margin:6px 0 0;font-size:20px;">Novo Briefing Recebido</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;margin-bottom:16px;">
          <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;width:160px;">Data/Hora</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(dateBr)}</td></tr>
          <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;">Trilha</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(trackLabel)}</td></tr>
          <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;">Cliente</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(clientName)}</td></tr>
          <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;">Empresa / Projeto</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(clientCompany || 'Não informado')}</td></tr>
          <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;">WhatsApp</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(clientWhatsapp)}</td></tr>
          <tr><td style="padding:10px 14px;font-weight:700;">E-mail</td><td style="padding:10px 14px;">${escapeHtmlEmail(clientEmail || 'Não informado')}</td></tr>
        </table>
        <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin-bottom:18px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#075bce;margin-bottom:8px;">Resumo do Briefing</div>
          <pre style="white-space:pre-wrap;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.55;margin:0;color:#1e293b;">${escapeHtmlEmail(brainstormSummary || 'Sem resumo adicional.')}</pre>
        </div>
        <a href="https://vibetechcmd.com.br/admin/" style="display:inline-block;background:#087bff;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:8px;">Abrir no Painel Master ↗</a>
      </div>
    `;

    const mailRes = await sendOwnerNotificationEmail(env, {
      subject,
      textBody,
      htmlBody,
      replyTo: clientEmail
    });

    return jsonResponse({ ok: true, briefing_id: briefingId, client_id: clientId, email_notified: mailRes.sent }, 201);
  }

  /* ==================== ROTA PÚBLICA: NOTIFICAÇÃO DE ORÇAMENTO VIA WHATSAPP ==================== */
  if (path === '/api/public/whatsapp-lead' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const source = String(body.source || 'resumo_rapido_whatsapp').slice(0, 60);
    const type = String(body.type || 'Projeto sob medida').trim().slice(0, 120);
    const name = String(body.name || '').trim().slice(0, 120);
    const company = String(body.company || '').trim().slice(0, 120);
    const goal = String(body.goal || '').trim().slice(0, 1500);
    const page = String(body.page || 'https://vibetechcmd.com.br/').trim().slice(0, 300);
    const dateBr = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });

    const isForm = source === 'resumo_rapido_whatsapp';
    const headline = isForm
      ? 'Nova Solicitação de Orçamento via WhatsApp'
      : 'Novo Clique Direto para Orçamento no WhatsApp';
    const subject = isForm
      ? `[VibeTech|CMD] Solicitação via WhatsApp — ${name || company || type}`
      : `[VibeTech|CMD] Interessado clicou no WhatsApp (${type})`;

    const textBody = [
      `${headline} no site VibeTech|CMD!`,
      '',
      `Data/Hora: ${dateBr}`,
      `Origem: ${isForm ? 'Formulário "Monte um resumo rápido" (#contato)' : 'Botão direto do WhatsApp'}`,
      `Tipo / Botão: ${type}`,
      ...(name ? [`Nome: ${name}`] : []),
      ...(company ? [`Empresa / Projeto: ${company}`] : []),
      ...(goal ? ['', '--- IDEIA / OBJETIVO ---', goal] : []),
      '',
      `Página: ${page}`,
      'Painel Master: https://vibetechcmd.com.br/admin/'
    ].join('\n');

    const htmlBody = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#f8fafc;padding:24px;border-radius:12px;color:#0f172a;">
        <div style="background:#050b18;color:#f8fafc;padding:18px 22px;border-radius:10px;margin-bottom:18px;">
          <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#00d6a0;font-weight:700;">VibeTech|CMD · Alerta de Orçamento (WhatsApp)</div>
          <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtmlEmail(headline)}</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;margin-bottom:16px;">
          <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;width:160px;">Data/Hora</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(dateBr)}</td></tr>
          <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;">Tipo / Ação</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(type)}</td></tr>
          ${name ? `<tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;">Nome</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(name)}</td></tr>` : ''}
          ${company ? `<tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;">Empresa / Projeto</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">${escapeHtmlEmail(company)}</td></tr>` : ''}
          <tr><td style="padding:10px 14px;font-weight:700;">Página</td><td style="padding:10px 14px;">${escapeHtmlEmail(page)}</td></tr>
        </table>
        ${
          goal
            ? `<div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin-bottom:18px;">
                <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#075bce;margin-bottom:8px;">Ideia / Objetivo informado</div>
                <p style="white-space:pre-wrap;font-size:13px;line-height:1.55;margin:0;color:#1e293b;">${escapeHtmlEmail(goal)}</p>
              </div>`
            : ''
        }
        <a href="https://vibetechcmd.com.br/admin/" style="display:inline-block;background:#00a87e;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:8px;">Abrir Painel Master ↗</a>
      </div>
    `;

    const mailRes = await sendOwnerNotificationEmail(env, { subject, textBody, htmlBody });
    return jsonResponse({ ok: true, email_notified: mailRes.sent });
  }

  /* ==================== AUTENTICAÇÃO MASTER ==================== */
  if (path === '/api/auth/status' && method === 'GET') {
    const auth = await authenticateRequest(request, env);
    const hasPassword = Boolean(await getSetting(env.DB, 'master_password_hash'));
    return jsonResponse({
      authenticated: Boolean(auth.ok),
      email: auth.ok ? auth.email : null,
      authMode: auth.authMode || null,
      needsSetup: !hasPassword,
      masterEmailHint: MASTER_EMAIL
    });
  }

  if (path === '/api/auth/setup' && method === 'POST') {
    const existingHash = await getSetting(env.DB, 'master_password_hash');
    if (existingHash) return jsonResponse({ error: 'Acesso Master já configurado.' }, 409);

    const body = await request.json().catch(() => ({}));
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (email !== MASTER_EMAIL) return jsonResponse({ error: 'E-mail não autorizado para o Acesso Master.' }, 403);
    if (password.length < 6) return jsonResponse({ error: 'Defina uma senha com pelo menos 6 caracteres.' }, 400);

    const saltBytes = new Uint8Array(16);
    crypto.getRandomValues(saltBytes);
    const saltHex = toHex(saltBytes);
    const hashHex = await hashPassword(password, saltHex);

    await setSetting(env.DB, 'master_password_hash', `${saltHex}:${hashHex}`);
    const cookie = await createSessionCookie(env.DB, MASTER_EMAIL, isHttps);
    return jsonResponse({ ok: true, email: MASTER_EMAIL }, 200, { 'Set-Cookie': cookie });
  }

  if (path === '/api/auth/login' && method === 'POST') {
    const stored = await getSetting(env.DB, 'master_password_hash');
    if (!stored) return jsonResponse({ error: 'Configure sua senha de primeiro acesso.', needsSetup: true }, 400);

    const body = await request.json().catch(() => ({}));
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (email !== MASTER_EMAIL) return jsonResponse({ error: 'E-mail ou senha inválidos.' }, 401);

    const [saltHex, expectedHash] = stored.split(':');
    const actualHash = await hashPassword(password, saltHex);
    if (!timingSafeEqual(actualHash, expectedHash)) return jsonResponse({ error: 'E-mail ou senha inválidos.' }, 401);

    const cookie = await createSessionCookie(env.DB, MASTER_EMAIL, isHttps);
    return jsonResponse({ ok: true, email: MASTER_EMAIL }, 200, { 'Set-Cookie': cookie });
  }

  if (path === '/api/auth/logout' && method === 'POST') {
    const secureFlag = isHttps ? 'Secure; ' : '';
    return jsonResponse({ ok: true }, 200, {
      'Set-Cookie': `${SESSION_COOKIE}=; Path=/; HttpOnly; ${secureFlag}SameSite=Strict; Max-Age=0`
    });
  }

  /* ==================== ROTAS PROTEGIDAS MASTER ==================== */
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) {
    return jsonResponse(
      { error: auth.forbidden ? 'Acesso restrito ao proprietário autorizado.' : 'Autenticação Master necessária.' },
      auth.forbidden ? 403 : 401
    );
  }

  /* ---------- Perfil da VibeTech ---------- */
  if (path === '/api/profile' && method === 'GET') {
    const raw = await getSetting(env.DB, 'provider_profile');
    return jsonResponse({ profile: safeJsonParse(raw, {}) });
  }

  if (path === '/api/profile' && method === 'PUT') {
    const body = await request.json().catch(() => ({}));
    const profile = {
      companyName: String(body.companyName || 'VibeTech|CMD').trim(),
      ownerName: String(body.ownerName || 'Cleisson Martins Diogo').trim(),
      document: String(body.document || '').trim(),
      address: String(body.address || 'Macaé – RJ').trim(),
      city: String(body.city || 'Macaé').trim(),
      state: String(body.state || 'RJ').trim(),
      whatsapp: String(body.whatsapp || '(22) 99916-2793').trim(),
      email: String(body.email || MASTER_EMAIL).trim(),
      pixKey: String(body.pixKey || '').trim(),
      website: String(body.website || 'https://vibetechcmd.com.br').trim()
    };
    await setSetting(env.DB, 'provider_profile', JSON.stringify(profile));
    return jsonResponse({ ok: true, profile });
  }

  /* ---------- Propostas / Orçamentos / Contratos ---------- */
  if (path === '/api/proposals' && method === 'GET') {
    const { results } = await env.DB.prepare('SELECT * FROM proposals ORDER BY updated_at DESC LIMIT 300').all();
    const proposals = (results || []).map((row) => ({
      ...row,
      items: safeJsonParse(row.items_json, []),
      provider: safeJsonParse(row.provider_json, null),
      meta: safeJsonParse(row.meta_json, {})
    }));
    return jsonResponse({ proposals });
  }

  if (path === '/api/proposals' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const id = crypto.randomUUID();
    const code = body.code && body.code !== 'NOVO' && body.code !== 'RASCUNHO' ? String(body.code).trim() : await generateProposalCode(env.DB);
    const now = new Date().toISOString();
    const items = Array.isArray(body.items) ? body.items : [];
    const discount = Number(body.discount || 0);
    const totalValue = Number(body.total_value ?? Math.max(0, items.reduce((a, i) => a + Number(i.price || 0), 0) - discount));

    const status = String(body.status || 'rascunho');
    const contractNumber =
      body.contract_number || (status === 'aceito' || status === 'contrato_gerado' ? await generateContractNumber(env.DB) : null);

    await env.DB.prepare(
      `INSERT INTO proposals (
        id, code, contract_number, status, template_id,
        client_name, client_company, client_document, client_whatsapp, client_email,
        project_title, project_summary, items_json, discount, total_value,
        delivery_days, validity_days, payment_terms, notes, contract_clauses,
        provider_json, meta_json, validated_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id,
        code,
        contractNumber,
        status,
        String(body.template_id || 'personalizado'),
        String(body.client_name || 'Cliente sem nome').trim(),
        String(body.client_company || '').trim(),
        String(body.client_document || '').trim(),
        String(body.client_whatsapp || '').trim(),
        String(body.client_email || '').trim(),
        String(body.project_title || 'Projeto Digital VibeTech|CMD').trim(),
        String(body.project_summary || '').trim(),
        JSON.stringify(items),
        discount,
        totalValue,
        String(body.delivery_days || 'Até 15 dias').trim(),
        Number(body.validity_days || 7),
        String(body.payment_terms || '').trim(),
        String(body.notes || '').trim(),
        String(body.contract_clauses || '').trim(),
        JSON.stringify(body.provider || null),
        JSON.stringify(body.meta || {}),
        body.validated_at || null,
        now,
        now
      )
      .run();

    const created = await env.DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(id).first();
    return jsonResponse(
      {
        ok: true,
        proposal: {
          ...created,
          items: safeJsonParse(created.items_json, []),
          provider: safeJsonParse(created.provider_json, null),
          meta: safeJsonParse(created.meta_json, {})
        }
      },
      201
    );
  }

  const proposalMatch = path.match(/^\/api\/proposals\/([a-zA-Z0-9-]+)$/);
  if (proposalMatch) {
    const id = proposalMatch[1];
    if (method === 'PUT') {
      const existing = await env.DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Proposta não encontrada.' }, 404);

      const body = await request.json().catch(() => ({}));
      const now = new Date().toISOString();
      const items = Array.isArray(body.items) ? body.items : safeJsonParse(existing.items_json, []);
      const discount = body.discount !== undefined ? Number(body.discount) : Number(existing.discount || 0);
      const totalValue =
        body.total_value !== undefined
          ? Number(body.total_value)
          : Math.max(0, items.reduce((a, i) => a + Number(i.price || 0), 0) - discount);
      const status = String(body.status || existing.status);
      const shouldHaveContract = status === 'aceito' || status === 'contrato_gerado' || body.generate_contract;
      const contractNumber =
        existing.contract_number ||
        (shouldHaveContract ? await generateContractNumber(env.DB) : null);
      const validatedAt =
        body.validated_at !== undefined
          ? body.validated_at
          : shouldHaveContract
          ? existing.validated_at || now
          : existing.validated_at;

      await env.DB.prepare(
        `UPDATE proposals SET
          contract_number = ?, status = ?, template_id = ?,
          client_name = ?, client_company = ?, client_document = ?, client_whatsapp = ?, client_email = ?,
          project_title = ?, project_summary = ?, items_json = ?, discount = ?, total_value = ?,
          delivery_days = ?, validity_days = ?, payment_terms = ?, notes = ?, contract_clauses = ?,
          provider_json = ?, meta_json = ?, validated_at = ?, updated_at = ?
        WHERE id = ?`
      )
        .bind(
          contractNumber,
          status,
          String(body.template_id ?? existing.template_id),
          String(body.client_name ?? existing.client_name).trim(),
          String(body.client_company ?? existing.client_company).trim(),
          String(body.client_document ?? existing.client_document).trim(),
          String(body.client_whatsapp ?? existing.client_whatsapp).trim(),
          String(body.client_email ?? existing.client_email).trim(),
          String(body.project_title ?? existing.project_title).trim(),
          String(body.project_summary ?? existing.project_summary).trim(),
          JSON.stringify(items),
          discount,
          totalValue,
          String(body.delivery_days ?? existing.delivery_days).trim(),
          Number(body.validity_days ?? existing.validity_days ?? 7),
          String(body.payment_terms ?? existing.payment_terms).trim(),
          String(body.notes ?? existing.notes).trim(),
          String(body.contract_clauses ?? existing.contract_clauses).trim(),
          JSON.stringify(body.provider !== undefined ? body.provider : safeJsonParse(existing.provider_json, null)),
          JSON.stringify(body.meta !== undefined ? body.meta : safeJsonParse(existing.meta_json, {})),
          validatedAt,
          now,
          id
        )
        .run();

      const updated = await env.DB.prepare('SELECT * FROM proposals WHERE id = ?').bind(id).first();
      return jsonResponse({
        ok: true,
        proposal: {
          ...updated,
          items: safeJsonParse(updated.items_json, []),
          provider: safeJsonParse(updated.provider_json, null),
          meta: safeJsonParse(updated.meta_json, {})
        }
      });
    }

    if (method === 'DELETE') {
      await env.DB.prepare('DELETE FROM proposals WHERE id = ?').bind(id).run();
      return jsonResponse({ ok: true });
    }
  }

  /* ---------- CRM de Clientes ---------- */
  if (path === '/api/clients' && method === 'GET') {
    const { results } = await env.DB.prepare('SELECT * FROM clients ORDER BY updated_at DESC LIMIT 300').all();
    return jsonResponse({ clients: results || [] });
  }

  if (path === '/api/clients' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const plan = String(body.maintenance_plan || 'nenhum');
    const quota = body.monthly_quota !== undefined ? Number(body.monthly_quota) : getQuotaForPlan(plan);
    await env.DB.prepare(
      `INSERT INTO clients (
        id, name, company, document, whatsapp, email, address, domain, hosting,
        folder_ref, maintenance_plan, monthly_quota, bonus_credits, notes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id,
        String(body.name || 'Sem nome').trim(),
        String(body.company || '').trim(),
        String(body.document || '').trim(),
        String(body.whatsapp || '').trim(),
        String(body.email || '').trim(),
        String(body.address || '').trim(),
        String(body.domain || '').trim(),
        String(body.hosting || '').trim(),
        String(body.folder_ref || '').trim(),
        plan,
        quota,
        Number(body.bonus_credits || 0),
        String(body.notes || '').trim(),
        now,
        now
      )
      .run();
    const client = await env.DB.prepare('SELECT * FROM clients WHERE id = ?').bind(id).first();
    return jsonResponse({ ok: true, client }, 201);
  }

  const clientMatch = path.match(/^\/api\/clients\/([a-zA-Z0-9-]+)$/);
  if (clientMatch) {
    const id = clientMatch[1];
    if (method === 'PUT') {
      const existing = await env.DB.prepare('SELECT * FROM clients WHERE id = ?').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Cliente não encontrado.' }, 404);
      const body = await request.json().catch(() => ({}));
      const now = new Date().toISOString();
      const plan = String(body.maintenance_plan ?? existing.maintenance_plan);
      const quota =
        body.monthly_quota !== undefined
          ? Number(body.monthly_quota)
          : body.maintenance_plan !== undefined
          ? getQuotaForPlan(plan)
          : Number(existing.monthly_quota || 0);
      await env.DB.prepare(
        `UPDATE clients SET
          name = ?, company = ?, document = ?, whatsapp = ?, email = ?, address = ?,
          domain = ?, hosting = ?, folder_ref = ?, maintenance_plan = ?, monthly_quota = ?,
          bonus_credits = ?, notes = ?, updated_at = ?
        WHERE id = ?`
      )
        .bind(
          String(body.name ?? existing.name).trim(),
          String(body.company ?? existing.company).trim(),
          String(body.document ?? existing.document).trim(),
          String(body.whatsapp ?? existing.whatsapp).trim(),
          String(body.email ?? existing.email).trim(),
          String(body.address ?? existing.address).trim(),
          String(body.domain ?? existing.domain).trim(),
          String(body.hosting ?? existing.hosting).trim(),
          String(body.folder_ref ?? existing.folder_ref).trim(),
          plan,
          quota,
          Number(body.bonus_credits ?? existing.bonus_credits ?? 0),
          String(body.notes ?? existing.notes).trim(),
          now,
          id
        )
        .run();
      const client = await env.DB.prepare('SELECT * FROM clients WHERE id = ?').bind(id).first();
      return jsonResponse({ ok: true, client });
    }
    if (method === 'DELETE') {
      await env.DB.prepare('DELETE FROM clients WHERE id = ?').bind(id).run();
      return jsonResponse({ ok: true });
    }
  }

  /* ---------- Briefings recebidos ---------- */
  if (path === '/api/briefings' && method === 'GET') {
    const { results } = await env.DB.prepare('SELECT * FROM briefings ORDER BY created_at DESC LIMIT 200').all();
    const briefings = (results || []).map((b) => ({ ...b, answers: safeJsonParse(b.answers_json, {}) }));
    return jsonResponse({ briefings });
  }

  const briefingMatch = path.match(/^\/api\/briefings\/([a-zA-Z0-9-]+)$/);
  if (briefingMatch) {
    const id = briefingMatch[1];
    if (method === 'PUT') {
      const existing = await env.DB.prepare('SELECT * FROM briefings WHERE id = ?').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Briefing não encontrado.' }, 404);
      const body = await request.json().catch(() => ({}));
      const answersJson =
        body.answers !== undefined
          ? JSON.stringify(body.answers && typeof body.answers === 'object' ? body.answers : {})
          : existing.answers_json;

      await env.DB.prepare(
        `UPDATE briefings SET
          client_name = ?, client_company = ?, client_whatsapp = ?, client_email = ?,
          track = ?, status = ?, answers_json = ?, brainstorm_summary = ?
        WHERE id = ?`
      )
        .bind(
          String(body.client_name ?? existing.client_name).trim(),
          String(body.client_company ?? existing.client_company).trim(),
          String(body.client_whatsapp ?? existing.client_whatsapp).trim(),
          String(body.client_email ?? existing.client_email).trim(),
          String(body.track ?? existing.track).trim(),
          String(body.status ?? existing.status ?? 'analisado').trim(),
          answersJson,
          String(body.brainstorm_summary ?? existing.brainstorm_summary).trim(),
          id
        )
        .run();

      const updated = await env.DB.prepare('SELECT * FROM briefings WHERE id = ?').bind(id).first();
      return jsonResponse({
        ok: true,
        briefing: updated ? { ...updated, answers: safeJsonParse(updated.answers_json, {}) } : null
      });
    }
    if (method === 'DELETE') {
      await env.DB.prepare('DELETE FROM briefings WHERE id = ?').bind(id).run();
      return jsonResponse({ ok: true });
    }
  }

  /* ---------- Kanban de Projetos ---------- */
  if (path === '/api/projects' && method === 'GET') {
    const { results } = await env.DB.prepare('SELECT * FROM projects ORDER BY updated_at DESC LIMIT 300').all();
    return jsonResponse({ projects: results || [] });
  }

  if (path === '/api/projects' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const stage = String(body.stage || 'lead_briefing');
    const publishedAt =
      body.published_at || (stage === 'publicado_manutencao' ? now.slice(0, 10) : null);
    await env.DB.prepare(
      `INSERT INTO projects (
        id, client_id, proposal_id, title, client_name, stage, value, published_at, followup_15_done, notes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)`
    )
      .bind(
        id,
        body.client_id || null,
        body.proposal_id || null,
        String(body.title || 'Novo Projeto').trim(),
        String(body.client_name || '').trim(),
        stage,
        Number(body.value || 0),
        publishedAt,
        String(body.notes || '').trim(),
        now,
        now
      )
      .run();
    const project = await env.DB.prepare('SELECT * FROM projects WHERE id = ?').bind(id).first();
    return jsonResponse({ ok: true, project }, 201);
  }

  const projectMatch = path.match(/^\/api\/projects\/([a-zA-Z0-9-]+)$/);
  if (projectMatch) {
    const id = projectMatch[1];
    if (method === 'PUT') {
      const existing = await env.DB.prepare('SELECT * FROM projects WHERE id = ?').bind(id).first();
      if (!existing) return jsonResponse({ error: 'Projeto não encontrado.' }, 404);
      const body = await request.json().catch(() => ({}));
      const now = new Date().toISOString();
      const stage = String(body.stage ?? existing.stage);
      let publishedAt = body.published_at !== undefined ? body.published_at : existing.published_at;
      if (stage === 'publicado_manutencao' && !publishedAt) {
        publishedAt = now.slice(0, 10);
      }
      await env.DB.prepare(
        `UPDATE projects SET
          title = ?, client_name = ?, stage = ?, value = ?, published_at = ?,
          followup_15_done = ?, notes = ?, updated_at = ?
        WHERE id = ?`
      )
        .bind(
          String(body.title ?? existing.title).trim(),
          String(body.client_name ?? existing.client_name).trim(),
          stage,
          Number(body.value ?? existing.value ?? 0),
          publishedAt,
          body.followup_15_done !== undefined ? Number(body.followup_15_done ? 1 : 0) : Number(existing.followup_15_done || 0),
          String(body.notes ?? existing.notes).trim(),
          now,
          id
        )
        .run();
      const project = await env.DB.prepare('SELECT * FROM projects WHERE id = ?').bind(id).first();
      return jsonResponse({ ok: true, project });
    }
    if (method === 'DELETE') {
      await env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(id).run();
      return jsonResponse({ ok: true });
    }
  }

  /* ---------- Manutenção Mensal e Regra de Cota (30–45 min) ---------- */
  if (path === '/api/maintenance' && method === 'GET') {
    const monthKey = url.searchParams.get('month') || new Date().toISOString().slice(0, 7);
    const { results } = await env.DB.prepare(
      'SELECT * FROM maintenance_logs WHERE month_key = ? ORDER BY created_at DESC LIMIT 300'
    )
      .bind(monthKey)
      .all();
    return jsonResponse({ month: monthKey, logs: results || [] });
  }

  if (path === '/api/maintenance' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const monthKey = String(body.month_key || now.slice(0, 7));
    const isBonus = body.is_bonus ? 1 : 0;
    const minutes = Math.max(0, Number(body.minutes || 30));
    // Regra oficial PRD: até 45 min = 1 atendimento; > 45 min = múltiplo proporcional (ex.: 46-90 min = 2)
    const creditsDebited = isBonus
      ? -2
      : body.credits_debited !== undefined
      ? Number(body.credits_debited)
      : Math.max(1, Math.ceil(minutes / 45));

    await env.DB.prepare(
      `INSERT INTO maintenance_logs (
        id, client_id, month_key, description, minutes, credits_debited, is_bonus, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id,
        String(body.client_id),
        monthKey,
        String(body.description || (isBonus ? 'Bônus Programa de Indicação (+2 atendimentos grátis)' : 'Atendimento de manutenção')).trim(),
        minutes,
        creditsDebited,
        isBonus,
        now
      )
      .run();

    const log = await env.DB.prepare('SELECT * FROM maintenance_logs WHERE id = ?').bind(id).first();
    return jsonResponse({ ok: true, log }, 201);
  }

  const maintMatch = path.match(/^\/api\/maintenance\/([a-zA-Z0-9-]+)$/);
  if (maintMatch && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM maintenance_logs WHERE id = ?').bind(maintMatch[1]).run();
    return jsonResponse({ ok: true });
  }

  /* ---------- Estúdio Social: Biblioteca & Radar Automático (a cada 2 dias) ---------- */
  if (path === '/api/social-posts' && method === 'GET') {
    const { results } = await env.DB.prepare(
      'SELECT * FROM social_posts ORDER BY created_at DESC LIMIT 60'
    ).all();
    return jsonResponse({
      posts: (results || []).map((p) => ({
        ...p,
        bullets: safeJsonParse(p.bullets_json, [])
      }))
    });
  }

  if (path === '/api/social-posts' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const title = String(body.title || '').trim();
    if (!title) return jsonResponse({ error: 'Informe o título da publicação.' }, 400);

    const bullets = Array.isArray(body.bullets)
      ? body.bullets.map((b) => String(b || '').trim()).filter(Boolean).slice(0, 4)
      : [];

    await env.DB.prepare(
      `INSERT INTO social_posts (
        id, title, highlight, badge, subtitle, bullets_json, cta, caption,
        template_key, format, theme, layout_style, source_title, source_url, is_auto, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'novo', ?)`
    )
      .bind(
        id,
        title,
        String(body.highlight || '').trim(),
        String(body.badge || 'VIBETECH|CMD').trim(),
        String(body.subtitle || '').trim(),
        JSON.stringify(bullets),
        String(body.cta || '').trim(),
        String(body.caption || '').trim(),
        String(body.template_key || 'custom'),
        String(body.format || 'square'),
        String(body.theme || 'vibetech'),
        String(body.layout_style || 'padrao'),
        String(body.source_title || '').trim(),
        String(body.source_url || '').trim(),
        now
      )
      .run();

    const post = await env.DB.prepare('SELECT * FROM social_posts WHERE id = ?').bind(id).first();
    return jsonResponse({ ok: true, post: { ...post, bullets: safeJsonParse(post.bullets_json, []) } }, 201);
  }

  if (path === '/api/social-posts/generate' && method === 'POST') {
    const post = await generateAutoSocialDraft(env);
    return jsonResponse({ ok: true, post }, 201);
  }

  if (path === '/api/social-posts/voice-assist' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const transcript = String(body.transcript || '').trim();
    if (!transcript) {
      return jsonResponse({ error: 'Fale ou digite o comando para o assistente interpretar.' }, 400);
    }
    const current = body.current && typeof body.current === 'object' ? body.current : {};
    const freshMode = Boolean(body.freshMode);
    const tone = String(body.tone || 'afiado').trim();
    try {
      const adapted = await interpretVoiceToSocialPost(env, transcript, current, { freshMode, tone });
      return jsonResponse({ ok: true, draft: adapted });
    } catch (err) {
      return jsonResponse({ error: String(err && err.message ? err.message : 'Erro ao interpretar ideia com IA.') }, 500);
    }
  }

  if (path === '/api/social-posts/generate-image' && method === 'POST') {
    if (!env.AI || typeof env.AI.run !== 'function') {
      return jsonResponse({ error: 'Workers AI indisponível neste ambiente.' }, 503);
    }
    const body = await request.json().catch(() => ({}));
    const rawPrompt = String(body.prompt || '').trim();
    const fallbackTopic = String(body.topic || 'modern web design and digital studio').trim();
    const qualitySuffix =
      ', ultra crisp 8k editorial digital art, razor sharp clean details, cinematic studio lighting, deep dark navy blue with subtle cyan and emerald light accents, smooth gradients, high contrast, zero text, no letters, no numbers, no watermark';
    const basePrompt = rawPrompt || `Futuristic minimalist digital studio visual representing ${fallbackTopic}`;
    const finalPrompt = `${basePrompt}${qualitySuffix}`.slice(0, 900);

    // 1ª tentativa: Flux 1 Schnell (schema oficial exato: prompt + steps até 8)
    try {
      const res = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', {
        prompt: finalPrompt,
        steps: 8
      });
      if (res && typeof res.image === 'string' && res.image.length > 100) {
        return jsonResponse({ ok: true, model: 'flux-1-schnell', dataUrl: `data:image/jpeg;base64,${res.image}` });
      }
    } catch {
      // Cai para fallback SDXL
    }

    // 2ª tentativa (fallback automático): Stable Diffusion XL Base 1.0
    try {
      const sdxlRes = await env.AI.run('@cf/stabilityai/stable-diffusion-xl-base-1.0', {
        prompt: finalPrompt
      });
      const buf = await new Response(sdxlRes).arrayBuffer();
      const bytes = new Uint8Array(buf);
      let bin = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        bin += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
      }
      if (bytes.length > 100) {
        return jsonResponse({ ok: true, model: 'sdxl', dataUrl: `data:image/png;base64,${btoa(bin)}` });
      }
    } catch (err) {
      return jsonResponse(
        { error: `Não foi possível gerar a imagem IA agora (${String(err && err.message ? err.message : err)}).` },
        500
      );
    }

    return jsonResponse({ error: 'Resposta de imagem vazia. Tente novamente.' }, 500);
  }

  if (path === '/api/social-posts/transcribe' && method === 'POST') {
    if (!env.AI || typeof env.AI.run !== 'function') {
      return jsonResponse({ error: 'Transcrição de áudio indisponível no momento.' }, 503);
    }
    try {
      const audioBuf = await request.arrayBuffer();
      if (!audioBuf || audioBuf.byteLength < 300) {
        return jsonResponse({ error: 'Áudio muito curto. Fale novamente.' }, 400);
      }
      const bytes = new Uint8Array(audioBuf);
      let bin = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        bin += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
      }
      const base64Audio = btoa(bin);

      const res = await env.AI.run('@cf/openai/whisper-large-v3-turbo', {
        audio: base64Audio,
        task: 'transcribe',
        language: 'pt',
        vad_filter: true,
        initial_prompt:
          'VibeTech CMD, site, aplicativo, Instagram, feed, stories, status do WhatsApp, tópico, tópicos, orçamento, legenda, marca d\'água, fundo, comunicado, ferramentas, tema esmeralda, azul.'
      });
      const text = String((res && res.text) || '').trim();
      return jsonResponse({ ok: true, text });
    } catch (err) {
      return jsonResponse({ error: 'Não foi possível transcrever o áudio. Tente falar novamente.' }, 500);
    }
  }

  const socialMatch = path.match(/^\/api\/social-posts\/([a-zA-Z0-9-]+)$/);
  if (socialMatch && method === 'PATCH') {
    const body = await request.json().catch(() => ({}));
    const status = String(body.status || 'novo');
    await env.DB.prepare('UPDATE social_posts SET status = ? WHERE id = ?')
      .bind(status, socialMatch[1])
      .run();
    const post = await env.DB.prepare('SELECT * FROM social_posts WHERE id = ?').bind(socialMatch[1]).first();
    return jsonResponse({ ok: true, post: post ? { ...post, bullets: safeJsonParse(post.bullets_json, []) } : null });
  }

  if (socialMatch && method === 'DELETE') {
    await env.DB.prepare('DELETE FROM social_posts WHERE id = ?').bind(socialMatch[1]).run();
    return jsonResponse({ ok: true });
  }

  /* ---------- Backup Completo da Base (JSON / CSV) ---------- */
  if (path === '/api/backup' && method === 'GET') {
    const [clients, briefings, proposals, projects, maintenance, profileRaw] = await Promise.all([
      env.DB.prepare('SELECT * FROM clients ORDER BY created_at DESC').all(),
      env.DB.prepare('SELECT * FROM briefings ORDER BY created_at DESC').all(),
      env.DB.prepare('SELECT * FROM proposals ORDER BY created_at DESC').all(),
      env.DB.prepare('SELECT * FROM projects ORDER BY created_at DESC').all(),
      env.DB.prepare('SELECT * FROM maintenance_logs ORDER BY created_at DESC').all(),
      getSetting(env.DB, 'provider_profile')
    ]);
    return jsonResponse({
      exported_at: new Date().toISOString(),
      brand: 'VibeTech|CMD',
      provider_profile: safeJsonParse(profileRaw, {}),
      clients: clients.results || [],
      briefings: briefings.results || [],
      proposals: proposals.results || [],
      projects: projects.results || [],
      maintenance_logs: maintenance.results || []
    });
  }

  return jsonResponse({ error: 'Rota não encontrada.' }, 404);
}

/* ==================== ASSISTENTE POR VOZ (WORKERS AI + FALLBACK PT-BR) ==================== */
function detectFormatFromSpeech(text, fallbackFormat) {
  const lower = String(text || '').toLowerCase();
  if (/status|whats|zap/.test(lower) && /status|story|stories|vertical/.test(lower)) return 'whatsapp_status';
  if (/status do whatsapp|status whatsapp|pra status|para status/.test(lower)) return 'whatsapp_status';
  if (/storie|story|stories|reels|vertical/.test(lower)) return 'story';
  if (/retrato|4:5|mais alto/.test(lower)) return 'portrait';
  if (/feed|quadrado|1:1/.test(lower)) return 'square';
  return fallbackFormat || 'square';
}

function detectThemeFromSpeech(text, fallbackTheme) {
  const lower = String(text || '').toLowerCase();
  if (/esmeralda|verde|teal/.test(lower)) return 'emerald';
  if (/deep|roxo|indigo|índigo|escuro|minimal/.test(lower)) return 'deepspace';
  if (/azul|ciano|oficial|padrão|padrao/.test(lower)) return 'vibetech';
  return fallbackTheme || 'vibetech';
}

function detectLayoutFromSpeech(text, fallbackLayout) {
  const lower = String(text || '').toLowerCase();
  if (/print|fundo do site|marca d.?[áa]gua|vitrine|mockup|site que eu criei|site criado/.test(lower)) return 'vitrine_site';
  if (/ferramenta|ferramentas|recurso|recursos|ideias|funcionalidade|stack|grade/.test(lower)) return 'ferramentas';
  if (/aviso|comunicado|an[úu]ncio|mini texto|textinho|sem t[óo]pico|reflex[ãa]o|recado/.test(lower)) return 'comunicado';
  if (/t[óo]pico|padr[ãa]o|lista|quem somos/.test(lower)) return 'padrao';
  return fallbackLayout || 'padrao';
}

function buildFallbackVoiceDraft(transcript, current) {
  const clean = String(transcript || '').trim();
  const format = detectFormatFromSpeech(clean, current.format || 'square');
  const theme = detectThemeFromSpeech(clean, current.theme || 'vibetech');
  const layout_style = detectLayoutFromSpeech(clean, current.layout_style || 'padrao');
  const words = clean.split(/\s+/);
  const shortTitle = words.slice(0, 6).join(' ');
  const rest = words.slice(6).join(' ');
  const title = shortTitle.length > 3 ? shortTitle : current.title || 'Soluções digitais sob medida';
  const highlight = rest ? (rest.length > 36 ? `${rest.slice(0, 34).trim()}…` : rest) : 'com padrão VibeTech|CMD.';
  const subtitle =
    clean.length > 24
      ? `${clean.charAt(0).toUpperCase()}${clean.slice(1).slice(0, 180)}${clean.length > 181 ? '…' : ''}`
      : current.subtitle ||
        'Projetos exclusivos, rápidos no celular e pensados para gerar contatos reais para o seu negócio.';

  return {
    format,
    theme,
    layout_style,
    badge:
      layout_style === 'comunicado'
        ? 'AVISO · VIBETECH|CMD'
        : layout_style === 'ferramentas'
        ? 'FERRAMENTAS & IDEIAS'
        : layout_style === 'vitrine_site'
        ? 'VITRINE OFICIAL · PROJETO'
        : 'VIBETECH|CMD · SOB MEDIDA',
    title: title.charAt(0).toUpperCase() + title.slice(1),
    highlight,
    subtitle,
    bullets: [
      'Design exclusivo alinhado à identidade da sua marca',
      '100% responsivo no celular, tablet e computador',
      'Atendimento direto com o desenvolvedor pelo WhatsApp',
      'Alta velocidade e estrutura pronta para o Google'
    ],
    caption: `${clean.charAt(0).toUpperCase()}${clean.slice(1)}\n\nNa VibeTech|CMD desenvolvemos sites modernos, landing pages e sistemas web sob medida para profissionalizar sua presença digital e atrair novos clientes.\n\n👉 Saiba mais em vibetechcmd.com.br, clique no link da bio ou fale direto com o desenvolvedor pelo WhatsApp (22) 99916-2793!\n\n#VibeTechCMD #CriacaoDeSites #WebDesign #PresencaDigital #NegociosOnline`,
    assistant_note: 'Adaptei sua fala para uma publicação no padrão VibeTech|CMD.'
  };
}

function extractJsonObject(aiRes) {
  if (!aiRes) return null;
  if (aiRes.response && typeof aiRes.response === 'object' && !Array.isArray(aiRes.response)) {
    return aiRes.response;
  }
  const rawCandidate =
    (typeof aiRes.response === 'string' && aiRes.response) ||
    (aiRes.choices && aiRes.choices[0] && aiRes.choices[0].message && aiRes.choices[0].message.content) ||
    (typeof aiRes.result === 'string' && aiRes.result) ||
    '';

  const stripped = String(rawCandidate)
    .replace(/```json\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  const match = stripped.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    // Tenta recuperar se a IA colocou quebras de linha literais dentro de strings JSON
    try {
      const sanitized = match[0].replace(/[\u0000-\u0019]+/g, (m) => (m === '\n' || m === '\r' ? '\\n' : ' '));
      return JSON.parse(sanitized);
    } catch {
      return null;
    }
  }
}

function cleanCopyText(str, keepNewlines = false) {
  let out = String(str || '')
    .replace(/<\/?[a-z][^>]*>/gi, '') // remove <b>, </b>, <br>, <strong> etc.
    .replace(/\*\*|__|~~|`/g, '') // remove markdown **negrito**
    .replace(/\uFFFD/g, '')
    .replace(/\bcom templates? gen[ée]ricos?\b/gi, 'sem templates genéricos')
    .replace(/\bvibe\s*code\b/gi, 'VibeTech|CMD');
  if (!keepNewlines) {
    out = out.replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ');
  } else {
    out = out.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n');
  }
  return out.trim();
}

async function interpretVoiceToSocialPost(env, transcript, current, opts = {}) {
  const freshMode = Boolean(opts.freshMode);
  const tone = String(opts.tone || 'afiado');
  const detectedFormat = detectFormatFromSpeech(transcript, current.format || 'square');
  const detectedTheme = detectThemeFromSpeech(transcript, current.theme || 'vibetech');
  const detectedLayout = detectLayoutFromSpeech(transcript, current.layout_style || 'padrao');

  if (!env.AI || typeof env.AI.run !== 'function') {
    throw new Error('Serviço de IA (Workers AI) não está ativo neste ambiente.');
  }

  const toneGuide = {
    afiado:
      'TOM AFIADO, DINÂMICO E "SACANA NA MEDIDA CERTA": use ganchos inteligentes que mexem com a dor real do empresário (ex.: perder clientes no Google, depender só de rede social, parecer amador perto do concorrente), provocações leves e espirituosas, linguagem viva de quem entende de marketing e vendas — ZERO clichê corporativo chato ou robótico!',
    autoridade:
      'TOM EXECUTIVO E DE AUTORIDADE: elegante, técnico na medida certa, transmitindo solidez, exclusividade e alto valor percebido.',
    conversao:
      'TOM DIRETO DE CONVERSÃO E PROPAGANDA: foco total em oferta clara, benefícios concretos, urgência elegante e chamada para ação forte na legenda.',
    didatico:
      'TOM DIDÁTICO E DE BASTIDORES: educativo, curioso e envolvente, mostrando ferramentas, processos ou sites reais que despertam desejo de contratar a VibeTech|CMD.'
  }[tone] || 'TOM AFIADO, DINÂMICO E PERSUASIVO.';

  const systemPrompt = [
    'Você é o Diretor Criativo, Estrategista de Propaganda e Copywriter Sênior oficial da VibeTech|CMD.',
    '',
    'BASE DE CONHECIMENTO OFICIAL DA VIBETECH|CMD (SEMPRE PRESENTE NO SEU CONTEXTO):',
    '- Marca: VibeTech|CMD | Fundador e Desenvolvedor: Cleisson Martins Diogo | Base: Macaé/RJ | Atendimento para todo o Brasil.',
    '- Site oficial: vibetechcmd.com.br | WhatsApp direto com o desenvolvedor: (22) 99916-2793.',
    '- O que criamos: sites de vendas, landing pages de alta conversão, portfólios profissionais, sites institucionais exclusivos (ZERO templates genéricos — nunca escreva "com template genérico"!), web apps, aplicativos web, sistemas internos personalizados, SEO no Google e automações comerciais.',
    '- Diferenciais reais: sempre SEM templates genéricos, visual exclusivo sob medida para cada marca, atendimento direto com quem programa (sem robôs nem intermediários), infraestrutura global Cloudflare (rápida e segura), Briefing Interativo online e transparência total.',
    '- Ferramentas e projetos que criamos/usamos: ecossistema interno próprio (orçamentos, contratos com chancela, CRM/Kanban, Estúdio Social com IA, Radar Diário), sites reais como 4Ever Cerimonial, vitrines protegidas com marca d\'água, Cloudflare Workers/D1/AI.',
    '- Sempre que o usuário citar qualquer outro site, ferramenta, nicho de negócio ou ideia solta, conecte isso de forma inteligente à autoridade e aos serviços da VibeTech|CMD.',
    '',
    `PERSONALIDADE ATIVA: ${toneGuide}`,
    '',
    'REGRAS DE OURO (INVIOLÁVEIS):',
    '1. NUNCA copie, repita ou cole literalmente a frase falada pelo usuário! Analise palavra por palavra para captar a intenção, o subtexto, o público-alvo e o conceito central — e então ESCREVA copy 100% ORIGINAL, humana, criativa e magnética.',
    '2. NUNCA use tags HTML (como <b>, </b>, <br>) nem asteriscos de Markdown (**texto**) em NENHUM campo do JSON — escreva texto puro limpo!',
    '3. Corrija naturalmente eventuais deslizes fonéticos do microfone (ex.: "vibe tec" → "VibeTech|CMD", "uatsap" → "WhatsApp", "estoris" → "Stories").',
    '4. Instagram Feed ("square" ou "portrait"): sem botão clicável falso na arte; toda a chamada para ação detalhada vai na legenda (caption) apontando para vibetechcmd.com.br, link da bio e WhatsApp (22) 99916-2793.',
    '5. Status do WhatsApp ("whatsapp_status"): nunca escreva "responda este status". Deixe footer_note vazio ("").',
    '6. Quantidade de tópicos ("bullets"): respeite exatamente o que o usuário pedir (de 0 até 6). No formato vertical ("whatsapp_status" ou "story") em layout "padrao" ou "ferramentas", crie POR PADRÃO 5 ou 6 tópicos bem variados (incluindo sites de vendas, portfólios, sites institucionais exclusivos, web apps e sistemas sob medida) para preencher bem a tela sem deixar espaços vazios! Se o usuário pedir um aviso/mini texto sem tópicos, use layout_style "comunicado" e bullets [].',
    '7. Se "modo_criacao_do_zero" for true, ignore completamente qualquer texto anterior e crie uma ideia 100% nova e autoral. Se for false e o usuário pedir um ajuste pontual (ex.: "muda só o título", "coloca mais 2 tópicos"), evolua o estado atual.',
    '8. Gere também um "image_prompt" em INGLÊS (máx 300 chars) descrevendo uma cena/arte futurista limpa SEM TEXTO, no estilo visual da VibeTech (dark navy, cyan/emerald glow, clean composition) conectada ao tema do post.',
    '',
    'RETORNE EXCLUSIVAMENTE UM JSON VÁLIDO (pense primeiro em "creative_analysis", depois gere a arte e a legenda) com estas chaves exatas:',
    '{',
    '  "creative_analysis": "2 frases curtas explicando o conceito real que você captou da fala, o público-alvo e por que esse ângulo vai chamar atenção.",',
    '  "format": "square" | "portrait" | "story" | "whatsapp_status",',
    '  "theme": "vibetech" | "emerald" | "deepspace",',
    '  "layout_style": "padrao" | "comunicado" | "vitrine_site" | "ferramentas",',
    '  "badge": "SELO CURTO EM MAIÚSCULAS (máx 34 chars)",',
    '  "title": "Gancho inicial forte e original (máx 40 chars)",',
    '  "highlight": "Fechamento do gancho em destaque colorido (máx 36 chars)",',
    '  "subtitle": "Copy original e envolvente que desenvolve o conceito (máx 210 chars no comunicado, ou 145 nos demais)",',
    '  "bullets": ["Ponto original 1", "Ponto original 2", "..."],',
    '  "footer_note": "Mais detalhes na legenda" (ou "" no Status WhatsApp),',
    '  "caption": "Legenda persuasiva, independente e complementar à arte (com \\n, emojis moderados, vibetechcmd.com.br, WhatsApp (22) 99916-2793 e 6 hashtags)",',
    '  "image_prompt": "Clean English prompt for Flux background matching the concept, dark navy and glowing cyan/teal aesthetic, no text, no letters",',
    '  "assistant_note": "1 frase curta confirmando o que você criou."',
    '}'
  ].join('\n');

  const userPrompt = JSON.stringify({
    modo_criacao_do_zero: freshMode,
    ideia_falada_pelo_usuario: transcript,
    estado_atual_do_estudio: freshMode
      ? null
      : {
          format: current.format || 'square',
          theme: current.theme || 'vibetech',
          layout_style: current.layout_style || 'padrao',
          title: current.title || '',
          highlight: current.highlight || '',
          bullets: Array.isArray(current.bullets) ? current.bullets : []
        },
    pistas_detectadas: {
      formato_sugerido: detectedFormat,
      tema_sugerido: detectedTheme,
      estilo_sugerido: detectedLayout
    }
  });

  const modelsToTry = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct'];
  let parsed = null;
  let lastError = null;

  for (const model of modelsToTry) {
    try {
      const aiRes = await env.AI.run(model, {
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        max_tokens: 1200,
        temperature: 0.72,
        response_format: { type: 'json_object' }
      });
      const candidate = extractJsonObject(aiRes);
      if (candidate && candidate.title) {
        parsed = candidate;
        break;
      }
    } catch (err) {
      lastError = err;
    }
  }

  if (!parsed) {
    throw new Error(
      `A IA não conseguiu estruturar a resposta desta vez (${lastError && lastError.message ? lastError.message : 'tente novamente'}).`
    );
  }

  const validFormats = ['square', 'portrait', 'story', 'whatsapp_status'];
  const validThemes = ['vibetech', 'emerald', 'deepspace'];
  const validLayouts = ['padrao', 'comunicado', 'vitrine_site', 'ferramentas'];
  const bullets = Array.isArray(parsed.bullets)
    ? parsed.bullets.map((b) => cleanCopyText(b)).filter(Boolean).slice(0, 6)
    : [];

  return {
    format: validFormats.includes(parsed.format) ? parsed.format : detectedFormat,
    theme: validThemes.includes(parsed.theme) ? parsed.theme : detectedTheme,
    layout_style: validLayouts.includes(parsed.layout_style) ? parsed.layout_style : detectedLayout,
    badge: cleanCopyText(parsed.badge || 'VIBETECH|CMD').slice(0, 44),
    title: cleanCopyText(parsed.title || '').slice(0, 60),
    highlight: cleanCopyText(parsed.highlight || '').slice(0, 54),
    subtitle: cleanCopyText(parsed.subtitle || '').slice(0, 260),
    bullets,
    footer_note: parsed.footer_note !== undefined ? cleanCopyText(parsed.footer_note).slice(0, 60) : undefined,
    caption: cleanCopyText(parsed.caption || '', true),
    image_prompt: cleanCopyText(parsed.image_prompt || '').slice(0, 450),
    creative_analysis: cleanCopyText(parsed.creative_analysis || '').slice(0, 360),
    assistant_note: cleanCopyText(
      parsed.assistant_note || 'Conceito interpretado pela IA (Llama 3.3 70B) e publicação original gerada!'
    )
  };
}

/* ==================== RADAR AUTOMÁTICO DE PAUTAS (CRON A CADA 2 DIAS) ==================== */
function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/<[^>]+>/g, '')
    .trim();
}

const FALLBACK_SOCIAL_TOPICS = [
  {
    badge: 'RADAR DIGITAL · PRESENÇA NO GOOGLE',
    title: 'Seu cliente pesquisa no Google',
    highlight: 'antes de fechar negócio.',
    subtitle: 'Depender apenas de redes sociais limita seu alcance. Um site oficial coloca sua marca na frente de quem já está procurando o seu serviço.',
    bullets: [
      'Apareça nas buscas locais e nacionais 24h por dia',
      'Transmita credibilidade imediata com domínio próprio',
      'Converta visitantes em conversas direto no WhatsApp'
    ],
    cta: 'Solicite seu orçamento sob medida',
    caption: 'Você sabia que a maioria dos clientes pesquisa uma empresa no Google antes de mandar mensagem? 🔎\n\nSe a sua marca ainda não tem um site profissional, você pode estar perdendo clientes todos os dias para a concorrência.\n\nNa VibeTech|CMD criamos sites modernos, rápidos no celular e focados em gerar contatos reais no seu WhatsApp.\n\n👉 Acesse vibetechcmd.com.br ou clique no link da bio e fale direto com o desenvolvedor!\n\n#VibeTechCMD #CriacaoDeSites #PresencaDigital #WebDesign #MarketingDigital #Empreendedorismo'
  },
  {
    badge: 'RADAR DIGITAL · EXPERIÊNCIA MOBILE',
    title: 'Mais de 80% dos acessos',
    highlight: 'acontecem pelo celular.',
    subtitle: 'Um site lento ou desconfigurado na tela do smartphone faz o cliente fechar a aba em menos de 3 segundos.',
    bullets: [
      'Layout 100% responsivo pensado primeiro para o celular',
      'Carregamento ultrarrápido sem travamentos',
      'Botões de ação claros para facilitar o pedido de orçamento'
    ],
    cta: 'Modernize a presença da sua marca',
    caption: 'Abra o site da sua empresa no celular agora: ele carrega rápido e é fácil de navegar? 📱⚡\n\nHoje, mais de 80% dos seus potenciais clientes chegam pelo smartphone. Se a experiência for confusa, eles fecham a página e vão para o próximo resultado.\n\nNa VibeTech|CMD desenvolvemos sites e aplicativos leves, bonitos e feitos para converter no celular e no computador.\n\n🚀 Quer profissionalizar sua marca? Acesse vibetechcmd.com.br ou chama no direct!\n\n#VibeTechCMD #SiteResponsivo #UXDesign #SitesProfissionais #NegociosDigitais #Tecnologia'
  },
  {
    badge: 'RADAR DIGITAL · CONVERSÃO',
    title: 'Landing Page profissional:',
    highlight: 'menos cliques, mais clientes.',
    subtitle: 'Quando você anuncia no Instagram ou no Google, enviar o público para uma página estratégica multiplica seus pedidos de orçamento.',
    bullets: [
      'Estrutura visual desenhada para apresentar valor rápido',
      'Prova social, diferenciais e dúvidas frequentes no lugar certo',
      'Integração direta com WhatsApp e formulários inteligentes'
    ],
    cta: 'Crie sua página de alta conversão',
    caption: 'Fazer anúncios sem ter uma página preparada para receber o cliente é jogar verba fora. 🎯\n\nUma Landing Page sob medida apresenta seu serviço com clareza, quebra objeções e leva o visitante direto para o seu WhatsApp.\n\nA VibeTech|CMD cria páginas de alta conversão com visual marcante e atendimento direto com o desenvolvedor.\n\n💬 Peça seu orçamento em vibetechcmd.com.br!\n\n#VibeTechCMD #LandingPage #TrafegoPago #VendasOnline #WebDesignBrasil #Sites'
  },
  {
    badge: 'RADAR DIGITAL · AUTORIDADE',
    title: 'Instagram atrai atenção.',
    highlight: 'Site profissional fecha vendas.',
    subtitle: 'Redes sociais são terreno alugado. Seu site é a sede oficial da sua empresa na internet — organizada, segura e 100% sua.',
    bullets: [
      'Apresente portfólio, serviços e diferenciais sem distrações',
      'Integração perfeita entre o link da bio e seu WhatsApp',
      'Design exclusivo alinhado à identidade da sua marca'
    ],
    cta: 'Construa sua sede digital hoje',
    caption: 'O Instagram é ótimo para atrair olhares, mas é o seu site oficial que consolida autoridade e profissionalismo. 🌐✨\n\nEnquanto o feed passa rápido, o seu site trabalha 24 horas por dia apresentando seus serviços com clareza.\n\nVamos tirar o site da sua empresa do papel? Acesse vibetechcmd.com.br e fale direto com o desenvolvedor!\n\n#VibeTechCMD #AutoridadeDigital #SiteInstitucional #Empreendedores #WebDesign #Macae'
  },
  {
    badge: 'RADAR DIGITAL · SISTEMAS & APPS',
    title: 'Processos manuais consomem',
    highlight: 'tempo e lucro todo dia.',
    subtitle: 'Planilhas soltas e retrabalho podem ser substituídos por sistemas web e aplicativos sob medida feitos para a rotina do seu negócio.',
    bullets: [
      'Automação de orçamentos, cadastros e agendamentos',
      'Acesso seguro pelo computador ou celular',
      'Tecnologia sob medida sem mensalidades abusivas'
    ],
    cta: 'Automatize sua operação com a VibeTech',
    caption: 'Quanto tempo você perde toda semana repetindo tarefas manuais que poderiam ser automáticas? ⚙️💡\n\nNa VibeTech|CMD desenvolvemos sistemas web e aplicativos sob medida para simplificar a gestão do seu negócio.\n\nConte sua ideia no link da bio ou em vibetechcmd.com.br e descubra como a tecnologia pode trabalhar por você!\n\n#VibeTechCMD #SistemasWeb #Aplicativos #Automacao #Inovacao #GestaoEmpresarial'
  }
];

async function generateAutoSocialDraft(env) {
  const existing = await env.DB.prepare(
    'SELECT source_title, title FROM social_posts ORDER BY created_at DESC LIMIT 30'
  ).all();
  const usedTitles = new Set(
    (existing.results || []).flatMap((r) => [
      String(r.source_title || '').toLowerCase(),
      String(r.title || '').toLowerCase()
    ])
  );

  let pickedNews = null;
  try {
    const rssUrl =
      'https://news.google.com/rss/search?q=cria%C3%A7%C3%A3o+de+sites+OR+presen%C3%A7a+digital+OR+web+design+OR+sites+empresas&hl=pt-BR&gl=BR&ceid=BR:pt-419';
    const res = await fetch(rssUrl, {
      headers: { 'User-Agent': 'VibeTechCMD-Radar/1.0' }
    });
    if (res.ok) {
      const xml = await res.text();
      const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
      let match;
      while ((match = itemRegex.exec(xml)) !== null) {
        const block = match[1];
        const rawTitle = (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
        const rawLink = (block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '';
        const cleanTitle = decodeXmlEntities(rawTitle).replace(/\s+-\s+[^-]+$/, '').trim();
        const cleanLink = decodeXmlEntities(rawLink).trim();
        if (cleanTitle.length >= 18 && !usedTitles.has(cleanTitle.toLowerCase())) {
          pickedNews = { title: cleanTitle, url: cleanLink };
          break;
        }
      }
    }
  } catch {
    // Usa banco curado de tendências se o feed externo estiver indisponível
  }

  let draft;
  if (pickedNews) {
    const shortTopic =
      pickedNews.title.length > 68 ? `${pickedNews.title.slice(0, 65).trim()}...` : pickedNews.title;
    draft = {
      badge: 'RADAR DIGITAL · TENDÊNCIA DA SEMANA',
      title: 'O mercado digital avança:',
      highlight: 'sua marca está pronta?',
      subtitle: `Em alta na web: "${shortTopic}". Ter um site rápido, moderno e bem estruturado transforma atenção em clientes reais.`,
      bullets: [
        'Presença profissional que acompanha as tendências do mercado',
        'Design exclusivo pensado para celular, Google e conversão',
        'Desenvolvimento sob medida com atendimento direto'
      ],
      cta: 'Coloque sua empresa na frente',
      caption: `📈 Tendência em alta no mercado digital:\n"${pickedNews.title}"\n\nO comportamento dos clientes muda rápido — e empresas com sites modernos, leves e profissionais saem na frente na hora de gerar confiança e fechar novos negócios.\n\nNa VibeTech|CMD criamos sites institucionais, landing pages e sistemas web sob medida para a sua marca crescer com autoridade.\n\n👉 Acesse vibetechcmd.com.br ou clique no link da bio para falar direto com o desenvolvedor!\n\n#VibeTechCMD #TendenciasDigitais #CriacaoDeSites #WebDesign #PresencaDigital #NegociosOnline`,
      source_title: pickedNews.title,
      source_url: pickedNews.url
    };
  } else {
    const freshFallback =
      FALLBACK_SOCIAL_TOPICS.find((t) => !usedTitles.has(t.title.toLowerCase())) ||
      FALLBACK_SOCIAL_TOPICS[Math.floor(Date.now() / 86400000) % FALLBACK_SOCIAL_TOPICS.length];
    draft = { ...freshFallback, source_title: 'Curadoria VibeTech|CMD', source_url: '' };
  }

  const dailyStyles = ['padrao', 'comunicado', 'ferramentas'];
  const dayIndex = Math.floor(Date.now() / 86400000);
  const autoLayout = dailyStyles[dayIndex % dailyStyles.length];
  const autoTheme = dayIndex % 3 === 1 ? 'emerald' : dayIndex % 3 === 2 ? 'deepspace' : 'vibetech';

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO social_posts (
      id, title, highlight, badge, subtitle, bullets_json, cta, caption,
      template_key, format, theme, layout_style, source_title, source_url, is_auto, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'tendencia', 'square', ?, ?, ?, ?, 1, 'novo', ?)`
  )
    .bind(
      id,
      draft.title,
      draft.highlight,
      draft.badge,
      draft.subtitle,
      JSON.stringify(draft.bullets),
      draft.cta || '',
      draft.caption,
      autoTheme,
      autoLayout,
      draft.source_title || '',
      draft.source_url || '',
      now
    )
    .run();

  const saved = await env.DB.prepare('SELECT * FROM social_posts WHERE id = ?').bind(id).first();
  return { ...saved, bullets: safeJsonParse(saved.bullets_json, []) };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      return handleApi(request, env, url);
    }

    if (url.pathname === '/admin') {
      return Response.redirect(`${url.origin}/admin/`, 302);
    }

    if (url.pathname === '/briefing') {
      return Response.redirect(`${url.origin}/briefing/`, 302);
    }

    return env.ASSETS.fetch(request);
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(generateAutoSocialDraft(env));
  }
};
