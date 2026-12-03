/**
 * 미국 ETF 신호등 — 토스증권 · 카카오 스타일 16종 ETF 의사결정 대시보드
 */
(() => {
  'use strict';

  const FAV_KEY = 'etf_pulse_favs_v1';
  const ETF_LOG_KEY = 'etf_pulse_buy_logs_v1';
  const FX_LOG_KEY = 'etf_pulse_fx_logs_v1';
  const LIVE_CACHE_KEY = 'etf_pulse_live_cache_v1';

  const loadJsonStorage = (key, fallback) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || 'null');
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  };

  const state = {
    data: null,
    activeTab: 'dashboard',
    outlookScenario: 'base',
    portfolioSub: 'analysis',
    selectedComboId: 'safe',
    comboBudgetKrw: 3000000,
    authorFilter: '전체',
    authorNick: window.SimpleShare ? window.SimpleShare.loadNickname() : '나',
    pendingShareData: null,
    marketType: 'etf',
    category: '전체',
    lightFilter: 'all',
    searchQuery: '',
    sortBy: 'score',
    macroNewsFilter: 'all',
    selectedTicker: null,
    drawerNewsFilter: 'all',
    drawerChartRange: '1Y',
    favs: loadJsonStorage(FAV_KEY, ['SPLG', 'QQQM', 'SCHD', 'SGOV']),
    buyLogs: loadJsonStorage(ETF_LOG_KEY, []),
    fxLogs: loadJsonStorage(FX_LOG_KEY, [])
  };

  const saveBuyLogs = () => localStorage.setItem(ETF_LOG_KEY, JSON.stringify(state.buyLogs));
  const saveFxLogs = () => localStorage.setItem(FX_LOG_KEY, JSON.stringify(state.fxLogs));
  const todayStr = () => new Date().toISOString().slice(0, 10);

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const fmtUsd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const fmtKrw = (n) => `${Math.round(Number(n)).toLocaleString('ko-KR')}원`;
  const fmtPct = (n) => `${Number(n) > 0 ? '+' : ''}${Number(n).toFixed(2)}%`;
  const parseKrwInput = (val) => Number(String(val ?? '').replace(/[^0-9]/g, '')) || 0;
  const fmtComma = (n) => Math.max(0, Math.round(Number(n) || 0)).toLocaleString('ko-KR');
  const fmtKrwKorean = (n) => {
    const v = Math.max(0, Math.round(Number(n) || 0));
    if (!v) return '0원';
    const eok = Math.floor(v / 100000000);
    const man = Math.floor((v % 100000000) / 10000);
    const rest = v % 10000;
    const parts = [];
    if (eok) parts.push(`${eok.toLocaleString('ko-KR')}억`);
    if (man) parts.push(`${man.toLocaleString('ko-KR')}만`);
    if (rest) parts.push(rest.toLocaleString('ko-KR'));
    return `${parts.join(' ')}원`;
  };
  const getAllAssets = () => [...(state.data?.etfs || []), ...(state.data?.stocks || [])];

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function categoryClass(cat) {
    if (cat === '대표지수' || cat === '빅테크·AI') return 'cat-index';
    if (cat === '배당·인컴' || cat === '배당·가치') return 'cat-div';
    if (cat === '기술·반도체' || cat === '반도체·SW') return 'cat-tech';
    if (cat === '레버리지') return 'cat-lev';
    return 'cat-safe';
  }

  function toggleFav(ticker) {
    const idx = state.favs.indexOf(ticker);
    if (idx >= 0) {
      state.favs.splice(idx, 1);
      showToast(`${ticker} 관심 종목에서 뺐어요.`);
    } else {
      state.favs.push(ticker);
      showToast(`${ticker} 관심 종목에 담았어요.`);
    }
    localStorage.setItem(FAV_KEY, JSON.stringify(state.favs));
    renderEtfList();
    updateDrawerFavBtn();
  }

  function updateDrawerFavBtn() {
    const btn = $('#drawerFavBtn');
    if (!btn || !state.selectedTicker) return;
    const isFav = state.favs.includes(state.selectedTicker);
    btn.textContent = isFav ? '★' : '☆';
    btn.style.color = isFav ? '#ff9f0a' : '';
    btn.setAttribute('aria-label', isFav ? '관심 종목 해제' : '관심 종목 추가');
  }

  function renderTrafficMini(light, opts = {}) {
    const cls = ['tl-mini'];
    if (opts.vertical) cls.push('vertical');
    if (opts.large) cls.push('lg');
    return `
      <span class="${cls.join(' ')}" aria-label="신호등 ${light === 'green' ? '초록' : light === 'yellow' ? '노랑' : '빨강'}">
        <i class="red ${light === 'red' ? 'on' : ''}"></i>
        <i class="yellow ${light === 'yellow' ? 'on' : ''}"></i>
        <i class="green ${light === 'green' ? 'on' : ''}"></i>
      </span>
    `;
  }

  function renderRiskBars(level = 2) {
    const lv = Math.max(1, Math.min(5, Number(level) || 2));
    const labels = ['', '매우 낮음', '보통', '다소 높음', '높음', '초고위험'];
    const color = lv <= 2 ? 'var(--green-dot)' : lv === 3 ? 'var(--yellow-dot)' : 'var(--red-dot)';
    let bars = '';
    for (let i = 1; i <= 5; i++) {
      bars += `<span class="rbar" style="background:${i <= lv ? color : 'var(--divider)'}"></span>`;
    }
    return `<span class="risk-wrap"><span class="risk-bars">${bars}</span><span>${labels[lv]}</span></span>`;
  }

  function sentimentMeta(s) {
    if (s === 'positive') return { cls: 'green', label: '호재' };
    if (s === 'negative') return { cls: 'red', label: '악재' };
    return { cls: 'yellow', label: '중립' };
  }

  const AI_FLUFF_RE = /분류된 이슈|우호적인 흐름입니다|모멘텀으로|관련 최신 시장 소식이 전해졌습니다|참고 이슈입니다|기존 적립식 투자 원칙|방향성과 섹터 흐름을 점검|투자심리를 지지|등락폭이 확대될 수|진입 속도를 조절할 필요|매력이 높아집니다|탄력이 제한될 수|리스크 요인입니다/i;

  function cleanNewsItem(n, fallbackTicker = '') {
    if (!n) return n;
    const title = String(n.title || '').trim();
    const etfs = Array.isArray(n.affectedEtfs) && n.affectedEtfs.length
      ? n.affectedEtfs
      : (fallbackTicker ? [fallbackTicker] : ['SPLG', 'QQQM']);
    const etfStr = etfs.slice(0, 3).join('·');
    const sent = n.sentiment || 'neutral';
    const rawSum = String(n.summary || '').trim();
    const rawWhat = String(n.digest?.what || '').trim();

    // 실제 기사 리드문(제목과 겹치지 않고 AI 상투어가 아닌 본문)만 채택
    const isRealLead = (s) => {
      if (!s || s.length < 18) return false;
      if (AI_FLUFF_RE.test(s)) return false;
      const nt = title.replace(/\s+/g, '').slice(0, 14);
      const ns = s.replace(/\s+/g, '');
      if (nt && ns.startsWith(nt)) return false;
      return true;
    };

    const lead = isRealLead(rawSum) ? rawSum : isRealLead(rawWhat) ? rawWhat : '';

    let impact = '';
    let action = '';
    if (/관세|무역|중국|전쟁|중동|유가|원유|OPEC/i.test(title)) {
      impact = sent === 'positive'
        ? `공급망·원가 압박 완화 (${etfStr} 수혜)`
        : `물가·원가 압박 확대 (에너지 XLE·금 GLD 방어, 기술주 부담)`;
      action = sent === 'positive'
        ? '계획 비중 유지 · 분할 매수 지속'
        : '레버리지 진입 금지 · XLE·GLD·SGOV 비중 점검';
    } else if (/연준|금리|FOMC|파월|물가|CPI|PCE|국채|채권|고용|실업|GDP/i.test(title)) {
      impact = sent === 'positive'
        ? `금리 부담 완화 (${etfStr}·장기채 TLT 우호)`
        : `금리 상방 압력 (${etfStr} 밸류에이션 부담, SGOV 유리)`;
      action = sent === 'positive'
        ? '10년물 하락 확인 시 QQQM·TLT 분할 진입'
        : '10년물 5% 구간 장기채 추격 보류 · SGOV 대기';
    } else if (/엔비디아|반도체|TSMC|브로드컴|AI|클라우드|나스닥|애플|마이크로소프트|구글|메타|테슬라|아마존|세일즈포스|스노우플레이크|Salesforce|Snowflake/i.test(title)) {
      impact = sent === 'positive'
        ? `AI·빅테크 실적 상향 재료 (${etfStr})`
        : sent === 'negative'
          ? `AI 성장·마진 우려 부각 (${etfStr} 단기 압박)`
          : `빅테크 경쟁·투자 구도 변화 (${etfStr} 영향)`;
      action = sent === 'negative'
        ? '실적·200일선 지지 확인 전 추격 매수 보류'
        : 'RSI 70 미만 구간에서만 분할 접근';
    } else if (/환율|달러|원달러|금값|국제금/i.test(title)) {
      impact = sent === 'positive'
        ? `환율·안전자산 안정 (${etfStr})`
        : `환율·달러 변동 확대 (${etfStr} 원화 수익률 변동)`;
      action = '원/달러 1년 하위 40% 이하 구간 분할 환전';
    } else {
      impact = sent === 'positive'
        ? `${etfStr} 실적·목표가 상향 재료`
        : sent === 'negative'
          ? `${etfStr} 단기 하락 압력 재료`
          : `${etfStr} 방향성 점검 재료`;
      action = sent === 'negative'
        ? '추격 매수 보류 · 3~4회 분할 진입'
        : '목표 가격구간(적극·적정) 확인 후 분할 매수';
    }

    const cleanSummary = lead
      ? (lead.length > 88 ? `${lead.slice(0, 87)}…` : lead)
      : impact;

    return {
      ...n,
      affectedEtfs: etfs,
      summary: cleanSummary,
      digest: {
        what: lead || title,
        impact,
        action
      }
    };
  }

  function isEnglishNewsItem(n) {
    if (n?.isEnglish) return true;
    const src = String(n?.source || '');
    const url = String(n?.url || '');
    if (/^(bloomberg|cnbc|wsj|reuters|marketwatch|financial times|ft|yahoo|barron|seeking)/i.test(src.trim())) return true;
    if (/bloomberg\.com|wsj\.com|cnbc\.com|marketwatch\.com|reuters\.com|ft\.com|finance\.yahoo\.com|barrons\.com/i.test(url)) return true;
    return false;
  }

  function buildNewsLinksHtml(n) {
    const rawUrl = String(n?.url || '').trim();
    const hasHttp = /^https?:\/\//i.test(rawUrl);
    const title = String(n?.title || '').trim();
    const naverKw = title
      .replace(/[\[\]"'“”‘’()…,.!?·]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 2)
      .slice(0, 5)
      .join(' ');
    const naverUrl = `https://search.naver.com/search.naver?where=news&query=${encodeURIComponent(naverKw || '미국 증시')}`;

    if (isEnglishNewsItem(n)) {
      const gTransUrl = hasHttp
        ? `https://translate.google.com/translate?sl=en&tl=ko&u=${encodeURIComponent(rawUrl)}`
        : naverUrl;
      return `
        <div class="news-link-row">
          <a class="news-read-btn primary" href="${esc(gTransUrl)}" target="_blank" rel="noopener noreferrer">한글 번역 전문 ↗</a>
          <a class="news-read-btn" href="${esc(naverUrl)}" target="_blank" rel="noopener noreferrer">국내 관련 기사 ↗</a>
        </div>
      `;
    }
    if (hasHttp) {
      return `
        <div class="news-link-row">
          <a class="news-read-btn primary" href="${esc(rawUrl)}" target="_blank" rel="noopener noreferrer">한국어 원문 보기 ↗</a>
        </div>
      `;
    }
    return '';
  }

  // 기사별 3포인트 인앱 요약본 반환
  function getNewsDigest(n, fallbackTicker = '') {
    const cleaned = cleanNewsItem(n, fallbackTicker);
    return cleaned.digest;
  }

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ==================== 인터랙티브 SVG 라인 차트 ====================
  function mountLineChart(containerEl, points, opts = {}) {
    if (!containerEl || !points || points.length < 2) return;
    const valueKey = opts.valueKey || 'close';
    const maKey = opts.maKey || null;
    const prefix = opts.prefix !== undefined ? opts.prefix : '$';
    const suffix = opts.suffix !== undefined ? opts.suffix : '';
    const color = opts.color || '#3182f6';

    const vals = points.map((p) => Number(p[valueKey]));
    const maVals = maKey ? points.map((p) => Number(p[maKey])).filter((v) => !Number.isNaN(v)) : [];
    const all = [...vals, ...maVals];
    const min = Math.min(...all) * 0.992;
    const max = Math.max(...all) * 1.008;
    const span = max - min || 1;

    const W = 520;
    const H = 180;
    const padL = suffix === '원' ? 56 : 48;
    const padR = 12;
    const padT = 12;
    const padB = 24;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const gx = (i) => padL + (i / (points.length - 1)) * plotW;
    const gy = (v) => padT + (1 - (v - min) / span) * plotH;

    const linePts = points.map((p, i) => `${gx(i).toFixed(1)},${gy(p[valueKey]).toFixed(1)}`);
    const areaD = `M ${gx(0).toFixed(1)},${(padT + plotH).toFixed(1)} L ${linePts.join(' L ')} L ${gx(points.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

    let maSvg = '';
    if (maKey && maVals.length === points.length) {
      const maPts = points.map((p, i) => `${gx(i).toFixed(1)},${gy(p[maKey]).toFixed(1)}`).join(' ');
      maSvg = `<polyline fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4" points="${maPts}" />`;
    }

    let gridSvg = '';
    for (let g = 0; g <= 2; g++) {
      const ratio = g / 2;
      const y = padT + ratio * plotH;
      const lv = max - ratio * span;
      gridSvg += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.08" stroke-width="1" />
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#8b95a1" font-size="10.5">${prefix}${lv.toFixed(lv >= 100 ? 0 : 1)}${suffix}</text>
      `;
    }

    const mid = Math.floor(points.length / 2);
    const xSvg = [
      { idx: 0, anchor: 'start' },
      { idx: mid, anchor: 'middle' },
      { idx: points.length - 1, anchor: 'end' }
    ]
      .map(({ idx, anchor }) => `<text x="${gx(idx).toFixed(1)}" y="${H - 5}" text-anchor="${anchor}" fill="#8b95a1" font-size="10.5">${points[idx].date.slice(2)}</text>`)
      .join('');

    const gid = `g_${Math.random().toString(36).slice(2, 8)}`;
    containerEl.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block; touch-action:pan-y;">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.16" />
            <stop offset="100%" stop-color="${color}" stop-opacity="0.0" />
          </linearGradient>
        </defs>
        ${gridSvg}
        <path d="${areaD}" fill="url(#${gid})" />
        ${maSvg}
        <polyline fill="none" stroke="${color}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" points="${linePts.join(' ')}" />
        <line class="h-line" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="#8b95a1" stroke-dasharray="3 3" style="display:none;" />
        <circle class="h-dot" cx="0" cy="0" r="4.5" fill="${color}" stroke="#fff" stroke-width="2" style="display:none;" />
        ${xSvg}
      </svg>
      <div class="chart-tooltip"></div>
    `;

    const svg = $('svg', containerEl);
    const hLine = $('.h-line', svg);
    const hDot = $('.h-dot', svg);
    const tip = $('.chart-tooltip', containerEl);

    const onMove = (clientX) => {
      const rect = svg.getBoundingClientRect();
      const relX = ((clientX - rect.left) / rect.width) * W;
      const ratio = Math.max(0, Math.min(1, (relX - padL) / plotW));
      const idx = Math.round(ratio * (points.length - 1));
      const pt = points[idx];
      const cx = gx(idx);
      const cy = gy(pt[valueKey]);

      hLine.setAttribute('x1', cx);
      hLine.setAttribute('x2', cx);
      hLine.style.display = 'block';
      hDot.setAttribute('cx', cx);
      hDot.setAttribute('cy', cy);
      hDot.style.display = 'block';

      tip.innerHTML = `${pt.date} · <strong>${prefix}${Number(pt[valueKey]).toLocaleString('ko-KR')}${suffix}</strong>`;
      tip.style.display = 'block';
      const pxX = (cx / W) * rect.width;
      const pxY = (cy / H) * rect.height;
      const leftSide = pxX > rect.width * 0.6;
      tip.style.left = `${leftSide ? Math.max(4, pxX - tip.offsetWidth - 10) : pxX + 10}px`;
      tip.style.top = `${Math.max(2, pxY - 22)}px`;
    };

    const onLeave = () => {
      hLine.style.display = 'none';
      hDot.style.display = 'none';
      tip.style.display = 'none';
    };

    svg.addEventListener('mousemove', (e) => onMove(e.clientX));
    svg.addEventListener('mouseleave', onLeave);
    svg.addEventListener('touchmove', (e) => {
      if (e.touches[0]) onMove(e.touches[0].clientX);
    }, { passive: true });
    svg.addEventListener('touchend', onLeave);
  }

  // ==================== 데일리 브리핑용 미니 SVG 시각화 헬퍼 ====================
  // 1) 기준선(평균/목표) 포함 미니 스파크라인 SVG
  function renderMiniTrendSvg(values, refVal, strokeColor, refLabel) {
    if (!values || values.length < 2) return '';
    const all = refVal != null ? [...values, refVal] : values;
    const min = Math.min(...all);
    const max = Math.max(...all);
    const pad = (max - min || 1) * 0.16;
    const lo = min - pad;
    const hi = max + pad;
    const span = hi - lo || 1;
    const W = 220;
    const H = 56;
    const gx = (i) => 6 + (i / (values.length - 1)) * (W - 14);
    const gy = (v) => 8 + (1 - (v - lo) / span) * (H - 16);

    const pts = values.map((v, i) => `${gx(i).toFixed(1)},${gy(v).toFixed(1)}`);
    const area = `M ${gx(0).toFixed(1)},${H - 4} L ${pts.join(' L ')} L ${gx(values.length - 1).toFixed(1)},${H - 4} Z`;
    const lastX = gx(values.length - 1).toFixed(1);
    const lastY = gy(values[values.length - 1]).toFixed(1);
    const gid = `mt_${Math.random().toString(36).slice(2, 8)}`;

    let refSvg = '';
    if (refVal != null) {
      const ry = gy(refVal).toFixed(1);
      refSvg = `
        <line x1="4" y1="${ry}" x2="${W - 4}" y2="${ry}" stroke="#3182f6" stroke-width="1.2" stroke-dasharray="3 3" stroke-opacity="0.75" />
        ${refLabel ? `<text x="${W - 6}" y="${Math.max(10, Number(ry) - 3)}" text-anchor="end" fill="#3182f6" font-size="9.5" font-weight="700">${esc(refLabel)}</text>` : ''}
      `;
    }

    return `
      <svg class="mini-viz-svg" viewBox="0 0 ${W} ${H}" width="100%" height="56" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.22" />
            <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        <path d="${area}" fill="url(#${gid})" />
        ${refSvg}
        <polyline fill="none" stroke="${strokeColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(' ')}" />
        <circle cx="${lastX}" cy="${lastY}" r="4" fill="${strokeColor}" stroke="var(--surface)" stroke-width="2" />
      </svg>
    `;
  }

  // 2) 공포·탐욕 반원형 계기판 SVG (CNN 공식 데이터 전용 · 미수신 시 추정 금지)
  function renderFearGreedGaugeSvg(score) {
    const valid = score != null && score !== '' && Number.isFinite(Number(score));
    const val = valid ? Math.max(0, Math.min(100, Number(score))) : null;
    const W = 220;
    const H = 84;
    const cx = 110;
    const cy = 68;
    const r = 54;

    const arcPath = (startPct, endPct) => {
      const a1 = Math.PI * (1 - startPct / 100);
      const a2 = Math.PI * (1 - endPct / 100);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy - r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2);
      const y2 = cy - r * Math.sin(a2);
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    };

    if (!valid) {
      return `
        <svg class="mini-viz-svg" viewBox="0 0 ${W} ${H}" width="100%" height="82" aria-hidden="true">
          <path d="${arcPath(0, 28)}" fill="none" stroke="#f04452" stroke-width="10" stroke-linecap="round" opacity="0.28" />
          <path d="${arcPath(31, 69)}" fill="none" stroke="#ff9f0a" stroke-width="10" stroke-linecap="round" opacity="0.25" />
          <path d="${arcPath(72, 100)}" fill="none" stroke="#00c471" stroke-width="10" stroke-linecap="round" opacity="0.28" />
          <text x="${cx}" y="${cy - 18}" text-anchor="middle" fill="var(--ink-3)" font-size="18" font-weight="800">-</text>
          <text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="var(--ink-3)" font-size="10.5" font-weight="700">CNN 미수신</text>
          <text x="44" y="${H - 1}" text-anchor="middle" fill="var(--ink-3)" font-size="9.5">0 공포</text>
          <text x="176" y="${H - 1}" text-anchor="middle" fill="var(--ink-3)" font-size="9.5">100 탐욕</text>
        </svg>
      `;
    }

    const angleRad = Math.PI * (1 - val / 100);
    const px = cx + r * Math.cos(angleRad);
    const py = cy - r * Math.sin(angleRad);
    const label = val <= 25 ? '극단 공포' : val <= 45 ? '공포' : val <= 55 ? '중립' : val <= 75 ? '탐욕' : '극단 탐욕';
    const valColor = val <= 25 ? '#f04452' : val <= 45 ? '#ff9f0a' : val <= 55 ? '#64748b' : '#00c471';

    return `
      <svg class="mini-viz-svg" viewBox="0 0 ${W} ${H}" width="100%" height="82" aria-hidden="true">
        <path d="${arcPath(0, 28)}" fill="none" stroke="#f04452" stroke-width="10" stroke-linecap="round" opacity="0.88" />
        <path d="${arcPath(31, 69)}" fill="none" stroke="#ff9f0a" stroke-width="10" stroke-linecap="round" opacity="0.65" />
        <path d="${arcPath(72, 100)}" fill="none" stroke="#00c471" stroke-width="10" stroke-linecap="round" opacity="0.88" />
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="${valColor}" stroke="#fff" stroke-width="2.5" />
        <text x="${cx}" y="${cy - 18}" text-anchor="middle" fill="${valColor}" font-size="20" font-weight="800">${Math.round(val)}</text>
        <text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="var(--ink-2)" font-size="10.5" font-weight="700">${label}</text>
        <text x="44" y="${H - 1}" text-anchor="middle" fill="var(--ink-3)" font-size="9.5">0 공포</text>
        <text x="176" y="${H - 1}" text-anchor="middle" fill="var(--ink-3)" font-size="9.5">100 탐욕</text>
      </svg>
    `;
  }

  // ==================== 1. 오늘의 결론 & 시각화 데일리 브리핑 ====================
  function formatKstFromDate(dateInput) {
    const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
    if (!d || Number.isNaN(d.getTime())) return null;
    const kst = new Date(d.getTime() + (d.getTimezoneOffset() + 540) * 60000);
    const m = String(kst.getMonth() + 1).padStart(2, '0');
    const day = String(kst.getDate()).padStart(2, '0');
    const hh = String(kst.getHours()).padStart(2, '0');
    const mm = String(kst.getMinutes()).padStart(2, '0');
    return `${m}.${day} ${hh}:${mm}`;
  }

  function renderOverview() {
    const { meta, overview, fx, macro } = state.data;
    const realProvidedTime = formatKstFromDate(meta.updatedAt);
    const isWorkerLive = meta.liveEngine === 'worker';
    $('#updatedLabel').textContent = realProvidedTime
      ? isWorkerLive
        ? `실시간 ${realProvidedTime} · LIVE`
        : `자료 ${realProvidedTime} · 15분 자동`
      : meta.updatedLabel;
    const sourceBase =
      isWorkerLive
        ? '실시간 중계 연결됨'
        : meta.fxProvidedLabel
          ? `환율 ${meta.fxProvidedLabel} 제공`
          : meta.sourceMode === 'live'
            ? '15분 자동수집'
            : '기준 스냅샷';
    $('#sourceModeBadge').textContent = `${sourceBase} · v46`;
    $('#heroHeadline').textContent = overview.headline || '우량 지수·배당 분할 매수';
    const subEl = $('#heroSubline');
    if (subEl) subEl.textContent = overview.subHeadline || '';

    const cpiInd = macro.indicators.find((i) => i.id === 'cpi');
    const gdpInd = macro.indicators.find((i) => i.id === 'gdp');
    const vixInd = macro.indicators.find((i) => i.id === 'vix');
    const us10yInd = macro.indicators.find((i) => i.id === 'us10y');
    const oilInd = macro.indicators.find((i) => i.id === 'oil');

    // 1) 환율 시각화 데이터
    const fxVals = (fx.history || []).map((p) => Number(p.value));
    const fxAvg = fxVals.length ? +(fxVals.reduce((a, b) => a + b, 0) / fxVals.length).toFixed(1) : fx.ma60;
    const fxFromHigh = +(fx.usdKrw - fx.high52w).toFixed(1);
    const fxStroke = fx.light === 'green' ? '#00c471' : fx.light === 'yellow' ? '#ff9f0a' : '#f04452';
    const fxPosLabel = fx.percentile1Y <= 40 ? '저평가' : fx.percentile1Y <= 70 ? '중립' : '고점권';

    // 2) 시장 심리(CNN 공식 공포탐욕 + VIX) 시각화 데이터
    const hasCnnOfficial = overview.marketSentiment.fearGreedSource === 'CNN 공식' && Number.isFinite(Number(overview.marketSentiment.fearGreed));
    const fgVal = hasCnnOfficial ? Number(overview.marketSentiment.fearGreed) : null;
    const fgSourceHint = hasCnnOfficial
      ? `CNN 공식${overview.marketSentiment.fearGreedPrev != null ? ` · 전일 ${Math.round(overview.marketSentiment.fearGreedPrev)}` : ''}`
      : 'CNN 공식 대기 (Worker v7)';
    const vixCur = Number(overview.marketSentiment.vix) || 20;
    const vixPrev = vixInd ? parseFloat(String(vixInd.prev).replace(/[^0-9.\-]/g, '')) || vixCur : vixCur;
    const vixDiff = +(vixCur - vixPrev).toFixed(1);
    const vixBarPct = Math.min(100, Math.round((vixCur / 40) * 100)); // 0~40 스케일, 20이 50%

    // 3) 미국 금리·유가·경기 (실시간 10년물 + WTI + CPI/GDP)
    const us10yNum = Number(us10yInd?.numValue) || 4.85;
    const oilNum = Number(oilInd?.numValue) || 83.4;
    const cpiNum = Number(cpiInd?.numValue) || 3.8;
    const gdpNum = Number(gdpInd?.numValue) || 4.3;
    const us10yVals = (us10yInd?.history || []).map((p) => Number(p.value));
    const us10yColor = us10yNum >= 5.0 ? '#f04452' : us10yNum >= 4.5 ? '#ff9f0a' : '#00c471';
    const oilBarPct = Math.min(100, Math.round((oilNum / 110) * 100));
    const cpiBarPct = Math.min(100, Math.round((cpiNum / 6) * 100));

    $('#overviewSignals').innerHTML = `
      <!-- 카드 1: 환전 타이밍 (1년 추이 + 최저~최고 위치 바) -->
      <button class="logic-cell viz-card" type="button" data-goto="fx">
        <div class="logic-top">
          <span class="logic-label">1. 환전 (원/달러)</span>
          <span class="status-pill ${overview.fxSignal.light}"><i class="sdot ${overview.fxSignal.light}"></i>${esc(overview.fxSignal.label)}</span>
        </div>
        <div class="viz-val-row num">
          <span class="logic-val">${fx.usdKrw.toLocaleString('ko-KR')}원</span>
          <span class="viz-delta ${fxFromHigh <= 0 ? 'good' : 'bad'}">고점비 ${fxFromHigh}원</span>
        </div>
        <div class="viz-chart-box">
          ${renderMiniTrendSvg(fxVals, fxAvg, fxStroke, `1년평균 ${Math.round(fxAvg)}`)}
        </div>
        <div class="mini-range-wrap num">
          <div class="mini-range-bar">
            <div class="mini-range-fill" style="width:${fx.percentile1Y}%; background:${fxStroke};"></div>
            <div class="mini-range-dot" style="left:${fx.percentile1Y}%;"></div>
          </div>
          <div class="mini-range-labels">
            <span>최저 ${Math.round(fx.low52w)}</span>
            <strong>하위 ${fx.percentile1Y}% (${fxPosLabel})</strong>
            <span>최고 ${Math.round(fx.high52w)}</span>
          </div>
        </div>
      </button>

      <!-- 카드 2: 시장 심리 (CNN 공식 반원 계기판 + VIX 변동성 막대) -->
      <button class="logic-cell viz-card" type="button" data-goto="macro-vix">
        <div class="logic-top">
          <span class="logic-label">2. 시장 심리</span>
          <span class="status-pill ${overview.marketSentiment.light}"><i class="sdot ${overview.marketSentiment.light}"></i>${esc(overview.marketSentiment.label)}</span>
        </div>
        <div class="viz-gauge-box">
          ${renderFearGreedGaugeSvg(fgVal)}
        </div>
        <div class="vix-compare num">
          <div class="vix-compare-head">
            <span>공포 VIX <strong>${vixCur}</strong> <small style="color:var(--ink-3); font-weight:500;">(${esc(fgSourceHint)})</small></span>
            <span class="${vixDiff > 0 ? 'bad' : 'good'}">전일비 ${vixDiff > 0 ? '+' : ''}${vixDiff} · 경계 20</span>
          </div>
          <div class="ref-bar-track">
            <div class="ref-bar-fill" style="width:${vixBarPct}%; background:${vixCur >= 25 ? '#f04452' : vixCur >= 18 ? '#ff9f0a' : '#00c471'};"></div>
            <div class="ref-bar-tick" style="left:50%;" title="경계선 20"></div>
          </div>
        </div>
      </button>

      <!-- 카드 3: 미국 금리·유가·경기 (실시간 10년물 추이 + 유가/물가 막대) -->
      <button class="logic-cell viz-card" type="button" data-goto="macro">
        <div class="logic-top">
          <span class="logic-label">3. 미국 금리·물가</span>
          <span class="status-pill ${overview.macroSignal.light}"><i class="sdot ${overview.macroSignal.light}"></i>${esc(overview.macroSignal.label)}</span>
        </div>
        <div class="viz-val-row num">
          <span class="logic-val">10년물 ${us10yNum.toFixed(2)}%</span>
          <span class="viz-delta ${us10yNum >= 5.0 ? 'bad' : us10yNum >= 4.5 ? '' : 'good'}">${us10yNum >= 5.0 ? '5% 돌파' : `성장 ${gdpNum}%`}</span>
        </div>
        <div class="viz-chart-box">
          ${renderMiniTrendSvg(us10yVals.length >= 2 ? us10yVals : [4.3, us10yNum], 4.5, us10yColor, '경계 4.5%')}
        </div>
        <div class="dual-bars num">
          <div class="dual-bar-row">
            <span>유가 <strong>$${oilNum.toFixed(1)}</strong></span>
            <div class="ref-bar-track">
              <div class="ref-bar-fill" style="width:${oilBarPct}%; background:${oilNum >= 85 ? '#f04452' : oilNum >= 78 ? '#ff9f0a' : '#00c471'};"></div>
              <div class="ref-bar-tick" style="left:72.7%;" title="경계 $80"></div>
            </div>
            <em class="${oilNum >= 85 ? 'bad' : oilNum <= 76 ? 'good' : ''}">${oilNum >= 85 ? '고유가' : oilNum >= 78 ? '경계' : '안정'}</em>
          </div>
          <div class="dual-bar-row">
            <span>물가 <strong>${cpiNum}%</strong></span>
            <div class="ref-bar-track">
              <div class="ref-bar-fill" style="width:${cpiBarPct}%; background:${cpiNum >= 3.2 ? '#f04452' : cpiNum >= 2.5 ? '#ff9f0a' : '#00c471'};"></div>
              <div class="ref-bar-tick" style="left:33.3%;" title="목표 2%"></div>
            </div>
            <em class="${cpiNum >= 3.2 ? 'bad' : 'good'}">${cpiNum >= 3.2 ? '높음' : '안정'}</em>
          </div>
        </div>
      </button>
    `;

    $$('.logic-cell').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.goto;
        if (t === 'macro-vix') location.href = './macro.html?id=vix&from=dashboard';
        else if (t && t !== 'dashboard') switchTab(t);
      });
    });

    // 핵심 행동 3줄 (실시간 수치 + 종목 바로가기)
    const actions = overview.todayActions || [
      { tag: '환전', light: fx.light, text: `${Math.round(fx.usdKrw).toLocaleString('ko-KR')}원 · 분할 환전`, tickers: ['SGOV'] },
      { tag: '매수', light: 'green', text: '우량 지수·배당 분할 매수', tickers: ['SPLG', 'SCHD', 'VT'] },
      { tag: '주의', light: 'red', text: '3배 레버리지 추격 금지', tickers: ['SOXL', 'TQQQ', 'NRGU'] }
    ];
    const actEl = $('#todayActionList');
    if (actEl) {
      actEl.innerHTML = actions
        .map(
          (a) => `
        <div class="today-action-row">
          <div class="ta-left">
            <span class="status-pill ${a.light}"><i class="sdot ${a.light}"></i>${esc(a.tag)}</span>
            <span class="ta-text">${esc(a.text)}</span>
          </div>
          <div class="ta-chips">
            ${(a.tickers || []).map((tk) => `<button class="etf-chip ${a.light === 'red' ? 'red-chip' : ''}" type="button" data-quick-etf="${tk}">${tk}</button>`).join('')}
          </div>
        </div>
      `
        )
        .join('');

      $$('[data-quick-etf]', actEl).forEach((btn) => {
        btn.addEventListener('click', () => openEtfDrawer(btn.dataset.quickEtf));
      });
    }
  }

  // ==================== 1-2. 추천 ETF & 성향별 포트폴리오 조합 (내 투자 > 추천 조합 탭) ====================
  function renderRecommendationsInto(containerEl) {
    const rec = state.data.overview?.recommendations;
    if (!rec || !containerEl) return;

    const fxRate = state.data.fx.usdKrw;
    const etfMap = new Map(state.data.etfs.map((e) => [e.ticker, e]));
    const portfolios = rec.portfolios || [];
    const active = portfolios.find((p) => p.id === state.selectedComboId) || portfolios[0];
    if (!active) return;

    const colors = ['#3182f6', '#00c471', '#ff9f0a', '#8b5cf6', '#f04452'];
    const budget = Math.max(0, Number(state.comboBudgetKrw) || 0);

    containerEl.innerHTML = `
      <div class="surface">
        <div class="list-header" style="margin-bottom:14px;">
          <div>
            <h2 class="section-title">지금 장세 추천 ETF TOP 3</h2>
            <p class="section-sub">실시간 환율·금리·유가와 종목 매력도 점수 기준 상위 3종</p>
          </div>
        </div>
        <div class="top-picks-grid" style="margin-bottom:0;">
          ${(rec.topPicks || [])
            .map((p, idx) => {
              const e = etfMap.get(p.ticker);
              return `
              <button class="top-pick-card" type="button" data-rec-etf="${p.ticker}">
                <div class="tp-head">
                  <span class="tp-rank">추천 ${idx + 1}</span>
                  <span class="status-pill green">${esc(p.role)}</span>
                </div>
                <div class="tp-main num">
                  <strong>${p.ticker}</strong>
                  <span>${e ? fmtUsd(e.price) : ''}</span>
                </div>
                <div class="tp-name">${e ? esc(e.krName) : ''}</div>
                <p class="tp-reason">${esc(p.reason)}</p>
              </button>
            `;
            })
            .join('')}
        </div>
      </div>

      <div class="surface">
        <div class="combo-head">
          <div>
            <h2 class="section-title">성향별 추천 운용 조합</h2>
            <p class="section-sub">예산 입력 시 종목별 매수 금액·수량 자동 계산</p>
          </div>
          <div class="signal-seg" id="comboTabBtns">
            ${portfolios
              .map(
                (p) => `<button class="seg-btn ${p.id === active.id ? 'active' : ''}" type="button" data-combo="${p.id}">${esc(p.name.split('·')[0].trim())}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="combo-box" style="margin-top:12px;">
          <div class="combo-meta-row">
            <span class="status-pill ${active.light}"><i class="sdot ${active.light}"></i>${esc(active.name)}</span>
            <span class="news-meta">예상 배당 <strong>${esc(active.expectedYield)}</strong> · 위험도 <strong>${esc(active.riskText)}</strong></span>
          </div>
          <p class="combo-desc">${esc(active.summary)}</p>

          <div class="alloc-bar">
            ${active.allocations.map((a, i) => `<div style="width:${a.pct}%; background:${colors[i % colors.length]};"></div>`).join('')}
          </div>

          <div class="combo-budget-row">
            <label for="comboBudgetInput">내 투자 예산 (원)</label>
            <div class="krw-input-wrap" style="max-width:210px; width:100%;">
              <input type="text" inputmode="numeric" id="comboBudgetInput" value="${fmtComma(budget)}" />
              <span class="krw-unit-suffix">원</span>
            </div>
          </div>

          <div class="combo-alloc-list num" id="comboAllocList"></div>
        </div>
      </div>
    `;

    $$('[data-rec-etf]', containerEl).forEach((b) => {
      b.addEventListener('click', () => openEtfDrawer(b.dataset.recEtf));
    });

    const renderAllocRows = (krwBudget) => {
      $('#comboAllocList', containerEl).innerHTML = active.allocations
        .map((a, i) => {
          const e = etfMap.get(a.ticker);
          const allocKrw = Math.round((krwBudget * a.pct) / 100);
          const shares = e ? allocKrw / fxRate / e.price : 0;
          return `
          <div class="combo-alloc-row" data-combo-etf="${a.ticker}" role="button" tabindex="0">
            <div style="display:flex; align-items:center; gap:8px; min-width:0;">
              <i class="sdot" style="background:${colors[i % colors.length]};"></i>
              <strong>${a.ticker}</strong>
              <span class="news-meta">${esc(a.role)}</span>
            </div>
            <div style="text-align:right; flex-shrink:0;">
              <strong>${a.pct}%</strong>
              <span class="news-meta"> · ${fmtKrw(allocKrw)}${e ? ` (약 ${shares.toFixed(1)}주)` : ''}</span>
            </div>
          </div>
        `;
        })
        .join('');

      $$('[data-combo-etf]', containerEl).forEach((el) => {
        el.addEventListener('click', () => openEtfDrawer(el.dataset.comboEtf));
      });
    };

    renderAllocRows(budget);

    $('#comboBudgetInput', containerEl).addEventListener('input', (ev) => {
      const num = parseKrwInput(ev.target.value);
      ev.target.value = num > 0 ? fmtComma(num) : '';
      state.comboBudgetKrw = num;
      renderAllocRows(state.comboBudgetKrw);
    });

    $$('#comboTabBtns .seg-btn', containerEl).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedComboId = btn.dataset.combo;
        renderRecommendationsInto(containerEl);
      });
    });
  }

  // ==================== 2. 미국 ETF (24종) & 미국주식 (20종) 신호등 별도 탭 리스트 ====================
  const MARKET_CATEGORIES = {
    etf: [
      { key: '전체', label: '전체' },
      { key: '관심', label: '★ 관심' },
      { key: '대표지수', label: '대표지수' },
      { key: '배당·인컴', label: '배당·인컴' },
      { key: '기술·반도체', label: '기술·반도체' },
      { key: '채권·금', label: '채권·금·원유' },
      { key: '레버리지', label: '레버리지 3x' }
    ],
    stock: [
      { key: '전체', label: '전체' },
      { key: '관심', label: '★ 관심' },
      { key: '빅테크·AI', label: '빅테크·AI' },
      { key: '반도체·SW', label: '반도체·SW' },
      { key: '배당·가치', label: '배당·가치' },
      { key: '헬스·에너지·방산', label: '헬스·에너지·방산' }
    ]
  };

  function renderCategoryPills() {
    const wrap = $('#categoryFilters');
    if (!wrap) return;
    const isStock = state.marketType === 'stock';
    const cats = MARKET_CATEGORIES[isStock ? 'stock' : 'etf'];
    if (!cats.some((c) => c.key === state.category)) state.category = '전체';

    wrap.innerHTML = cats
      .map((c) => `<button class="pill ${state.category === c.key ? 'active' : ''}" data-category="${c.key}" type="button">${c.label}</button>`)
      .join('');

    $$('.pill', wrap).forEach((p) => {
      p.addEventListener('click', () => {
        state.category = p.dataset.category;
        $$('.pill', wrap).forEach((x) => x.classList.toggle('active', x === p));
        renderEtfList();
      });
    });

    const titleEl = $('#marketListTitle');
    const subEl = $('#marketListSub');
    const searchEl = $('#etfSearchInput');
    if (titleEl) titleEl.textContent = isStock ? '미국주식 신호등' : '미국 ETF 신호등';
    if (subEl) {
      const cnt = isStock ? (state.data?.stocks || []).length : (state.data?.etfs || []).length;
      subEl.textContent = isStock
        ? `미국 개별주 ${cnt}종 · 클릭 시 200일선 추세·가격구간·실적 유의점·한글 기사 표시`
        : `미국 핵심 ETF ${cnt}종 · 클릭 시 추세·가격구간·6대 객관 기준·한글 기사 표시`;
    }
    if (searchEl) {
      searchEl.placeholder = isStock
        ? 'NVDA, 엔비디아, AAPL, MSFT, TSLA, 팔란티어, 리얼티인컴 검색'
        : 'SOXL, NRGU, VT, QQQM, IEF, SGOV, 유가, 배당 검색';
    }

    $$('#marketAssetTabs .market-tab').forEach((btn) => {
      const active = btn.dataset.market === state.marketType;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function getFilteredEtfs() {
    const q = state.searchQuery.trim().toLowerCase();
    const source = state.marketType === 'stock' ? state.data.stocks || [] : state.data.etfs || [];
    let list = [...source];
    if (state.category === '관심') list = list.filter((e) => state.favs.includes(e.ticker));
    else if (state.category !== '전체') list = list.filter((e) => e.category === state.category);

    if (state.lightFilter !== 'all') list = list.filter((e) => e.light === state.lightFilter);
    if (q) {
      list = list.filter(
        (e) =>
          e.ticker.toLowerCase().includes(q) ||
          e.krName.toLowerCase().includes(q) ||
          e.name.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      );
    }

    const posCnt = (e) => (e.news || []).filter((n) => n.sentiment === 'positive').length;
    const yld = (e) => parseFloat(String(e.dividendYield || '0').replace('%', '')) || 0;

    list.sort((a, b) => {
      if (state.sortBy === 'changeDesc' || state.sortBy === 'flowBuy') return b.changePct - a.changePct;
      if (state.sortBy === 'changeAsc' || state.sortBy === 'flowSell') return a.changePct - b.changePct;
      if (state.sortBy === 'mdd') return a.mddFromHigh - b.mddFromHigh;
      if (state.sortBy === 'news') return posCnt(b) - posCnt(a);
      if (state.sortBy === 'yield') return yld(b) - yld(a);
      if (state.sortBy === 'change') return b.changePct - a.changePct;
      return b.score - a.score;
    });
    return list;
  }

  function renderEtfList() {
    const listEl = $('#etfGrid');
    const fxRate = state.data.fx.usdKrw;
    const tabEtfCount = $('#tabEtfCount');
    const tabStockCount = $('#tabStockCount');
    if (tabEtfCount) tabEtfCount.textContent = (state.data.etfs || []).length;
    if (tabStockCount) tabStockCount.textContent = (state.data.stocks || []).length;

    renderCategoryPills();
    const list = getFilteredEtfs();
    $('#etfCountLabel').textContent = list.length;

    if (!list.length) {
      const label = state.marketType === 'stock' ? '미국주식' : 'ETF';
      listEl.innerHTML = `<div style="padding:36px 0; text-align:center; color:var(--ink-3); font-size:0.9rem;">${state.category === '관심' ? `관심 종목(☆)을 눌러 ${label}을 추가하세요.` : `조건에 맞는 ${label}이 없습니다.`}</div>`;
      return;
    }

    listEl.innerHTML = list
      .map((e) => {
        const up = e.changePct >= 0;
        const isFav = state.favs.includes(e.ticker);
        const isLev = e.category === '레버리지' || ['SOXL', 'TQQQ', 'NRGU', 'SQQQ'].includes(e.ticker);
        const isCash = e.ticker === 'SGOV' || e.ticker === 'SHY';
        const aboveMa = (Number(e.ma200DiffPct) || 0) >= 0;
        const trendCls = isLev ? 'down' : isCash ? 'up' : aboveMa ? 'up' : 'down';
        const trendTag = isLev ? '3배 고위험' : isCash ? '달러 파킹' : aboveMa ? '상승추세' : '200일선↓';
        return `
        <div class="etf-row" data-ticker="${e.ticker}" role="button" tabindex="0">
          <div class="etf-row-left">
            <button class="star-btn ${isFav ? 'active' : ''}" type="button" data-fav="${e.ticker}" aria-label="${e.ticker} 관심 종목">${isFav ? '★' : '☆'}</button>
            <div class="ticker-avatar ${categoryClass(e.category)}${e.ticker.length >= 5 ? ' long-ticker' : ''}">${e.ticker}</div>
            <div class="etf-name-col">
              <div class="etf-name-top">
                <strong>${esc(e.krName)}</strong>
                <span class="etf-ticker-sub">${e.ticker}</span>
              </div>
              <div class="etf-meta-line">
                <span class="status-pill ${e.light} mobile-only-badge"><i class="sdot ${e.light}"></i>${esc(e.actionBadge)} ${e.score}</span>
                <span class="flow-mini ${trendCls}">${esc(trendTag)}</span>
                <span class="news-mini-stat num">
                  <span>고점비 ${e.mddFromHigh}%</span>
                  <span>RSI ${e.rsi14}</span>
                </span>
              </div>
            </div>
          </div>

          <div class="etf-row-mid">
            ${renderTrafficMini(e.light)}
            <span class="status-pill ${e.light}">${esc(e.actionBadge)} · ${e.score}점</span>
          </div>

          <div class="etf-row-right num">
            <span class="row-price">${fmtUsd(e.price)}</span>
            <span class="row-delta ${up ? 'up' : 'down'}">${fmtPct(e.changePct)}</span>
            <span class="row-krw">${fmtKrw(e.price * fxRate)}</span>
          </div>
        </div>
      `;
      })
      .join('');

    $$('.star-btn', listEl).forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        toggleFav(btn.dataset.fav);
      });
    });

    $$('.etf-row', listEl).forEach((row) => {
      const open = () => openEtfDrawer(row.dataset.ticker);
      row.addEventListener('click', open);
      row.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          open();
        }
      });
    });
  }

  // ==================== 3. ETF · 미국주식 상세 시트 (6가지 근거 + 매력 가격구간 + 전략) ====================
  function openEtfDrawer(ticker) {
    const etf = getAllAssets().find((e) => e.ticker === ticker);
    if (!etf) return;
    state.selectedTicker = ticker;
    state.drawerNewsFilter = 'all';
    state.drawerChartRange = '1Y';

    $('#drawerTickerTitle').textContent = `${etf.ticker} · ${etf.krName}`;
    $('#drawerCategory').textContent = etf.assetType === 'stock' ? `미국주식 · ${etf.category}` : etf.category;
    updateDrawerFavBtn();

    renderDrawerContent(etf);
    $('#etfModalBackdrop').classList.add('open');
    $('#etfModalBackdrop').setAttribute('aria-hidden', 'false');
    $('#drawerBody').scrollTop = 0;
    requestAnimationFrame(() => { $('#drawerBody').scrollTop = 0; });
    document.body.style.overflow = 'hidden';

    // Cloudflare 실시간 중계기 연결 시, 열린 종목의 오늘 최신 뉴스를 백그라운드로 즉시 갱신
    refreshAssetNewsViaWorker(etf);
  }

  function closeEtfDrawer() {
    $('#drawerBody').scrollTop = 0;
    $('#etfModalBackdrop').classList.remove('open');
    $('#etfModalBackdrop').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderDrawerContent(etf) {
    const fx = state.data.fx;
    const fxRate = fx.usdKrw;
    const up = etf.changePct >= 0;
    const pos = etf.news.filter((n) => n.sentiment === 'positive').length;
    const neg = etf.news.filter((n) => n.sentiment === 'negative').length;

    // 52주 저점~고점 중 현재 가격 위치(%)
    const rangeSpan = Math.max(0.01, etf.high52w - etf.low52w);
    const pos52w = Math.round(((etf.price - etf.low52w) / rangeSpan) * 100);

    // 5가지 객관적 판단 근거
    const priceStatus = etf.mddFromHigh <= -5 ? { l: 'green', t: '할인 구간' } : etf.riskLevel === 1 ? { l: 'green', t: '원금 안정' } : { l: 'yellow', t: '보통' };
    const rsiStatus = etf.rsi14 < 38 ? { l: 'green', t: '과매도' } : etf.rsi14 > 68 ? { l: 'red', t: '과열' } : { l: 'yellow', t: '중립' };
    const trendStatus = etf.ma200DiffPct >= 0 ? { l: 'green', t: '상승 추세' } : { l: 'red', t: '하락 이탈' };
    const fxStatus = fx.light === 'green' ? { l: 'green', t: '환전 유리' } : fx.light === 'yellow' ? { l: 'yellow', t: '보통' } : { l: 'red', t: '환율 부담' };
    const newsStatus = pos > neg ? { l: 'green', t: '호재 우세' } : neg > pos ? { l: 'red', t: '악재 우세' } : { l: 'yellow', t: '팽팽함' };

    // 매력적인 가격구간 시각화 바 계산
    const pz = etf.priceZones || {
      buyLow: +(etf.ma200 * 0.94).toFixed(2),
      buyHigh: +(etf.ma200 * 1.01).toFixed(2),
      fairHigh: +(etf.high52w * 0.97).toFixed(2),
      status: '적정 적립 구간',
      light: 'yellow',
      note: '정기 분할 매수에 무리 없는 구간'
    };
    const barMin = Math.min(etf.low52w, pz.buyLow) * 0.98;
    const barMax = Math.max(etf.high52w, pz.fairHigh) * 1.02;
    const barSpan = Math.max(0.01, barMax - barMin);
    const pctOf = (v) => Math.max(2, Math.min(98, ((v - barMin) / barSpan) * 100));
    const curPin = pctOf(etf.price);
    const greenEnd = pctOf(pz.buyHigh);
    const yellowEnd = Math.max(greenEnd + 6, pctOf(pz.fairHigh));

    const body = $('#drawerBody');
    body.innerHTML = `
      <!-- 1. 결론 + 실행 전략 3칸 + 매력적인 가격 구간 + 5가지 꼼꼼 체크 -->
      <div class="sheet-card">
        <div class="verdict-top">
          <div>
            <div class="verdict-price-row num">
              <span class="verdict-price">${fmtUsd(etf.price)}</span>
              <span class="row-delta ${up ? 'up' : 'down'}" style="font-size:0.95rem;">${fmtPct(etf.changePct)}</span>
            </div>
            <div class="verdict-krw num">약 ${fmtKrw(etf.price * fxRate)} · 1년 ${etf.return1Y >= 0 ? '+' : ''}${etf.return1Y}%</div>
          </div>
          ${renderTrafficMini(etf.light, { vertical: true, large: true })}
        </div>

        <div class="verdict-banner ${etf.light}">
          <div>
            <div class="verdict-banner-title">${esc(etf.actionBadge)} · 자체 규칙 ${etf.score}점</div>
            <div class="verdict-banner-sub">${esc(etf.actionSummary)}</div>
          </div>
        </div>

        <!-- 매력적인 가격 구간 가이드 -->
        <div class="price-zone-card">
          <div class="pz-head">
            <strong>매력적인 가격 구간</strong>
            <span class="status-pill ${pz.light}"><i class="sdot ${pz.light}"></i>현재: ${esc(pz.status)}</span>
          </div>
          <div class="pz-bar-wrap">
            <div class="pz-bar">
              <div class="pz-seg green" style="width:${greenEnd}%"></div>
              <div class="pz-seg yellow" style="width:${Math.max(4, yellowEnd - greenEnd)}%"></div>
              <div class="pz-seg red" style="width:${Math.max(4, 100 - yellowEnd)}%"></div>
            </div>
            <div class="pz-pin" style="left:${curPin}%" title="현재가 ${fmtUsd(etf.price)}"></div>
          </div>
          <div class="pz-grid num">
            <div class="pz-box green">
              <span>적극 분할</span>
              <strong>${fmtUsd(pz.buyLow)} ~ ${fmtUsd(pz.buyHigh)}</strong>
            </div>
            <div class="pz-box yellow">
              <span>적정 적립</span>
              <strong>${fmtUsd(pz.buyHigh)} ~ ${fmtUsd(pz.fairHigh)}</strong>
            </div>
            <div class="pz-box red">
              <span>추격 주의</span>
              <strong>${fmtUsd(pz.fairHigh)} 이상</strong>
            </div>
          </div>
          <div class="pz-note">${esc(pz.note)}</div>
        </div>

        <!-- 의사결정 실행 가이드 3칸 -->
        <div class="decision-strip">
          <div class="dec-cell">
            <span>권장 전략</span>
            <strong>${esc(etf.strategy || '분할 매수')}</strong>
          </div>
          <div class="dec-cell">
            <span>1회 진입 비중</span>
            <strong>${esc(etf.entryRatio || '20~25%')}</strong>
          </div>
          <div class="dec-cell">
            <span>위험도</span>
            <strong>${renderRiskBars(etf.riskLevel)}</strong>
          </div>
        </div>

        <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
          <button class="primary-sm-btn" type="button" id="quickLogBuyBtn">+ 이 종목 매수 일지 기록</button>
        </div>

        ${etf.assetType === 'stock' ? `<div class="compare-tip"><strong>개별주 체크</strong><span>개별 기업은 분기 실적 발표 전후 ±10% 급등락 가능. 실적 일정·PER(${esc(etf.per || '확인 필요')}) 확인 필수.</span></div>` : (etf.compareTip ? `<div class="compare-tip"><strong>비교 기준</strong><span>${esc(etf.compareTip)}</span></div>` : '')}

        <div class="explain-title" style="margin-top:16px;">왜 이 신호인가? (6가지 객관 기준)</div>
        <div class="explain-rows">
          <div class="explain-row">
            <div class="explain-left">
              <span class="explain-key">장기 추세</span>
              <span class="explain-fact num">200일 평균(${fmtUsd(etf.ma200)}) 대비 ${etf.ma200DiffPct >= 0 ? '+' : ''}${etf.ma200DiffPct}% (${etf.ma200DiffPct >= 0 ? '상승 방향' : '하락 이탈'})</span>
            </div>
            <span class="status-pill ${trendStatus.l}">${trendStatus.t}</span>
          </div>
          <div class="explain-row">
            <div class="explain-left">
              <span class="explain-key">고점 할인</span>
              <span class="explain-fact num">1년 최고가 대비 ${etf.mddFromHigh}% (1년 중 ${pos52w}% 위치)</span>
            </div>
            <span class="status-pill ${priceStatus.l}">${priceStatus.t}</span>
          </div>
          <div class="explain-row">
            <div class="explain-left">
              <span class="explain-key">단기 과열</span>
              <span class="explain-fact num">RSI ${etf.rsi14} (30↓ 많이 빠짐 · 70↑ 너무 오름)</span>
            </div>
            <span class="status-pill ${rsiStatus.l}">${rsiStatus.t}</span>
          </div>
          <div class="explain-row">
            <div class="explain-left">
              <span class="explain-key">${etf.volRatio ? '거래량·수익' : '오늘·1년'}</span>
              <span class="explain-fact num">${etf.volRatio ? `평소 거래량 ${etf.volRatio}배 · ` : `오늘 ${fmtPct(etf.changePct)} · `}1년 ${etf.return1Y >= 0 ? '+' : ''}${etf.return1Y}%</span>
            </div>
            <span class="status-pill ${etf.return1Y >= 0 ? 'green' : 'yellow'}">${etf.return1Y >= 0 ? '1년 상승' : '1년 조정'}</span>
          </div>
          <div class="explain-row">
            <div class="explain-left">
              <span class="explain-key">환율 여건</span>
              <span class="explain-fact num">${fxRate.toLocaleString('ko-KR')}원 (1년 하위 ${fx.percentile1Y}%)</span>
            </div>
            <span class="status-pill ${fxStatus.l}">${fxStatus.t}</span>
          </div>
          <div class="explain-row">
            <div class="explain-left">
              <span class="explain-key">상품 구조</span>
              <span class="explain-fact">${etf.category === '레버리지' ? '3배 레버리지 (하락 시 손실 3배 · 장기 비적합)' : etf.ticker === 'SGOV' || etf.ticker === 'SHY' ? '미국 단기국채 (원금 변동 최소 · 이자 수취)' : etf.assetType === 'stock' ? '미국 개별주식 (단일 기업 실적 리스크 존재)' : '분산 ETF (개별 기업 부도 위험 분산)'}</span>
            </div>
            <span class="status-pill ${etf.category === '레버리지' ? 'red' : etf.assetType === 'stock' ? 'yellow' : 'green'}">${etf.category === '레버리지' ? '고위험' : etf.assetType === 'stock' ? '개별주' : '분산형'}</span>
          </div>
        </div>
      </div>

      <!-- 2. 주가 차트 & 핵심 3지표 -->
      <div class="sheet-card">
        <div class="chart-header">
          <strong style="font-size:0.95rem;">주가 흐름 <span style="font-size:0.76rem; font-weight:600; color:var(--ink-3);">· 200일선</span></strong>
          <div class="signal-seg" id="drawerRangeBtns">
            <button class="seg-btn ${state.drawerChartRange === '3M' ? 'active' : ''}" data-range="3M" type="button">3개월</button>
            <button class="seg-btn ${state.drawerChartRange === '6M' ? 'active' : ''}" data-range="6M" type="button">6개월</button>
            <button class="seg-btn ${state.drawerChartRange === '1Y' ? 'active' : ''}" data-range="1Y" type="button">1년</button>
          </div>
        </div>
        <div class="chart-stage" id="drawerChartStage"></div>
        <div class="kpi-trio num">
          <div class="kpi-item">
            <span>배당수익률 (참고)</span>
            <strong>${esc(etf.dividendYield || '0.00%')}</strong>
          </div>
          <div class="kpi-item">
            <span>${etf.assetType === 'stock' ? '시가총액 (참고)' : '연 운용보수 (참고)'}</span>
            <strong>${esc(etf.assetType === 'stock' ? (etf.marketCap || '-') : (etf.expenseRatio || '-'))}</strong>
          </div>
          <div class="kpi-item">
            <span>${etf.assetType === 'stock' ? 'PER (참고)' : '예상 PER (참고)'}</span>
            <strong>${esc(etf.per || etf.forwardPE || '-')}</strong>
          </div>
        </div>
      </div>

      <!-- 3. 호재 · 악재 & 관련 기사 -->
      <div class="sheet-card">
        <div class="list-header" style="margin-bottom:12px;">
          <strong style="font-size:0.96rem;">호재 · 악재와 관련 기사</strong>
          <div class="signal-seg" id="drawerNewsFilterBtns">
            <button class="seg-btn active" data-sent="all" type="button">전체</button>
            <button class="seg-btn" data-sent="positive" type="button"><i class="sdot green"></i>호재 ${pos}</button>
            <button class="seg-btn" data-sent="negative" type="button"><i class="sdot red"></i>악재 ${neg}</button>
          </div>
        </div>

        <div class="pros-cons">
          <div class="pc-box">
            <h4><i class="sdot green"></i> 긍정 요인 (호재)</h4>
            <ul>${(Array.isArray(etf.bullFactors) && etf.bullFactors.length ? etf.bullFactors : [etf.actionSummary, etf.compareTip].filter(Boolean)).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          </div>
          <div class="pc-box">
            <h4><i class="sdot red"></i> 주의 요인 (악재)</h4>
            <ul>${(Array.isArray(etf.bearFactors) && etf.bearFactors.length ? etf.bearFactors : [`고점 대비 ${etf.mddFromHigh}% 변동 · RSI ${etf.rsi14} 구간 점검 필요`, etf.assetType === 'stock' ? '개별 기업 실적 발표 및 업황 변화에 따른 변동성 유의' : '환율 및 거시 지표 변동에 따라 분할 대응 권장']).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          </div>
        </div>

        <div class="news-feed" id="drawerNewsList"></div>
      </div>

      <!-- 4. 접이식 원화 수익 계산기 -->
      <div class="sheet-card">
        <details class="sim-details">
          <summary>
            <span>내 원화로 사면 얼마 벌까? (환율 포함 계산기)</span>
            <span class="sim-arrow">열기 ▾</span>
          </summary>
          <div class="sim-body">
            <div class="sim-inputs">
              <div class="sim-field">
                <label for="simKrwInput">투자금 (원)</label>
                <input type="text" inputmode="numeric" id="simKrwInput" value="3,000,000" />
              </div>
              <div class="sim-field">
                <label for="simPriceChgInput">주가 변동 (%)</label>
                <input type="number" id="simPriceChgInput" value="10" step="1" min="-80" max="300" />
              </div>
              <div class="sim-field">
                <label for="simTargetFxInput">예상 환율 (원)</label>
                <input type="number" id="simTargetFxInput" value="${Math.round(fxRate)}" step="10" min="900" max="2000" />
              </div>
            </div>
            <div class="sim-summary num" id="simResultBox"></div>
          </div>
        </details>
      </div>
    `;

    const quickLogBtn = $('#quickLogBuyBtn', body);
    if (quickLogBtn) {
      quickLogBtn.addEventListener('click', () => {
        closeEtfDrawer();
        state.portfolioSub = 'etflog';
        switchTab('portfolio');
        renderPortfolioTab(etf.ticker);
      });
    }

    const drawChart = () => {
      const len = etf.history.length;
      const take = state.drawerChartRange === '3M' ? Math.min(len, 7) : state.drawerChartRange === '6M' ? Math.min(len, 14) : len;
      const slice = etf.history.slice(-take);
      const isPositiveTrend = slice[slice.length - 1].close >= slice[0].close;
      mountLineChart($('#drawerChartStage', body), slice, {
        valueKey: 'close',
        maKey: 'ma200',
        prefix: '$',
        color: isPositiveTrend ? '#f04452' : '#3182f6'
      });
    };
    drawChart();

    $$('#drawerRangeBtns .seg-btn', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.drawerChartRange = btn.dataset.range;
        $$('#drawerRangeBtns .seg-btn', body).forEach((b) => b.classList.toggle('active', b === btn));
        drawChart();
      });
    });

    const renderNews = () => {
      const list = state.drawerNewsFilter === 'all' ? etf.news : etf.news.filter((n) => n.sentiment === state.drawerNewsFilter);
      const wrap = $('#drawerNewsList', body);
      if (!list.length) {
        wrap.innerHTML = `<div style="padding:16px 0; text-align:center; color:var(--ink-3); font-size:0.84rem;">해당 분류의 기사가 없습니다.</div>`;
        return;
      }
      wrap.innerHTML = list
        .map((n, idx) => {
          const cleaned = cleanNewsItem(n, etf.ticker);
          const sm = sentimentMeta(cleaned.sentiment);
          const src = String(cleaned.source || '');
          const isGlobalWire = /^(bloomberg|reuters|wsj|cnbc|marketwatch|financial times|ft)$/i.test(src.trim());
          const d = cleaned.digest || getNewsDigest(cleaned, etf.ticker);
          return `
          <details class="news-item news-digest-item" ${idx === 0 ? 'open' : ''}>
            <summary class="news-summary-trigger">
              <div class="news-top">
                <div style="display:flex; align-items:center; gap:6px;">
                  <span class="status-pill ${sm.cls}"><i class="sdot ${sm.cls}"></i>${sm.label}</span>
                  ${isGlobalWire ? `<span class="bb-badge">${esc(src)}</span>` : ''}
                </div>
                <span class="news-meta">${isGlobalWire ? `외신 번역 · ${esc(cleaned.publishedAt)}` : `${esc(src)} · ${esc(cleaned.publishedAt)}`}</span>
              </div>
              <div class="news-head-row">
                <h4 class="news-title">${esc(cleaned.title)}</h4>
                <span class="news-chev" aria-hidden="true">▾</span>
              </div>
              <p class="news-impact">${esc(cleaned.summary)}</p>
            </summary>
            <div class="digest-panel">
              <div class="digest-row"><strong>핵심</strong><span>${esc(d.what)}</span></div>
              <div class="digest-row"><strong>영향</strong><span>${esc(d.impact)}</span></div>
              <div class="digest-row"><strong>대응</strong><span>${esc(d.action)}</span></div>
              ${buildNewsLinksHtml(cleaned)}
            </div>
          </details>
        `;
        })
        .join('');
    };
    renderNews();

    $$('#drawerNewsFilterBtns .seg-btn', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.drawerNewsFilter = btn.dataset.sent;
        $$('#drawerNewsFilterBtns .seg-btn', body).forEach((b) => b.classList.toggle('active', b === btn));
        renderNews();
      });
    });

    const calcSim = () => {
      const simInput = $('#simKrwInput', body);
      const krw = parseKrwInput(simInput.value);
      if (document.activeElement === simInput) {
        simInput.value = krw > 0 ? fmtComma(krw) : '';
      }
      const chg = Number($('#simPriceChgInput', body).value) || 0;
      const tfx = Math.max(500, Number($('#simTargetFxInput', body).value) || fxRate);
      const shares = krw / fxRate / etf.price;
      const futureKrw = shares * etf.price * (1 + chg / 100) * tfx;
      const profit = futureKrw - krw;
      const retPct = krw > 0 ? (profit / krw) * 100 : 0;

      $('#simResultBox', body).innerHTML = `
        <div>
          <div style="font-size:0.75rem; color:var(--ink-3);">예상 평가금액 (${shares.toFixed(2)}주)</div>
          <div style="font-size:1.15rem; font-weight:800;">${fmtKrw(futureKrw)}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:0.75rem; color:var(--ink-3);">환율 포함 예상 손익</div>
          <div style="font-size:1.05rem; font-weight:800; color:${retPct >= 0 ? 'var(--up)' : 'var(--down)'}">
            ${profit >= 0 ? '+' : ''}${fmtKrw(profit)} (${fmtPct(retPct)})
          </div>
        </div>
      `;
    };
    calcSim();
    ['#simKrwInput', '#simPriceChgInput', '#simTargetFxInput'].forEach((id) => {
      $(id, body).addEventListener('input', calcSim);
    });
  }

  // ==================== 3-5. 전망 탭 (추측 확률 배제 · 객관 6대 신호 체크보드 + 기준선) ====================
  function renderOutlookTab() {
    const root = $('#outlookRoot');
    if (!root || !state.data) return;

    const fx = state.data.fx;
    const inds = state.data.macro?.indicators || [];
    const getIndNum = (id, fallback) => {
      const f = inds.find((x) => x.id === id);
      return f && f.numValue != null ? Number(f.numValue) : fallback;
    };

    const vix = Number(state.data.overview?.marketSentiment?.vix) || getIndNum('vix', 20);
    const cpi = getIndNum('cpi', 3.8);
    const gdp = getIndNum('gdp', 4.3);
    const us10y = getIndNum('us10y', 4.8);
    const oil = getIndNum('oil', 80);

    // 72종 중 상승 추세(200일선 위) 종목 비율 계산
    const allAssets = getAllAssets().filter((a) => a.ticker !== 'SGOV' && a.ticker !== 'SHY');
    const aboveMaCnt = allAssets.filter((a) => (Number(a.ma200DiffPct) || 0) >= 0).length;
    const aboveMaPct = allAssets.length ? Math.round((aboveMaCnt / allAssets.length) * 100) : 50;

    // 1) 누구나 5초 만에 이해하는 객관적 6대 시장 신호 체크보드
    const checks = [
      {
        name: '원/달러 환율',
        val: `${Math.round(fx.usdKrw).toLocaleString('ko-KR')}원 (하위 ${fx.percentile1Y}%)`,
        rule: '기준: 1년 하위 40% 이하 유리',
        light: fx.light,
        verdict: fx.light === 'green' ? '환전 유리' : fx.light === 'yellow' ? '보통' : '환율 부담',
        meaning: fx.light === 'green' ? '1년 중 싼 구간 → 달러로 바꿔두기 유리' : fx.light === 'yellow' ? '중간 구간 → 살 만큼만 분할 환전' : '1년 중 비싼 구간 → 환전 속도 조절'
      },
      {
        name: '시장 공포도 (VIX)',
        val: `${vix}`,
        rule: '기준: 20 미만 안정 · 25 이상 위험',
        light: vix < 20 ? 'green' : vix < 25 ? 'yellow' : 'red',
        verdict: vix < 20 ? '안정' : vix < 25 ? '주의' : '위험',
        meaning: vix < 20 ? '급락 공포 없음 → 일반 분할 매수 가능' : vix < 25 ? '출렁임 확대 → 우량주 위주 분할' : '패닉 장세 → 레버리지 금지, 방어 우선'
      },
      {
        name: '미국 10년물 금리',
        val: `${us10y.toFixed(2)}%`,
        rule: '기준: 4.5%↓ 우호 · 5.0%↑ 부담',
        light: us10y <= 4.5 ? 'green' : us10y < 5.0 ? 'yellow' : 'red',
        verdict: us10y <= 4.5 ? '우호' : us10y < 5.0 ? '경계' : '5% 돌파',
        meaning: us10y >= 5.0 ? '대출·할인율 부담 → 성장주·장기채(TLT) 압박' : us10y > 4.5 ? '고금리 구간 → 배당·단기채 병행' : '금리 안정 → 성장주·장기채 유리'
      },
      {
        name: '국제유가 (WTI)',
        val: `$${oil.toFixed(1)}`,
        rule: '기준: $80↓ 안정 · $85↑ 물가 자극',
        light: oil <= 78 ? 'green' : oil < 85 ? 'yellow' : 'red',
        verdict: oil <= 78 ? '안정' : oil < 85 ? '경계' : '$85 돌파',
        meaning: oil >= 85 ? '물가 재상승 우려 → 에너지(XLE) 유리·기술주 부담' : '유가 안정 → 물가 압박 제한적'
      },
      {
        name: '미국 물가 (CPI)',
        val: `${cpi}%`,
        rule: '기준: 연준 목표 2.0%',
        light: cpi <= 2.6 ? 'green' : cpi <= 3.3 ? 'yellow' : 'red',
        verdict: cpi <= 2.6 ? '안정' : cpi <= 3.3 ? '경계' : '목표 상회',
        meaning: cpi > 3.3 ? '목표(2%)보다 높아 연준 금리 인하 어려움' : '물가 둔화 → 금리 인하 여건 개선'
      },
      {
        name: '미국 70종 추세 건강도',
        val: `${aboveMaPct}% 상승 추세`,
        rule: '기준: 200일 평균선 위 60%↑ 강세장',
        light: aboveMaPct >= 60 ? 'green' : aboveMaPct >= 40 ? 'yellow' : 'red',
        verdict: aboveMaPct >= 60 ? '강세장' : aboveMaPct >= 40 ? '혼조' : '약세장',
        meaning: aboveMaPct >= 60 ? '대부분 종목이 장기 상승 추세 유지' : aboveMaPct >= 40 ? '종목별 차별화 장세 → 선별 매수' : '하락 추세 종목 다수 → 현금 비중 확대'
      }
    ];

    const greenCnt = checks.filter((c) => c.light === 'green').length;
    const redCnt = checks.filter((c) => c.light === 'red').length;
    const overallLight = redCnt >= 3 ? 'red' : greenCnt >= 4 ? 'green' : 'yellow';
    const overallVerdict =
      redCnt >= 3
        ? `경고 ${redCnt}개 · 방어 우선 구간 (배당·에너지·SGOV 병행, 장기채·레버리지 보류)`
        : greenCnt >= 4
          ? `안정 ${greenCnt}개 · 정상 매수 구간 (대표지수·성장주 정기 분할)`
          : `안정 ${greenCnt} · 주의/경고 ${6 - greenCnt} · 선별 분할 구간 (우량지수·배당 중심)`;

    // 2) 4대 핵심 변수 숫자 기준선 (추측 예측 대신 명확한 숫자 기준)
    const metrics4 = [
      {
        title: '원/달러 환율 기준선',
        tag: `현재 ${Math.round(fx.usdKrw).toLocaleString('ko-KR')}원`,
        light: fx.light,
        band: '1,350원↓ 유리 · 1,400원↑ 부담',
        desc: `현재 1년 하위 ${fx.percentile1Y}%. 1,350원 아래면 미리 분할 환전해 SGOV에 넣어두기 유리. 1,400원 넘으면 필요분만 환전.`
      },
      {
        title: '미국 10년물 금리 기준선',
        tag: `현재 ${us10y.toFixed(2)}%`,
        light: us10y >= 5.0 ? 'red' : us10y >= 4.5 ? 'yellow' : 'green',
        band: '4.5%↓ 우호 · 5.0%↑ 부담',
        desc: '10년물 금리는 주식·채권의 중력. 5% 이상에서는 장기채(TLT)·고PER 기술주 압박, 4.5% 아래로 내려오면 성장주·장기채 유리.'
      },
      {
        title: '국제유가(WTI) 기준선',
        tag: `현재 $${oil.toFixed(1)}`,
        light: oil >= 85 ? 'red' : oil >= 78 ? 'yellow' : 'green',
        band: '$80↓ 안정 · $85↑ 물가 자극',
        desc: '유가가 $85를 넘으면 운송·제조 원가가 올라 미국 물가(CPI)를 다시 자극함. 에너지(XLE·XOM)가 직접 방어 수단.'
      },
      {
        title: '공포지수(VIX) 기준선',
        tag: `현재 ${vix}`,
        light: vix < 20 ? 'green' : vix < 25 ? 'yellow' : 'red',
        band: '20↓ 안정 · 25↑ 레버리지 금지',
        desc: 'VIX는 향후 30일 증시 출렁임 예상치. 20 미만은 평소 장세, 25 이상은 하루 ±3% 급등락 구간으로 레버리지 손실 급증.'
      }
    ];

    // 3) 섹터별 현재 판단 (실시간 VIX·10년물·유가 연동)
    const sectorWeather = [
      { name: '배당성장 · 가치 · 헬스케어', light: 'green', short: '방어 유리', mid: '꾸준한 적립', reason: `10년물 ${us10y.toFixed(2)}% 고금리에서도 현금흐름·배당이 버팀목.`, tickers: ['SCHD', 'DGRO', 'XLV', 'PEP', 'JNJ'] },
      { name: '에너지 · 금 (물가 방어)', light: oil >= 82 ? 'green' : 'yellow', short: oil >= 82 ? '현재 강세' : '보험용', mid: '물가 헤지', reason: `WTI $${oil.toFixed(1)} · 유가·전쟁·물가 상승 시 반대로 오르는 보험 자산.`, tickers: ['XLE', 'XOM', 'CVX', 'GLD', 'SLV'] },
      { name: 'AI 소프트웨어 · 빅테크', light: us10y >= 5.0 ? 'yellow' : 'green', short: us10y >= 5.0 ? '금리 부담' : '우호', mid: '핵심 성장', reason: '미국 실적 성장의 중심. 10년물 5% 구간에서는 급등 추격 금지, 조정 분할.', tickers: ['MSFT', 'GOOGL', 'IGV', 'CRM', 'QQQM'] },
      { name: 'AI 반도체 · 장비', light: 'yellow', short: '변동성 큼', mid: '조정 분할', reason: '수요는 탄탄하나 관세·경쟁 뉴스에 출렁임 큼. 200일선 위 눌림목만 분할.', tickers: ['NVDA', 'TSM', 'AVGO', 'ASML', 'SOXX'] },
      { name: '미국 국채 · 달러 파킹', light: us10y >= 5.0 ? 'yellow' : 'green', short: 'SGOV 유리', mid: us10y >= 5.0 ? 'TLT 보류' : '채권 진입', reason: `SGOV는 원금 안전 + 연 4%대 이자. 10년물(${us10y.toFixed(2)}%)이 꺾이기 전 TLT 추격 금지.`, tickers: ['SGOV', 'SHY', 'IEF', 'TLT'] },
      { name: '레버리지 (2배 · 3배)', light: 'red', short: '장기 비적합', mid: '조건부 단기', reason: '하락 시 손실 3배 + 횡보장 음의 복리. VIX 18↓ + 200일선 위 아니면 진입 금지.', tickers: ['QLD', 'TQQQ', 'SOXL'] }
    ];

    // 4) 건강한 눌림목 TOP 6 (반드시 200일선 위 상승추세 유지 종목만! 하락 칼날·레버리지 제외)
    const reboundTop6 = getAllAssets()
      .filter(
        (a) =>
          a.category !== '레버리지' &&
          !['SGOV', 'SHY', 'SOXL', 'TQQQ', 'NRGU', 'SQQQ'].includes(a.ticker) &&
          (Number(a.ma200DiffPct) || 0) >= -2 &&
          a.mddFromHigh <= -4 &&
          a.mddFromHigh >= -25
      )
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .slice(0, 6);

    // 5) 핵심 이벤트 조건별 대응표 (If-Then)
    const catalysts = [
      {
        title: '1. 미국 소비자물가 (CPI · PCE)',
        good: '예상 하회 (물가 둔화) → 10년물 하락 · QQQM, TLT, IWM 유리',
        bad: '예상 상회 (물가 반등) → 10년물 상승 · SGOV, XLE, GLD 방어'
      },
      {
        title: '2. 연준 FOMC 금리 결정',
        good: '금리 인하·완화 신호 → 달러 안정 · 성장주·중소형주 유리',
        bad: '금리 동결·긴축 경고 → VIX 상승 · SCHD·SGOV 비중 유지'
      },
      {
        title: '3. 빅테크 · AI 분기 실적',
        good: 'AI 매출·투자 상향 → NVDA, MSFT, TSM, IGV 강세',
        bad: '성장 둔화·마진 압박 → 고PER 조정 · 200일선 지지 종목만 분할'
      },
      {
        title: '4. 관세 · 중동 유가 변수',
        good: '관세 유예 · 유가 $80↓ → 물가 안도 · VT, SOXX 강세',
        bad: '전면 관세 · 유가 $90↑ → 물가 자극 · XOM, CVX, GLD 방어'
      }
    ];

    root.innerHTML = `
      <!-- 1. 객관적 6대 시장 신호 체크보드 (추측 확률 배제) -->
      <div class="surface">
        <div class="hero-eyebrow">
          <span class="eyebrow-text">객관적 시장 진단 (실시간 6대 기준)</span>
          <span class="source-tag">추측 배제 · 숫자 기준선 판정</span>
        </div>
        <h2 class="section-title" style="margin-bottom:6px;">지금 시장, 사도 되는 환경인가?</h2>
        <div class="verdict-banner ${overallLight}" style="margin:8px 0 14px;">
          <div>
            <div class="verdict-banner-title">${esc(overallVerdict)}</div>
            <div class="verdict-banner-sub">6개 객관 지표 중 안정 ${greenCnt}개 · 주의/경고 ${6 - greenCnt}개 (실시간 자동 판정)</div>
          </div>
        </div>

        <div class="obj-check-grid">
          ${checks
            .map(
              (c) => `
            <div class="obj-check-card">
              <div class="oc-top">
                <strong>${esc(c.name)}</strong>
                <span class="status-pill ${c.light}"><i class="sdot ${c.light}"></i>${esc(c.verdict)}</span>
              </div>
              <div class="oc-val num">${esc(c.val)}</div>
              <div class="oc-rule">${esc(c.rule)}</div>
              <div class="oc-meaning">${esc(c.meaning)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <!-- 2. 4대 핵심 변수 숫자 기준선 -->
      <div class="surface">
        <div class="list-header" style="margin-bottom:12px;">
          <div>
            <h2 class="section-title">4대 핵심 변수 판단 기준선</h2>
            <p class="section-sub">이 숫자를 넘거나 내려오면 시장 방향이 바뀜 (누구나 5초 이해)</p>
          </div>
        </div>
        <div class="outlook-grid-4">
          ${metrics4
            .map(
              (m) => `
            <div class="outlook-metric-card">
              <div class="om-head">
                <strong style="font-size:0.86rem;">${esc(m.title)}</strong>
                <span class="status-pill ${m.light}" style="font-size:0.7rem;"><i class="sdot ${m.light}"></i>${esc(m.tag)}</span>
              </div>
              <div class="om-band num">${esc(m.band)}</div>
              <p class="om-desc">${esc(m.desc)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <!-- 3. 섹터별 현재 판단 -->
      <div class="surface">
        <div class="list-header" style="margin-bottom:12px;">
          <div>
            <h2 class="section-title">섹터별 현재 유리 / 주의</h2>
            <p class="section-sub">종목 클릭 시 200일선 추세·가격구간·한글 기사 표시</p>
          </div>
        </div>
        <div class="sector-weather-grid">
          ${sectorWeather
            .map(
              (s) => `
            <div class="sector-card">
              <div class="sc-top">
                <strong style="font-size:0.88rem;">${esc(s.name)}</strong>
                <span class="status-pill ${s.light}"><i class="sdot ${s.light}"></i>${esc(s.short)}</span>
              </div>
              <p class="sc-reason">${esc(s.reason)}</p>
              <div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:2px;">
                ${s.tickers.map((t) => `<button class="etf-chip ${s.light === 'red' ? 'red-chip' : ''}" type="button" data-ol-ticker="${t}">${t}</button>`).join('')}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <!-- 4. 건강한 눌림목 TOP 6 (상승추세 유지 + 적정 조정만 선별, 하락 칼날 제외) -->
      <div class="surface">
        <div class="list-header" style="margin-bottom:12px;">
          <div>
            <h2 class="section-title">건강한 눌림목 TOP 6 (하락 추세 제외)</h2>
            <p class="section-sub">200일선 위 상승 추세를 지키면서 고점 대비 4~25% 눌린 종목만 자동 선별 (레버리지 제외)</p>
          </div>
        </div>
        <div class="rebound-grid">
          ${reboundTop6
            .map(
              (a, i) => `
            <button class="rebound-card" type="button" data-ol-ticker="${a.ticker}">
              <div class="mc-top">
                <div style="display:flex; align-items:center; gap:6px;">
                  <span class="tp-rank">TOP ${i + 1}</span>
                  <strong>${a.ticker}</strong>
                  <span class="news-meta">${a.assetType === 'stock' ? '주식' : 'ETF'}</span>
                </div>
                <span class="status-pill ${a.light}"><i class="sdot ${a.light}"></i>${a.score}점</span>
              </div>
              <div style="font-size:0.86rem; font-weight:700;">${esc(a.krName)}</div>
              <div class="news-meta num">고점비 <strong style="color:var(--blue);">${a.mddFromHigh}%</strong> · 200일선 ${a.ma200DiffPct >= 0 ? '+' : ''}${a.ma200DiffPct}% · ${fmtUsd(a.price)}</div>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <!-- 5. 핵심 이벤트 조건별 대응표 (If-Then) -->
      <div class="surface">
        <div class="list-header" style="margin-bottom:12px;">
          <div>
            <h2 class="section-title">핵심 이벤트 조건별 대응표</h2>
            <p class="section-sub">발표 결과에 따라 미리 정해두는 객관 대응 기준</p>
          </div>
        </div>
        <div class="ifthen-list">
          ${catalysts
            .map(
              (c) => `
            <div class="ifthen-card">
              <strong style="font-size:0.88rem;">${esc(c.title)}</strong>
              <div class="ifthen-branch">
                <div class="it-box"><strong style="color:var(--green-dot);">● 우호적 결과</strong>${esc(c.good)}</div>
                <div class="it-box"><strong style="color:var(--red-dot);">● 부정적 결과</strong>${esc(c.bad)}</div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    $$('#outlookScenarioTabs [data-sc]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.outlookScenario = btn.dataset.sc;
        renderOutlookTab();
      });
    });

    $$('[data-ol-ticker]', root).forEach((el) => {
      el.addEventListener('click', () => openEtfDrawer(el.dataset.olTicker));
    });
  }

  // ==================== 4. 환전 타이밍 탭 ====================
  function renderFxTab() {
    const fx = state.data.fx;
    const up = fx.changePct >= 0;
    const wrap = $('#fxContainer');

    wrap.innerHTML = `
      <div class="fx-stack">
        <div class="surface">
          <div class="hero-eyebrow">
            <span class="eyebrow-text">원/달러 환전 타이밍</span>
            <span class="status-pill ${fx.light}"><i class="sdot ${fx.light}"></i>${fx.light === 'green' ? '환전 유리' : fx.light === 'yellow' ? '분할 환전' : '환율 부담'}</span>
          </div>
          <div style="display:flex; align-items:baseline; gap:10px; flex-wrap:wrap;">
            <span class="fx-rate-big num">${fx.usdKrw.toLocaleString('ko-KR')}원</span>
            <span class="row-delta num ${up ? 'up' : 'down'}" style="font-size:0.95rem;">${fmtPct(fx.changePct)}</span>
          </div>
          <p class="section-sub" style="margin:6px 0 0; font-size:0.9rem; color:var(--ink-2);">${esc(fx.recommendation)}</p>

          <div class="range-bar">
            <div class="range-thumb" style="left:${fx.percentile1Y}%"></div>
          </div>
          <div class="range-labels num">
            <span>1년 최저 ${fx.low52w}원</span>
            <strong>현재 하위 ${fx.percentile1Y}%</strong>
            <span>1년 최고 ${fx.high52w}원</span>
          </div>

          <div class="chart-stage" id="fxChartStage" style="margin-top:18px;"></div>

          <div class="kpi-trio num">
            <div class="kpi-item">
              <span>20일 평균 (실거래)</span>
              <strong>${fx.ma20.toLocaleString('ko-KR')}원</strong>
            </div>
            <div class="kpi-item">
              <span>달러 인덱스(DXY)</span>
              <strong>${fx.dxy}</strong>
            </div>
            <div class="kpi-item">
              <span>미국 10년물 국채</span>
              <strong>${esc(state.data.macro?.indicators?.find((x) => x.id === 'us10y')?.value || '-')}</strong>
            </div>
          </div>
        </div>

        <div class="surface">
          <div class="list-header" style="margin-bottom:12px;">
            <div>
              <h2 class="section-title">구간별 분할 환전 기준</h2>
              <p class="section-sub">현재 환율 구간에 따른 1회 환전 비중</p>
            </div>
          </div>
          <div class="plan-list">
            ${fx.plan
              .map(
                (p) => `
              <div class="plan-row ${p.status === '현재 구간' ? 'active' : ''}">
                <div>
                  <strong style="font-size:0.92rem;">${esc(p.zone)}</strong>
                  <div style="font-size:0.8rem; color:var(--ink-2); margin-top:2px;">${esc(p.desc)}</div>
                </div>
                <div style="text-align:right; flex-shrink:0;">
                  <strong class="num" style="font-size:1rem; color:var(--blue);">${esc(p.ratio)}</strong>
                  <div style="font-size:0.74rem; color:var(--ink-3);">${esc(p.status)}</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="surface">
          <div class="list-header" style="margin-bottom:12px;">
            <h2 class="section-title">빠른 환전 계산기</h2>
          </div>
          <div class="sim-field" style="margin-bottom:12px;">
            <label for="quickFxKrw">바꿀 금액 (원)</label>
            <div class="krw-input-wrap">
              <input type="text" inputmode="numeric" id="quickFxKrw" class="num" value="1,000,000" placeholder="예: 1,000,000" />
              <span class="krw-unit-suffix">원</span>
            </div>
            <div class="krw-quick-row">
              <span class="krw-kor-hint" id="quickFxKorHint">100만원</span>
              <div class="krw-quick-btns">
                <button class="krw-qbtn" type="button" data-add-krw="100000">+10만</button>
                <button class="krw-qbtn" type="button" data-add-krw="500000">+50만</button>
                <button class="krw-qbtn" type="button" data-add-krw="1000000">+100만</button>
                <button class="krw-qbtn" type="button" data-add-krw="5000000">+500만</button>
                <button class="krw-qbtn" type="button" data-add-krw="0">초기화</button>
              </div>
            </div>
          </div>
          <div class="sim-summary num" id="quickFxOut"></div>
        </div>
      </div>
    `;

    mountLineChart($('#fxChartStage', wrap), fx.history, {
      valueKey: 'value',
      prefix: '',
      suffix: '원',
      color: '#00c471'
    });

    const krwInput = $('#quickFxKrw', wrap);
    const korHint = $('#quickFxKorHint', wrap);

    const calcQuick = () => {
      const krw = parseKrwInput(krwInput.value);
      krwInput.value = krw > 0 ? fmtComma(krw) : '';
      if (korHint) korHint.textContent = fmtKrwKorean(krw);
      const usd = krw / fx.usdKrw;
      const all = getAllAssets();
      const splg = all.find((e) => e.ticker === 'SPLG');
      const qqqm = all.find((e) => e.ticker === 'QQQM');
      const nvda = all.find((e) => e.ticker === 'NVDA');
      const aapl = all.find((e) => e.ticker === 'AAPL');
      $('#quickFxOut', wrap).innerHTML = `
        <div>
          <div style="font-size:0.75rem; color:var(--ink-3);">예상 수령 달러</div>
          <div style="font-size:1.25rem; font-weight:800; color:var(--blue);">${fmtUsd(usd)}</div>
        </div>
        <div style="text-align:right; font-size:0.8rem; color:var(--ink-2); line-height:1.5;">
          ETF: SPLG 약 ${(usd / (splg ? splg.price : 85)).toFixed(1)}주 · QQQM 약 ${(usd / (qqqm ? qqqm.price : 262)).toFixed(2)}주<br/>
          주식: NVDA 약 ${(usd / (nvda ? nvda.price : 136)).toFixed(1)}주 · AAPL 약 ${(usd / (aapl ? aapl.price : 228)).toFixed(1)}주
        </div>
      `;
    };
    calcQuick();
    krwInput.addEventListener('input', calcQuick);

    $$('[data-add-krw]', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.addKrw);
        const next = delta === 0 ? 0 : parseKrwInput(krwInput.value) + delta;
        krwInput.value = next > 0 ? fmtComma(next) : '';
        calcQuick();
      });
    });
  }

  const MACRO_PLAIN_MEANING = {
    gdp: '미국 경제가 얼마나 성장하는지 (2%↑ 탄탄)',
    cpi: '미국 생활물가 상승률 (목표 2%↑면 금리 부담)',
    fed: '미국 중앙은행 기준금리 (전 세계 이자의 기준)',
    unemp: '일자리 구하는 실업자 비율 (4%대 고용 안정)',
    spread: '10년 금리 − 2년 금리 (마이너스면 침체 경고)',
    vix: '미국 증시 공포·출렁임 (20↑ 주의 · 25↑ 공포)',
    oil: '국제 원유 가격 ($85↑이면 물가·금리 자극)',
    us10y: '글로벌 대출·주식 기준금리 (5%↑ 주식·채권 압박)',
    us2y: '연준 금리 방향을 가장 먼저 반영하는 단기금리',
    hy: '신용 낮은 기업 추가 이자 (4%↓ 정상 · 5%↑ 위험)'
  };

  // ==================== 5. 거시경제 (클릭 시 같은 탭에서 상세 그래프 · 뒤로가기 시 바로 복귀!) ====================
  function renderMacroTab() {
    const { indicators, treasuryGuide, globalStory, geopolitics, globalSummary, globalNews, calendar } = state.data.macro;

    $('#macroIndicatorsGrid').innerHTML = indicators
      .map(
        (ind) => `
      <a class="macro-tile clickable" href="./macro.html?id=${encodeURIComponent(ind.id)}&from=macro">
        <div class="macro-tile-head">
          <span>${esc(ind.name)}</span>
          <i class="sdot ${ind.light}" title="${esc(ind.tag)}"></i>
        </div>
        <div class="macro-tile-val num">${esc(ind.value)}</div>
        <div style="font-size:0.73rem; color:var(--ink-3);">${esc(ind.tag)} · 직전 ${esc(ind.prev)}</div>
        ${MACRO_PLAIN_MEANING[ind.id] ? `<div class="macro-plain-def">${esc(MACRO_PLAIN_MEANING[ind.id])}</div>` : ''}
        <div class="macro-tile-desc">${esc(ind.impact)}</div>
        <div class="macro-open-hint">그래프 · 기준표 →</div>
      </a>
    `
      )
      .join('');

    // 장단기 미국 국채 비교 스트립 (초단기 SGOV · 단기 SHY · 중기 IEF · 장기 TLT)
    const tStrip = $('#treasuryGuideStrip');
    if (tStrip && Array.isArray(treasuryGuide)) {
      tStrip.innerHTML = `
        <div class="ts-title">미국 국채 만기별 한눈에 비교 (클릭 시 상세)</div>
        <div class="ts-grid">
          ${treasuryGuide
            .map(
              (t) => `
            <button class="ts-card" type="button" data-ts-etf="${t.ticker}">
              <div class="ts-head">
                <span class="ts-term">${esc(t.term)}</span>
                <strong class="ts-ticker">${t.ticker}</strong>
              </div>
              <div class="ts-meta num">배당(참고) ${esc(t.yield)} · 위험 ${esc(t.risk)}</div>
              <div class="ts-role">${esc(t.role)}</div>
            </button>
          `
            )
            .join('')}
        </div>
      `;
      $$('[data-ts-etf]', tStrip).forEach((btn) => {
        btn.addEventListener('click', () => openEtfDrawer(btn.dataset.tsEtf));
      });
    }

    // 지금 세계 경제 스토리 (4단계 인과 흐름)
    const storyEl = $('#globalStoryFlow');
    if (storyEl && Array.isArray(globalStory)) {
      storyEl.innerHTML = globalStory
        .map(
          (st) => `
        <div class="story-step">
          <div class="story-rail">
            <span class="story-num ${st.light}">${esc(st.step)}</span>
          </div>
          <div class="story-content">
            <div class="story-stage">${esc(st.stage)}</div>
            <strong class="story-title">${esc(st.title)}</strong>
            <p class="story-desc">${esc(st.desc)}</p>
          </div>
        </div>
      `
        )
        .join('');
    }

    // 전쟁 · 지정학 · 돌발 변수 카드
    const geoEl = $('#geopoliticsGrid');
    if (geoEl && Array.isArray(geopolitics)) {
      geoEl.innerHTML = geopolitics
        .map(
          (g) => `
        <div class="geo-card">
          <div class="geo-head">
            <strong>${esc(g.title)}</strong>
            <span class="status-pill ${g.light}"><i class="sdot ${g.light}"></i>${esc(g.status)}</span>
          </div>
          <div class="geo-line"><span>체크</span><p>${esc(g.trigger)}</p></div>
          <div class="geo-line"><span>파급</span><p>${esc(g.chain)}</p></div>
          <div class="geo-etfs">
            <div class="geo-etf-group">
              <small>수혜</small>
              ${(g.good || []).map((t) => `<button class="etf-chip" type="button" data-geo-etf="${t}">${t}</button>`).join('')}
            </div>
            <div class="geo-etf-group">
              <small>주의</small>
              ${(g.bad || []).map((t) => `<button class="etf-chip red-chip" type="button" data-geo-etf="${t}">${t}</button>`).join('')}
            </div>
          </div>
        </div>
      `
        )
        .join('');

      $$('[data-geo-etf]', geoEl).forEach((btn) => {
        btn.addEventListener('click', () => openEtfDrawer(btn.dataset.geoEtf));
      });
    }

    // 상단 30초 국제 정황 브리핑
    const briefBox = $('#globalBriefBox');
    if (briefBox && Array.isArray(globalSummary) && globalSummary.length) {
      briefBox.innerHTML = `
        <div class="gb-title">30초 국제 정황 핵심 정리</div>
        <ul class="gb-list">
          ${globalSummary
            .map(
              (item) => `
            <li>
              <span class="status-pill ${item.light}"><i class="sdot ${item.light}"></i>${esc(item.topic)}</span>
              <span>${esc(item.text)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      `;
      briefBox.style.display = 'block';
    } else if (briefBox) {
      briefBox.style.display = 'none';
    }

    renderGlobalNews(globalNews);

    $('#macroCalendarList').innerHTML = calendar
      .map(
        (c) => `
      <div class="cal-row">
        <div class="cal-dday num">${esc(c.dDay)}</div>
        <div style="min-width:0;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <strong style="font-size:0.9rem;">${esc(c.event)}</strong>
            <span class="status-pill ${c.importance.includes('매우') ? 'red' : c.importance === '높음' ? 'yellow' : 'neutral'}">${esc(c.importance)}</span>
          </div>
          <div style="font-size:0.78rem; color:var(--ink-2); margin-top:2px;">${esc(c.date)} · ${esc(c.note)}</div>
        </div>
      </div>
    `
      )
      .join('');
  }

  function renderGlobalNews(allNews) {
    const cleanedAll = (allNews || []).filter(isStrictlyEconNewsItem).map((n) => cleanNewsItem(n));
    const list = state.macroNewsFilter === 'all' ? cleanedAll : cleanedAll.filter((n) => n.sentiment === state.macroNewsFilter);
    const wrap = $('#globalNewsList');
    if (!list.length) {
      wrap.innerHTML = `<div style="padding:20px 0; text-align:center; color:var(--ink-3); font-size:0.86rem;">해당 분류의 뉴스가 없습니다.</div>`;
      return;
    }

    wrap.innerHTML = list
      .map((n, idx) => {
        const sm = sentimentMeta(n.sentiment);
        const src = String(n.source || '');
        const isGlobalWire = /^(bloomberg|reuters|wsj|cnbc|marketwatch|financial times|ft)$/i.test(src.trim());
        const d = n.digest || getNewsDigest(n);
        const chips = (n.affectedEtfs || []).map((t) => `<button class="etf-chip" type="button" data-open="${t}">${t}</button>`).join(' ');
        return `
        <details class="news-item news-digest-item" ${idx === 0 ? 'open' : ''}>
          <summary class="news-summary-trigger">
            <div class="news-top">
              <div style="display:flex; align-items:center; gap:6px;">
                <span class="status-pill ${sm.cls}"><i class="sdot ${sm.cls}"></i>${sm.label}</span>
                ${isGlobalWire ? `<span class="bb-badge">${esc(src)}</span>` : ''}
              </div>
              <span class="news-meta">${isGlobalWire ? `외신 번역 · ${esc(n.publishedAt)}` : `${esc(src)} · ${esc(n.publishedAt)}`}</span>
            </div>
            <div class="news-head-row">
              <h4 class="news-title">${esc(n.title)}</h4>
              <span class="news-chev" aria-hidden="true">▾</span>
            </div>
            <p class="news-impact">${esc(n.summary)}</p>
          </summary>

          <div class="digest-panel">
            <div class="digest-row"><strong>핵심</strong><span>${esc(d.what)}</span></div>
            <div class="digest-row"><strong>영향</strong><span>${esc(d.impact)}</span></div>
            <div class="digest-row"><strong>대응</strong><span>${esc(d.action)}</span></div>
            ${chips ? `<div class="digest-etfs"><span class="news-meta">관련 ETF</span> ${chips}</div>` : ''}
            ${buildNewsLinksHtml(n)}
          </div>
        </details>
      `;
      })
      .join('');

    $$('[data-open]', wrap).forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openEtfDrawer(btn.dataset.open);
      });
    });

    const toggleBtn = $('#toggleAllNewsBtn');
    if (toggleBtn) toggleBtn.textContent = '전체 펼치기';
  }

  // ==================== 6. 내 투자 (무인증 초간단 별명 · 카톡 공유 링크 합치기 · 멤버별 비교) ====================
  function getCurrentAuthorName() {
    return state.authorNick || '나';
  }

  function renderAuthorBadge(name) {
    const label = name || '나';
    const st = window.SimpleShare ? window.SimpleShare.getAuthorStyle(label) : { bg: '#e8f3ff', fg: '#1b64da' };
    return `<span class="author-pill" style="background:${st.bg}; color:${st.fg};">${esc(label)}</span>`;
  }

  function getActiveFilteredLogs() {
    const f = state.authorFilter;
    const buyLogs = f === '전체' ? state.buyLogs : state.buyLogs.filter((x) => (x.author || '나') === f);
    const fxLogs = f === '전체' ? state.fxLogs : state.fxLogs.filter((x) => (x.author || '나') === f);
    return { buyLogs, fxLogs };
  }

  function getAllAuthors() {
    const set = new Set();
    for (const l of state.buyLogs) set.add(l.author || '나');
    for (const l of state.fxLogs) set.add(l.author || '나');
    return [...set];
  }

  async function buildShareLink() {
    if (!window.SimpleShare) return null;
    if (!state.buyLogs.length && !state.fxLogs.length) {
      showToast('먼저 매수 또는 환전 기록을 1건 이상 추가해 주세요.');
      return null;
    }
    const token = await window.SimpleShare.encodeShareToken(getCurrentAuthorName(), state.buyLogs, state.fxLogs);
    const base =
      location.origin && location.protocol.startsWith('http')
        ? `${location.origin}${location.pathname}`
        : location.href.split('?')[0].split('#')[0];
    return `${base}?tab=portfolio&share=${token}`;
  }

  async function handleCopyShareLink() {
    const link = await buildShareLink();
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      showToast('공유 링크 복사 완료! 카톡으로 보내면 상대방이 바로 합칠 수 있어요.');
    } catch {
      prompt('아래 링크를 복사해 카톡으로 보내세요:', link);
    }
  }

  async function openShareQrModal() {
    const link = await buildShareLink();
    if (!link) return;
    const body = $('#shareQrBody');
    if (!body) return;

    let qrHtml = '';
    if (window.QRCodeSvg) {
      try {
        qrHtml = window.QRCodeSvg.renderQrSvg(link, 210);
      } catch {
        qrHtml = '<div style="padding:24px 12px; text-align:center; color:var(--ink-2); font-size:0.82rem; line-height:1.5;">기록 건수가 많아 QR 크기(520자)를 넘었습니다.<br/>아래 <strong>공유 링크 복사</strong> 버튼으로 카톡에 보내주세요!</div>';
      }
    } else {
      qrHtml = '<div style="padding:24px 12px; text-align:center; color:var(--red); font-size:0.82rem;">qr.js 파일이 필요합니다.</div>';
    }

    body.innerHTML = `
      <div class="qr-stage">
        <div class="qr-box" aria-label="투자 일지 공유 QR 코드">${qrHtml}</div>
        <div class="qr-caption">상대방 카메라로 비추면 바로 일지를 합칠 수 있어요</div>
      </div>
      <div class="news-meta" style="text-align:center;">
        작성자 ${renderAuthorBadge(getCurrentAuthorName())} · 매수 ${state.buyLogs.length}건 · 환전 ${state.fxLogs.length}건 포함
      </div>
      <div style="display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap;">
        <button class="ghost-btn" id="shareQrCloseInlineBtn" type="button" style="height:36px;">닫기</button>
        <button class="primary-sm-btn" id="shareQrCopyBtn" type="button" style="padding:9px 16px; font-size:0.84rem;">카톡용 링크 복사</button>
      </div>
    `;

    $('#shareQrCloseInlineBtn', body).addEventListener('click', closeShareQrModal);
    $('#shareQrCopyBtn', body).addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(link);
        showToast('공유 링크 복사 완료! 카톡으로 보내세요.');
      } catch {
        prompt('아래 링크를 복사하세요:', link);
      }
    });

    $('#shareQrBackdrop').classList.add('open');
    $('#shareQrBackdrop').setAttribute('aria-hidden', 'false');
  }

  function closeShareQrModal() {
    $('#shareQrBackdrop').classList.remove('open');
    $('#shareQrBackdrop').setAttribute('aria-hidden', 'true');
  }

  function renderShareBar() {
    const bar = $('#shareStatusBar');
    const authorBar = $('#authorFilterBar');
    if (!bar) return;

    const nick = getCurrentAuthorName();
    bar.innerHTML = `
      <div class="share-bar-left">
        <button class="author-self-btn" type="button" id="openShareModalNickBtn" title="클릭해서 내 별명 변경">
          내 별명 ${renderAuthorBadge(nick)} <span style="font-size:0.72rem; color:var(--ink-3); font-weight:600;">변경</span>
        </button>
      </div>
      <div class="share-bar-actions">
        <button class="ghost-btn" id="openShareQrBtn" type="button" style="height:30px; font-size:0.76rem;">공유 QR</button>
        <button class="ghost-btn accent" id="copyShareLinkBtn" type="button" style="height:30px; font-size:0.76rem;">공유 링크 복사</button>
      </div>
    `;

    $('#openShareModalNickBtn', bar).addEventListener('click', openShareModal);
    $('#openShareQrBtn', bar).addEventListener('click', openShareQrModal);
    $('#copyShareLinkBtn', bar).addEventListener('click', handleCopyShareLink);

    // 작성자 필터 칩 렌더링 (2명 이상일 때 표시)
    const authors = getAllAuthors();
    if (authorBar) {
      if (authors.length >= 2) {
        if (state.authorFilter !== '전체' && !authors.includes(state.authorFilter)) state.authorFilter = '전체';
        authorBar.style.display = 'flex';
        authorBar.innerHTML = `
          <span class="news-meta" style="font-weight:700; flex-shrink:0;">작성자:</span>
          <button class="pill ${state.authorFilter === '전체' ? 'active' : ''}" type="button" data-af="전체">전체 (${authors.length}명)</button>
          ${authors
            .map((a) => `<button class="pill ${state.authorFilter === a ? 'active' : ''}" type="button" data-af="${esc(a)}">${esc(a)}</button>`)
            .join('')}
        `;
        $$('[data-af]', authorBar).forEach((btn) => {
          btn.addEventListener('click', () => {
            state.authorFilter = btn.dataset.af;
            renderPortfolioTab();
          });
        });
      } else {
        state.authorFilter = '전체';
        authorBar.style.display = 'none';
      }
    }
  }

  function openShareModal() {
    const input = $('#authorNicknameInput');
    if (input) input.value = getCurrentAuthorName();
    $('#shareModalBackdrop').classList.add('open');
    $('#shareModalBackdrop').setAttribute('aria-hidden', 'false');
    if (input) setTimeout(() => input.focus(), 50);
  }

  function closeShareModal() {
    $('#shareModalBackdrop').classList.remove('open');
    $('#shareModalBackdrop').setAttribute('aria-hidden', 'true');
  }

  function openReceiveShareModal(sharedData) {
    state.pendingShareData = sharedData;
    const body = $('#receiveShareBody');
    if (!body) return;
    const sender = sharedData.sender || '지인';
    const bCount = sharedData.buyLogs.length;
    const fCount = sharedData.fxLogs.length;
    const authorsInShare = [...new Set([...sharedData.buyLogs, ...sharedData.fxLogs].map((x) => x.author || sender))];

    body.innerHTML = `
      <div style="padding:14px; border-radius:14px; background:var(--surface-sub); display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          ${authorsInShare.map((a) => renderAuthorBadge(a)).join('')}
          <strong style="font-size:0.92rem;">님이 보낸 투자 일지</strong>
        </div>
        <div class="news-meta">매수 기록 <strong>${bCount}건</strong> · 환전 기록 <strong>${fCount}건</strong></div>
        <p style="margin:0; font-size:0.8rem; color:var(--ink-2); line-height:1.5;">
          내 기존 기록은 그대로 유지되고, 중복 없는 새 기록만 깔끔하게 합쳐집니다.<br/>
          합친 뒤에는 작성자별 필터와 멤버별 수익률 비교를 바로 볼 수 있어요.
        </p>
      </div>
      <div style="display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap;">
        <button class="ghost-btn" id="cancelReceiveBtn" type="button" style="height:38px;">취소</button>
        <button class="primary-sm-btn" id="confirmMergeShareBtn" type="button" style="padding:10px 18px; font-size:0.86rem;">내 일지와 합치기</button>
      </div>
    `;

    $('#cancelReceiveBtn', body).addEventListener('click', closeReceiveShareModal);
    $('#confirmMergeShareBtn', body).addEventListener('click', () => {
      if (!window.SimpleShare || !state.pendingShareData) return;
      const mb = window.SimpleShare.mergeLogs(state.buyLogs, state.pendingShareData.buyLogs, 'buy');
      const mf = window.SimpleShare.mergeLogs(state.fxLogs, state.pendingShareData.fxLogs, 'fx');
      state.buyLogs = mb.merged;
      state.fxLogs = mf.merged;
      saveBuyLogs();
      saveFxLogs();
      closeReceiveShareModal();
      renderPortfolioTab();
      const totalAdded = mb.added + mf.added;
      showToast(totalAdded > 0 ? `공유 일지 ${totalAdded}건을 합쳤어요! 멤버별로 비교해 보세요.` : '이미 모두 반영된 기록입니다.');
    });

    $('#receiveShareBackdrop').classList.add('open');
    $('#receiveShareBackdrop').setAttribute('aria-hidden', 'false');
  }

  function closeReceiveShareModal() {
    state.pendingShareData = null;
    $('#receiveShareBackdrop').classList.remove('open');
    $('#receiveShareBackdrop').setAttribute('aria-hidden', 'true');
  }

  function computePortfolioStats(buyList = null, fxList = null) {
    const curFx = state.data.fx.usdKrw;
    const etfMap = new Map(getAllAssets().map((e) => [e.ticker, e]));
    const active = buyList && fxList ? { buyLogs: buyList, fxLogs: fxList } : getActiveFilteredLogs();

    const byTicker = {};
    let totalBuyUsd = 0;
    let totalBuyKrw = 0;
    for (const log of active.buyLogs) {
      const t = log.ticker;
      const qty = Number(log.qty) || 0;
      const price = Number(log.price) || 0;
      const fx = Number(log.fxRate) || curFx;
      if (!byTicker[t]) byTicker[t] = { ticker: t, qty: 0, costUsd: 0, costKrw: 0 };
      byTicker[t].qty += qty;
      byTicker[t].costUsd += qty * price;
      byTicker[t].costKrw += qty * price * fx;
      totalBuyUsd += qty * price;
      totalBuyKrw += qty * price * fx;
    }

    const holdings = Object.values(byTicker)
      .filter((h) => h.qty > 0)
      .map((h) => {
        const etf = etfMap.get(h.ticker);
        const curPrice = etf ? etf.price : h.costUsd / h.qty;
        const avgPrice = h.costUsd / h.qty;
        const avgFx = h.costKrw / Math.max(0.01, h.costUsd);
        const valUsd = h.qty * curPrice;
        const valKrw = valUsd * curFx;
        const stockRetPct = ((curPrice - avgPrice) / avgPrice) * 100;
        const fxRetPct = ((curFx - avgFx) / avgFx) * 100;
        const totalRetPct = ((valKrw - h.costKrw) / Math.max(1, h.costKrw)) * 100;
        return {
          ...h,
          etf,
          curPrice,
          avgPrice,
          avgFx,
          valUsd,
          valKrw,
          profitKrw: valKrw - h.costKrw,
          stockRetPct,
          fxRetPct,
          totalRetPct
        };
      })
      .sort((a, b) => b.valKrw - a.valKrw);

    const totalValUsd = holdings.reduce((s, h) => s + h.valUsd, 0);
    const totalValKrw = holdings.reduce((s, h) => s + h.valKrw, 0);
    const totalProfitKrw = totalValKrw - totalBuyKrw;
    const totalRetPct = totalBuyKrw > 0 ? (totalProfitKrw / totalBuyKrw) * 100 : 0;
    const stockOnlyRetPct = totalBuyUsd > 0 ? ((totalValUsd - totalBuyUsd) / totalBuyUsd) * 100 : 0;
    const avgBuyFx = totalBuyUsd > 0 ? totalBuyKrw / totalBuyUsd : curFx;
    const fxEffectPct = totalBuyUsd > 0 ? ((curFx - avgBuyFx) / avgBuyFx) * 100 : 0;

    const catTotals = { '대표지수': 0, '배당·인컴': 0, '기술·반도체': 0, '채권·금': 0, '레버리지': 0 };
    for (const h of holdings) {
      const c = h.etf ? h.etf.category : '대표지수';
      catTotals[c] = (catTotals[c] || 0) + h.valKrw;
    }

    const totalFxKrw = active.fxLogs.reduce((s, x) => s + (Number(x.krw) || 0), 0);
    const totalFxUsd = active.fxLogs.reduce((s, x) => s + (Number(x.usd) || 0), 0);
    const avgFxRate = totalFxUsd > 0 ? totalFxKrw / totalFxUsd : 0;
    const fxDiffPerUsd = avgFxRate > 0 ? curFx - avgFxRate : 0;
    const estRemainingUsd = totalFxUsd - totalBuyUsd;

    return {
      holdings,
      totalBuyUsd,
      totalBuyKrw,
      totalValUsd,
      totalValKrw,
      totalProfitKrw,
      totalRetPct,
      stockOnlyRetPct,
      fxEffectPct,
      catTotals,
      totalFxKrw,
      totalFxUsd,
      avgFxRate,
      fxDiffPerUsd,
      estRemainingUsd
    };
  }

  function loadSampleJournal() {
    const myNick = state.authorNick && state.authorNick !== '나' ? state.authorNick : '민수';
    state.authorNick = myNick;
    if (window.SimpleShare) window.SimpleShare.saveNickname(myNick);
    state.fxLogs = [
      { id: 'fx1', date: '2026-10-15', krw: 2000000, rate: 1355.0, usd: 1476.01, memo: '1차 분할 환전', author: myNick },
      { id: 'fx2', date: '2026-11-18', krw: 2000000, rate: 1346.8, usd: 1485.0, memo: '2차 환율 안정 구간 환전', author: '지영' }
    ];
    state.buyLogs = [
      { id: 'b1', date: '2026-10-16', ticker: 'SPLG', price: 86.20, qty: 10, fxRate: 1355.0, memo: 'S&P500 적립식 1차', author: myNick },
      { id: 'b2', date: '2026-11-05', ticker: 'SCHD', price: 34.60, qty: 20, fxRate: 1350.0, memo: '배당 방어 비중 확보', author: '지영' },
      { id: 'b3', date: '2026-11-19', ticker: 'QQQM', price: 271.50, qty: 3, fxRate: 1346.8, memo: '나스닥 조정 1차 분할', author: myNick },
      { id: 'b4', date: '2026-11-22', ticker: 'SGOV', price: 100.55, qty: 8, fxRate: 1346.8, memo: '달러 파킹 대기 자금', author: '지영' }
    ];
    saveFxLogs();
    saveBuyLogs();
    renderPortfolioTab();
    showToast(`${myNick} · 지영 2인 공동 일지 샘플을 불러왔어요!`);
  }

  function renderPortfolioTab(preselectTicker = null) {
    $$('#portfolioSubTabs .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.sub === state.portfolioSub));
    const root = $('#portfolioRoot');
    if (!root || !state.data) return;

    renderShareBar();
    const activeLogs = getActiveFilteredLogs();
    const stats = computePortfolioStats(activeLogs.buyLogs, activeLogs.fxLogs);
    const curFx = state.data.fx.usdKrw;
    const allAuthors = getAllAuthors();

    if (state.portfolioSub === 'recommend') {
      renderRecommendationsInto(root);
      return;
    }

    if (state.portfolioSub === 'analysis') {
      if (!stats.holdings.length && !activeLogs.fxLogs.length) {
        root.innerHTML = `
          <div class="surface" style="text-align:center; padding:36px 20px;">
            <h2 class="section-title" style="margin-bottom:8px;">아직 기록된 매수·환전 일지가 없어요</h2>
            <p class="section-sub" style="margin-bottom:20px;">매수한 ETF나 환전 내역을 기록하면 수익률·환차익·비중 진단·보유 종목 핵심 이슈를 자동으로 분석해 드립니다.</p>
            <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
              <button class="primary-sm-btn" id="goAddBuyBtn" type="button" style="padding:10px 16px; font-size:0.86rem;">+ ETF 매수 기록하기</button>
              <button class="ghost-btn" id="goAddFxBtn" type="button" style="height:38px;">+ 환전 기록하기</button>
              <button class="ghost-btn accent" id="goRecComboBtn" type="button" style="height:38px;">추천 조합 먼저 보기</button>
              <button class="ghost-btn" id="loadSampleBtn" type="button" style="height:38px;">샘플 미리보기</button>
            </div>
          </div>
        `;
        $('#goAddBuyBtn', root).addEventListener('click', () => { state.portfolioSub = 'etflog'; renderPortfolioTab(); });
        $('#goAddFxBtn', root).addEventListener('click', () => { state.portfolioSub = 'fxlog'; renderPortfolioTab(); });
        $('#goRecComboBtn', root).addEventListener('click', () => { state.portfolioSub = 'recommend'; renderPortfolioTab(); });
        $('#loadSampleBtn', root).addEventListener('click', loadSampleJournal);
        return;
      }

      // 카테고리 비중 계산 및 자동 진단 문구
      const totalV = Math.max(1, stats.totalValKrw);
      const pcts = {
        '대표지수': Math.round((stats.catTotals['대표지수'] / totalV) * 100),
        '배당·인컴': Math.round((stats.catTotals['배당·인컴'] / totalV) * 100),
        '기술·반도체': Math.round((stats.catTotals['기술·반도체'] / totalV) * 100),
        '채권·금': Math.round((stats.catTotals['채권·금'] / totalV) * 100),
        '레버리지': Math.round(((stats.catTotals['레버리지'] || 0) / totalV) * 100)
      };

      const liveVix = Number(state.data.overview?.marketSentiment?.vix) || 20;
      const diagLines = [];
      if (pcts['레버리지'] >= 15) {
        diagLines.push({ light: 'red', label: '레버리지 경고', text: `레버리지 비중 ${pcts['레버리지']}%. 현재 VIX ${liveVix} — 10% 이하로 축소 권고.` });
      }
      if (pcts['기술·반도체'] >= 50) {
        diagLines.push({ light: 'red', label: '비중 경고', text: `기술·반도체 편중 ${pcts['기술·반도체']}%. SCHD·SGOV 분산 필요.` });
      } else if (pcts['대표지수'] + pcts['배당·인컴'] >= 50) {
        diagLines.push({ light: 'green', label: '균형 양호', text: `대표지수·배당 비중 ${pcts['대표지수'] + pcts['배당·인컴']}%. 방어 균형 확보.` });
      }
      if (pcts['채권·금'] === 0 && stats.holdings.length > 0) {
        diagLines.push({ light: 'yellow', label: '현금 방어', text: '채권·파킹 비중 0%. 대기자금 SGOV(연 4%대) 분산 검토.' });
      }
      if (stats.avgFxRate > 0) {
        const fxGood = curFx >= stats.avgFxRate;
        diagLines.push({
          light: fxGood ? 'green' : 'yellow',
          label: '환전 단가',
          text: `평균 환전가 ${stats.avgFxRate.toFixed(1)}원 vs 현재 ${curFx.toLocaleString('ko-KR')}원 (${stats.fxDiffPerUsd >= 0 ? '+' : ''}${stats.fxDiffPerUsd.toFixed(1)}원/달러).`
        });
      }

      // 보유 종목 관련 주요 이슈 자동 추출
      const ownedTickers = new Set(stats.holdings.map((h) => h.ticker));
      const matchedGlobal = state.data.macro.globalNews.filter((n) => (n.affectedEtfs || []).some((t) => ownedTickers.has(t)));
      const ownedEtfNews = [];
      for (const h of stats.holdings) {
        if (h.etf && h.etf.news && h.etf.news.length) {
          ownedEtfNews.push({ ...h.etf.news[0], affectedEtfs: [h.ticker], id: `own-${h.ticker}` });
        }
      }
      const myIssues = [...matchedGlobal, ...ownedEtfNews].slice(0, 6);

      // 멤버별 비교 보드 (2명 이상 + 전체 보기일 때 표시)
      let memberBoardHtml = '';
      if (allAuthors.length >= 2 && state.authorFilter === '전체') {
        const mCards = allAuthors
          .map((author) => {
            const mBuy = state.buyLogs.filter((x) => (x.author || '나') === author);
            const mFx = state.fxLogs.filter((x) => (x.author || '나') === author);
            const mAvatar = mBuy.find((x) => x.authorAvatar)?.authorAvatar || mFx.find((x) => x.authorAvatar)?.authorAvatar || '';
            const ms = computePortfolioStats(mBuy, mFx);
            return `
            <button class="member-card" type="button" data-pick-member="${esc(author)}">
              <div class="mc-top">
                ${renderAuthorBadge(author, mAvatar)}
                <span class="row-delta num ${ms.totalRetPct >= 0 ? 'up' : 'down'}">${fmtPct(ms.totalRetPct)}</span>
              </div>
              <div class="mc-val num">${fmtKrw(ms.totalValKrw)}</div>
              <div class="news-meta num">보유 ${ms.holdings.length}종 · 평균환율 ${ms.avgFxRate > 0 ? `${ms.avgFxRate.toFixed(0)}원` : '-'}</div>
            </button>
          `;
          })
          .join('');
        memberBoardHtml = `
          <div class="surface">
            <div class="list-header" style="margin-bottom:12px;">
              <div>
                <h2 class="section-title">멤버별 투자 현황 비교</h2>
                <p class="section-sub">멤버를 누르면 그 사람의 포트폴리오와 일지만 따로 볼 수 있어요</p>
              </div>
            </div>
            <div class="member-grid">${mCards}</div>
          </div>
        `;
      }

      root.innerHTML = `
        <!-- 1. 내 계좌 종합 요약 -->
        <div class="surface">
          <div class="hero-eyebrow">
            <span class="eyebrow-text">${state.authorFilter === '전체' && allAuthors.length >= 2 ? '함께 보는 ETF 포트폴리오 (전체 합산)' : `${esc(state.authorFilter === '전체' ? getCurrentAuthorName() : state.authorFilter)}님의 미국 ETF 포트폴리오`}</span>
            <span class="source-tag">현재 환율 ${curFx.toLocaleString('ko-KR')}원 기준</span>
          </div>
          <div style="display:flex; align-items:baseline; gap:10px; flex-wrap:wrap;">
            <span class="fx-rate-big num">${fmtKrw(stats.totalValKrw)}</span>
            <span class="row-delta num ${stats.totalProfitKrw >= 0 ? 'up' : 'down'}" style="font-size:1rem;">
              ${stats.totalProfitKrw >= 0 ? '+' : ''}${fmtKrw(stats.totalProfitKrw)} (${fmtPct(stats.totalRetPct)})
            </span>
          </div>
          <div class="verdict-krw num">달러 평가액 ${fmtUsd(stats.totalValUsd)} · 매수 원금 ${fmtKrw(stats.totalBuyKrw)}</div>

          <div class="kpi-trio num">
            <div class="kpi-item">
              <span>주가 수익률</span>
              <strong style="color:${stats.stockOnlyRetPct >= 0 ? 'var(--up)' : 'var(--down)'}">${fmtPct(stats.stockOnlyRetPct)}</strong>
            </div>
            <div class="kpi-item">
              <span>환율 효과</span>
              <strong style="color:${stats.fxEffectPct >= 0 ? 'var(--up)' : 'var(--down)'}">${fmtPct(stats.fxEffectPct)}</strong>
            </div>
            <div class="kpi-item">
              <span>평균 환전 단가</span>
              <strong>${stats.avgFxRate > 0 ? `${stats.avgFxRate.toFixed(1)}원` : '기록 없음'}</strong>
            </div>
          </div>
        </div>

        ${memberBoardHtml}

        <!-- 2. 자산 배분 & 자동 진단 -->
        <div class="surface">
          <div class="list-header" style="margin-bottom:12px;">
            <div>
              <h2 class="section-title">포트폴리오 비중 &amp; 진단</h2>
              <p class="section-sub">보유 종목의 섹터 편중과 환전 효율을 자동 점검했어요</p>
            </div>
          </div>

          <div class="alloc-bar">
            <div style="width:${pcts['대표지수']}%; background:#3182f6;"></div>
            <div style="width:${pcts['배당·인컴']}%; background:#00c471;"></div>
            <div style="width:${pcts['기술·반도체']}%; background:#8b5cf6;"></div>
            <div style="width:${pcts['채권·금']}%; background:#ff9f0a;"></div>
            <div style="width:${pcts['레버리지']}%; background:#f04452;"></div>
          </div>
          <div class="alloc-legend num">
            <span><i style="background:#3182f6;"></i>대표지수 ${pcts['대표지수']}%</span>
            <span><i style="background:#00c471;"></i>배당·인컴 ${pcts['배당·인컴']}%</span>
            <span><i style="background:#8b5cf6;"></i>기술·반도체 ${pcts['기술·반도체']}%</span>
            <span><i style="background:#ff9f0a;"></i>채권·금 ${pcts['채권·금']}%</span>
            ${pcts['레버리지'] > 0 ? `<span><i style="background:#f04452;"></i>레버리지 ${pcts['레버리지']}%</span>` : ''}
          </div>

          <ul class="gb-list" style="margin-top:14px;">
            ${diagLines
              .map(
                (d) => `
              <li>
                <span class="status-pill ${d.light}"><i class="sdot ${d.light}"></i>${d.label}</span>
                <span>${esc(d.text)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>

        <!-- 3. 내 보유 종목별 신호등 & 추가 매수 가이드 -->
        <div class="surface">
          <div class="list-header" style="margin-bottom:10px;">
            <div>
              <h2 class="section-title">보유 종목별 현재 진단 (${stats.holdings.length})</h2>
              <p class="section-sub">내 평단가와 현재 매력 가격구간을 비교해 드립니다</p>
            </div>
            <button class="primary-sm-btn" type="button" id="addMoreBuyBtn">+ 매수 추가</button>
          </div>
          <div class="etf-list">
            ${stats.holdings
              .map((h) => {
                const pz = h.etf?.priceZones;
                const actionHint =
                  h.stockRetPct <= -3 && pz?.light !== 'red'
                    ? '평단 이하 · 분할 물타기 검토 가능'
                    : h.etf?.light === 'red'
                      ? '단기 변동성 큼 · 추가 매수 보류'
                      : '안정 구간 · 보유 및 정기 적립 유지';
                return `
                <div class="etf-row" data-open-own="${h.ticker}" role="button" tabindex="0">
                  <div class="etf-row-left">
                    <div class="ticker-avatar ${categoryClass(h.etf?.category || '대표지수')}">${h.ticker}</div>
                    <div class="etf-name-col">
                      <div class="etf-name-top">
                        <strong>${esc(h.etf?.krName || h.ticker)}</strong>
                        <span class="etf-ticker-sub num">${h.qty}주</span>
                      </div>
                      <div class="etf-meta-line num">
                        <span>평단 ${fmtUsd(h.avgPrice)} → 현재 ${fmtUsd(h.curPrice)}</span>
                      </div>
                      <div style="font-size:0.75rem; color:var(--blue); font-weight:600; margin-top:2px;">${actionHint}</div>
                    </div>
                  </div>
                  <div class="etf-row-mid">
                    <span class="status-pill ${h.etf?.light || 'yellow'}"><i class="sdot ${h.etf?.light || 'yellow'}"></i>${esc(pz?.status || h.etf?.actionBadge || '중립')}</span>
                  </div>
                  <div class="etf-row-right num">
                    <span class="row-price">${fmtKrw(h.valKrw)}</span>
                    <span class="row-delta ${h.totalRetPct >= 0 ? 'up' : 'down'}">${fmtPct(h.totalRetPct)}</span>
                    <span class="row-krw">${h.profitKrw >= 0 ? '+' : ''}${fmtKrw(h.profitKrw)}</span>
                  </div>
                </div>
              `;
              })
              .join('')}
          </div>
        </div>

        <!-- 4. 내 보유 종목 주요 이슈 요약본 -->
        <div class="surface">
          <div class="list-header" style="margin-bottom:10px;">
            <div>
              <h2 class="section-title">내 보유 종목 주요 이슈</h2>
              <p class="section-sub">내가 산 ETF에 직접 영향을 주는 호재·악재 요약만 모았어요</p>
            </div>
          </div>
          <div class="news-feed">
            ${myIssues.length
              ? myIssues
                  .map((n, idx) => {
                    const sm = sentimentMeta(n.sentiment);
                    const d = getNewsDigest(n);
                    const chips = (n.affectedEtfs || [])
                      .filter((t) => ownedTickers.has(t))
                      .map((t) => `<button class="etf-chip" type="button" data-open-own="${t}">${t}</button>`)
                      .join(' ');
                    return `
                    <details class="news-item news-digest-item" ${idx === 0 ? 'open' : ''}>
                      <summary class="news-summary-trigger">
                        <div class="news-top">
                          <span class="status-pill ${sm.cls}"><i class="sdot ${sm.cls}"></i>${sm.label}</span>
                          <span class="news-meta">${esc(n.source)} · ${esc(n.publishedAt)}</span>
                        </div>
                        <div class="news-head-row">
                          <h4 class="news-title">${esc(n.title)}</h4>
                          <span class="news-chev">▾</span>
                        </div>
                        <p class="news-impact">${esc(n.summary)}</p>
                      </summary>
                      <div class="digest-panel">
                        <div class="digest-row"><strong>핵심</strong><span>${esc(d.what)}</span></div>
                        <div class="digest-row"><strong>영향</strong><span>${esc(d.impact)}</span></div>
                        <div class="digest-row"><strong>대응</strong><span>${esc(d.action)}</span></div>
                        ${chips ? `<div class="digest-etfs"><span class="news-meta">내 보유</span> ${chips}</div>` : ''}
                      </div>
                    </details>
                  `;
                  })
                  .join('')
              : '<div style="padding:20px 0; text-align:center; color:var(--ink-3); font-size:0.86rem;">보유 종목을 추가하면 관련 핵심 이슈가 자동으로 모입니다.</div>'}
          </div>
        </div>
      `;

      $('#addMoreBuyBtn', root).addEventListener('click', () => { state.portfolioSub = 'etflog'; renderPortfolioTab(); });
      $$('[data-pick-member]', root).forEach((btn) => {
        btn.addEventListener('click', () => {
          state.authorFilter = btn.dataset.pickMember;
          renderPortfolioTab();
        });
      });
      $$('[data-open-own]', root).forEach((el) => {
        el.addEventListener('click', (ev) => {
          ev.stopPropagation();
          openEtfDrawer(el.dataset.openOwn);
        });
      });
      return;
    }

    // ==================== Sub-tab 2: ETF · 미국주식 매수 일지 ====================
    if (state.portfolioSub === 'etflog') {
      const allAssets = getAllAssets();
      const defaultTicker = preselectTicker || 'SPLG';
      const defEtf = allAssets.find((e) => e.ticker === defaultTicker) || allAssets[0];

      root.innerHTML = `
        <div class="surface">
          <div class="list-header" style="margin-bottom:14px;">
            <div>
              <h2 class="section-title">ETF · 미국주식 매수 기록 추가</h2>
              <p class="section-sub">종목을 고르면 현재가와 환율이 자동으로 채워져 간편하게 기록할 수 있어요</p>
            </div>
          </div>
          <form id="buyLogForm" class="journal-form">
            <div class="jf-grid">
              <div class="sim-field">
                <label for="bfDate">매수 날짜</label>
                <input type="date" id="bfDate" value="${todayStr()}" required />
              </div>
              <div class="sim-field">
                <label for="bfTicker">종목 선택</label>
                <select id="bfTicker" class="minimal-select" style="width:100%; height:38px;">
                  <optgroup label="미국 ETF (${(state.data.etfs || []).length})">
                    ${(state.data.etfs || []).map((e) => `<option value="${e.ticker}" ${e.ticker === defEtf.ticker ? 'selected' : ''}>${e.ticker} · ${esc(e.krName)}</option>`).join('')}
                  </optgroup>
                  <optgroup label="미국 개별주식 (${(state.data.stocks || []).length})">
                    ${(state.data.stocks || []).map((e) => `<option value="${e.ticker}" ${e.ticker === defEtf.ticker ? 'selected' : ''}>${e.ticker} · ${esc(e.krName)}</option>`).join('')}
                  </optgroup>
                </select>
              </div>
              <div class="sim-field">
                <label for="bfPrice">매수 단가 ($)</label>
                <input type="number" id="bfPrice" step="any" min="0.01" value="${defEtf.price}" required />
              </div>
              <div class="sim-field">
                <label for="bfQty">수량 (주)</label>
                <input type="number" id="bfQty" step="any" min="0.0001" value="5" required />
              </div>
              <div class="sim-field">
                <label for="bfFx">매수 시 환율 (원)</label>
                <input type="number" id="bfFx" step="any" min="500" value="${curFx}" required />
              </div>
              <div class="sim-field">
                <label for="bfMemo">한 줄 메모 (선택)</label>
                <input type="text" id="bfMemo" placeholder="예: RSI 과매도 1차 분할" maxlength="50" />
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:12px; flex-wrap:wrap;">
              <span class="muted-preview num" id="bfPreview"></span>
              <button class="primary-sm-btn" type="submit" style="padding:10px 18px; font-size:0.86rem;">매수 일지 저장</button>
            </div>
          </form>
        </div>

        <div class="surface">
          <div class="list-header" style="margin-bottom:10px;">
            <h2 class="section-title">매수 일지 내역 (${activeLogs.buyLogs.length}건)</h2>
            ${state.buyLogs.length ? '<button class="ghost-btn" id="clearBuyLogsBtn" type="button" style="height:30px; font-size:0.75rem; color:var(--red);">전체 삭제</button>' : ''}
          </div>
          <div class="journal-list">
            ${activeLogs.buyLogs.length
              ? [...activeLogs.buyLogs]
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((log) => {
                    const etf = getAllAssets().find((e) => e.ticker === log.ticker);
                    const costKrw = log.price * log.qty * log.fxRate;
                    const curKrw = (etf ? etf.price : log.price) * log.qty * curFx;
                    const ret = ((curKrw - costKrw) / Math.max(1, costKrw)) * 100;
                    return `
                    <div class="j-row">
                      <div class="j-left">
                        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                          ${renderAuthorBadge(log.author || getCurrentAuthorName())}
                          <button class="etf-chip" type="button" data-open-buy="${log.ticker}">${log.ticker}</button>
                          <strong class="num" style="font-size:0.9rem;">${log.qty}주 × ${fmtUsd(log.price)}</strong>
                          <span class="news-meta">${esc(log.date)} · 환율 ${Number(log.fxRate).toLocaleString('ko-KR')}원</span>
                        </div>
                        ${log.memo ? `<div style="font-size:0.8rem; color:var(--ink-2); margin-top:3px;">${esc(log.memo)}</div>` : ''}
                      </div>
                      <div class="j-right num">
                        <div style="font-weight:700; font-size:0.88rem;">${fmtKrw(costKrw)}</div>
                        <div class="row-delta ${ret >= 0 ? 'up' : 'down'}" style="font-size:0.78rem;">현재 ${fmtPct(ret)}</div>
                        <button class="del-btn" type="button" data-del-buy="${log.id}">삭제</button>
                      </div>
                    </div>
                  `;
                  })
                  .join('')
              : '<div style="padding:24px 0; text-align:center; color:var(--ink-3); font-size:0.86rem;">아직 매수 기록이 없습니다. 위에서 첫 매수를 기록해 보세요.</div>'}
          </div>
        </div>
      `;

      const updateBuyPreview = () => {
        const p = Number($('#bfPrice', root).value) || 0;
        const q = Number($('#bfQty', root).value) || 0;
        const fx = Number($('#bfFx', root).value) || curFx;
        $('#bfPreview', root).textContent = `작성자 [${getCurrentAuthorName()}] · 예상 ${fmtUsd(p * q)} (약 ${fmtKrw(p * q * fx)})`;
      };
      updateBuyPreview();

      $('#bfTicker', root).addEventListener('change', (e) => {
        const found = getAllAssets().find((x) => x.ticker === e.target.value);
        if (found) $('#bfPrice', root).value = found.price;
        updateBuyPreview();
      });
      ['#bfPrice', '#bfQty', '#bfFx'].forEach((id) => $(id, root).addEventListener('input', updateBuyPreview));

      $('#buyLogForm', root).addEventListener('submit', (ev) => {
        ev.preventDefault();
        const item = {
          id: `b_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          date: $('#bfDate', root).value || todayStr(),
          ticker: $('#bfTicker', root).value,
          price: Number($('#bfPrice', root).value),
          qty: Number($('#bfQty', root).value),
          fxRate: Number($('#bfFx', root).value) || curFx,
          memo: $('#bfMemo', root).value.trim(),
          author: getCurrentAuthorName()
        };
        state.buyLogs.push(item);
        saveBuyLogs();
        showToast(`[${item.author}] 매수 일지에 저장했어요.`);
        renderPortfolioTab(item.ticker);
      });

      $$('[data-del-buy]', root).forEach((btn) => {
        btn.addEventListener('click', () => {
          const delId = btn.dataset.delBuy;
          state.buyLogs = state.buyLogs.filter((x) => x.id !== delId);
          saveBuyLogs();
          renderPortfolioTab();
          showToast('기록을 삭제했어요.');
        });
      });

      $$('[data-open-buy]', root).forEach((btn) => {
        btn.addEventListener('click', () => openEtfDrawer(btn.dataset.openBuy));
      });

      const clearBtn = $('#clearBuyLogsBtn', root);
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          state.buyLogs = [];
          saveBuyLogs();
          renderPortfolioTab();
          showToast('매수 일지를 모두 비웠어요.');
        });
      }
      return;
    }

    // ==================== Sub-tab 3: 환전 일지 ====================
    root.innerHTML = `
      <div class="surface">
        <div class="hero-eyebrow">
          <span class="eyebrow-text">내 달러 환전 현황</span>
          <span class="source-tag">현재 환율 ${curFx.toLocaleString('ko-KR')}원</span>
        </div>
        <div class="kpi-trio num" style="margin-top:4px; padding-top:0; border-top:none;">
          <div class="kpi-item">
            <span>내 평균 환전 단가</span>
            <strong style="font-size:1.15rem; color:var(--blue);">${stats.avgFxRate > 0 ? `${stats.avgFxRate.toFixed(1)}원` : '-'}</strong>
          </div>
          <div class="kpi-item">
            <span>누적 확보 달러</span>
            <strong style="font-size:1.15rem;">${fmtUsd(stats.totalFxUsd)}</strong>
          </div>
          <div class="kpi-item">
            <span>현재 대비 환차손익</span>
            <strong style="font-size:1.05rem; color:${stats.fxDiffPerUsd >= 0 ? 'var(--up)' : 'var(--down)'}">
              ${stats.avgFxRate > 0 ? `${stats.fxDiffPerUsd >= 0 ? '+' : ''}${stats.fxDiffPerUsd.toFixed(1)}원/$` : '-'}
            </strong>
          </div>
        </div>
        ${stats.totalFxUsd > 0 ? `<div class="verdict-krw num" style="margin-top:10px;">총 환전 원화 ${fmtKrw(stats.totalFxKrw)} · ETF 매수 사용 후 잔여 달러 추정: <strong>${fmtUsd(Math.max(0, stats.estRemainingUsd))}</strong></div>` : ''}
      </div>

      <div class="surface">
        <div class="list-header" style="margin-bottom:14px;">
          <div>
            <h2 class="section-title">환전 기록 추가</h2>
            <p class="section-sub">원화와 적용 환율을 넣으면 내 평균 환전 단가가 자동 계산됩니다</p>
          </div>
        </div>
        <form id="fxLogForm" class="journal-form">
          <div class="jf-grid">
            <div class="sim-field">
              <label for="ffDate">환전 날짜</label>
              <input type="date" id="ffDate" value="${todayStr()}" required />
            </div>
            <div class="sim-field">
              <label for="ffKrw">환전 금액 (원)</label>
              <input type="number" id="ffKrw" step="any" min="1000" value="1000000" required />
            </div>
            <div class="sim-field">
              <label for="ffRate">적용 환율 (원/$)</label>
              <input type="number" id="ffRate" step="any" min="500" value="${curFx}" required />
            </div>
            <div class="sim-field" style="grid-column: 1 / -1;">
              <label for="ffMemo">한 줄 메모 (선택)</label>
              <input type="text" id="ffMemo" placeholder="예: 1,340원대 분할 환전 1차" maxlength="50" />
            </div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:12px; flex-wrap:wrap;">
            <span class="muted-preview num" id="ffPreview"></span>
            <button class="primary-sm-btn" type="submit" style="padding:10px 18px; font-size:0.86rem;">환전 일지 저장</button>
          </div>
        </form>
      </div>

      <div class="surface">
        <div class="list-header" style="margin-bottom:10px;">
          <h2 class="section-title">환전 일지 내역 (${activeLogs.fxLogs.length}건)</h2>
          ${state.fxLogs.length ? '<button class="ghost-btn" id="clearFxLogsBtn" type="button" style="height:30px; font-size:0.75rem; color:var(--red);">전체 삭제</button>' : ''}
        </div>
        <div class="journal-list">
          ${activeLogs.fxLogs.length
            ? [...activeLogs.fxLogs]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((log) => {
                  const diff = curFx - Number(log.rate);
                  return `
                  <div class="j-row">
                    <div class="j-left">
                      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        ${renderAuthorBadge(log.author || getCurrentAuthorName())}
                        <strong class="num" style="font-size:0.92rem;">${fmtKrw(log.krw)} → ${fmtUsd(log.usd)}</strong>
                        <span class="news-meta">${esc(log.date)} · 적용 ${Number(log.rate).toLocaleString('ko-KR')}원</span>
                      </div>
                      ${log.memo ? `<div style="font-size:0.8rem; color:var(--ink-2); margin-top:3px;">${esc(log.memo)}</div>` : ''}
                    </div>
                    <div class="j-right num">
                      <div class="row-delta ${diff >= 0 ? 'up' : 'down'}" style="font-size:0.8rem;">${diff >= 0 ? '+' : ''}${diff.toFixed(1)}원/$</div>
                      <button class="del-btn" type="button" data-del-fx="${log.id}">삭제</button>
                    </div>
                  </div>
                `;
                })
                .join('')
            : '<div style="padding:24px 0; text-align:center; color:var(--ink-3); font-size:0.86rem;">아직 환전 기록이 없습니다. 위에서 분할 환전 내역을 기록해 보세요.</div>'}
        </div>
      </div>
    `;

    const updateFxPreview = () => {
      const k = Number($('#ffKrw', root).value) || 0;
      const r = Math.max(500, Number($('#ffRate', root).value) || curFx);
      $('#ffPreview', root).textContent = `작성자 [${getCurrentAuthorName()}] · 확보 달러 ${fmtUsd(k / r)}`;
    };
    updateFxPreview();
    ['#ffKrw', '#ffRate'].forEach((id) => $(id, root).addEventListener('input', updateFxPreview));

    $('#fxLogForm', root).addEventListener('submit', (ev) => {
      ev.preventDefault();
      const krw = Number($('#ffKrw', root).value);
      const rate = Number($('#ffRate', root).value);
      const item = {
        id: `fx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        date: $('#ffDate', root).value || todayStr(),
        krw,
        rate,
        usd: +(krw / rate).toFixed(2),
        memo: $('#ffMemo', root).value.trim(),
        author: getCurrentAuthorName()
      };
      state.fxLogs.push(item);
      saveFxLogs();
      showToast(`[${item.author}] 환전 일지에 저장했어요.`);
      renderPortfolioTab();
    });

    $$('[data-del-fx]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        const delId = btn.dataset.delFx;
        state.fxLogs = state.fxLogs.filter((x) => x.id !== delId);
        saveFxLogs();
        renderPortfolioTab();
        showToast('환전 기록을 삭제했어요.');
      });
    });

    const clearFxBtn = $('#clearFxLogsBtn', root);
    if (clearFxBtn) {
      clearFxBtn.addEventListener('click', () => {
        state.fxLogs = [];
        saveFxLogs();
        renderPortfolioTab();
        showToast('환전 일지를 모두 비웠어요.');
      });
    }
  }

  // ==================== 탭 · 테마 · 데이터 로드 ====================
  function switchTab(tab, updateUrl = true) {
    // 모달이 열린 상태에서 탭이 전환되더라도 모바일 스크롤 잠금이 남지 않도록 항상 해제
    if ($('#etfModalBackdrop')?.classList.contains('open')) closeEtfDrawer();
    document.body.style.overflow = '';
    const valid = ['dashboard', 'outlook', 'fx', 'macro', 'portfolio'].includes(tab) ? tab : 'dashboard';
    state.activeTab = valid;
    $$('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${valid}`));
    $$('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === valid));
    $$('.m-tab[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === valid));
    if (valid === 'outlook' && state.data) renderOutlookTab();
    if (valid === 'portfolio' && state.data) renderPortfolioTab();
    if (updateUrl && location.protocol.startsWith('http')) {
      const url = new URL(location.href);
      url.searchParams.set('tab', valid);
      url.searchParams.delete('etf');
      history.replaceState(null, '', url.pathname + url.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function applyTheme(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', mode === 'dark' ? '#1b1b20' : '#ffffff');
    $('#themeSvg').innerHTML =
      mode === 'dark'
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }

  function initTheme() {
    const saved = localStorage.getItem('etf_pulse_theme_v2') || 'light';
    applyTheme(saved);
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('etf_pulse_theme_v2', next);
    applyTheme(next);
  }

  async function loadData(bust = false) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3000);
      const res = await fetch(`./data/market-data.json${bust ? `?t=${Date.now()}` : ''}`, {
        cache: 'no-store',
        signal: controller.signal
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error('fetch err');
      state.data = await res.json();
    } catch {
      if (window.MARKET_DATA) state.data = window.MARKET_DATA;
      else return showToast('데이터를 불러오지 못했습니다.');
    }

    // 브라우저 캐시가 서버 파일보다 최신이면 유지 (단, 뉴스는 더 최신인 쪽을 우선 보존)
    if (!bust) {
      try {
        const cached = JSON.parse(localStorage.getItem(LIVE_CACHE_KEY) || 'null');
        if (
          cached &&
          cached.meta?.updatedAt &&
          cached.etfs?.length === state.data.etfs?.length &&
          (cached.stocks?.length || 0) === (state.data.stocks?.length || 0) &&
          cached.macro?.globalStory &&
          new Date(cached.meta.updatedAt) > new Date(state.data.meta.updatedAt)
        ) {
          const serverNews = state.data.macro?.globalNews;
          const serverSummary = state.data.macro?.globalSummary;
          const serverNewsTs = state.data.meta?.newsUpdatedAt ? new Date(state.data.meta.newsUpdatedAt).getTime() : 0;
          const cachedNewsTs = cached.meta?.newsUpdatedAt ? new Date(cached.meta.newsUpdatedAt).getTime() : 0;
          const cachedHasNews = Array.isArray(cached.macro?.globalNews) && cached.macro.globalNews.length > 0;
          state.data = cached;
          if (Array.isArray(serverNews) && serverNews.length && (!cachedHasNews || serverNewsTs > cachedNewsTs)) {
            state.data.macro.globalNews = serverNews;
            if (serverNewsTs > 0) state.data.meta.newsUpdatedAt = new Date(serverNewsTs).toISOString();
            if (Array.isArray(serverSummary) && serverSummary.length) {
              state.data.macro.globalSummary = serverSummary;
            }
          }
        }
      } catch {}
    }

    recomputeDerivedState();
    renderOverview();
    renderEtfList();
    renderOutlookTab();
    renderFxTab();
    renderMacroTab();
    renderPortfolioTab();

    // URL 파라미터 ?tab=macro / portfolio, ?share=... (공유 링크 수신) 및 ?etf=QQQM 처리
    const urlParams = new URLSearchParams(location.search);
    const shareToken = urlParams.get('share');
    if (shareToken && window.SimpleShare) {
      const decoded = await window.SimpleShare.decodeShareToken(shareToken);
      if (decoded && (decoded.buyLogs.length || decoded.fxLogs.length)) {
        switchTab('portfolio', false);
        openReceiveShareModal(decoded);
        // 주소창에서 긴 share 파라미터는 정리
        try {
          const clean = new URL(location.href);
          clean.searchParams.delete('share');
          history.replaceState(null, '', clean.pathname + clean.search);
        } catch {}
      }
    }

    const tabParam = urlParams.get('tab');
    if (tabParam && ['dashboard', 'outlook', 'fx', 'macro', 'portfolio'].includes(tabParam)) {
      switchTab(tabParam, false);
    }
    const etfParam = urlParams.get('etf');
    if (etfParam && !state.selectedTicker) {
      openEtfDrawer(etfParam.toUpperCase());
    } else if (state.selectedTicker) {
      const found = getAllAssets().find((e) => e.ticker === state.selectedTicker);
      if (found) renderDrawerContent(found);
    }
  }

  // ==================== 버튼 클릭 시 브라우저에서 직접 실시간 최신화 ====================
  function formatNowKst() {
    const now = new Date();
    const kst = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const y = kst.getFullYear();
    const m = String(kst.getMonth() + 1).padStart(2, '0');
    const d = String(kst.getDate()).padStart(2, '0');
    const hh = String(kst.getHours()).padStart(2, '0');
    const mm = String(kst.getMinutes()).padStart(2, '0');
    return {
      iso: `${y}-${m}-${d}T${hh}:${mm}:00+09:00`,
      label: `${m}.${d} (${days[kst.getDay()]}) ${hh}:${mm} 기준`
    };
  }

  async function fetchJsonWithTimeout(url, ms = 5500) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { cache: 'no-store', signal: ctrl.signal });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    } finally {
      clearTimeout(t);
    }
  }

  async function fetchLiveUsdKrw() {
    // 1순위: open.er-api.com (CORS 직접 지원 · 실제 환율 산출 시각 time_last_update_utc 포함)
    const erApi = await fetchJsonWithTimeout('https://open.er-api.com/v6/latest/USD', 3000);
    if (erApi?.rates?.KRW) {
      const providedIso = erApi.time_last_update_utc ? new Date(erApi.time_last_update_utc).toISOString() : null;
      return {
        rate: Math.round(Number(erApi.rates.KRW) * 100) / 100,
        source: 'ExchangeRate-API',
        providedIso,
        providedLabel: providedIso ? formatKstFromDate(providedIso) : null
      };
    }
    // 2순위: frankfurter.app (유럽중앙은행 공식 환율, date 포함)
    const r2 = await fetchJsonWithTimeout('https://api.frankfurter.app/latest?from=USD&to=KRW', 3500);
    if (r2?.rates?.KRW) {
      return {
        rate: Math.round(Number(r2.rates.KRW) * 100) / 100,
        source: 'ECB(Frankfurter)',
        providedIso: r2.date ? `${r2.date}T16:00:00Z` : null,
        providedLabel: r2.date ? r2.date.slice(5).replace('-', '.') : null
      };
    }
    // 3순위: Yahoo Finance KRW=X (프록시 폴백)
    const yahooFx = await fetchYahooLiveBrowser('KRW=X', 2500);
    if (yahooFx?.cur && yahooFx.cur > 800 && yahooFx.cur < 2500) {
      const nowIso = new Date().toISOString();
      return {
        rate: Math.round(Number(yahooFx.cur) * 100) / 100,
        source: 'Yahoo(KRW=X)',
        providedIso: nowIso,
        providedLabel: formatKstFromDate(nowIso)
      };
    }
    return null;
  }

  function applyLiveFxRate(liveFx) {
    if (!state.data || !liveFx || liveFx <= 800 || liveFx >= 2500) return false;
    const fx = state.data.fx;
    const prevFx = fx.usdKrw || liveFx;
    fx.usdKrw = liveFx;
    if (prevFx > 0 && Math.abs(liveFx - prevFx) > 0.01) {
      fx.changePct = Math.round(((liveFx - prevFx) / prevFx) * 10000) / 100;
    }
    fx.high52w = Math.max(fx.high52w, liveFx);
    fx.low52w = Math.min(fx.low52w, liveFx);
    const pct1Y = fx.high52w > fx.low52w ? Math.round(((liveFx - fx.low52w) / (fx.high52w - fx.low52w)) * 100) : fx.percentile1Y;
    fx.percentile1Y = Math.max(1, Math.min(99, pct1Y));
    fx.light = fx.percentile1Y <= 40 ? 'green' : fx.percentile1Y <= 70 ? 'yellow' : 'red';
    fx.recommendation =
      fx.light === 'green'
        ? `1년 하위 ${fx.percentile1Y}% · 저평가 구간, 분할 환전 유리`
        : fx.light === 'yellow'
          ? `1년 하위 ${fx.percentile1Y}% · 중립 구간, 필요분 분할 환전`
          : `1년 하위 ${fx.percentile1Y}% · 고점권, 추격 환전 보류`;
    if (Array.isArray(fx.history) && fx.history.length) {
      fx.history[fx.history.length - 1] = { date: todayStr(), value: liveFx };
    }
    state.data.overview.fxSignal.light = fx.light;
    state.data.overview.fxSignal.score = 100 - fx.percentile1Y;
    state.data.overview.fxSignal.label = fx.light === 'green' ? '환전 유리' : fx.light === 'yellow' ? '분할 환전' : '환율 부담';
    state.data.overview.fxSignal.summary = `1년 하위 ${fx.percentile1Y}% (${fx.percentile1Y <= 40 ? '저평가' : fx.percentile1Y <= 70 ? '중립' : '고점권'})`;
    return true;
  }

  async function fetchYahooLiveBrowser(symbol, timeoutMs = 3500) {
    const target = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1y&interval=1d`;
    const w = await fetchJsonWithTimeout(`https://api.allorigins.win/get?url=${encodeURIComponent(target)}`, timeoutMs);
    let json = null;
    try { json = w?.contents ? JSON.parse(w.contents) : null; } catch { json = null; }
    if (!json) {
      json = await fetchJsonWithTimeout(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(target)}`, timeoutMs);
    }
    const res = json?.chart?.result?.[0];
    if (!res) return null;
    const meta = res.meta || {};
    const ts = res.timestamp || [];
    const rawCloses = res.indicators?.quote?.[0]?.close || [];
    const points = [];
    for (let i = 0; i < ts.length; i++) {
      if (rawCloses[i] != null) {
        points.push({ date: new Date(ts[i] * 1000).toISOString().slice(0, 10), close: Math.round(Number(rawCloses[i]) * 100) / 100 });
      }
    }
    if (points.length >= 2) {
      const cur = meta.regularMarketPrice != null ? Math.round(Number(meta.regularMarketPrice) * 100) / 100 : points[points.length - 1].close;
      const prev = meta.chartPreviousClose != null && points.length < 3 ? Number(meta.chartPreviousClose) : points[points.length - 2].close;
      return { cur, prev, points };
    }
    return null;
  }

  function calcBrowserRsi14(closes) {
    if (closes.length < 15) return 50;
    let gains = 0;
    let losses = 0;
    for (let i = closes.length - 14; i < closes.length; i++) {
      const d = closes[i] - closes[i - 1];
      if (d > 0) gains += d;
      else losses += Math.abs(d);
    }
    if (losses === 0) return 100;
    return Math.round((100 - 100 / (1 + gains / losses)) * 10) / 10;
  }

  function applyEtfLiveResult(etf, res) {
    const closes = res.points.map((p) => p.close);
    const cur = res.cur;
    const prev = res.prev || cur;
    const high52 = Math.max(...closes, cur);
    const low52 = Math.min(...closes, cur);
    const mdd = Math.round(((cur - high52) / high52) * 10000) / 100;
    const rsi14 = calcBrowserRsi14(closes);
    const maSlice = closes.slice(-Math.min(200, closes.length));
    const ma200 = Math.round((maSlice.reduce((a, b) => a + b, 0) / maSlice.length) * 100) / 100;
    const ma200Diff = ma200 > 0 ? Math.round(((cur - ma200) / ma200) * 10000) / 100 : 0;

    etf.price = cur;
    etf.changePct = prev > 0 ? Math.round(((cur - prev) / prev) * 10000) / 100 : 0;
    etf.high52w = Math.round(high52 * 100) / 100;
    etf.low52w = Math.round(low52 * 100) / 100;
    etf.mddFromHigh = mdd;
    etf.rsi14 = rsi14;
    etf.ma200 = ma200;
    etf.ma200DiffPct = ma200Diff;
    scoreAssetSafely(etf);

    const step = Math.max(1, Math.floor(res.points.length / 40));
    etf.history = res.points
      .filter((_, idx2) => idx2 % step === 0 || idx2 === res.points.length - 1)
      .map((p) => ({ date: p.date, close: p.close, ma200 }));
  }

  function renderAllTabs() {
    recomputeDerivedState();
    renderOverview();
    renderEtfList();
    renderOutlookTab();
    renderFxTab();
    renderMacroTab();
    renderPortfolioTab();
    if (state.selectedTicker) {
      const found = getAllAssets().find((e) => e.ticker === state.selectedTicker);
      if (found) renderDrawerContent(found);
    }
  }

  function getWorkerUrl() {
    return String(window.GEMINI_LIVE_CONFIG?.workerUrl || '').trim().replace(/\/+$/, '');
  }

  const MACRO_WORKER_SYMBOLS = ['KRW=X', 'DX-Y.NYB', '^VIX', 'CL=F', '^TNX', '^IRX', '^FVX', 'GC=F', '^GSPC', '^IXIC'];

  async function fetchWorkerQuotes(symbols = null, timeoutMs = 5500, fullMode = false) {
    const base = getWorkerUrl();
    if (!base) return null;
    const symList = Array.isArray(symbols) && symbols.length ? symbols : MACRO_WORKER_SYMBOLS;
    const url = `${base}/?symbols=${encodeURIComponent(symList.join(','))}${fullMode ? '&full=1' : ''}`;
    const json = await fetchJsonWithTimeout(url, timeoutMs);
    return json && json.ok && json.quotes ? json : null;
  }

  async function fetchWorkerMacroFred(timeoutMs = 5500) {
    const base = getWorkerUrl();
    if (!base) return null;
    const json = await fetchJsonWithTimeout(`${base}/?macro=1`, timeoutMs);
    return json && json.ok && (json.fred || json.cnnFearGreed) ? json : null;
  }

  function upsertIndHistory(ind, dateLabel, val) {
    if (!ind || !Number.isFinite(val)) return;
    if (!Array.isArray(ind.history)) ind.history = [];
    if (!ind.history.length) {
      ind.history.push({ date: dateLabel, value: val });
      return;
    }
    const last = ind.history[ind.history.length - 1];
    if (last && last.date === dateLabel) last.value = val;
    else ind.history.push({ date: dateLabel, value: val });
    if (ind.history.length > 24) ind.history = ind.history.slice(-24);
  }

  function mapCnnRatingKo(rating, score) {
    const r = String(rating || '').toLowerCase();
    if (r === 'extreme fear' || score <= 25) return { light: 'red', label: '극단 공포' };
    if (r === 'fear' || score <= 45) return { light: 'yellow', label: '공포 구간' };
    if (r === 'neutral' || score <= 55) return { light: 'yellow', label: '중립 구간' };
    if (r === 'greed' || score <= 75) return { light: 'green', label: '탐욕 구간' };
    return { light: 'red', label: '극단 탐욕' };
  }

  function computeIndicatorDelta(ind) {
    if (!ind) return '-';
    if (ind.id === 'fed') {
      const cur = Number(ind.numValue);
      const prev = parseFloat(String(ind.prev ?? '').replace(/[^0-9.\-]/g, ''));
      if (Number.isFinite(cur) && Number.isFinite(prev)) {
        const diff = Math.round((cur - prev) * 100) / 100;
        if (Math.abs(diff) < 0.01) return '직전과 동일 (동결)';
        return `${diff > 0 ? '+' : ''}${diff.toFixed(2)}%p`;
      }
      return '유효금리 기준';
    }
    const cur = Number(ind.numValue);
    const prev = parseFloat(String(ind.prev ?? '').replace(/[^0-9.\-]/g, ''));
    if (!Number.isFinite(cur) || !Number.isFinite(prev)) return ind.delta || '-';
    const diff = Math.round((cur - prev) * 100) / 100;
    if (ind.id === 'oil') return `${diff >= 0 ? '+' : '-'}$${Math.abs(diff).toFixed(2)}`;
    if (ind.id === 'vix') return `${diff >= 0 ? '+' : ''}${diff.toFixed(2)}pt`;
    if (ind.id === 'gdp' || ind.id === 'cpi' || ind.id === 'unemp') return `${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%p`;
    return `${diff >= 0 ? '+' : ''}${diff.toFixed(2)}%p`;
  }

  function applyWorkerFredData(fred, cnnFearGreed = null) {
    if (!state.data?.macro?.indicators) return 0;
    const inds = state.data.macro.indicators;
    const setById = (id, item, fmtFn) => {
      if (!item || !Number.isFinite(Number(item.value))) return false;
      const ind = inds.find((x) => x.id === id);
      if (!ind) return false;
      const v = Math.round(Number(item.value) * 100) / 100;
      const p = Number.isFinite(Number(item.prev)) ? Math.round(Number(item.prev) * 100) / 100 : ind.numValue;
      ind.numValue = v;
      ind.value = fmtFn(v);
      ind.prev = fmtFn(p);
      ind.delta = computeIndicatorDelta(ind);
      if (item.date) ind.period = `FRED ${item.date.slice(2, 10)}`;
      if (Array.isArray(item.history) && item.history.length >= 2) {
        ind.history = item.history;
      } else if (item.date) {
        upsertIndHistory(ind, item.date.slice(2, 10), v);
      }
      return true;
    };
    let cnt = 0;
    if (cnnFearGreed && Number.isFinite(Number(cnnFearGreed.score)) && state.data.overview?.marketSentiment) {
      const exact = Math.round(Number(cnnFearGreed.score) * 10) / 10;
      const mapped = mapCnnRatingKo(cnnFearGreed.rating, exact);
      const ms = state.data.overview.marketSentiment;
      ms.fearGreed = Math.round(exact);
      ms.fearGreedExact = exact;
      ms.fearGreedSource = 'CNN 공식';
      ms.fearGreedPrev = cnnFearGreed.prevClose ?? null;
      ms.fearGreed1w = cnnFearGreed.prev1w ?? null;
      ms.fearGreedTs = cnnFearGreed.timestamp || null;
      ms.light = mapped.light;
      ms.label = mapped.label;
      cnt++;
    }
    if (fred) {
      if (setById('us2y', fred.us2y, (v) => `${v.toFixed(2)}%`)) cnt++;
      if (setById('spread', fred.spread, (v) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`)) cnt++;
      if (setById('hy', fred.hy, (v) => `${v.toFixed(2)}%`)) cnt++;
      if (setById('unemp', fred.unemp, (v) => `${v.toFixed(1)}%`)) cnt++;
      if (setById('gdp', fred.gdp, (v) => `${v.toFixed(1)}%`)) cnt++;
      if (setById('cpi', fred.cpi, (v) => `${v.toFixed(1)}%`)) cnt++;
      if (fred.fed && Number.isFinite(Number(fred.fed.value))) {
        const ind = inds.find((x) => x.id === 'fed');
        if (ind) {
          const v = Number(fred.fed.value);
          const low = Math.floor(v * 4) / 4;
          const high = low + 0.25;
          ind.numValue = Math.round(v * 100) / 100;
          ind.value = `${low.toFixed(2)}~${high.toFixed(2)}%`;
          if (fred.fed.date) ind.period = `FRED ${fred.fed.date.slice(2, 7)}`;
          if (Array.isArray(fred.fed.history) && fred.fed.history.length >= 2) ind.history = fred.fed.history;
          cnt++;
        }
      }
    }
    return cnt;
  }

  function applyWorkerMacroQuotes(quotes, marketTimeIso) {
    if (!state.data || !quotes) return { fxUpdated: false, macroCount: 0, latestIso: null };
    let fxUpdated = false;
    let macroCount = 0;
    let latestMs = 0;
    const todayShort = todayStr().slice(2); // YY-MM-DD

    const noteTime = (q) => {
      if (q?.marketTimeMs && q.marketTimeMs > latestMs) latestMs = q.marketTimeMs;
    };

    const fxQ = quotes['KRW=X'];
    if (fxQ) {
      if (fxQ.high52w > 800 && fxQ.high52w < 2500) state.data.fx.high52w = fxQ.high52w;
      if (fxQ.low52w > 800 && fxQ.low52w < 2500) state.data.fx.low52w = fxQ.low52w;
      if (fxQ.ma20 > 800 && fxQ.ma20 < 2500) state.data.fx.ma20 = fxQ.ma20;
      if (fxQ.ma60 > 800 && fxQ.ma60 < 2500) state.data.fx.ma60 = fxQ.ma60;
      if (Array.isArray(fxQ.history) && fxQ.history.length >= 5) {
        state.data.fx.history = fxQ.history.map((p) => ({ date: p.date, value: p.close }));
      }
      if (applyLiveFxRate(fxQ.price)) {
        state.data.fx.changePct = Number(fxQ.changePct) || state.data.fx.changePct;
        fxUpdated = true;
        macroCount++;
        noteTime(fxQ);
      }
    }

    const dxyQ = quotes['DX-Y.NYB'];
    if (dxyQ && dxyQ.price > 50 && dxyQ.price < 150) {
      state.data.fx.dxy = dxyQ.price;
      state.data.fx.dxyChangePct = dxyQ.changePct;
      macroCount++;
      noteTime(dxyQ);
    }

    const vixQ = quotes['^VIX'];
    if (vixQ && vixQ.price > 5 && vixQ.price < 120) {
      state.data.overview.marketSentiment.vix = vixQ.price;
      const vixInd = state.data.macro.indicators.find((x) => x.id === 'vix');
      if (vixInd) {
        vixInd.value = String(vixQ.price);
        vixInd.numValue = vixQ.price;
        if (vixQ.prev) vixInd.prev = String(vixQ.prev);
        vixInd.period = `실시간 (${todayShort.slice(3)})`;
        if (Array.isArray(vixQ.history) && vixQ.history.length >= 5) {
          vixInd.history = vixQ.history.map((p) => ({ date: p.date.slice(2), value: p.close }));
        } else {
          upsertIndHistory(vixInd, todayShort, vixQ.price);
        }
      }
      macroCount++;
      noteTime(vixQ);
    }

    const oilQ = quotes['CL=F'];
    if (oilQ && oilQ.price > 20 && oilQ.price < 250) {
      const oilInd = state.data.macro.indicators.find((x) => x.id === 'oil');
      if (oilInd) {
        oilInd.value = `$${oilQ.price.toFixed(2)}`;
        oilInd.numValue = oilQ.price;
        if (oilQ.prev) oilInd.prev = `$${oilQ.prev.toFixed(2)}`;
        oilInd.period = `실시간 (${todayShort.slice(3)})`;
        if (Array.isArray(oilQ.history) && oilQ.history.length >= 5) {
          oilInd.history = oilQ.history.map((p) => ({ date: p.date.slice(2), value: p.close }));
        } else {
          upsertIndHistory(oilInd, todayShort, oilQ.price);
        }
      }
      macroCount++;
      noteTime(oilQ);
    }

    const tnxQ = quotes['^TNX'];
    if (tnxQ && tnxQ.price > 0.5 && tnxQ.price < 15) {
      const ind10y = state.data.macro.indicators.find((x) => x.id === 'us10y');
      if (ind10y) {
        ind10y.value = `${tnxQ.price.toFixed(2)}%`;
        ind10y.numValue = tnxQ.price;
        if (tnxQ.prev) ind10y.prev = `${tnxQ.prev.toFixed(2)}%`;
        ind10y.period = `실시간 (${todayShort.slice(3)})`;
        if (Array.isArray(tnxQ.history) && tnxQ.history.length >= 5) {
          ind10y.history = tnxQ.history.map((p) => ({ date: p.date.slice(2), value: p.close }));
        } else {
          upsertIndHistory(ind10y, todayShort, tnxQ.price);
        }
      }
      macroCount++;
      noteTime(tnxQ);
    }

    // 추가 실시간 벤치마크 (S&P500 · 나스닥 · 금 · 3개월물 국채)
    if (!state.data.meta.liveBenchmarks) state.data.meta.liveBenchmarks = {};
    if (quotes['^GSPC']?.price) {
      state.data.meta.liveBenchmarks.sp500 = quotes['^GSPC'];
      noteTime(quotes['^GSPC']);
    }
    if (quotes['^IXIC']?.price) {
      state.data.meta.liveBenchmarks.nasdaq = quotes['^IXIC'];
      noteTime(quotes['^IXIC']);
    }
    if (quotes['GC=F']?.price) {
      state.data.meta.liveBenchmarks.gold = quotes['GC=F'];
      noteTime(quotes['GC=F']);
    }
    if (quotes['^IRX']?.price) {
      state.data.meta.liveBenchmarks.irx = quotes['^IRX'];
      noteTime(quotes['^IRX']);
    }

    const latestIso = latestMs ? new Date(latestMs).toISOString() : marketTimeIso || null;
    if (latestIso && (fxUpdated || macroCount > 0)) {
      state.data.meta.updatedAt = latestIso;
      state.data.meta.updatedLabel = `실시간 ${formatKstFromDate(latestIso)} · LIVE`;
      state.data.meta.fxProvidedLabel = formatKstFromDate(latestIso);
      state.data.meta.liveEngine = 'worker';
      state.data.meta.sourceMode = 'live';
    }
    return { fxUpdated, macroCount, latestIso };
  }

  // ==================== 전체 화면 실시간 파생 수치·공식 일정 동적 재계산 ====================
  const UPCOMING_MACRO_SCHEDULE = [
    { iso: '2026-12-04', date: '12.04 (금) 22:30', event: '미국 11월 고용보고서 (BLS 공식)', importance: '매우 높음', note: '미 노동통계국 실업률·비농업 고용 발표' },
    { iso: '2026-12-10', date: '12.10 (목) 04:00', event: '12월 FOMC 금리 결정·점도표 (연준 공식)', importance: '매우 높음', note: '미국 현지 12.09(수) 14:00 ET 기준금리·경제전망 발표' },
    { iso: '2026-12-10', date: '12.10 (목) 22:30', event: '미국 11월 소비자물가 CPI (BLS 공식)', importance: '매우 높음', note: '미 노동통계국 11월 소비자물가지수 발표' },
    { iso: '2026-12-18', date: '12.18 (금)', event: '네 마녀의 날 (선물·옵션 만기)', importance: '높음', note: '미국 주가지수 선물·옵션 동시 만기일' },
    { iso: '2026-12-23', date: '12.23 (수) 22:30', event: '미국 11월 PCE 물가 (BEA 공식)', importance: '매우 높음', note: '미 상무부 경제분석국 개인소득·지출 물가 발표' },
    { iso: '2027-01-08', date: '01.08 (금) 22:30', event: '미국 12월 고용보고서 (BLS 공식)', importance: '매우 높음', note: '미 노동통계국 실업률·고용 발표' },
    { iso: '2027-01-13', date: '01.13 (수) 22:30', event: '미국 12월 소비자물가 CPI (BLS 공식)', importance: '매우 높음', note: '미 노동통계국 12월 CPI 발표' },
    { iso: '2027-01-28', date: '01.28 (목) 04:00', event: '1월 FOMC 금리 결정 (연준 공식)', importance: '매우 높음', note: '미국 현지 01.27(수) 14:00 ET 연준 기준금리 결정' },
    { iso: '2027-01-28', date: '01.28 (목) 22:30', event: '미국 12월 PCE 물가 (BEA 공식)', importance: '매우 높음', note: '미 상무부 경제분석국 12월 PCE 발표' }
  ];

  function buildLiveCalendar() {
    const kstNow = new Date(Date.now() + 9 * 60 * 60 * 1000);
    const todayYmd = `${kstNow.getUTCFullYear()}-${String(kstNow.getUTCMonth() + 1).padStart(2, '0')}-${String(kstNow.getUTCDate()).padStart(2, '0')}`;
    const todayUtcMs = Date.UTC(kstNow.getUTCFullYear(), kstNow.getUTCMonth(), kstNow.getUTCDate());
    return UPCOMING_MACRO_SCHEDULE
      .filter((ev) => ev.iso >= todayYmd)
      .slice(0, 5)
      .map((ev) => {
        const [yy, mm, dd] = ev.iso.split('-').map(Number);
        const evUtcMs = Date.UTC(yy, mm - 1, dd);
        const diffDays = Math.round((evUtcMs - todayUtcMs) / 86400000);
        return {
          ...ev,
          dDay: diffDays <= 0 ? 'D-Day' : `D-${diffDays}`
        };
      });
  }

  function recomputeDerivedState() {
    if (!state.data || !state.data.fx || !state.data.macro || !state.data.overview) return;
    const { fx, macro, overview } = state.data;
    const inds = macro.indicators || [];
    const getInd = (id) => inds.find((x) => x.id === id);
    const getNum = (id, fb) => {
      const f = getInd(id);
      return f && Number.isFinite(Number(f.numValue)) ? Number(f.numValue) : fb;
    };

    const vix = Number(overview.marketSentiment?.vix) || getNum('vix', 20);
    const oil = getNum('oil', 80);
    const us10y = getNum('us10y', 4.5);
    const us2y = getNum('us2y', 4.5);
    const spread = getInd('spread') ? Number(getInd('spread').numValue) : +(us10y - us2y).toFixed(2);
    const hy = getNum('hy', 3.5);
    const cpi = getNum('cpi', 3.8);
    const gdp = getNum('gdp', 4.3);
    const unemp = getNum('unemp', 4.1);
    const bm = state.data.meta?.liveBenchmarks || {};

    // 1) 환전 구간표("현재 구간") & 환전 신호 실시간 동기화
    const usdKrw = Number(fx.usdKrw) || 1340;
    const fxPct = Number(fx.percentile1Y) || 50;
    const fxStr = Math.round(usdKrw).toLocaleString('ko-KR');
    fx.light = fxPct <= 40 ? 'green' : fxPct <= 70 ? 'yellow' : 'red';
    fx.recommendation =
      fx.light === 'green'
        ? `1년 하위 ${fxPct}% · 저평가 구간, 분할 환전 유리`
        : fx.light === 'yellow'
          ? `1년 하위 ${fxPct}% · 중립 구간, 필요분 분할 환전`
          : `1년 하위 ${fxPct}% · 고점권, 추격 환전 보류`;
    overview.fxSignal.light = fx.light;
    overview.fxSignal.score = 100 - fxPct;
    overview.fxSignal.label = fx.light === 'green' ? '환전 유리' : fx.light === 'yellow' ? '분할 환전' : '환율 부담';
    overview.fxSignal.summary = `1년 하위 ${fxPct}%`;

    const zoneIdx = usdKrw < 1320 ? 0 : usdKrw < 1360 ? 1 : usdKrw < 1400 ? 2 : 3;
    fx.plan = [
      { zone: '1,320원 미만', desc: '1년 최저권 · 적극 분할 환전', ratio: '40%', status: zoneIdx === 0 ? '현재 구간' : '하단 대기' },
      { zone: '1,320 ~ 1,360원', desc: '저평가권 · 정기 분할 환전 유리', ratio: '30%', status: zoneIdx === 1 ? '현재 구간' : zoneIdx < 1 ? '상단' : '하단 대기' },
      { zone: '1,360 ~ 1,400원', desc: '중립권 · 매수 필요분만 분할 환전', ratio: '20%', status: zoneIdx === 2 ? '현재 구간' : zoneIdx < 2 ? '상단 경계' : '하단 대기' },
      { zone: '1,400원 이상', desc: '고점권 · 소액 환전 또는 대기', ratio: '10%', status: zoneIdx === 3 ? '현재 구간' : '고점 경계' }
    ];

    // 2) 공포·탐욕 지수 — 임의 추정 공식 영구 폐기 (CNN 공식 수신분만 사용)
    const allAssets = getAllAssets();
    const ms = overview.marketSentiment;
    ms.vix = vix;
    if (ms.fearGreedSource === 'CNN 공식' && Number.isFinite(Number(ms.fearGreed))) {
      const mapped = mapCnnRatingKo(ms.rating || '', Number(ms.fearGreed));
      ms.light = mapped.light;
      ms.label = mapped.label;
    } else {
      ms.fearGreed = null;
      ms.fearGreedSource = '';
      ms.light = vix >= 25 ? 'red' : vix >= 20 ? 'yellow' : 'green';
      ms.label = vix >= 25 ? '고변동성' : vix >= 20 ? '경계' : '변동성 안정';
    }

    // 3) 거시 신호 & 홈 결론 1줄 + 부제 + 행동 3줄
    if (us10y >= 5.0 && oil >= 85) {
      overview.macroSignal = { light: 'red', label: '금리5%·유가$85↑' };
    } else if (us10y >= 5.0) {
      overview.macroSignal = { light: 'red', label: '10년물 5% 돌파' };
    } else if (oil >= 85) {
      overview.macroSignal = { light: 'red', label: '유가 $85 돌파' };
    } else if (us10y >= 4.5 || cpi >= 3.5) {
      overview.macroSignal = { light: 'yellow', label: '고금리·물가 경계' };
    } else {
      overview.macroSignal = { light: 'green', label: '금리·물가 안정' };
    }

    if (vix >= 25) {
      overview.headline = '고변동 구간 · 방어 비중 우선';
      overview.subHeadline = `VIX ${vix} · 10년물 ${us10y.toFixed(2)}% · 유가 $${oil.toFixed(1)} · 환율 ${fxStr}원(하위 ${fxPct}%)`;
    } else if (us10y >= 5.0 || oil >= 85) {
      overview.headline = `${fx.light === 'green' ? '환전 유리 · ' : ''}고금리·고유가 선별 분할`;
      overview.subHeadline = `10년물 ${us10y.toFixed(2)}% · 유가 $${oil.toFixed(1)} 부담 / 환율 ${fxStr}원(하위 ${fxPct}%) · VIX ${vix}`;
    } else if (vix < 20 && us10y < 4.5 && oil < 80) {
      overview.headline = '변동성 안정 · 지수·성장주 분할 매수';
      overview.subHeadline = `VIX ${vix} · 10년물 ${us10y.toFixed(2)}% · 환율 ${fxStr}원(하위 ${fxPct}%)`;
    } else {
      overview.headline = `${fx.light === 'green' ? '환전 유리 · ' : ''}우량 지수·배당 중심 분할 매수`;
      overview.subHeadline = `환율 ${fxStr}원(하위 ${fxPct}%) · VIX ${vix} · 10년물 ${us10y.toFixed(2)}% · 유가 $${oil.toFixed(1)}`;
    }

    const buyActionText =
      us10y >= 5.0 || oil >= 85
        ? '배당·에너지·우량지수 중심 3~4회 분할'
        : vix >= 25
          ? '배당·방어주·초단기채 위주 분할'
          : '우량 지수·배당성장 정기 분할 매수';
    const buyTickers =
      us10y >= 5.0 || oil >= 85
        ? ['SPLG', 'SCHD', 'XLE']
        : vix >= 25
          ? ['SCHD', 'SGOV', 'SPLG']
          : ['SPLG', 'SCHD', 'QQQM'];
    const warnActionText =
      us10y >= 5.0
        ? `10년물 ${us10y.toFixed(2)}% 돌파 · 장기채·3배 레버리지 추격 금지`
        : vix >= 25
          ? `VIX ${vix} 고변동 · 3배 레버리지 진입 금지`
          : '3배 레버리지·과열(RSI 70↑) 추격 금지';
    const warnTickers = us10y >= 5.0 ? ['TLT', 'SOXL', 'TQQQ'] : ['SOXL', 'TQQQ', 'NRGU'];

    overview.todayActions = [
      {
        tag: '환전',
        light: fx.light,
        text: `${fxStr}원 (하위 ${fxPct}%) · ${fx.light === 'green' ? '분할 환전 유리' : fx.light === 'yellow' ? '필요분 분할 환전' : '추격 환전 보류'}`,
        tickers: ['SGOV']
      },
      { tag: '매수', light: 'green', text: buyActionText, tickers: buyTickers },
      { tag: '주의', light: 'red', text: warnActionText, tickers: warnTickers }
    ];

    // 4) 추천 ETF TOP 3 실시간 점수·수치 반영
    if (overview.recommendations) {
      const etfMap = new Map((state.data.etfs || []).map((e) => [e.ticker, e]));
      const pickList = [];
      const core = etfMap.get('SPLG') || etfMap.get('VOO');
      const def = oil >= 85 ? (etfMap.get('XLE') || etfMap.get('SCHD')) : (etfMap.get('SCHD') || etfMap.get('SGOV'));
      const third = us10y >= 5.0 ? (etfMap.get('SGOV') || etfMap.get('SCHD')) : (etfMap.get('QQQM') || etfMap.get('DGRO'));
      if (core) pickList.push({ ticker: core.ticker, role: '핵심 지수', reason: `S&P500 저보수 · 고점대비 ${core.mddFromHigh}% · 매력도 ${core.score}점` });
      if (def && def.ticker !== core?.ticker) {
        pickList.push({
          ticker: def.ticker,
          role: def.ticker === 'XLE' ? '유가 헤지' : '배당 방어',
          reason: def.ticker === 'XLE' ? `WTI $${oil.toFixed(1)} 강세 수혜 · 배당 ${def.dividendYield}` : `고금리 방어 · 배당 ${def.dividendYield} · 매력도 ${def.score}점`
        });
      }
      if (third && !pickList.some((p) => p.ticker === third.ticker)) {
        pickList.push({
          ticker: third.ticker,
          role: third.ticker === 'SGOV' ? '달러 파킹' : '성장 분할',
          reason: third.ticker === 'SGOV' ? `10년물 ${us10y.toFixed(2)}% 구간 현금 대기 · 배당 ${third.dividendYield}` : `고점대비 ${third.mddFromHigh}% · RSI ${third.rsi14}`
        });
      }
      if (pickList.length) overview.recommendations.topPicks = pickList;
    }

    // 5) 10대 거시지표 상태·태그·증감(delta)·한줄해석·구간 현재위치 실시간 동기화
    inds.forEach((ind) => { ind.delta = computeIndicatorDelta(ind); });
    const syncZones = (ind, idx) => {
      if (!ind || !Array.isArray(ind.zones)) return;
      ind.zones.forEach((z, i) => { z.current = i === idx; });
    };
    const vixInd = getInd('vix');
    if (vixInd) {
      vixInd.light = vix < 18 ? 'green' : vix < 25 ? 'yellow' : 'red';
      vixInd.tag = vix < 18 ? '변동성 안정' : vix < 25 ? '경계 완화' : '변동성 확대';
      vixInd.impact = vix < 18 ? '18 미만 · 변동성 안정, 정기 분할 매수 적합' : vix < 25 ? '18~24 구간 · 급락 공포 진정, 우량주 분할 매수' : '25 이상 · 급등락 구간, 레버리지 금지';
      vixInd.verdictHeadline = `VIX ${vix} — ${vixInd.impact}`;
      syncZones(vixInd, vix < 18 ? 0 : vix < 25 ? 1 : 2);
    }
    const oilInd = getInd('oil');
    if (oilInd) {
      oilInd.light = oil <= 75 ? 'green' : oil <= 84 ? 'yellow' : 'red';
      oilInd.tag = oil <= 75 ? '물가 안정' : oil <= 84 ? '경계 구간' : '$85 돌파 · 물가 자극';
      oilInd.impact = oil <= 75 ? '$75 이하 · 물가 하향 기여, 성장주 유리' : oil <= 84 ? '$76~84 · 인플레 경계, 에너지 일부 헤지' : '$85 돌파 · 인플레 재자극, 에너지(XLE) 유리·기술주 부담';
      oilInd.verdictHeadline = `WTI $${oil.toFixed(2)} — ${oilInd.impact}`;
      syncZones(oilInd, oil <= 75 ? 0 : oil <= 84 ? 1 : 2);
    }
    const ind10y = getInd('us10y');
    if (ind10y) {
      ind10y.light = us10y <= 4.2 ? 'green' : us10y < 5.0 ? 'yellow' : 'red';
      ind10y.tag = us10y <= 4.2 ? '금리 안정' : us10y < 5.0 ? '고금리 경계' : '5% 돌파 · 금리 압박';
      ind10y.impact = us10y <= 4.2 ? '4.2% 이하 · 성장주·장기채(TLT) 우호' : us10y < 5.0 ? '4.2~4.9% · 고금리 부담, 배당·단기채 병행' : '5.0% 돌파 · 장기채(TLT)·고밸류 기술주 압박, SGOV 유리';
      ind10y.verdictHeadline = `미국 10년물 ${us10y.toFixed(2)}% — ${ind10y.impact}`;
      syncZones(ind10y, us10y <= 4.2 ? 0 : us10y < 5.0 ? 1 : 2);
    }
    const ind2y = getInd('us2y');
    if (ind2y) {
      ind2y.light = us2y <= 4.0 ? 'green' : us2y <= 4.7 ? 'yellow' : 'red';
      ind2y.tag = us2y <= 4.0 ? '인하 반영' : us2y <= 4.7 ? '동결 반영' : '긴축 경계';
      ind2y.impact = us2y > 4.7 ? '4.7% 상회 · 연준 동결·인상 경계 반영' : '연준 단기 금리 경로 선반영 구간';
    }
    const spInd = getInd('spread');
    if (spInd) {
      spInd.light = spread >= 0 ? 'green' : 'red';
      spInd.tag = spread >= 0 ? '정상 구간' : '역전 (침체 경계)';
      spInd.impact = spread >= 0 ? `장기 > 단기 (${spread >= 0 ? '+' : ''}${spread.toFixed(2)}%p) · 단기 침체 신호 없음` : '장단기 역전 · 경기 둔화 경계 필요';
    }
    const hyInd = getInd('hy');
    if (hyInd) {
      hyInd.light = hy < 4.0 ? 'green' : hy < 5.5 ? 'yellow' : 'red';
      hyInd.tag = hy < 4.0 ? '신용 안정' : hy < 5.5 ? '경계 구간' : '신용 경색';
      hyInd.impact = hy < 4.0 ? '4% 미만 · 기업 부도·신용 위기 신호 없음' : '스프레드 확대 · 고위험 자산 비중 축소';
    }

    // 6) 지금 세계 경제 스토리 4단계 (100% 라이브 수치 기반)
    const goldPrice = bm.gold?.price ? `$${Math.round(bm.gold.price).toLocaleString('en-US')}` : null;
    const spText = bm.sp500?.price ? `S&P500 ${Math.round(bm.sp500.price).toLocaleString('en-US')}(${fmtPct(bm.sp500.changePct || 0)})` : '';
    const ndxText = bm.nasdaq?.price ? `나스닥 ${Math.round(bm.nasdaq.price).toLocaleString('en-US')}(${fmtPct(bm.nasdaq.changePct || 0)})` : '';
    const idxSummary = [spText, ndxText].filter(Boolean).join(' · ');

    macro.globalStory = [
      {
        step: '1',
        stage: '원자재 · 물가 변수',
        light: oil >= 85 ? 'red' : oil >= 78 ? 'yellow' : 'green',
        title: `WTI 유가 $${oil.toFixed(2)}${goldPrice ? ` · 금 ${goldPrice}` : ''}`,
        desc: oil >= 85
          ? `유가가 $85를 돌파해 수입 물가와 인플레 우려를 자극 중. 에너지(XLE) 강세, 성장주 부담.`
          : `유가 $${oil.toFixed(1)} 수준으로 $85 아래 유지. 물가 급등 압박은 제한적.`
      },
      {
        step: '2',
        stage: '미국 실물 · 물가',
        light: cpi >= 3.5 ? 'red' : 'yellow',
        title: `GDP ${gdp}% · 실업률 ${unemp}% · 물가 ${cpi}%`,
        desc: `성장(${gdp}%)·고용(${unemp}%)은 탄탄하나 물가(${cpi}%)가 연준 목표(2%)를 상회해 금리 인하 지연.`
      },
      {
        step: '3',
        stage: '국채금리 · 변동성',
        light: us10y >= 5.0 || vix >= 25 ? 'red' : 'yellow',
        title: `10년물 ${us10y.toFixed(2)}% · 2년물 ${us2y.toFixed(2)}% · VIX ${vix}`,
        desc: us10y >= 5.0
          ? `VIX(${vix})는 진정됐으나 10년물 5% 돌파로 장기채(TLT)·고밸류 기술주에 직접 압박.`
          : vix >= 25
            ? `VIX ${vix} 고변동 구간 · 기술·반도체 변동성 확대, 레버리지 금지.`
            : `10년물 ${us10y.toFixed(2)}% · VIX ${vix}로 극단 공포 진정.`
      },
      {
        step: '4',
        stage: '현재 대응 기준',
        light: fx.light === 'green' ? 'green' : 'yellow',
        title: `환율 ${fxStr}원(하위 ${fxPct}%) · ${buyTickers.join('·')} 중심 분할`,
        desc: `${idxSummary ? `${idxSummary}. ` : ''}${us10y >= 5.0 || oil >= 85 ? '환전은 유리하나 금리·유가 부담 구간 → 배당·에너지·SGOV 병행, 장기채 추격 보류.' : '우량 지수·배당성장 중심 3~4회 분할 매수 유지.'}`
      }
    ];

    // 7) 전쟁 · 지정학 · 돌발 변수 체크 (라이브 수치 + 라이브 뉴스 키워드 반영)
    const liveNewsList = (macro.globalNews || []).filter(isStrictlyEconNewsItem).map((n) => cleanNewsItem(n));
    macro.globalNews = liveNewsList;
    const newsTitles = liveNewsList.map((n) => n.title).join(' ');
    const hasTariffNews = /관세|무역|중국|트럼프/.test(newsTitles);
    const hasAiNews = /엔비디아|반도체|AI|구글|메타|세일즈포스|테슬라/i.test(newsTitles);

    macro.geopolitics = [
      {
        title: '중동 · 에너지 공급망',
        light: oil >= 85 ? 'red' : oil >= 78 ? 'yellow' : 'green',
        status: oil >= 85 ? '$85 돌파 경계' : oil >= 78 ? '경계 구간' : '안정',
        trigger: `현재 WTI $${oil.toFixed(2)} (경계 기준 $80 / 위험 $85)${goldPrice ? ` · 금 ${goldPrice}` : ''}`,
        chain: '유가 $85↑ 지속 → CPI 재상승 → 연준 긴축 → 기술주·장기채 압박',
        good: ['XLE', 'XOM', 'CVX', 'GLD'],
        bad: ['QQQM', 'TLT', 'SOXL']
      },
      {
        title: '미국 10년물 국채금리 발작',
        light: us10y >= 5.0 ? 'red' : us10y >= 4.6 ? 'yellow' : 'green',
        status: us10y >= 5.0 ? '5% 돌파 경계' : us10y >= 4.6 ? '고금리 주의' : '안정',
        trigger: `현재 10년물 ${us10y.toFixed(2)}% · 2년물 ${us2y.toFixed(2)}% (장단기차 ${spread >= 0 ? '+' : ''}${spread.toFixed(2)}%p)`,
        chain: '10년물 5% 안착 → 성장주 할인율 상승 + 장기채(TLT) 가격 하락',
        good: ['SGOV', 'SHY', 'SCHD', 'XLF'],
        bad: ['TLT', 'IWM', 'TQQQ']
      },
      {
        title: '미 관세 · 글로벌 공급망',
        light: hasTariffNews ? 'red' : 'yellow',
        status: hasTariffNews ? '관련 속보 발생' : '상시 점검',
        trigger: `원/달러 ${fxStr}원 · DXY ${fx.dxy} · 미 관세 협상 및 보복 조치 여부`,
        chain: '관세 확대 → 수입 물가 상승·반도체 원가 압박 / 유예 시 글로벌 증시 반등',
        good: ['GLD', 'SGOV', 'BRK-B'],
        bad: ['SOXX', 'SMH', 'TSM']
      },
      {
        title: 'AI 빅테크 실적 · 칩 경쟁',
        light: hasAiNews ? 'yellow' : 'green',
        status: hasAiNews ? '변동성 점검' : '정상',
        trigger: `현재 VIX ${vix} · 빅테크 AI 투자 회수·자체칩 전환(구글·메타 등) 속보`,
        chain: 'AI 설비투자 유지 시 반도체 수혜 / 마진 둔화·경쟁 심화 시 고PER 조정',
        good: ['MSFT', 'GOOGL', 'AVGO', 'SPLG'],
        bad: ['SOXL', 'TQQQ']
      }
    ];

    // 8) 30초 국제 정황 핵심 정리 (정제된 최신 뉴스 상위 3건)
    if (liveNewsList.length) {
      macro.globalSummary = liveNewsList.slice(0, 3).map((n) => ({
        topic: /관세|무역|중국|전쟁|중동|유가/.test(n.title)
          ? '유가·지정학'
          : /연준|금리|물가|CPI|PCE|국채|채권|고용/.test(n.title)
            ? '금리·물가'
            : /반도체|나스닥|엔비디아|빅테크|AI|구글|메타|테슬라|세일즈포스|스노우플레이크/i.test(n.title)
              ? 'AI·빅테크'
              : /환율|달러|금값/.test(n.title)
                ? '환율·달러'
                : '미국 증시',
        light: n.sentiment === 'positive' ? 'green' : n.sentiment === 'negative' ? 'red' : 'yellow',
        text: `[${n.source} ${n.publishedAt}] ${n.title.length > 48 ? `${n.title.slice(0, 47)}…` : n.title}`
      }));
    }

    // 9) 다가오는 주요 일정 — 오늘(KST) 기준 D-Day 자동 계산 (지난 일정 제외)
    macro.calendar = buildLiveCalendar();

    // 10) 72종 전체 신호등·한줄 결론·매수구간을 실시간 지표 기준으로 안전 재계산 (물타기 편향·구문구 제거)
    for (const asset of allAssets) {
      scoreAssetSafely(asset, { vix, us10y, oil, fxPct });
    }
  }

  function scoreAssetSafely(etf, ctx = {}) {
    if (!etf || !etf.price) return;
    const cur = Number(etf.price);
    const ma200 = Number(etf.ma200) || cur;
    const high52 = Math.max(Number(etf.high52w) || cur, cur);
    const low52 = Math.min(Number(etf.low52w) || cur, cur);
    const mdd = high52 > 0 ? Math.round(((cur - high52) / high52) * 10000) / 100 : 0;
    const ma200Diff = ma200 > 0 ? Math.round(((cur - ma200) / ma200) * 10000) / 100 : 0;
    const rsi14 = Number(etf.rsi14) || 50;

    etf.high52w = Math.round(high52 * 100) / 100;
    etf.low52w = Math.round(low52 * 100) / 100;
    etf.mddFromHigh = mdd;
    etf.ma200DiffPct = ma200Diff;

    const vix = ctx.vix ?? (Number(state.data?.overview?.marketSentiment?.vix) || 20);
    const us10y = ctx.us10y ?? (Number(state.data?.macro?.indicators?.find((x) => x.id === 'us10y')?.numValue) || 4.5);
    const oil = ctx.oil ?? (Number(state.data?.macro?.indicators?.find((x) => x.id === 'oil')?.numValue) || 78);
    const fxPct = ctx.fxPct ?? (Number(state.data?.fx?.percentile1Y) || 50);

    const isCash = etf.ticker === 'SGOV' || etf.ticker === 'SHY';
    const isLev3x = etf.category === '레버리지' || ['SOXL', 'TQQQ', 'NRGU', 'SQQQ'].includes(etf.ticker);
    const isLongBond = etf.ticker === 'TLT';
    const isEnergy = ['XLE', 'USO', 'XOM', 'CVX'].includes(etf.ticker);

    // 1) 초단기 국채(SGOV·SHY): 현금 대기자산
    if (isCash) {
      etf.score = 82;
      etf.light = 'green';
      etf.actionBadge = '달러 파킹';
      etf.actionSummary = `미국 초단기 국채 · 원금 변동 최소, 대기자금 연 ${etf.dividendYield || '4%대'} 이자 수취용.`;
      etf.strategy = '수시 파킹 매수';
      etf.entryRatio = '대기자금 자유';
      etf.priceZones = {
        buyLow: Math.round(low52 * 100) / 100,
        buyHigh: Math.round((cur + 0.15) * 100) / 100,
        fairHigh: Math.round((high52 + 0.2) * 100) / 100,
        overPrice: Math.round((high52 + 0.2) * 100) / 100,
        status: '수시 매수 구간',
        light: 'green',
        note: '원금 변동이 거의 없어 환전한 달러 임시 보관용'
      };
      return;
    }

    // 2) 객관 4항목 100점 공식 (추세35 + 건강한 눌림30 + RSI20 + 거시·환율15)
    // 추세 안전성 (하락 칼날 감점!)
    const trendPts =
      ma200Diff >= 2 ? 34 :
      ma200Diff >= 0 ? 30 :
      ma200Diff >= -5 ? 20 :
      ma200Diff >= -12 ? 12 : 6;

    // 가격 매력도 (건강한 -4~-18% 눌림 최우대, -28%↑ 폭락은 하락 위험으로 감점)
    const drop = Math.abs(Math.min(0, mdd));
    const pricePts =
      drop >= 5 && drop <= 16 ? 28 :
      drop > 16 && drop <= 24 ? 22 :
      drop >= 2 && drop < 5 ? 21 :
      drop < 2 ? 15 : 11;

    // RSI (32~48 건강한 눌림 최우대, 70↑ 과열 감점)
    const rsiPts =
      rsi14 >= 32 && rsi14 <= 48 ? 19 :
      rsi14 > 48 && rsi14 <= 60 ? 15 :
      rsi14 < 32 ? 13 :
      rsi14 <= 68 ? 9 : 3;

    // 환율·거시 보정
    let macroPts = fxPct <= 40 ? 13 : fxPct <= 70 ? 9 : 5;
    if (isEnergy && oil >= 84) macroPts = 15;
    if (isLongBond && us10y >= 5.0) macroPts = 2;

    let score = Math.max(15, Math.min(94, Math.round(trendPts + pricePts + rsiPts + macroPts)));

    // 3) 안전 상한선 (하드 룰)
    if (isLev3x) {
      if (vix >= 20 || ma200Diff < 0) score = Math.min(score, 40);
      else score = Math.min(score, 58); // 레버리지는 초록불 금지
    } else if (isLongBond && us10y >= 5.0) {
      score = Math.min(score, 54); // 10년물 5%↑ 시 장기채 초록불 금지
    } else if (ma200Diff < -6) {
      score = Math.min(score, 56); // 200일선 -6% 이탈 하락추세 종목은 초록불 금지
    }

    const light = score >= 70 ? 'green' : score >= 48 ? 'yellow' : 'red';
    etf.score = score;
    etf.light = light;
    etf.actionBadge = isLev3x
      ? (light === 'red' ? '고위험 · 관망' : '단기 주의')
      : light === 'green'
        ? '분할매수 유리'
        : light === 'yellow'
          ? '중립 · 분할'
          : '하락·과열 주의';

    // 4) 동적 가격 구간 계산
    const buyLow = Math.round(Math.max(low52, ma200 * 0.94) * 100) / 100;
    let buyHigh = Math.round(Math.min(high52 * 0.94, ma200 * 1.03) * 100) / 100;
    if (buyHigh <= buyLow) buyHigh = Math.round(buyLow * 1.04 * 100) / 100;
    const fairHigh = Math.round(Math.max(buyHigh * 1.04, high52 * 0.97) * 100) / 100;
    const zLight = cur <= buyHigh ? 'green' : cur <= fairHigh ? 'yellow' : 'red';
    etf.priceZones = {
      buyLow,
      buyHigh,
      fairHigh,
      overPrice: fairHigh,
      status: zLight === 'green' ? '적극 분할 구간' : zLight === 'yellow' ? '적정 적립 구간' : '고점 근접 주의',
      light: zLight,
      note: zLight === 'green'
        ? `200일선(${fmtUsd(ma200)}) 부근 할인 가격대`
        : zLight === 'yellow'
          ? '과열 없는 중간 가격대 · 정액 분할 가능'
          : `1년 고점(${fmtUsd(high52)}) 근접 · 추격 매수 보류`
    };

    // 5) 100% 라이브 기반 1줄 결론 (옛날 스냅샷 문구 완전 덮어쓰기)
    if (isLev3x) {
      etf.actionSummary = `3배 레버리지 고위험 · 현재 VIX ${vix}, 200일선 ${ma200Diff >= 0 ? '위' : '아래'}(${ma200Diff}%). 하락 시 손실 3배 → VIX 18↓ 안착 전 진입 금지.`;
      etf.strategy = '관망 · 장기 금지';
      etf.entryRatio = '5% 이하 단기만';
    } else if (isLongBond && us10y >= 5.0) {
      etf.actionSummary = `미국 10년물 ${us10y.toFixed(2)}% (5% 돌파) · 금리가 오르면 장기채 가격은 하락. 금리 꺾임 확인 후 진입.`;
      etf.strategy = '금리 진정 대기';
      etf.entryRatio = '관망 · 소액';
    } else if (ma200Diff < 0) {
      etf.actionSummary = `200일 평균선(${fmtUsd(ma200)}) 아래 하락 추세(${ma200Diff}%). 바닥 확인 전 무리한 물타기 금지, 소액 분할만.`;
      etf.strategy = '추세 회복 확인';
      etf.entryRatio = '10~15% 소액';
    } else if (rsi14 >= 70) {
      etf.actionSummary = `상승 추세이나 단기 과열(RSI ${rsi14}). 추격 매수 보류, 조정 시 ${fmtUsd(buyHigh)} 부근 분할.`;
      etf.strategy = '눌림목 대기';
      etf.entryRatio = '10~15% 분할';
    } else if (drop >= 5) {
      etf.actionSummary = `200일선 위 상승 추세 유지 + 고점 대비 ${mdd}% 건강한 눌림. 3~4회 분할 매수 유리.`;
      etf.strategy = '3~4회 분할 매수';
      etf.entryRatio = '1회 20~25%';
    } else {
      etf.actionSummary = `상승 추세 유지 · 고점 대비 ${mdd}%. 일괄 매수 대신 정해진 날짜에 정액 적립.`;
      etf.strategy = '정기 적립 분할';
      etf.entryRatio = '1회 15~20%';
    }
  }

  function applyWorkerAssetQuote(etf, q) {
    if (!etf || !q || !q.price || q.price <= 0) return;
    const cur = q.price;
    etf.price = cur;
    etf.changePct = Number(q.changePct) || 0;
    if (q.high52w > 0) etf.high52w = q.high52w;
    if (q.low52w > 0) etf.low52w = q.low52w;
    if (q.ma200 > 0) etf.ma200 = q.ma200;
    if (q.rsi14 != null) etf.rsi14 = q.rsi14;
    if (q.return1Y != null) etf.return1Y = q.return1Y;
    if (q.volRatio != null) etf.volRatio = q.volRatio;

    scoreAssetSafely(etf);

    if (Array.isArray(q.history) && q.history.length >= 5) {
      etf.history = q.history.map((p) => ({ date: p.date, close: p.close, ma200: etf.ma200 }));
    } else if (Array.isArray(etf.history) && etf.history.length) {
      etf.history[etf.history.length - 1] = { date: todayStr(), close: cur, ma200: etf.ma200 };
    }
  }

  function isServerDataFresh(maxAgeMinutes = 90) {
    const ts = state.data?.meta?.updatedAt ? new Date(state.data.meta.updatedAt).getTime() : 0;
    if (!ts || Number.isNaN(ts)) return false;
    return Date.now() - ts >= 0 && Date.now() - ts <= maxAgeMinutes * 60 * 1000;
  }

  const assetNewsFetchedMap = new Map();
  // 비경제 + 국내 개별주 홍보([MK시그널]·종목코드 6자리·코스콤·칼럼·행사·국내 내수 보고서) 철저 제외
  const CLIENT_EXCLUDE_NEWS_RE = /방역|조류인플루엔자|구제역|농식품|축산|수감자|탈주|살인|폭행|체포|경찰|검찰|국회|여당|야당|연예|드라마|축구|야구|날씨|태풍|지진|단전|전력난|화재|교통사고|수능|입시|청약|전세|월세|분양|아파트|MK시그널|특징주|코스피|코스닥|코스콤|토큰화|\[율곡로\]|\[사설\]|\[칼럼\]|\[기고\]|목표가\s*상향|유상증자|상장폐지|공시|NH투자|키움증권|미래에셋|삼성증권|한국투자증권|KB증권|K-증시|식약처|비관세장벽|K푸드|기념행사|업무협약|MOU|박람회|현대연|현대경제연구원|내수\s*회복|내수\s*부진|내수\s*침체|민간소비|소비\s*한파|소상공인|폐업|국고채|한은|한국은행|금통위|한국경제연구원|한경연|가계부채|가계대출|기획재정부|기재부|통계청|KDI|[\(\[]\d{6}[\)\]]/i;
  const CLIENT_STRICT_ECON_RE = /뉴욕증시|미국\s*증시|미\s*증시|월가|월스트리트|나스닥|S&P|다우|ETF|연준|Fed|FOMC|파월|기준금리|미국\s*국채|미\s*국채|10년물|금리|소비자물가|물가|CPI|PCE|인플레|미국\s*경제|미국경제|GDP|고용|실업|환율|원달러|달러|국제유가|유가|WTI|금값|관세|무역전쟁|엔비디아|애플|마이크로소프트|테슬라|아마존|구글|메타|브로드컴|TSMC|ASML|마이크론|스페이스X|세일즈포스|스노우플레이크|버크셔|오라클|팔란티어|JP모건|골드만삭스|블랙록|반도체|빅테크|미국\s*주식/i;

  function isStrictlyEconNewsItem(item) {
    const title = String(item?.title || '');
    const summary = String(item?.summary || '');
    const source = String(item?.source || '');
    const krCnt = (title.match(/[가-힣]/g) || []).length;
    const enCnt = (title.match(/[A-Za-z]/g) || []).length;
    if (krCnt < 4 || krCnt < enCnt * 0.35) return false;
    if (CLIENT_EXCLUDE_NEWS_RE.test(`${title} ${summary}`)) return false;
    // Bloomberg·CNBC·WSJ·MarketWatch 해외 마켓 전문지 번역 기사는 금융 기사 검증 완료로 통과
    if (/^(bloomberg|cnbc|wsj|reuters|marketwatch|ft)$/i.test(source.trim())) return true;
    return CLIENT_STRICT_ECON_RE.test(title);
  }

  async function fetchWorkerGlobalNews(timeoutMs = 8000) {
    const base = getWorkerUrl();
    if (!base) return null;
    const json = await fetchJsonWithTimeout(`${base}/?news=1`, timeoutMs);
    if (!json || !json.ok || !Array.isArray(json.globalNews) || !json.globalNews.length) return null;
    const filtered = json.globalNews.filter(isStrictlyEconNewsItem).map((n) => cleanNewsItem(n));
    if (!filtered.length) return null;
    state.data.macro.globalNews = filtered;
    state.data.meta.newsUpdatedAt = json.latestNewsIso || new Date().toISOString();
    return filtered.length;
  }

  async function refreshAssetNewsViaWorker(etf) {
    const base = getWorkerUrl();
    if (!base || !etf) return;
    const prevTs = assetNewsFetchedMap.get(etf.ticker) || 0;
    if (Date.now() - prevTs < 300000) return;
    assetNewsFetchedMap.set(etf.ticker, Date.now());
    const q = `${etf.ticker} ${etf.krName.split('(')[0].trim()}`;
    const json = await fetchJsonWithTimeout(`${base}/?news=1&q=${encodeURIComponent(q)}`, 8000);
    if (json && json.ok && Array.isArray(json.news) && json.news.length) {
      const cleaned = json.news.filter(isStrictlyEconNewsItem).map((n) => cleanNewsItem(n, etf.ticker));
      if (cleaned.length) {
        etf.news = cleaned;
        try { localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(state.data)); } catch {}
        if (state.selectedTicker === etf.ticker && $('#etfModalBackdrop')?.classList.contains('open')) {
          renderDrawerContent(etf);
        }
        renderEtfList();
      }
    }
  }

  async function syncAllWorkerAssets(timeoutMs = 6000) {
    const allAssets = getAllAssets();
    const batches = [];
    for (let i = 0; i < allAssets.length; i += 20) {
      batches.push(allAssets.slice(i, i + 20));
    }
    const batchResults = await Promise.all(
      batches.map((b) => fetchWorkerQuotes(b.map((a) => a.ticker), timeoutMs, true))
    );
    let updatedCount = 0;
    let maxMarketMs = 0;
    batchResults.forEach((res, bi) => {
      if (!res?.quotes) return;
      for (const asset of batches[bi]) {
        const q = res.quotes[asset.ticker];
        if (q) {
          applyWorkerAssetQuote(asset, q);
          updatedCount++;
          if (q.marketTimeMs && q.marketTimeMs > maxMarketMs) maxMarketMs = q.marketTimeMs;
        }
      }
    });
    if (maxMarketMs > 0) {
      const prevMs = state.data.meta.updatedAt ? new Date(state.data.meta.updatedAt).getTime() : 0;
      if (maxMarketMs > prevMs) {
        const iso = new Date(maxMarketMs).toISOString();
        state.data.meta.updatedAt = iso;
        state.data.meta.updatedLabel = `실시간 ${formatKstFromDate(iso)} · LIVE`;
      }
    }
    return updatedCount;
  }

  async function runBrowserLiveRefresh() {
    let fxUpdated = false;
    let fxSource = '';
    let etfUpdatedCount = 0;
    let newsUpdatedCount = 0;

    // ★ 최우선: Cloudflare Worker 실시간 중계기 (거시 10종 + FRED 공식지표 + 72종 시세 + 글로벌 뉴스 일괄 갱신)
    if (getWorkerUrl()) {
      const [fxPack, fredPack, globalNewsCnt] = await Promise.all([
        fetchWorkerQuotes(MACRO_WORKER_SYMBOLS, 6500, true),
        fetchWorkerMacroFred(6000),
        fetchWorkerGlobalNews(7000)
      ]);
      if (globalNewsCnt) newsUpdatedCount = globalNewsCnt;
      if (fredPack) applyWorkerFredData(fredPack.fred, fredPack.cnnFearGreed);
      if (fxPack) {
        const applied = applyWorkerMacroQuotes(fxPack.quotes, fxPack.marketTimeIso);
        fxUpdated = applied.fxUpdated;
        fxSource = 'Cloudflare LIVE';
        renderAllTabs();

        etfUpdatedCount = await syncAllWorkerAssets(6000);
        state.data.meta.liveEngine = 'worker';
        state.data.meta.sourceMode = 'live';
        renderAllTabs();
        try { localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(state.data)); } catch {}
        const realLabel = formatKstFromDate(state.data.meta.updatedAt) || state.data.meta.updatedLabel;
        return { fxUpdated, fxSource, etfUpdatedCount, newsUpdatedCount, label: realLabel };
      }
    }

    // 1단계 폴백: GitHub 15분 봇이 방금(90분 이내) 수집한 장중 실시간 KRW=X 환율이 있으면 유지, 오래된 경우에만 공개 환율 API로 보충
    const serverFresh = isServerDataFresh(90) && state.data?.meta?.sourceMode === 'live';
    if (!serverFresh) {
      const liveFxRes = await fetchLiveUsdKrw();
      if (liveFxRes && applyLiveFxRate(liveFxRes.rate)) {
        fxUpdated = true;
        fxSource = liveFxRes.source;
        if (liveFxRes.providedLabel) state.data.meta.fxProvidedLabel = liveFxRes.providedLabel;
        if (liveFxRes.providedIso) {
          const prevTs = state.data.meta.updatedAt ? new Date(state.data.meta.updatedAt).getTime() : 0;
          const nextTs = new Date(liveFxRes.providedIso).getTime();
          if (!Number.isNaN(nextTs) && nextTs > prevTs) {
            state.data.meta.updatedAt = liveFxRes.providedIso;
            state.data.meta.updatedLabel = `자료 ${formatKstFromDate(liveFxRes.providedIso)} · 15분 자동`;
          }
        }
      }
    }

    renderAllTabs();

    // 2단계 폴백
    const allLiveTargets = getAllAssets();
    const firstEtf = allLiveTargets[0];
    const probe = firstEtf ? await fetchYahooLiveBrowser(firstEtf.ticker, 3000) : null;
    if (probe) {
      applyEtfLiveResult(firstEtf, probe);
      etfUpdatedCount++;
      const restEtfs = allLiveTargets.slice(1);
      const [vixRes, ...restRes] = await Promise.all([
        fetchYahooLiveBrowser('^VIX', 4000),
        ...restEtfs.map((e) => fetchYahooLiveBrowser(e.ticker, 4000))
      ]);
      if (vixRes) {
        state.data.overview.marketSentiment.vix = vixRes.cur;
        const vixInd = state.data.macro.indicators.find((x) => x.id === 'vix');
        if (vixInd) {
          vixInd.value = String(vixRes.cur);
          vixInd.numValue = vixRes.cur;
        }
      }
      restRes.forEach((r, idx) => {
        if (r) {
          applyEtfLiveResult(restEtfs[idx], r);
          etfUpdatedCount++;
        }
      });
      const nowKst = formatNowKst();
      state.data.meta.updatedAt = nowKst.iso;
      state.data.meta.updatedLabel = `자료 ${formatKstFromDate(nowKst.iso)} · 15분 자동`;
      state.data.meta.sourceMode = 'live';
      renderAllTabs();
    }

    try {
      localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(state.data));
    } catch {}

    const realLabel = formatKstFromDate(state.data.meta.updatedAt) || state.data.meta.updatedLabel;
    return { fxUpdated, fxSource, etfUpdatedCount, newsUpdatedCount, label: realLabel };
  }

  let isRefreshingNow = false;
  let lastAutoFxTs = 0;
  let lastAutoAssetsTs = 0;
  let lastAutoNewsTs = 0;
  let lastAutoFredTs = 0;

  async function refreshLiveFxSilently(isBoot = false) {
    if (!state.data || isRefreshingNow) return;
    const hasWorker = Boolean(getWorkerUrl());
    const cooldown = hasWorker ? 30000 : 60000;
    if (!isBoot && Date.now() - lastAutoFxTs < cooldown) return;
    lastAutoFxTs = Date.now();

    if (hasWorker) {
      const needNews = isBoot || Date.now() - lastAutoNewsTs >= 300000;
      const needFred = isBoot || Date.now() - lastAutoFredTs >= 1800000;
      const needAssets = isBoot || Date.now() - lastAutoAssetsTs >= 180000;
      if (needNews) lastAutoNewsTs = Date.now();
      if (needFred) lastAutoFredTs = Date.now();
      if (needAssets) lastAutoAssetsTs = Date.now();

      const [fxPack, fredPack, newsCnt] = await Promise.all([
        fetchWorkerQuotes(MACRO_WORKER_SYMBOLS, 6500, true),
        needFred ? fetchWorkerMacroFred(6000) : Promise.resolve(null),
        needNews ? fetchWorkerGlobalNews(6500) : Promise.resolve(null)
      ]);
      let changed = Boolean(newsCnt);
      if (fredPack && applyWorkerFredData(fredPack.fred, fredPack.cnnFearGreed) > 0) changed = true;
      if (fxPack) {
        const applied = applyWorkerMacroQuotes(fxPack.quotes, fxPack.marketTimeIso);
        if (applied.fxUpdated || applied.macroCount > 0) changed = true;
      }
      if (changed) {
        renderAllTabs();
        try { localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(state.data)); } catch {}
      }

      // 앱 시작·3분 주기마다 72종 ETF·미국주식 시세도 자동 동기화 (최신화 버튼 누르지 않아도 홈 전체 최신 유지)
      if (needAssets) {
        const assetCnt = await syncAllWorkerAssets(6000);
        if (assetCnt > 0) {
          state.data.meta.liveEngine = 'worker';
          state.data.meta.sourceMode = 'live';
          renderAllTabs();
          try { localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(state.data)); } catch {}
        }
      }
      return;
    }

    if (isServerDataFresh(90) && state.data?.meta?.sourceMode === 'live') return;
    const liveFxRes = await fetchLiveUsdKrw();
    if (liveFxRes && applyLiveFxRate(liveFxRes.rate)) {
      if (liveFxRes.providedLabel) state.data.meta.fxProvidedLabel = liveFxRes.providedLabel;
      if (liveFxRes.providedIso) {
        const prevTs = state.data.meta.updatedAt ? new Date(state.data.meta.updatedAt).getTime() : 0;
        const nextTs = new Date(liveFxRes.providedIso).getTime();
        if (!Number.isNaN(nextTs) && nextTs > prevTs) {
          state.data.meta.updatedAt = liveFxRes.providedIso;
          state.data.meta.updatedLabel = `자료 ${formatKstFromDate(liveFxRes.providedIso)} · 15분 자동`;
        }
      }
      renderAllTabs();
      try { localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(state.data)); } catch {}
    }
  }

  async function handleRefresh() {
    if (isRefreshingNow) return;
    isRefreshingNow = true;
    const btn = $('#refreshBtn');
    btn.classList.add('spinning');
    btn.disabled = true;
    showToast('최신 환율·시세·신문기사를 불러오는 중...');

    try {
      await loadData(true);
      const r = await runBrowserLiveRefresh();
      lastAutoFxTs = Date.now();
      if (r.newsUpdatedCount) lastAutoNewsTs = Date.now();
      if (r.etfUpdatedCount > 0) {
        const newsTag = r.newsUpdatedCount ? ` · 기사 ${r.newsUpdatedCount}건` : '';
        showToast(`최신화 완료 (제공 ${r.label} · 종목 ${r.etfUpdatedCount}종${newsTag})`);
      } else if (r.fxUpdated || r.newsUpdatedCount) {
        const newsTag = r.newsUpdatedCount ? ` · 최신 기사 ${r.newsUpdatedCount}건` : '';
        showToast(`최신화 완료 (환율 ${state.data.fx.usdKrw.toLocaleString('ko-KR')}원${newsTag})`);
      } else {
        showToast(`현재 최신 자료입니다 (제공 ${r.label} · 15분 자동)`);
      }
    } finally {
      isRefreshingNow = false;
      btn.classList.remove('spinning');
      btn.disabled = false;
    }
  }

  function updateQrDisplay(urlText) {
    const box = $('#mobileQrBox');
    if (!box || !window.QRCodeSvg) return;
    const trimmed = String(urlText || '').trim();
    if (!trimmed) {
      box.innerHTML = '<div style="padding:30px; color:var(--ink-3); font-size:0.82rem;">주소를 입력해 주세요</div>';
      return;
    }
    try {
      box.innerHTML = window.QRCodeSvg.renderQrSvg(trimmed, 196);
    } catch {
      box.innerHTML = '<div style="padding:30px; color:var(--red); font-size:0.82rem;">주소가 너무 깁니다</div>';
    }
  }

  async function openGuideModal() {
    $('#guideModalBackdrop').classList.add('open');
    $('#guideModalBackdrop').setAttribute('aria-hidden', 'false');
    let targetUrl = location.origin && location.protocol.startsWith('http') ? location.href.split('?')[0] : 'http://localhost:8080';
    try {
      if (location.protocol !== 'file:') {
        const res = await fetch('/api/info');
        if (res.ok) {
          const info = await res.json();
          targetUrl = info.mobileUrl;
        }
      }
    } catch {}
    const input = $('#qrUrlInput');
    if (input) input.value = targetUrl;
    updateQrDisplay(targetUrl);
  }

  function closeGuideModal() {
    $('#guideModalBackdrop').classList.remove('open');
    $('#guideModalBackdrop').setAttribute('aria-hidden', 'true');
  }

  function bindEvents() {
    $$('.nav-btn, .m-tab[data-tab]').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    $('#brandHome').addEventListener('click', () => switchTab('dashboard'));
    $('#themeToggle').addEventListener('click', toggleTheme);
    $('#refreshBtn').addEventListener('click', handleRefresh);
    $('#mobileGuideBtn').addEventListener('click', openGuideModal);

    // 내 투자 서브탭 및 JSON 백업/복원
    $$('#portfolioSubTabs .seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.portfolioSub = b.dataset.sub;
        renderPortfolioTab();
      });
    });

    $('#exportJournalBtn').addEventListener('click', () => {
      const payload = JSON.stringify({ buyLogs: state.buyLogs, fxLogs: state.fxLogs, favs: state.favs }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `gemini-econ-journal-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('매수·환전 일지 백업 파일을 저장했어요.');
    });

    $('#importJournalBtn').addEventListener('click', () => $('#importJournalFile').click());
    $('#importJournalFile').addEventListener('change', (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (window.SimpleShare) {
            const mb = window.SimpleShare.mergeLogs(state.buyLogs, parsed.buyLogs || [], 'buy');
            const mf = window.SimpleShare.mergeLogs(state.fxLogs, parsed.fxLogs || [], 'fx');
            state.buyLogs = mb.merged;
            state.fxLogs = mf.merged;
            saveBuyLogs();
            saveFxLogs();
            showToast(`일지 ${mb.added + mf.added}건을 합쳤어요!`);
          } else {
            if (Array.isArray(parsed.buyLogs)) { state.buyLogs = parsed.buyLogs; saveBuyLogs(); }
            if (Array.isArray(parsed.fxLogs)) { state.fxLogs = parsed.fxLogs; saveFxLogs(); }
            showToast('백업한 일지를 복원했어요.');
          }
          if (Array.isArray(parsed.favs)) { state.favs = parsed.favs; localStorage.setItem(FAV_KEY, JSON.stringify(state.favs)); }
          renderEtfList();
          renderPortfolioTab();
        } catch {
          showToast('올바른 백업 JSON 파일이 아닙니다.');
        }
      };
      reader.readAsText(file);
      ev.target.value = '';
    });

    $('#drawerFavBtn').addEventListener('click', () => {
      if (state.selectedTicker) toggleFav(state.selectedTicker);
    });
    $('#closeDrawerBtn').addEventListener('click', closeEtfDrawer);
    $('#etfModalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#etfModalBackdrop')) closeEtfDrawer();
    });

    $('#closeGuideBtn').addEventListener('click', closeGuideModal);
    $('#guideModalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#guideModalBackdrop')) closeGuideModal();
    });

    // 작성자 별명 설정 & 공유 수신 모달 이벤트
    $('#closeShareBtn').addEventListener('click', closeShareModal);
    $('#shareModalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#shareModalBackdrop')) closeShareModal();
    });
    $('#nickSettingsForm').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const nick = ($('#authorNicknameInput').value || '').trim() || '나';
      state.authorNick = window.SimpleShare ? window.SimpleShare.saveNickname(nick) : nick;
      closeShareModal();
      renderPortfolioTab();
      showToast(`내 별명을 [${state.authorNick}] 로 저장했어요.`);
    });

    const closeRecvBtn = $('#closeReceiveShareBtn');
    if (closeRecvBtn) closeRecvBtn.addEventListener('click', closeReceiveShareModal);
    const recvBackdrop = $('#receiveShareBackdrop');
    if (recvBackdrop) {
      recvBackdrop.addEventListener('click', (e) => {
        if (e.target === recvBackdrop) closeReceiveShareModal();
      });
    }

    const closeShareQrBtn = $('#closeShareQrBtn');
    if (closeShareQrBtn) closeShareQrBtn.addEventListener('click', closeShareQrModal);
    const shareQrBackdrop = $('#shareQrBackdrop');
    if (shareQrBackdrop) {
      shareQrBackdrop.addEventListener('click', (e) => {
        if (e.target === shareQrBackdrop) closeShareQrModal();
      });
    }

    const qrInput = $('#qrUrlInput');
    if (qrInput) {
      qrInput.addEventListener('input', (e) => updateQrDisplay(e.target.value));
    }

    $('#copyMobileUrlBtn').addEventListener('click', async () => {
      try {
        const val = ($('#qrUrlInput')?.value || '').trim();
        await navigator.clipboard.writeText(val);
        showToast('접속 주소를 복사했어요.');
      } catch {
        showToast('주소를 직접 선택해 복사해 주세요.');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEtfDrawer();
        closeGuideModal();
        closeShareModal();
        closeReceiveShareModal();
        closeShareQrModal();
      }
    });

    $$('#marketAssetTabs .market-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextType = btn.dataset.market === 'stock' ? 'stock' : 'etf';
        if (state.marketType === nextType) return;
        state.marketType = nextType;
        state.category = '전체';
        state.searchQuery = '';
        const searchEl = $('#etfSearchInput');
        if (searchEl) searchEl.value = '';
        renderEtfList();
      });
    });

    $('#etfSearchInput').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderEtfList();
    });

    $('#etfSortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderEtfList();
    });

    $$('#signalFilters .seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.lightFilter = b.dataset.light;
        $$('#signalFilters .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        renderEtfList();
      });
    });

    $$('#macroNewsFilter .seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.macroNewsFilter = b.dataset.sent;
        $$('#macroNewsFilter .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        if (state.data) renderGlobalNews(state.data.macro.globalNews);
      });
    });

    const toggleAllBtn = $('#toggleAllNewsBtn');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        const items = $$('#globalNewsList .news-digest-item');
        const allOpen = items.length > 0 && items.every((el) => el.open);
        items.forEach((el) => { el.open = !allOpen; });
        toggleAllBtn.textContent = allOpen ? '전체 펼치기' : '전체 접기';
      });
    }
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          reg.update().catch(() => {});
        })
        .catch(() => {});
    });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (sessionStorage.getItem('sw_reloaded_v46')) return;
      sessionStorage.setItem('sw_reloaded_v46', '1');
      location.reload();
    });
  }

  // 모바일 스크롤 잠금 잔류 방지 초기화
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';

  initTheme();
  bindEvents();
  loadData().then(() => {
    refreshLiveFxSilently(true);
  });
  setInterval(() => {
    if (document.visibilityState === 'visible') refreshLiveFxSilently(false);
  }, getWorkerUrl() ? 60000 : 180000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshLiveFxSilently(false);
  });
})();
