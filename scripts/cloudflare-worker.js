/**
 * 제미나이 경제 — Cloudflare Worker 무료 실시간 시세·1년 기술지표·FRED 공식지표·CNN 공식 공포탐욕·한글 번역 뉴스 중계기 (v7)
 * =============================================================================================================
 * [지원 기능 — 100% 외부 공식/실거래 데이터, 임의 추정 0건]
 * 1) /?fx=1                   → 원/달러(KRW=X), DXY, VIX, WTI(CL=F), 10년물(^TNX), 3개월물(^IRX), 금(GC=F), S&P500, 나스닥
 * 2) /?macro=1                → CNN 공식 Fear & Greed Index + 미 연준 FRED 공식 7대 지표 및 실제 시계열 히스토리
 * 3) /?symbols=VOO,...&full=1 → 최대 25종 실시간 시세 + 실제 1년 기준 RSI(14)·MA20/60/200·52주 고저·1년 수익률·거래량·실거래 차트
 * 4) /?news=1                 → Bloomberg · CNBC · WSJ · MarketWatch 제목+본문요약 자동 한글 번역 + 국내 경제지 엄격 필터
 * 5) /?news=1&q=NVDA          → 종목별 최신 경제기사 실시간 조회 (자동 한글 번역)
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

// 비경제·사건사고·정치·농축산·생활 + 국내 개별주 홍보/칼럼/행사/국내 내수 보고서 철저 제외 블랙리스트
const EXCLUDE_RE = /방역|조류인플루엔자|구제역|농식품|축산|수감자|탈주|살인|폭행|성범죄|체포|구속|경찰|검찰|재판|판결|국회|여당|야당|탄핵|총선|지방선거|연예|드라마|예능|영화|아이돌|축구|야구|농구|배구|골프|올림픽|날씨|태풍|폭설|지진|단전|전력난|화재|교통사고|수능|입시|교육청|복지부|지자체|축제|관광|청약|전세|월세|분양|아파트|김장|배추|로또|MK시그널|특징주|코스피|코스닥|코스콤|토큰화|\[율곡로\]|\[사설\]|\[칼럼\]|\[기고\]|목표가\s*상향|유상증자|상장폐지|공시|NH투자|키움증권|미래에셋|삼성증권|한국투자증권|KB증권|K-증시|식약처|비관세장벽|K푸드|기념행사|업무협약|MOU|박람회|현대연|현대경제연구원|내수\s*회복|내수\s*부진|내수\s*침체|민간소비|소비\s*한파|소상공인|폐업|국고채|한은|한국은행|금통위|한국경제연구원|한경연|가계부채|가계대출|기획재정부|기재부|통계청|KDI|[\(\[]\d{6}[\)\]]/i;

// 국내 RSS에서 통과시킬 엄격한 미국 증시·환율·거시경제 제목 키워드
const STRICT_ECON_TITLE_RE = /뉴욕증시|미국\s*증시|미\s*증시|월가|월스트리트|나스닥|S&P|다우|ETF|연준|Fed|FOMC|파월|기준금리|미국\s*국채|미\s*국채|10년물|금리|소비자물가|생산자물가|물가|CPI|PCE|인플레|미국\s*경제|미국경제|GDP|고용|실업|환율|원달러|원\/달러|달러|국제유가|유가|WTI|브렌트|금값|국제금|관세|무역전쟁|엔비디아|애플|마이크로소프트|테슬라|아마존|구글|알파벳|메타|브로드컴|TSMC|ASML|마이크론|스페이스X|세일즈포스|스노우플레이크|버크셔|오라클|팔란티어|JP모건|골드만삭스|블랙록|반도체|빅테크|미국\s*주식|서학개미/i;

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
  const desc = stripHtml(rawDesc).replace(/^[\(\[（][^)\]）]{2,25}[\)\]）]\s*[^=]{0,18}=\s*/, '').slice(0, 110);
  const useDesc = desc.length >= 22 && isMostlyKorean(desc) && !desc.startsWith(title.slice(0, 14));

  let impact = '';
  let action = '';

  if (/관세|무역|중국|전쟁|중동|유가|원유|OPEC/.test(title)) {
    impact = sentiment === 'positive'
      ? `공급망·원가 압박 완화 (${etfStr} 수혜)`
      : `물가·원가 압박 확대 (XLE·GLD 방어, 기술주 부담)`;
    action = sentiment === 'positive'
      ? '계획 비중 유지 · 분할 매수 지속'
      : '레버리지 진입 금지 · XLE·GLD·SGOV 비중 점검';
  } else if (/연준|금리|FOMC|파월|물가|CPI|PCE|인플레|국채|채권|고용|실업|GDP/.test(title)) {
    impact = sentiment === 'positive'
      ? `금리 부담 완화 (${etfStr}·장기채 TLT 우호)`
      : `금리 상방 압력 (${etfStr} 밸류 부담, SGOV 유리)`;
    action = sentiment === 'positive'
      ? '10년물 하락 확인 시 QQQM·TLT 분할 진입'
      : '10년물 5% 구간 장기채 추격 보류 · SGOV 대기';
  } else if (/엔비디아|반도체|나스닥|빅테크|테슬라|애플|마이크로소프트|구글|메타|AI|클라우드|세일즈포스|스노우플레이크|Salesforce|Snowflake/i.test(title)) {
    impact = sentiment === 'positive'
      ? `AI·빅테크 실적 상향 재료 (${etfStr})`
      : sentiment === 'negative'
        ? `AI 성장·마진 우려 부각 (${etfStr} 단기 압박)`
        : `빅테크 경쟁·투자 구도 변화 (${etfStr} 영향)`;
    action = sentiment === 'negative'
      ? '실적·200일선 지지 확인 전 추격 매수 보류'
      : 'RSI 70 미만 구간에서만 분할 접근';
  } else {
    impact = sentiment === 'positive'
      ? `${etfStr} 실적·목표가 상향 재료`
      : sentiment === 'negative'
        ? `${etfStr} 단기 하락 압력 재료`
        : `${etfStr} 방향성 점검 재료`;
    action = sentiment === 'negative'
      ? '추격 매수 보류 · 3~4회 분할 진입'
      : '목표 가격구간(적극·적정) 확인 후 분할 매수';
  }

  const summary = useDesc ? desc : impact;
  return {
    summary: summary.length > 88 ? `${summary.slice(0, 87)}…` : summary,
    digest: {
      what: useDesc ? desc : title,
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
        const cleanRawDesc = c.rawDesc && c.rawDesc.length >= 25 ? c.rawDesc.slice(0, 220) : '';
        const [koTitle, koDesc] = await Promise.all([
          translateEnToKo(c.rawTitle),
          cleanRawDesc ? translateEnToKo(cleanRawDesc) : Promise.resolve('')
        ]);
        if (!koTitle || EXCLUDE_RE.test(koTitle)) return null;
        const dt = formatKstShort(c.pubRaw);
        const sent = classifySentiment(`${c.rawTitle} ${koTitle} ${koDesc || ''}`);
        const affectedEtfs = detectEtfs(`${c.rawTitle} ${koTitle}`);
        const { summary, digest } = makeSummaryAndDigest(koTitle, koDesc || '', sent.sentiment, affectedEtfs);
        return {
          title: koTitle,
          source: sourceName,
          isEnglish: true,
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
          isEnglish: true,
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

function calcRsi14(closes) {
  if (!closes || closes.length < 15) return null;
  let gains = 0;
  let losses = 0;
  for (let i = closes.length - 14; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff > 0) gains += diff;
    else losses += Math.abs(diff);
  }
  if (losses === 0) return 100;
  return Math.round((100 - 100 / (1 + gains / losses)) * 10) / 10;
}

async function fetchSingleQuote(symbol, fullMode = false) {
  const range = fullMode ? '1y' : '5d';
  const cacheTtl = fullMode ? 60 : 15;
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=1d`;
  try {
    const res = await fetchWithTimeout(
      url,
      {
        headers: { 'User-Agent': UA, Accept: 'application/json' },
        cf: { cacheTtl, cacheEverything: true }
      },
      fullMode ? 4500 : 3500
    );
    if (!res.ok) return null;
    const json = await res.json();
    const r = json?.chart?.result?.[0];
    if (!r) return null;

    const meta = r.meta || {};
    const q0 = r.indicators?.quote?.[0] || {};
    const rawCloses = (q0.close || []).filter((v) => v != null && Number.isFinite(Number(v))).map(Number);
    const rawVols = (q0.volume || []).filter((v) => v != null && Number.isFinite(Number(v)) && Number(v) > 0).map(Number);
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

    const out = {
      symbol,
      price: cur,
      prev,
      changePct,
      marketTimeMs
    };

    if (fullMode && rawCloses.length >= 20) {
      const timestamps = r.timestamp || [];
      const rawCloseList = q0.close || [];
      const paired = [];
      for (let i = 0; i < timestamps.length; i++) {
        const cv = rawCloseList[i];
        if (cv != null && Number.isFinite(Number(cv))) {
          paired.push({
            date: new Date(Number(timestamps[i]) * 1000).toISOString().slice(0, 10),
            close: round2(Number(cv))
          });
        }
      }
      const closesWithCur = [...rawCloses.slice(0, -1), cur];
      const high52w = round2(Math.max(...closesWithCur));
      const low52w = round2(Math.min(...closesWithCur));
      const avgLast = (n) => {
        const sl = closesWithCur.slice(-Math.min(n, closesWithCur.length));
        return round2(sl.reduce((a, b) => a + b, 0) / sl.length);
      };
      const ma20 = avgLast(20);
      const ma60 = avgLast(60);
      const ma200 = avgLast(200);
      const rsi14 = calcRsi14(closesWithCur);
      const firstClose = closesWithCur[0];
      const return1Y = firstClose > 0 ? Math.round(((cur - firstClose) / firstClose) * 1000) / 10 : null;
      let volRatio = null;
      if (rawVols.length >= 6) {
        const lastVol = rawVols[rawVols.length - 1];
        const avgSlice = rawVols.slice(-21, -1);
        const avgVol = avgSlice.reduce((a, b) => a + b, 0) / Math.max(1, avgSlice.length);
        if (avgVol > 0) volRatio = Math.round((lastVol / avgVol) * 100) / 100;
      }
      out.high52w = high52w;
      out.low52w = low52w;
      out.ma20 = ma20;
      out.ma60 = ma60;
      out.ma200 = ma200;
      if (rsi14 != null) out.rsi14 = rsi14;
      if (return1Y != null) out.return1Y = return1Y;
      if (volRatio != null) out.volRatio = volRatio;
      if (paired.length >= 5) {
        paired[paired.length - 1].close = cur;
        const step = Math.max(1, Math.floor(paired.length / 26));
        out.history = paired.filter((_, idx) => idx % step === 0 || idx === paired.length - 1);
      }
    }

    return out;
  } catch {
    return null;
  }
}

async function fetchCnnFearGreed() {
  const url = 'https://production.dataviz.cnn.io/index/fearandgreed/graphdata';
  try {
    const res = await fetchWithTimeout(
      url,
      {
        headers: {
          'User-Agent': UA,
          Accept: 'application/json',
          Referer: 'https://edition.cnn.com/'
        },
        cf: { cacheTtl: 600, cacheEverything: true }
      },
      4500
    );
    if (!res.ok) return null;
    const json = await res.json();
    const fg = json?.fear_and_greed;
    if (!fg || !Number.isFinite(Number(fg.score))) return null;
    return {
      score: Math.round(Number(fg.score) * 10) / 10,
      rating: String(fg.rating || ''),
      timestamp: fg.timestamp || null,
      prevClose: Number.isFinite(Number(fg.previous_close)) ? Math.round(Number(fg.previous_close) * 10) / 10 : null,
      prev1w: Number.isFinite(Number(fg.previous_1_week)) ? Math.round(Number(fg.previous_1_week) * 10) / 10 : null,
      prev1m: Number.isFinite(Number(fg.previous_1_month)) ? Math.round(Number(fg.previous_1_month) * 10) / 10 : null,
      prev1y: Number.isFinite(Number(fg.previous_1_year)) ? Math.round(Number(fg.previous_1_year) * 10) / 10 : null
    };
  } catch {
    return null;
  }
}

async function fetchFredSeries(seriesId, isCpiYoY = false) {
  const url = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${encodeURIComponent(seriesId)}`;
  try {
    const res = await fetchWithTimeout(
      url,
      { headers: { 'User-Agent': UA }, cf: { cacheTtl: 1800, cacheEverything: true } },
      4500
    );
    if (!res.ok) return null;
    const text = await res.text();
    const rows = text
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((line) => line.split(','))
      .filter((p) => p.length >= 2 && p[1] && p[1] !== '.' && Number.isFinite(Number(p[1])))
      .map((p) => ({ date: p[0].trim(), val: Number(p[1]) }));
    if (rows.length < 2) return null;

    if (isCpiYoY) {
      // 정확히 12개월 전(YYYY-1 + MM-DD) 공식 데이터가 존재하는 월만 YoY 계산 (결측월 임의 대체 금지)
      const byDate = new Map(rows.map((r) => [r.date, r.val]));
      const yoyRows = [];
      for (const r of rows) {
        const prevDate = `${Number(r.date.slice(0, 4)) - 1}${r.date.slice(4)}`;
        const base = byDate.get(prevDate);
        if (base && base > 0) {
          yoyRows.push({
            date: r.date,
            val: Math.round(((r.val - base) / base) * 1000) / 10
          });
        }
      }
      if (yoyRows.length < 2) return null;
      const last = yoyRows[yoyRows.length - 1];
      const prev = yoyRows[yoyRows.length - 2];
      const hist = yoyRows.slice(-12).map((x) => ({ date: x.date.slice(2, 7), value: x.val }));
      return { date: last.date, value: last.val, prev: prev.val, history: hist };
    }

    const last = rows[rows.length - 1];
    const prev = rows[rows.length - 2];
    const recent = rows.length > 60 ? rows.slice(-260) : rows.slice(-12);
    const step = Math.max(1, Math.floor(recent.length / 12));
    const hist = recent
      .filter((_, idx) => idx % step === 0 || idx === recent.length - 1)
      .map((x) => ({ date: rows.length > 60 ? x.date.slice(2, 10) : x.date.slice(2, 7), value: round2(x.val) }));
    return { date: last.date, value: round2(last.val), prev: round2(prev.val), history: hist };
  } catch {
    return null;
  }
}

async function handleMacroFredRequest() {
  const [cnnFearGreed, us2y, spread, hy, fed, unemp, gdp, cpi] = await Promise.all([
    fetchCnnFearGreed(),
    fetchFredSeries('DGS2'),
    fetchFredSeries('T10Y2Y'),
    fetchFredSeries('BAMLH0A0HYM2'),
    fetchFredSeries('FEDFUNDS'),
    fetchFredSeries('UNRATE'),
    fetchFredSeries('A191RL1Q225SBEA'),
    fetchFredSeries('CPIAUCSL', true)
  ]);
  return {
    ok: true,
    mode: 'macro',
    fetchedAt: new Date().toISOString(),
    cnnFearGreed,
    fred: { us2y, spread, hy, fed, unemp, gdp, cpi }
  };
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

    if (reqUrl.searchParams.get('macro') === '1') {
      const payload = await handleMacroFredRequest();
      return new Response(JSON.stringify(payload), {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Cache-Control': 'public, max-age=600'
        }
      });
    }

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
      rawSymbols = 'KRW=X,DX-Y.NYB,^VIX,CL=F,^TNX,^IRX,^FVX,GC=F,^GSPC,^IXIC';
    }

    const symbols = rawSymbols
      .split(',')
      .map((s) => s.trim())
      .filter((s) => SYMBOL_RE.test(s))
      .slice(0, 25);

    const fullMode = reqUrl.searchParams.get('full') === '1';

    if (!symbols.length) {
      return new Response(
        JSON.stringify({
          ok: true,
          service: '제미나이 경제 실시간 시세·1년 기술지표·FRED·CNN 공식 공포탐욕·한글 뉴스 중계기 v7 정상 작동 중',
          usage: '?fx=1 | ?macro=1 | ?symbols=VOO,NVDA&full=1 | ?news=1 | ?news=1&q=NVDA',
          now: new Date().toISOString()
        }),
        { status: 200, headers: { ...CORS_HEADERS, 'Cache-Control': 'no-store' } }
      );
    }

    const results = await Promise.all(symbols.map((sym) => fetchSingleQuote(sym, fullMode)));
    const quotes = {};
    let latestMarketTimeMs = 0;

    for (const q of results) {
      if (!q) continue;
      const entry = {
        price: q.price,
        prev: q.prev,
        changePct: q.changePct,
        marketTimeMs: q.marketTimeMs
      };
      if (q.high52w != null) entry.high52w = q.high52w;
      if (q.low52w != null) entry.low52w = q.low52w;
      if (q.ma20 != null) entry.ma20 = q.ma20;
      if (q.ma60 != null) entry.ma60 = q.ma60;
      if (q.ma200 != null) entry.ma200 = q.ma200;
      if (q.rsi14 != null) entry.rsi14 = q.rsi14;
      if (q.return1Y != null) entry.return1Y = q.return1Y;
      if (q.volRatio != null) entry.volRatio = q.volRatio;
      if (q.history != null) entry.history = q.history;
      quotes[q.symbol] = entry;
      if (q.marketTimeMs > latestMarketTimeMs) latestMarketTimeMs = q.marketTimeMs;
    }

    return new Response(
      JSON.stringify({
        ok: true,
        full: fullMode,
        count: Object.keys(quotes).length,
        marketTimeIso: latestMarketTimeMs ? new Date(latestMarketTimeMs).toISOString() : new Date().toISOString(),
        fetchedAt: new Date().toISOString(),
        quotes
      }),
      {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Cache-Control': fullMode ? 'public, max-age=60' : 'public, max-age=15'
        }
      }
    );
  }
};
