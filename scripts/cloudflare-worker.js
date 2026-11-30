/**
 * 제미나이 경제 — Cloudflare Worker 무료 실시간 시세·환율·글로벌 경제뉴스 중계기 (v4)
 * ==============================================================================
 * [지원 기능]
 * 1) /?fx=1            → 실시간 원/달러(KRW=X), DXY, VIX, 국제유가(CL=F), 미국 10년물 국채(^TNX)
 * 2) /?symbols=VOO,... → 최대 25종 실시간 ETF·미국주식 시세 일괄 조회
 * 3) /?news=1          → Bloomberg · CNBC · WSJ · MarketWatch 해외 공식 마켓 RSS(자동 한글 번역)
 *                        + 한국경제 · 매일경제 · 연합뉴스 엄격 경제기사만 실시간 수집
 * 4) /?news=1&q=NVDA   → 종목별 최신 경제기사 실시간 조회 (자동 한글 번역)
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36';
const SYMBOL_RE = /^[A-Z0-9^=.\-]{1,12}$/i;

const POS_KW = [
  '상승', '급등', '반등', '호재', '강세', '신고가', '돌파', '서프라이즈', '실적 호조', '금리 인하',
  '완화', '매수', '유입', '성장', '확대', '수혜', '기대', '회복', '최고치', '배당', '호조', '랠리', '상향', '안정', '둔화',
  'rally', 'surge', 'gain', 'bullish', 'beat', 'record', 'cut', 'rebound', 'climb', 'rise', 'jump', 'soar'
];
const NEG_KW = [
  '하락', '급락', '폭락', '악재', '약세', '우려', '관세', '인플레이션', '물가 상승', '금리 인상', '긴축',
  '매도', '유출', '충격', '위축', '리스크', '경고', '전쟁', '갈등', '부진', '조정', '공포', '하향', '압박',
  'drop', 'plunge', 'slump', 'bearish', 'tariff', 'inflation', 'hike', 'hawkish', 'selloff', 'recession', 'fear', 'fall', 'slide', 'tumble'
];

// 비경제·사건사고·정치·농축산·생활 기사 철저 제외 블랙리스트
const EXCLUDE_RE = /방역|조류인플루엔자|구제역|농식품|축산|수감자|탈주|살인|폭행|성범죄|체포|구속|경찰|검찰|재판|판결|국회|여당|야당|탄핵|총선|지방선거|연예|드라마|예능|영화|아이돌|축구|야구|농구|배구|골프|올림픽|날씨|태풍|폭설|지진|단전|전력난|화재|교통사고|수능|입시|교육청|복지부|지자체|축제|관광|청약|전세|월세|분양|아파트|김장|배추|로또/i;

// 국내 RSS에서 통과시킬 엄격한 미국 증시·환율·거시경제 제목 키워드
const STRICT_ECON_TITLE_RE = /뉴욕증시|미국\s*증시|미\s*증시|월가|나스닥|S&P|다우|ETF|연준|Fed|FOMC|파월|기준금리|국채|채권|금리|소비자물가|생산자물가|물가|CPI|PCE|인플레|GDP|고용|실업|환율|원달러|원\/달러|달러|국제유가|유가|WTI|브렌트|금값|국제금|관세|무역전쟁|엔비디아|애플|마이크로소프트|테슬라|아마존|구글|알파벳|메타|브로드컴|TSMC|ASML|마이크론|반도체|빅테크|어닝|실적|배당|리츠|서학개미|증시|주식|주가|선물|유동성|경기/i;

// 해외 영문 RSS에서 금융·거시·증시 기사만 통과시키는 키워드
const EN_MARKET_RE = /stock|market|s&p|nasdaq|dow|fed|rate|treasury|yield|bond|inflation|cpi|pce|gdp|jobs|unemployment|dollar|oil|crude|gold|tariff|trade|etf|nvidia|apple|microsoft|tesla|amazon|google|alphabet|meta|broadcom|tsmc|chip|semiconductor|earnings|wall street|rally|selloff|recession|economy|bank/i;

function round2(n) {
  return Math.round(Number(n) * 100) / 100;
}

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripHtml(html) {
  return decodeXml(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function isMostlyKorean(text) {
  const s = String(text || '');
  const kr = (s.match(/[가-힣]/g) || []).length;
  const en = (s.match(/[A-Za-z]/g) || []).length;
  return kr >= 4 && kr >= en * 0.35;
}

function isStrictMarketArticle(title, desc = '') {
  const combined = `${title} ${desc}`;
  if (!isMostlyKorean(title)) return false;
  if (EXCLUDE_RE.test(combined)) return false;
  return STRICT_ECON_TITLE_RE.test(title);
}

function formatKstShort(pubRaw) {
  const d = typeof pubRaw === 'number' ? new Date(pubRaw) : pubRaw ? new Date(pubRaw) : new Date();
  if (Number.isNaN(d.getTime())) return { label: '', ts: 0 };
  const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  const label = `${String(kst.getUTCMonth() + 1).padStart(2, '0')}.${String(kst.getUTCDate()).padStart(2, '0')} ${String(kst.getUTCHours()).padStart(2, '0')}:${String(kst.getUTCMinutes()).padStart(2, '0')}`;
  return { label, ts: d.getTime() };
}

function classifySentiment(text) {
  const s = String(text || '').toLowerCase();
  let pos = 0;
  let neg = 0;
  for (const kw of POS_KW) if (s.includes(kw.toLowerCase())) pos++;
  for (const kw of NEG_KW) if (s.includes(kw.toLowerCase())) neg++;
  if (/(물가|인플레|금리).*(둔화|하락|안정)/.test(s)) pos += 2;
  if (pos > neg) return { sentiment: 'positive', impactLevel: pos >= 2 ? '높음' : '보통' };
  if (neg > pos) return { sentiment: 'negative', impactLevel: neg >= 2 ? '높음' : '보통' };
  return { sentiment: 'neutral', impactLevel: '보통' };
}

function detectEtfs(text) {
  const t = String(text || '');
  if (/엔비디아|반도체|TSMC|브로드컴|HBM|ASML|마이크론|nvidia|chip|semiconductor/i.test(t)) return ['NVDA', 'SOXX', 'SMH', 'QQQM'];
  if (/관세|무역전쟁|중국|유럽|트럼프|tariff/i.test(t)) return ['SPLG', 'VT', 'SOXX', 'SCHD'];
  if (/연준|금리|FOMC|파월|물가|CPI|PCE|인플레|fed|inflation|rate/i.test(t)) return ['SGOV', 'TLT', 'IEF', 'QQQM'];
  if (/유가|원유|중동|석유|OPEC|에너지|oil|crude/i.test(t)) return ['XLE', 'XOM', 'CVX', 'GLD'];
  if (/국채|채권|금값|국제금|안전자산|treasury|bond|gold/i.test(t)) return ['TLT', 'GLD', 'SLV', 'SGOV'];
  if (/환율|달러|원달러|dollar/i.test(t)) return ['SGOV', 'SPLG', 'SCHD'];
  if (/나스닥|빅테크|애플|마이크로소프트|구글|아마존|테슬라|소프트웨어|nasdaq|apple|tesla/i.test(t)) return ['QQQM', 'MSFT', 'AAPL', 'GOOGL'];
  if (/배당|가치주|금융|은행|리츠|bank|dividend/i.test(t)) return ['SCHD', 'DGRO', 'XLF', 'BRK-B'];
  return ['SPLG', 'VOO', 'QQQM'];
}

function makeSummaryAndDigest(title, rawDesc, sentiment, affected) {
  const etfStr = affected.slice(0, 3).join('·');
  const desc = stripHtml(rawDesc).replace(/^[\(\[（][^)\]）]{2,25}[\)\]）]\s*[^=]{0,18}=\s*/, '').slice(0, 120);
  const useDesc = desc.length >= 22 && isMostlyKorean(desc) && !desc.startsWith(title.slice(0, 14));

  let summary = '';
  let impact = '';
  let action = '';

  if (/관세|무역|중국|전쟁|중동/.test(title)) {
    summary = useDesc ? desc : sentiment === 'positive'
      ? '무역·지정학 긴장 완화 조짐 → 글로벌 증시 투자심리 개선 요인'
      : '관세·지정학 불확실성 부각 → 공급망·반도체 변동성 확대 경계';
    impact = sentiment === 'positive'
      ? `대외 불확실성 완화로 ${etfStr} 수급에 우호적인 재료입니다.`
      : `단기 원가·변동성 우려로 ${etfStr} 등 위험자산 등락이 커질 수 있습니다.`;
    action = sentiment === 'positive'
      ? '심리 개선 흐름을 확인하며 계획된 분할 매수를 유지하세요.'
      : '레버리지 추격 매수는 피하고 에너지(XLE)·금(GLD)·분할 매수로 대응하세요.';
  } else if (/연준|금리|FOMC|파월|물가|CPI|PCE|인플레/.test(title)) {
    summary = useDesc ? desc : sentiment === 'positive'
      ? '물가 안정·금리 완화 기대 → 성장주(QQQM) 및 장기채(TLT) 우호적'
      : '금리·물가 경계 지속 → 기술주 변동성 확대, 초단기채(SGOV)·배당주 유리';
    impact = sentiment === 'positive'
      ? `금리 부담 완화로 ${etfStr}의 밸류에이션 매력이 높아집니다.`
      : `고금리 부담이 이어지며 ${etfStr}의 단기 탄력이 제한될 수 있습니다.`;
    action = sentiment === 'positive'
      ? '우량 지수·성장주와 중장기 채권을 함께 나눠 담기 좋은 흐름입니다.'
      : '여유 달러는 SGOV로 파킹하고 배당성장주 중심으로 천천히 분할 접근하세요.';
  } else if (/엔비디아|반도체|나스닥|빅테크|테슬라|애플/i.test(title)) {
    summary = useDesc ? desc : sentiment === 'positive'
      ? 'AI·빅테크 수요 및 실적 모멘텀 강화 → 기술·반도체 상승 동력'
      : '밸류에이션·차익실현 압력 → 기술·반도체 단기 변동성 주의';
    impact = sentiment === 'positive'
      ? `빅테크 실적 기대감이 ${etfStr} 투자심리를 지지합니다.`
      : `단기 매물 소화 과정에서 ${etfStr} 등락폭이 확대될 수 있습니다.`;
    action = sentiment === 'positive'
      ? 'RSI 과열 여부만 체크하며 QQQM·핵심 빅테크를 분할 적립하세요.'
      : '200일선 지지 여부를 확인하며 3회 이상 나눠 진입하는 전략이 안전합니다.';
  } else {
    summary = useDesc ? desc : sentiment === 'positive'
      ? `미국 증시 및 ${etfStr} 수급에 긍정적인 모멘텀으로 분류된 이슈`
      : sentiment === 'negative'
        ? `단기 투자심리 위축 요인 · ${etfStr} 변동성 대비 분할 대응 권장`
        : `미국 시장 방향성과 섹터 흐름을 점검할 최신 경제 소식`;
    impact = sentiment === 'positive'
      ? `${etfStr}의 실적·수급 전망에 우호적인 흐름입니다.`
      : sentiment === 'negative'
        ? `단기 변동성이 커질 수 있어 ${etfStr} 진입 속도를 조절할 필요가 있습니다.`
        : `${etfStr}의 중기 추세와 거시 환경을 가늠할 참고 이슈입니다.`;
    action = sentiment === 'negative'
      ? '일괄 매수보다 분할 매수와 현금(SGOV) 비중 유지로 리스크를 줄이세요.'
      : '기존 적립식 투자 원칙을 지키며 관련 종목 신호등 점수를 함께 확인하세요.';
  }

  return {
    summary: summary.length > 96 ? `${summary.slice(0, 95)}…` : summary,
    digest: {
      what: useDesc ? desc : `${title} 관련 최신 시장 소식이 전해졌습니다.`,
      impact,
      action
    }
  };
}

async function fetchWithTimeout(url, opts = {}, ms = 3500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

// 3중 무료 영→한 번역기 (Cloudflare IP에서 하나가 막혀도 다음 엔진이 즉시 번역)
async function translateEnToKo(text) {
  const clean = String(text || '').trim().slice(0, 260);
  if (!clean || isMostlyKorean(clean)) return clean;

  // 1순위: MyMemory 공개 번역 API (Cloudflare IP 친화적, 무료)
  try {
    const u1 = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|ko`;
    const r1 = await fetchWithTimeout(u1, { headers: { 'User-Agent': UA }, cf: { cacheTtl: 3600, cacheEverything: true } }, 2800);
    if (r1.ok) {
      const j1 = await r1.json();
      const t1 = String(j1?.responseData?.translatedText || '').trim();
      if (t1 && isMostlyKorean(t1) && !/MYMEMORY WARNING/i.test(t1)) return t1;
    }
  } catch {}

  // 2순위: Google clients5 경량 번역 엔드포인트
  try {
    const u2 = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=ko&q=${encodeURIComponent(clean)}`;
    const r2 = await fetchWithTimeout(u2, { headers: { 'User-Agent': UA } }, 2500);
    if (r2.ok) {
      const j2 = await r2.json();
      const t2 = Array.isArray(j2) ? String(j2[0] || '').trim() : '';
      if (t2 && isMostlyKorean(t2)) return t2;
    }
  } catch {}

  // 3순위: Google translate_a gtx
  try {
    const u3 = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ko&dt=t&q=${encodeURIComponent(clean)}`;
    const r3 = await fetchWithTimeout(u3, { headers: { 'User-Agent': UA } }, 2500);
    if (r3.ok) {
      const j3 = await r3.json();
      if (Array.isArray(j3?.[0])) {
        const t3 = j3[0].map((s) => s?.[0] || '').join('').trim();
        if (t3 && isMostlyKorean(t3)) return t3;
      }
    }
  } catch {}

  return null;
}

// 해외 주요 경제 매체 공식 RSS 수집 + 자동 한국어 번역 (Bloomberg, CNBC, WSJ, MarketWatch)
async function fetchGlobalWireRss(feedUrl, sourceName, maxTake = 3) {
  try {
    const res = await fetchWithTimeout(
      feedUrl,
      {
        headers: { 'User-Agent': UA, Accept: 'application/rss+xml, application/xml, text/xml, */*' },
        cf: { cacheTtl: 300, cacheEverything: true }
      },
      3500
    );
    if (!res.ok) return { items: [], status: res.status };
    const xml = await res.text();
    const matches = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].slice(0, 15);
    const candidates = [];
    for (const m of matches) {
      if (candidates.length >= maxTake + 1) break;
      const block = m[1];
      const rawTitle = stripHtml(block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
      const rawDesc = stripHtml(block.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i)?.[1] || '');
      const link = decodeXml((block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i)?.[1] || '').trim());
      const pubRaw = (block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1] || '').trim();
      if (!rawTitle || rawTitle.length < 12) continue;
      if (!EN_MARKET_RE.test(`${rawTitle} ${rawDesc.slice(0, 120)}`)) continue;
      candidates.push({ rawTitle, rawDesc, link, pubRaw });
    }

    const translated = await Promise.all(
      candidates.slice(0, maxTake).map(async (c) => {
        const koTitle = await translateEnToKo(c.rawTitle);
        if (!koTitle || EXCLUDE_RE.test(koTitle)) return null;
        const dt = formatKstShort(c.pubRaw);
        const sent = classifySentiment(`${c.rawTitle} ${koTitle}`);
        const affectedEtfs = detectEtfs(`${c.rawTitle} ${koTitle}`);
        const { summary, digest } = makeSummaryAndDigest(koTitle, '', sent.sentiment, affectedEtfs);
        return {
          title: koTitle,
          source: sourceName,
          publishedAt: dt.label,
          publishedTs: dt.ts,
          sentiment: sent.sentiment,
          impactLevel: sent.impactLevel,
          summary,
          digest,
          affectedEtfs,
          url: c.link || 'https://www.bloomberg.com'
        };
      })
    );

    return { items: translated.filter(Boolean), status: 200 };
  } catch {
    return { items: [], status: 0 };
  }
}

// 국내 공식 경제지 RSS 수집 (엄격 미국 경제·증시·환율 필터)
async function fetchKoreanRss(feedUrl, sourceName, maxTake = 8, strictMarket = true) {
  try {
    const res = await fetchWithTimeout(
      feedUrl,
      {
        headers: { 'User-Agent': UA, Accept: 'application/rss+xml, application/xml, text/xml, */*' },
        cf: { cacheTtl: 300, cacheEverything: true }
      },
      3500
    );
    if (!res.ok) return { items: [], status: res.status };
    const xml = await res.text();
    const matches = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].slice(0, 40);
    const out = [];
    for (const m of matches) {
      if (out.length >= maxTake) break;
      const block = m[1];
      const title = stripHtml(block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
      const rawDesc = block.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i)?.[1] || '';
      const link = decodeXml((block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i)?.[1] || '').trim());
      const pubRaw = (block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1] || block.match(/<dc:date\b[^>]*>([\s\S]*?)<\/dc:date>/i)?.[1] || '').trim();
      if (!title || title.length < 8) continue;

      const cleanDesc = stripHtml(rawDesc).slice(0, 140);
      if (strictMarket) {
        if (!isStrictMarketArticle(title, cleanDesc)) continue;
      } else {
        if (!isMostlyKorean(title) || EXCLUDE_RE.test(`${title} ${cleanDesc}`)) continue;
      }

      const dt = formatKstShort(pubRaw);
      const sent = classifySentiment(title);
      const affectedEtfs = detectEtfs(title);
      const { summary, digest } = makeSummaryAndDigest(title, rawDesc, sent.sentiment, affectedEtfs);

      out.push({
        title,
        source: sourceName,
        publishedAt: dt.label,
        publishedTs: dt.ts,
        sentiment: sent.sentiment,
        impactLevel: sent.impactLevel,
        summary,
        digest,
        affectedEtfs,
        url: link || 'https://www.hankyung.com'
      });
    }
    return { items: out, status: 200 };
  } catch {
    return { items: [], status: 0 };
  }
}

async function fetchYahooNews(query, limit = 4, requireKorean = false) {
  const url = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(query)}&quotesCount=0&newsCount=${limit + 2}`;
  try {
    const res = await fetchWithTimeout(
      url,
      {
        headers: { 'User-Agent': UA, Accept: 'application/json' },
        cf: { cacheTtl: 300, cacheEverything: true }
      },
      3500
    );
    if (!res.ok) return [];
    const json = await res.json();
    const rawNews = Array.isArray(json?.news) ? json.news.slice(0, limit) : [];
    const translated = await Promise.all(
      rawNews.map(async (n) => {
        const rawTitle = String(n.title || '').trim();
        if (!rawTitle) return null;
        const ko = await translateEnToKo(rawTitle);
        if (requireKorean && !ko) return null;
        const title = ko || rawTitle;
        const pubMs = n.providerPublishTime ? Number(n.providerPublishTime) * 1000 : Date.now();
        const dt = formatKstShort(pubMs);
        const sent = classifySentiment(`${rawTitle} ${title}`);
        const affectedEtfs = detectEtfs(`${query} ${title}`);
        const { summary, digest } = makeSummaryAndDigest(title, '', sent.sentiment, affectedEtfs);
        return {
          title,
          source: String(n.publisher || 'Yahoo Finance').slice(0, 20),
          publishedAt: dt.label,
          publishedTs: dt.ts,
          sentiment: sent.sentiment,
          impactLevel: sent.impactLevel,
          summary,
          digest,
          affectedEtfs,
          url: n.link || 'https://finance.yahoo.com'
        };
      })
    );
    return translated.filter(Boolean);
  } catch {
    return [];
  }
}

function dedupeAndSortNews(items, maxCount = 10) {
  const sorted = [...items].sort((a, b) => (b.publishedTs || 0) - (a.publishedTs || 0));
  const seen = new Set();
  const out = [];
  for (const item of sorted) {
    const key = item.title.replace(/[^가-힣a-zA-Z0-9]/g, '').slice(0, 18);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
    if (out.length >= maxCount) break;
  }
  return out;
}

async function handleNewsRequest(queryParam, debugMode = false) {
  const cleanQ = String(queryParam || '').trim().slice(0, 60);

  if (cleanQ) {
    const tickerMatch = cleanQ.match(/^[A-Z0-9.\-]{1,8}/i);
    const yahooQ = tickerMatch ? tickerMatch[0] : cleanQ;
    const krKw = cleanQ.replace(/^[A-Z0-9.\-]+\s*/i, '').split(/\s+/)[0] || '';

    const [yNews, hkFin, mkStk] = await Promise.all([
      fetchYahooNews(yahooQ, 4, true),
      fetchKoreanRss('https://www.hankyung.com/feed/finance', '한국경제', 15, false),
      fetchKoreanRss('https://www.mk.co.kr/rss/50200011/', '매일경제', 15, false)
    ]);

    const krMatched = [...hkFin.items, ...mkStk.items].filter((it) => {
      const hay = `${it.title} ${it.summary}`.toUpperCase();
      return hay.includes(yahooQ.toUpperCase()) || (krKw.length >= 2 && it.title.includes(krKw));
    });

    let combined = dedupeAndSortNews([...krMatched, ...yNews], 4);
    if (!combined.length) {
      combined = dedupeAndSortNews(await fetchYahooNews(yahooQ, 3, false), 3);
    }
    const latestTs = combined[0]?.publishedTs || Date.now();
    return {
      ok: true,
      mode: 'asset',
      query: cleanQ,
      count: combined.length,
      latestNewsIso: new Date(latestTs).toISOString(),
      news: combined
    };
  }

  // 1) 해외 핵심 금융 매체 공식 RSS (자동 한국어 번역)
  const globalWires = [
    ['https://feeds.bloomberg.com/markets/news.rss', 'Bloomberg', 3],
    ['https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664', 'CNBC', 3],
    ['https://feeds.content.dowjones.io/public/rss/RSSMarketsMain', 'WSJ', 2],
    ['https://feeds.content.dowjones.io/public/rss/mw_topstories', 'MarketWatch', 2]
  ];

  // 2) 국내 경제지 공식 RSS (엄격 미국 증시·환율·거시 필터)
  const krFeeds = [
    ['https://www.hankyung.com/feed/finance', '한국경제'],
    ['https://www.hankyung.com/feed/international', '한국경제'],
    ['https://www.mk.co.kr/rss/50200011/', '매일경제'],
    ['https://www.mk.co.kr/rss/30300018/', '매일경제'],
    ['https://www.yna.co.kr/rss/economy.xml', '연합뉴스'],
    ['https://www.yna.co.kr/rss/international.xml', '연합뉴스']
  ];

  const [wireResults, krResults] = await Promise.all([
    Promise.all(globalWires.map(([u, name, lim]) => fetchGlobalWireRss(u, name, lim))),
    Promise.all(krFeeds.map(([u, name]) => fetchKoreanRss(u, name, 6, true)))
  ]);

  let allItems = [];
  for (const w of wireResults) allItems = allItems.concat(w.items);
  for (const r of krResults) allItems = allItems.concat(r.items);

  const combined = dedupeAndSortNews(allItems, 12).map((n, idx) => ({
    id: `cf-news-${idx + 1}`,
    ...n
  }));

  const globalSummary = combined.slice(0, 3).map((n) => ({
    topic: /관세|무역|중국|전쟁|중동/.test(n.title)
      ? '무역·지정학'
      : /연준|금리|물가|CPI|PCE|인플레/.test(n.title)
        ? '물가·금리'
        : /반도체|나스닥|엔비디아|빅테크/i.test(n.title)
          ? '기술·AI'
          : /국채|채권|환율|달러|금|유가/.test(n.title)
            ? '환율·채권·유가'
            : '글로벌 증시',
    light: n.sentiment === 'positive' ? 'green' : n.sentiment === 'negative' ? 'red' : 'yellow',
    text: n.title.length > 54 ? `${n.title.slice(0, 53)}…` : n.title
  }));

  const latestTs = combined[0]?.publishedTs || Date.now();
  const payload = {
    ok: true,
    mode: 'global',
    count: combined.length,
    latestNewsIso: new Date(latestTs).toISOString(),
    globalSummary,
    globalNews: combined
  };
  if (debugMode) {
    payload.debugWires = globalWires.map(([u, name], i) => ({
      source: name,
      status: wireResults[i].status,
      translated: wireResults[i].items.length
    }));
    payload.debugKr = krFeeds.map(([u, name], i) => ({
      source: name,
      status: krResults[i].status,
      matched: krResults[i].items.length
    }));
  }
  return payload;
}

async function fetchSingleQuote(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=5d&interval=1d`;
  try {
    const res = await fetchWithTimeout(
      url,
      {
        headers: { 'User-Agent': UA, Accept: 'application/json' },
        cf: { cacheTtl: 15, cacheEverything: true }
      },
      3500
    );
    if (!res.ok) return null;
    const json = await res.json();
    const r = json?.chart?.result?.[0];
    if (!r) return null;

    const meta = r.meta || {};
    const rawCloses = (r.indicators?.quote?.[0]?.close || []).filter((v) => v != null);
    const cur = meta.regularMarketPrice != null
      ? round2(meta.regularMarketPrice)
      : rawCloses.length
        ? round2(rawCloses[rawCloses.length - 1])
        : null;
    if (cur == null || !Number.isFinite(cur) || cur <= 0) return null;

    let prev = meta.chartPreviousClose != null ? round2(meta.chartPreviousClose) : null;
    if (rawCloses.length >= 2) {
      const lastBar = round2(rawCloses[rawCloses.length - 1]);
      const prevBar = round2(rawCloses[rawCloses.length - 2]);
      prev = Math.abs(lastBar - cur) < 0.0001 ? prevBar : lastBar;
    }
    if (!prev || prev <= 0) prev = cur;

    const changePct = prev > 0 ? round2(((cur - prev) / prev) * 100) : 0;
    const marketTimeMs = meta.regularMarketTime ? Number(meta.regularMarketTime) * 1000 : Date.now();

    return {
      symbol,
      price: cur,
      prev,
      changePct,
      marketTimeMs
    };
  } catch {
    return null;
  }
}

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== 'GET') {
      return new Response(JSON.stringify({ ok: false, error: 'GET only' }), { status: 405, headers: CORS_HEADERS });
    }

    const reqUrl = new URL(request.url);

    if (reqUrl.searchParams.get('news') === '1') {
      const payload = await handleNewsRequest(reqUrl.searchParams.get('q'), reqUrl.searchParams.get('debug') === '1');
      return new Response(JSON.stringify(payload), {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Cache-Control': 'public, max-age=300'
        }
      });
    }

    const fxOnly = reqUrl.searchParams.get('fx') === '1';
    let rawSymbols = reqUrl.searchParams.get('symbols') || '';
    if (fxOnly && !rawSymbols) {
      rawSymbols = 'KRW=X,DX-Y.NYB,^VIX,CL=F,^TNX';
    }

    const symbols = rawSymbols
      .split(',')
      .map((s) => s.trim())
      .filter((s) => SYMBOL_RE.test(s))
      .slice(0, 25);

    if (!symbols.length) {
      return new Response(
        JSON.stringify({
          ok: true,
          service: '제미나이 경제 실시간 시세·글로벌 경제뉴스 중계기 v4 정상 작동 중',
          usage: '?fx=1 | ?symbols=KRW=X,VOO,NVDA | ?news=1 | ?news=1&q=NVDA',
          now: new Date().toISOString()
        }),
        { status: 200, headers: { ...CORS_HEADERS, 'Cache-Control': 'no-store' } }
      );
    }

    const results = await Promise.all(symbols.map((sym) => fetchSingleQuote(sym)));
    const quotes = {};
    let latestMarketTimeMs = 0;

    for (const q of results) {
      if (!q) continue;
      quotes[q.symbol] = {
        price: q.price,
        prev: q.prev,
        changePct: q.changePct,
        marketTimeMs: q.marketTimeMs
      };
      if (q.marketTimeMs > latestMarketTimeMs) latestMarketTimeMs = q.marketTimeMs;
    }

    return new Response(
      JSON.stringify({
        ok: true,
        count: Object.keys(quotes).length,
        marketTimeIso: latestMarketTimeMs ? new Date(latestMarketTimeMs).toISOString() : new Date().toISOString(),
        fetchedAt: new Date().toISOString(),
        quotes
      }),
      {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Cache-Control': 'public, max-age=15'
        }
      }
    );
  }
};
