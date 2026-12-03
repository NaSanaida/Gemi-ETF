/**
 * 제미나이 경제 - GitHub Actions / Node.js 20+ 전용 매일 자동 데이터 수집기 (외부 패키지 0개)
 * Yahoo Finance Chart API, FRED 공개 CSV, Bloomberg/CNBC 공식 RSS + 로이터/WSJ/국내경제 Google News RSS를 수집하고
 * 영문 기사는 자동 한국어 번역·요약하여 data/market-data.json 및 data/market-data.js를 갱신합니다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const jsonPath = path.join(rootDir, 'data', 'market-data.json');
const jsPath = path.join(rootDir, 'data', 'market-data.js');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36';

const POSITIVE_KW = [
  '상승', '급등', '반등', '호재', '강세', '신고가', '돌파', '어닝 서프라이즈', '실적 호조', '금리 인하',
  '완화', '매수', '유입', '성장', '확대', '수혜', '기대감', '회복', '최고치', '배당 인상', '탄탄', '호조',
  'rally', 'surge', 'gain', 'bullish', 'beat', 'growth', 'record high', 'rate cut', 'inflow', 'upgrade', 'rebound', 'climb', 'rise'
];

const NEGATIVE_KW = [
  '하락', '급락', '폭락', '악재', '약세', '우려', '관세', '인플레이션', '물가 상승', '금리 인상', '긴축',
  '매도', '유출', '충격', '위축', '둔화', '리스크', '경고', '전쟁', '갈등', '부진', '조정', '공포', '하향', '압박',
  'drop', 'plunge', 'slump', 'bearish', 'tariff', 'inflation', 'rate hike', 'hawkish', 'outflow', 'selloff', 'recession', 'fear', 'fall', 'slide', 'tumble'
];

const ETF_QUERIES = {
  VOO: 'VOO S&P500 미국증시 ETF',
  SPLG: 'SPLG S&P500 미국증시 ETF',
  SPY: 'SPY S&P500 미국증시 ETF',
  VT: 'VT 전세계 주식 ETF',
  QQQ: 'QQQ 나스닥100 미국 기술주 ETF',
  QQQM: 'QQQM 나스닥100 ETF',
  SCHD: 'SCHD 미국 배당 ETF',
  SOXX: 'SOXX 미국 반도체 ETF 엔비디아',
  SMH: 'SMH 반도체 ETF AI',
  XLK: 'XLK 미국 테크 기술주 ETF',
  TLT: 'TLT 미국 장기국채 금리 ETF',
  IEF: 'IEF 미국 중기국채 금리 ETF',
  SHY: 'SHY 미국 단기국채 금리 ETF',
  SGOV: 'SGOV 미국 초단기국채 파킹 ETF',
  GLD: 'GLD 금값 국제금시세 ETF',
  XLE: 'XLE 미국 에너지 석유 ETF',
  USO: 'USO WTI 국제유가 ETF',
  JEPI: 'JEPI 미국 월배당 커버드콜 ETF',
  JEPQ: 'JEPQ 나스닥 월배당 ETF',
  VTI: 'VTI 미국 전체주식 ETF',
  TQQQ: 'TQQQ 나스닥 3배 레버리지 ETF',
  SOXL: 'SOXL 반도체 3배 레버리지 ETF',
  NRGU: 'NRGU 빅오일 에너지 3배 ETN',
  SQQQ: 'SQQQ 나스닥 3배 인버스 ETF',
  DIA: 'DIA 다우존스 미국증시 ETF',
  IWM: 'IWM 러셀2000 미국 중소형주 ETF',
  DGRO: 'DGRO 미국 배당성장 ETF',
  VIG: 'VIG 뱅가드 배당귀족 ETF',
  DIVO: 'DIVO 미국 월배당 커버드콜 ETF',
  IGV: 'IGV 미국 AI 소프트웨어 ETF',
  BOTZ: 'BOTZ 글로벌 AI 로보틱스 ETF',
  XLF: 'XLF 미국 금융 은행 ETF',
  XLV: 'XLV 미국 헬스케어 제약 ETF',
  SLV: 'SLV 국제 은시세 원자재 ETF',
  BND: 'BND 미국 종합채권 ETF',
  QLD: 'QLD 나스닥 2배 레버리지 ETF'
};

const STOCK_QUERIES = {
  NVDA: '엔비디아 NVDA 주가 AI 반도체',
  AAPL: '애플 AAPL 아이폰 미국주식',
  MSFT: '마이크로소프트 MSFT 애저 AI 주가',
  AMZN: '아마존 AMZN AWS 미국주식',
  GOOGL: '구글 알파벳 GOOGL 제미나이 주가',
  META: '메타 META AI 광고 주가',
  TSLA: '테슬라 TSLA 전기차 자율주행 주가',
  AVGO: '브로드컴 AVGO AI 반도체 주가',
  AMD: 'AMD 반도체 AI 칩 주가',
  TSM: 'TSMC TSM 파운드리 반도체 주가',
  PLTR: '팔란티어 PLTR AI 소프트웨어 주가',
  ORCL: '오라클 ORCL 클라우드 AI 주가',
  'BRK-B': '버크셔 해서웨이 워렌버핏 주가',
  JPM: 'JP모건 JPM 미국 은행주 실적',
  KO: '코카콜라 KO 미국 배당주',
  O: '리얼티인컴 월배당 리츠 주가',
  COST: '코스트코 COST 미국 소비재 실적',
  LLY: '일라이릴리 LLY 비만치료제 주가',
  XOM: '엑슨모빌 XOM 국제유가 에너지 주가',
  LMT: '록히드마틴 LMT 미국 방산주',
  NFLX: '넷플릭스 NFLX OTT 실적 주가',
  CRM: '세일즈포스 CRM AI 에이전트 주가',
  UBER: '우버 UBER 로보택시 실적 주가',
  MU: '마이크론 MU HBM 메모리 반도체 주가',
  QCOM: '퀄컴 QCOM AI 스마트폰 반도체 주가',
  ASML: 'ASML 노광장비 반도체 주가',
  ARM: 'ARM 홀딩스 AI 반도체 설계 주가',
  V: '비자 Visa 카드 결제 실적 주가',
  MA: '마스터카드 MA 결제 실적 주가',
  WMT: '월마트 WMT 미국 소비 실적 주가',
  PEP: '펩시코 PEP 미국 배당주 실적',
  PG: 'P&G 프록터앤갬블 미국 배당주',
  UNH: '유나이티드헬스 UNH 헬스케어 주가',
  JNJ: '존슨앤존슨 JNJ 제약 배당주',
  CVX: '셰브론 CVX 국제유가 고배당 에너지',
  RKLB: '로켓랩 RKLB 우주항공 주가'
};

const round2 = (n) => Math.round(n * 100) / 100;

function hasMostlyKorean(text) {
  const kr = (text.match(/[가-힣]/g) || []).length;
  const en = (text.match(/[A-Za-z]/g) || []).length;
  return kr >= 4 && kr >= en * 0.25;
}

function stripHtml(html) {
  return decodeXmlEntities(String(html || ''))
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function trimSummary(text, maxLen = 92) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trim()}…`;
}

// 영문 제목·본문을 한국어로 자동 번역 (무료 Google Translate 공개 엔드포인트 사용)
async function translateEnToKo(text) {
  const clean = String(text || '').trim();
  if (!clean || hasMostlyKorean(clean)) return clean;
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ko&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const json = await res.json();
    if (Array.isArray(json?.[0])) {
      const translated = json[0].map((seg) => seg?.[0] || '').join('').trim();
      if (translated && hasMostlyKorean(translated)) return translated;
    }
  } catch (err) {
    console.warn('번역 실패:', err.message);
  }
  return null;
}

function classifySentiment(text) {
  const lower = String(text || '').toLowerCase();
  let pos = 0;
  let neg = 0;
  for (const kw of POSITIVE_KW) if (lower.includes(kw.toLowerCase())) pos++;
  for (const kw of NEGATIVE_KW) if (lower.includes(kw.toLowerCase())) neg++;
  if (pos > neg) return { sentiment: 'positive', impactLevel: pos >= 2 ? '높음' : '보통' };
  if (neg > pos) return { sentiment: 'negative', impactLevel: neg >= 2 ? '높음' : '보통' };
  return { sentiment: 'neutral', impactLevel: '보통' };
}

function buildDigest(title, rawDesc, sentiment, affectedEtfs = []) {
  const desc = stripHtml(rawDesc);
  const etfList = affectedEtfs.length ? affectedEtfs.slice(0, 3).join('·') : 'SPLG·QQQM';
  const normTitle = title.replace(/\s+/g, '');
  const normDesc = desc.replace(/\s+/g, '');
  const hasRichDesc = desc.length >= 20 && hasMostlyKorean(desc) && !normDesc.startsWith(normTitle.slice(0, 16));

  const what = hasRichDesc ? trimSummary(desc, 110) : title;
  let impact = '';
  let action = '';
  if (/관세|무역|중국|전쟁|중동|유가|원유/.test(title)) {
    impact = sentiment === 'positive' ? `공급망·원가 압박 완화 (${etfList} 수혜)` : '물가·원가 압박 확대 (XLE·GLD 방어, 기술주 부담)';
    action = sentiment === 'positive' ? '계획 비중 유지 · 분할 매수 지속' : '레버리지 진입 금지 · XLE·GLD·SGOV 점검';
  } else if (/연준|금리|FOMC|파월|물가|CPI|PCE|국채|채권|고용/.test(title)) {
    impact = sentiment === 'positive' ? `금리 부담 완화 (${etfList}·TLT 우호)` : `금리 상방 압력 (${etfList} 밸류 부담, SGOV 유리)`;
    action = sentiment === 'positive' ? '10년물 하락 확인 시 QQQM·TLT 분할 진입' : '10년물 5% 구간 장기채 추격 보류 · SGOV 대기';
  } else if (/반도체|엔비디아|AI|나스닥|빅테크|애플|마이크로소프트|구글|메타|테슬라/i.test(title)) {
    impact = sentiment === 'positive' ? `AI·빅테크 실적 상향 재료 (${etfList})` : `AI 성장·마진 변동 변수 (${etfList})`;
    action = sentiment === 'negative' ? '200일선 지지 확인 전 추격 매수 보류' : 'RSI 70 미만 구간 분할 접근';
  } else {
    impact = sentiment === 'positive' ? `${etfList} 실적·수급 상향 재료` : sentiment === 'negative' ? `${etfList} 단기 하락 압력 재료` : `${etfList} 방향성 점검 재료`;
    action = sentiment === 'negative' ? '추격 매수 보류 · 3~4회 분할 진입' : '목표 가격구간 확인 후 분할 매수';
  }
  return { what, impact, action };
}

function buildSmartSummary(title, rawDesc, sentiment) {
  const desc = stripHtml(rawDesc);
  const normTitle = title.replace(/\s+/g, '');
  const normDesc = desc.replace(/\s+/g, '');
  if (desc.length >= 18 && !normDesc.startsWith(normTitle.slice(0, 18)) && hasMostlyKorean(desc)) {
    return trimSummary(desc, 88);
  }
  return buildDigest(title, rawDesc, sentiment, detectAffectedEtfs(title)).impact;
}

function detectAffectedEtfs(text) {
  const t = String(text || '');
  if (/관세|무역|중국|반도체|엔비디아|TSMC/.test(t)) return ['SOXX', 'SMH', 'QQQM'];
  if (/연준|금리|FOMC|CPI|PCE|물가|인플레이션/.test(t)) return ['SGOV', 'TLT', 'QQQM', 'SCHD'];
  if (/AI|나스닥|빅테크|기술주|애플|마이크로소프트/.test(t)) return ['QQQM', 'QQQ', 'XLK'];
  if (/국채|채권|안전자산/.test(t)) return ['TLT', 'SGOV', 'GLD'];
  if (/금값|국제금|원자재|전쟁|중동|유가/.test(t)) return ['GLD', 'TLT', 'SPLG'];
  if (/배당|가치주|순환매/.test(t)) return ['SCHD', 'JEPI', 'SPLG'];
  return ['SPLG', 'VOO', 'QQQM'];
}

function calcRsi14(closes) {
  if (closes.length < 15) return 50;
  let gains = 0;
  let losses = 0;
  for (let i = closes.length - 14; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff > 0) gains += diff;
    else losses += Math.abs(diff);
  }
  const avgGain = gains / 14;
  const avgLoss = losses / 14;
  if (avgLoss === 0) return 100;
  return Math.round((100 - 100 / (1 + avgGain / avgLoss)) * 10) / 10;
}

function calcMA(values, window) {
  if (!values.length) return 0;
  const slice = values.slice(-Math.min(window, values.length));
  return round2(slice.reduce((a, b) => a + b, 0) / slice.length);
}

async function fetchYahooChart(symbol, range = '1y') {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=1d`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12000) });
    if (!res.ok) return null;
    const json = await res.json();
    const result = json?.chart?.result?.[0];
    if (!result) return null;
    const meta = result.meta || {};
    const ts = result.timestamp || [];
    const closes = result.indicators?.quote?.[0]?.close || [];
    const points = [];
    for (let i = 0; i < ts.length; i++) {
      if (closes[i] != null) {
        points.push({ date: new Date(ts[i] * 1000).toISOString().slice(0, 10), close: round2(Number(closes[i])) });
      }
    }
    const livePrice = meta.regularMarketPrice != null ? round2(Number(meta.regularMarketPrice)) : null;
    if (livePrice != null && points.length) {
      points[points.length - 1].close = livePrice;
    }
    return { points, livePrice };
  } catch (err) {
    console.warn(`Yahoo 실패 (${symbol}):`, err.message);
    return null;
  }
}

async function fetchCnnFearGreed() {
  try {
    const res = await fetch('https://production.dataviz.cnn.io/index/fearandgreed/graphdata', {
      headers: { 'User-Agent': UA, Accept: 'application/json', Referer: 'https://edition.cnn.com/' },
      signal: AbortSignal.timeout(10000)
    });
    if (!res.ok) return null;
    const json = await res.json();
    const fg = json?.fear_and_greed;
    if (!fg || !Number.isFinite(Number(fg.score))) return null;
    return {
      score: Math.round(Number(fg.score) * 10) / 10,
      rating: String(fg.rating || ''),
      timestamp: fg.timestamp || null,
      prevClose: Number.isFinite(Number(fg.previous_close)) ? Math.round(Number(fg.previous_close) * 10) / 10 : null,
      prev1w: Number.isFinite(Number(fg.previous_1_week)) ? Math.round(Number(fg.previous_1_week) * 10) / 10 : null
    };
  } catch (err) {
    console.warn('CNN 공포탐욕 실패:', err.message);
    return null;
  }
}

async function fetchFredLatest(seriesId, isCpiYoY = false) {
  const url = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${seriesId}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12000) });
    if (!res.ok) return null;
    const text = await res.text();
    const rows = text
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((l) => l.split(','))
      .filter((p) => p.length >= 2 && p[1] && p[1] !== '.' && Number.isFinite(Number(p[1])))
      .map((p) => ({ date: p[0].trim(), val: Number(p[1]) }));
    if (rows.length < 2) return null;

    if (isCpiYoY) {
      const byDate = new Map(rows.map((r) => [r.date, r.val]));
      const yoy = [];
      for (const r of rows) {
        const prevDate = `${Number(r.date.slice(0, 4)) - 1}${r.date.slice(4)}`;
        const base = byDate.get(prevDate);
        if (base && base > 0) yoy.push({ date: r.date, val: Math.round(((r.val - base) / base) * 1000) / 10 });
      }
      if (yoy.length < 2) return null;
      const last = yoy[yoy.length - 1];
      const prev = yoy[yoy.length - 2];
      return {
        date: last.date,
        value: last.val,
        prev: prev.val,
        history: yoy.slice(-12).map((x) => ({ date: x.date.slice(2, 7), value: x.val }))
      };
    }

    const last = rows[rows.length - 1];
    const prev = rows[rows.length - 2];
    const recent = rows.length > 60 ? rows.slice(-260) : rows.slice(-12);
    const step = Math.max(1, Math.floor(recent.length / 12));
    const history = recent
      .filter((_, idx) => idx % step === 0 || idx === recent.length - 1)
      .map((x) => ({ date: rows.length > 60 ? x.date.slice(2, 10) : x.date.slice(2, 7), value: round2(x.val) }));
    return { date: last.date, value: round2(last.val), prev: round2(prev.val), history };
  } catch (err) {
    console.warn(`FRED 실패 (${seriesId}):`, err.message);
    return null;
  }
}

function formatShortDate(pubRaw) {
  const d = pubRaw ? new Date(pubRaw) : new Date();
  if (Number.isNaN(d.getTime())) return '';
  const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  return `${String(kst.getUTCMonth() + 1).padStart(2, '0')}.${String(kst.getUTCDate()).padStart(2, '0')} ${String(kst.getUTCHours()).padStart(2, '0')}:${String(kst.getUTCMinutes()).padStart(2, '0')}`;
}

// 영문 공식 RSS (Bloomberg, CNBC 등) 수집 + 자동 한국어 번역·요약
async function fetchEnglishRssTranslated(feedUrl, sourceName, limit = 2) {
  try {
    const res = await fetch(feedUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, limit + 2);
    const out = [];
    for (const m of items) {
      if (out.length >= limit) break;
      const block = m[1];
      const rawTitle = stripHtml(block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
      const rawDesc = stripHtml(block.match(/<description>([\s\S]*?)<\/description>/)?.[1] || '');
      const link = decodeXmlEntities((block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '').trim());
      const pubRaw = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || '').trim();
      if (!rawTitle || !link) continue;

      const koTitle = await translateEnToKo(rawTitle);
      if (!koTitle) continue; // 번역 실패 시 미번역 영문 기사는 제외
      const koDesc = rawDesc ? await translateEnToKo(trimSummary(rawDesc, 160)) : '';

      const sent = classifySentiment(`${rawTitle} ${koTitle} ${koDesc || ''}`);
      const affected = detectAffectedEtfs(`${koTitle} ${koDesc || ''}`);
      out.push({
        title: koTitle,
        source: sourceName,
        isEnglish: true,
        publishedAt: formatShortDate(pubRaw),
        sentiment: sent.sentiment,
        impactLevel: sent.impactLevel,
        summary: buildSmartSummary(koTitle, koDesc || '', sent.sentiment),
        digest: buildDigest(koTitle, koDesc || '', sent.sentiment, affected),
        url: link
      });
    }
    return out;
  } catch (err) {
    console.warn(`${sourceName} RSS 실패:`, err.message);
    return [];
  }
}

// 한국어 Google News RSS 수집 (로이터/WSJ/국내경제 포함)
async function fetchGoogleNews(query, limit = 4) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=ko&gl=KR&ceid=KR:ko`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12000) });
    if (!res.ok) return [];
    const xml = await res.text();
    const itemMatches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, limit + 2);
    const out = [];
    for (const m of itemMatches) {
      if (out.length >= limit) break;
      const block = m[1];
      const rawTitle = stripHtml(block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
      const rawDesc = stripHtml(block.match(/<description>([\s\S]*?)<\/description>/)?.[1] || '');
      const link = decodeXmlEntities((block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '').trim());
      const pubRaw = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || '').trim();
      if (!rawTitle || !link) continue;

      const dashIdx = rawTitle.lastIndexOf(' - ');
      let title = dashIdx > 0 ? rawTitle.slice(0, dashIdx).trim() : rawTitle;
      const source = dashIdx > 0 ? rawTitle.slice(dashIdx + 3).trim() : '경제 뉴스';

      if (!hasMostlyKorean(title)) {
        const ko = await translateEnToKo(title);
        if (!ko) continue;
        title = ko;
      }
      if (/방역|조류인플루엔자|농식품|수감자|탈주|살인|연예|드라마|축구|야구|날씨|단전|전력난|수능|청약|전세|MK시그널|특징주|코스피|코스닥|코스콤|\[율곡로\]|식약처|K푸드|현대연|현대경제연구원|내수\s*회복|내수\s*부진|내수\s*침체|민간소비|소비\s*한파|소상공인|폐업|국고채|한은|한국은행|금통위|가계부채|[\(\[]\d{6}[\)\]]/.test(title)) continue;

      const sent = classifySentiment(title);
      const affected = detectAffectedEtfs(`${title} ${rawDesc || ''}`);
      out.push({
        title,
        source,
        publishedAt: formatShortDate(pubRaw),
        sentiment: sent.sentiment,
        impactLevel: sent.impactLevel,
        summary: buildSmartSummary(title, rawDesc, sent.sentiment),
        digest: buildDigest(title, rawDesc, sent.sentiment, affected),
        url: link
      });
    }
    return out;
  } catch (err) {
    console.warn(`뉴스 RSS 실패 (${query}):`, err.message);
    return [];
  }
}

function dedupeNews(items, maxCount = 8) {
  const seen = new Set();
  const result = [];
  for (const item of items) {
    const key = item.title.replace(/[^가-힣a-zA-Z0-9]/g, '').slice(0, 18);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(item);
    if (result.length >= maxCount) break;
  }
  return result;
}

async function main() {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  let okCount = 0;

  // 1. 환율 및 DXY
  const fxChart = await fetchYahooChart('KRW=X', '1y');
  if (fxChart && fxChart.points.length > 20) {
    okCount++;
    const closes = fxChart.points.map((p) => p.close);
    const cur = closes[closes.length - 1];
    const prev = closes[closes.length - 2];
    const min = Math.min(...closes);
    const max = Math.max(...closes);
    const pct1Y = max > min ? Math.round(((cur - min) / (max - min)) * 100) : 50;
    const light = pct1Y <= 40 ? 'green' : pct1Y <= 70 ? 'yellow' : 'red';
    const rec =
      light === 'green'
        ? '1년 평균보다 낮아 분할 환전에 유리해요'
        : light === 'yellow'
          ? '1년 중간 구간 · 정기 분할 환전이 적합해요'
          : '1년 상단권 · 환율 부담이 커 소액 분할 권장';

    data.fx.usdKrw = cur;
    data.fx.changePct = round2(((cur - prev) / prev) * 100);
    data.fx.percentile1Y = pct1Y;
    data.fx.ma20 = calcMA(closes, 20);
    data.fx.ma60 = calcMA(closes, 60);
    data.fx.ma120 = calcMA(closes, 120);
    data.fx.high52w = round2(max);
    data.fx.low52w = round2(min);
    data.fx.light = light;
    data.fx.recommendation = rec;

    const step = Math.max(1, Math.floor(fxChart.points.length / 60));
    data.fx.history = fxChart.points
      .filter((_, i) => i % step === 0 || i === fxChart.points.length - 1)
      .map((p) => ({ date: p.date, value: p.close }));

    data.overview.fxSignal.light = light;
    data.overview.fxSignal.score = 100 - pct1Y;
    data.overview.fxSignal.label = light === 'green' ? '환전 유리' : light === 'yellow' ? '분할 환전' : '환율 부담';
    data.overview.fxSignal.summary = `1년 중 ${pct1Y <= 40 ? '싼 편' : pct1Y <= 70 ? '보통' : '비싼 편'} (하위 ${pct1Y}%)`;
  }

  const dxyChart = await fetchYahooChart('DX-Y.NYB', '1mo');
  if (dxyChart && dxyChart.points.length >= 2) {
    okCount++;
    const cur = dxyChart.points[dxyChart.points.length - 1].close;
    const prev = dxyChart.points[dxyChart.points.length - 2].close;
    data.fx.dxy = cur;
    data.fx.dxyChangePct = round2(((cur - prev) / prev) * 100);
  }

  // 2. CNN 공식 공포탐욕, VIX, WTI, 10년물 & FRED 7대 공식 지표
  const cnnFg = await fetchCnnFearGreed();
  if (cnnFg) {
    okCount++;
    const ms = data.overview.marketSentiment;
    ms.fearGreed = Math.round(cnnFg.score);
    ms.fearGreedExact = cnnFg.score;
    ms.fearGreedSource = 'CNN 공식';
    ms.fearGreedPrev = cnnFg.prevClose;
    ms.fearGreed1w = cnnFg.prev1w;
    ms.fearGreedTs = cnnFg.timestamp;
    ms.rating = cnnFg.rating;
    ms.light = cnnFg.score <= 25 ? 'red' : cnnFg.score <= 55 ? 'yellow' : cnnFg.score <= 75 ? 'green' : 'red';
    ms.label = cnnFg.score <= 25 ? '극단 공포' : cnnFg.score <= 45 ? '공포 구간' : cnnFg.score <= 55 ? '중립 구간' : cnnFg.score <= 75 ? '탐욕 구간' : '극단 탐욕';
  }

  const vixChart = await fetchYahooChart('^VIX', '1mo');
  if (vixChart && vixChart.points.length >= 2) {
    okCount++;
    const curVix = vixChart.points[vixChart.points.length - 1].close;
    const prevVix = vixChart.points[vixChart.points.length - 2].close;
    const vixDiff = round2(curVix - prevVix);
    data.overview.marketSentiment.vix = curVix;
    const vixInd = data.macro.indicators.find((x) => x.id === 'vix');
    if (vixInd) {
      vixInd.value = String(curVix);
      vixInd.numValue = curVix;
      vixInd.prev = String(prevVix);
      vixInd.delta = `${vixDiff >= 0 ? '+' : ''}${vixDiff.toFixed(2)}pt`;
      vixInd.light = curVix < 18 ? 'green' : curVix < 25 ? 'yellow' : 'red';
      vixInd.tag = curVix < 18 ? '변동성 안정' : curVix < 25 ? '경계 완화' : '변동성 확대';
    }
  }

  // WTI 국제유가 & 미국 10년물 국채금리 실시간 반영
  const oilChart = await fetchYahooChart('CL=F', '1mo');
  if (oilChart && oilChart.points.length >= 2) {
    okCount++;
    const curOil = oilChart.points[oilChart.points.length - 1].close;
    const prevOil = oilChart.points[oilChart.points.length - 2].close;
    const oilDiff = round2(curOil - prevOil);
    const oilInd = data.macro.indicators.find((x) => x.id === 'oil');
    if (oilInd) {
      oilInd.value = `$${curOil.toFixed(2)}`;
      oilInd.numValue = curOil;
      oilInd.prev = `$${prevOil.toFixed(2)}`;
      oilInd.delta = `${oilDiff >= 0 ? '+' : '-'}$${Math.abs(oilDiff).toFixed(2)}`;
      oilInd.light = curOil <= 75 ? 'green' : curOil <= 84 ? 'yellow' : 'red';
      oilInd.tag = curOil <= 75 ? '물가 안정' : curOil <= 84 ? '경계 구간' : '$85 돌파 · 물가 자극';
    }
  }

  const tnxChart = await fetchYahooChart('^TNX', '1mo');
  if (tnxChart && tnxChart.points.length >= 2) {
    okCount++;
    const cur10y = round2(tnxChart.points[tnxChart.points.length - 1].close);
    const prev10y = round2(tnxChart.points[tnxChart.points.length - 2].close);
    const tnxDiff = round2(cur10y - prev10y);
    const ind10y = data.macro.indicators.find((x) => x.id === 'us10y');
    if (ind10y) {
      ind10y.value = `${cur10y.toFixed(2)}%`;
      ind10y.numValue = cur10y;
      ind10y.prev = `${prev10y.toFixed(2)}%`;
      ind10y.delta = `${tnxDiff >= 0 ? '+' : ''}${tnxDiff.toFixed(2)}%p`;
      ind10y.light = cur10y <= 4.2 ? 'green' : cur10y < 5.0 ? 'yellow' : 'red';
      ind10y.tag = cur10y <= 4.2 ? '금리 안정' : cur10y < 5.0 ? '고금리 경계' : '5% 돌파 · 금리 압박';
    }
  }

  for (const [id, series, isCpi] of [
    ['fed', 'FEDFUNDS', false],
    ['unemp', 'UNRATE', false],
    ['spread', 'T10Y2Y', false],
    ['us2y', 'DGS2', false],
    ['hy', 'BAMLH0A0HYM2', false],
    ['gdp', 'A191RL1Q225SBEA', false],
    ['cpi', 'CPIAUCSL', true]
  ]) {
    const fr = await fetchFredLatest(series, isCpi);
    if (fr) {
      okCount++;
      const ind = data.macro.indicators.find((x) => x.id === id);
      if (ind) {
        const diff = round2(fr.value - fr.prev);
        if (id === 'fed') {
          const low = Math.floor(fr.value * 4) / 4;
          ind.value = `${low.toFixed(2)}~${(low + 0.25).toFixed(2)}%`;
          ind.numValue = round2(fr.value);
          ind.prev = `${round2(fr.prev).toFixed(2)}%`;
          ind.delta = Math.abs(diff) < 0.01 ? '직전과 동일 (동결)' : `${diff > 0 ? '+' : ''}${diff.toFixed(2)}%p`;
          ind.period = `FRED ${fr.date.slice(2, 7)}`;
        } else if (id === 'gdp' || id === 'cpi' || id === 'unemp') {
          ind.value = `${fr.value.toFixed(1)}%`;
          ind.numValue = fr.value;
          ind.prev = `${fr.prev.toFixed(1)}%`;
          ind.delta = `${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%p`;
          ind.period = `FRED ${fr.date.slice(2, 7)}`;
        } else {
          const signVal = id === 'spread' && fr.value >= 0 ? '+' : '';
          const signPrev = id === 'spread' && fr.prev >= 0 ? '+' : '';
          ind.value = `${signVal}${fr.value.toFixed(2)}%`;
          ind.numValue = fr.value;
          ind.prev = `${signPrev}${fr.prev.toFixed(2)}%`;
          ind.delta = `${diff >= 0 ? '+' : ''}${diff.toFixed(2)}%p`;
          ind.period = `FRED ${fr.date.slice(2, 10)}`;
        }
        if (Array.isArray(fr.history) && fr.history.length >= 2) ind.history = fr.history;
      }
    }
  }

  // 3. ETF 36종 + 미국 개별주식 36종 (총 72종) 고속 병렬 배치 수집 (4개씩 동시 처리)
  const allTargets = [...(data.etfs || []), ...(data.stocks || [])];
  const BATCH_SIZE = 4;
  for (let bIdx = 0; bIdx < allTargets.length; bIdx += BATCH_SIZE) {
    const batch = allTargets.slice(bIdx, bIdx + BATCH_SIZE);
    await Promise.all(
      batch.map(async (etf) => {
        const chart = await fetchYahooChart(etf.ticker, '1y');
        if (!chart || chart.points.length <= 20) return;
        okCount++;
        const closes = chart.points.map((p) => p.close);
        const cur = closes[closes.length - 1];
        const prev = closes[closes.length - 2];
        const high52 = Math.max(...closes);
        const low52 = Math.min(...closes);
        const mdd = round2(((cur - high52) / high52) * 100);
        const rsi14 = calcRsi14(closes);
        const ma200 = calcMA(closes, 200);
        const ma200Diff = ma200 > 0 ? round2(((cur - ma200) / ma200) * 100) : 0;

        const qText = ETF_QUERIES[etf.ticker] || STOCK_QUERIES[etf.ticker] || `${etf.ticker} 미국 주식`;
        const news = await fetchGoogleNews(qText, 4);
        if (news.length) etf.news = dedupeNews(news, 4);

        const pos = etf.news.filter((n) => n.sentiment === 'positive').length;
        const neg = etf.news.filter((n) => n.sentiment === 'negative').length;
        const newsScore = Math.min(95, Math.max(15, 50 + (pos - neg) * 12));
        const valScore = Math.min(95, Math.max(25, Math.round(55 + Math.abs(mdd) * 2.5)));
        const techScore = rsi14 < 35 ? 86 : rsi14 < 48 ? 74 : rsi14 < 62 ? 58 : rsi14 < 72 ? 42 : 28;
        const fxBonus = 100 - data.fx.percentile1Y;
        const score = Math.round(valScore * 0.35 + techScore * 0.3 + newsScore * 0.2 + fxBonus * 0.15);
        const light = score >= 68 ? 'green' : score >= 48 ? 'yellow' : 'red';

        etf.price = cur;
        etf.changePct = round2(((cur - prev) / prev) * 100);
        etf.high52w = round2(high52);
        etf.low52w = round2(low52);
        etf.mddFromHigh = mdd;
        etf.rsi14 = rsi14;
        etf.ma200 = ma200;
        etf.ma200DiffPct = ma200Diff;
        etf.return1M = Math.round(((cur - closes[Math.max(0, closes.length - 22)]) / closes[Math.max(0, closes.length - 22)]) * 1000) / 10;
        etf.return3M = Math.round(((cur - closes[Math.max(0, closes.length - 64)]) / closes[Math.max(0, closes.length - 64)]) * 1000) / 10;
        etf.return1Y = Math.round(((cur - closes[0]) / closes[0]) * 1000) / 10;
        etf.score = score;
        etf.light = light;
        etf.actionBadge = light === 'green' ? '분할매수 유리' : light === 'yellow' ? '중립 · 분할' : '변동성 주의';
        etf.breakdown = { valuation: valScore, technical: techScore, newsSentiment: newsScore, fxBonus };

        if (etf.ticker === 'SGOV') {
          etf.priceZones = {
            buyLow: round2(low52),
            buyHigh: round2(cur + 0.15),
            fairHigh: round2(high52 + 0.2),
            overPrice: round2(high52 + 0.2),
            status: '수시 매수 구간',
            light: 'green',
            note: '초단기국채 특성상 가격 변동이 거의 없어 언제든 파킹 가능'
          };
        } else {
          const buyLow = round2(Math.max(low52, ma200 * 0.94));
          let buyHigh = round2(Math.min(high52 * 0.92, ma200 * 1.01));
          if (buyHigh <= buyLow) buyHigh = round2(buyLow * 1.04);
          const fairHigh = round2(Math.max(buyHigh * 1.04, high52 * 0.97));
          const status = cur <= buyHigh ? '적극 분할 구간' : cur <= fairHigh ? '적정 적립 구간' : '추격 주의 구간';
          const zLight = cur <= buyHigh ? 'green' : cur <= fairHigh ? 'yellow' : 'red';
          const note =
            zLight === 'green'
              ? '200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간'
              : zLight === 'yellow'
                ? '고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음'
                : '52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장';
          etf.priceZones = { buyLow, buyHigh, fairHigh, overPrice: fairHigh, status, light: zLight, note };
        }

        const step = Math.max(1, Math.floor(chart.points.length / 60));
        etf.history = chart.points
          .filter((_, i) => i % step === 0 || i === chart.points.length - 1)
          .map((p) => ({ date: p.date, close: p.close, ma200 }));
      })
    );
    await new Promise((r) => setTimeout(r, 200));
  }

  // 4. 다매체 글로벌·국제정황 뉴스 (Bloomberg + CNBC + 로이터/WSJ + 국내 주요 경제지, 100% 한글 번역·요약)
  const [bbMarkets, cnbcNews, wireNews, krMacroNews] = await Promise.all([
    fetchEnglishRssTranslated('https://feeds.bloomberg.com/markets/news.rss', 'Bloomberg', 2),
    fetchEnglishRssTranslated('https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664', 'CNBC', 2),
    fetchGoogleNews('로이터 OR WSJ OR 파이낸셜타임스 미국 증시 연준 관세', 3),
    fetchGoogleNews('미국 증시 연준 금리 관세 달러 반도체 국채', 3)
  ]);

  const combinedGlobal = dedupeNews([...bbMarkets, ...cnbcNews, ...wireNews, ...krMacroNews], 8);
  if (combinedGlobal.length) {
    okCount++;
    data.macro.globalNews = combinedGlobal.map((n, idx) => {
      const affectedEtfs = detectAffectedEtfs(`${n.title} ${n.summary}`);
      return {
        id: `live-${idx + 1}`,
        ...n,
        digest: n.digest || buildDigest(n.title, n.summary, n.sentiment, affectedEtfs),
        affectedEtfs
      };
    });
    // 상단 30초 국제 정황 요약 자동 생성
    const top3 = data.macro.globalNews.slice(0, 3);
    data.macro.globalSummary = top3.map((n) => ({
      topic: /관세|무역|중국|전쟁/.test(n.title)
        ? '무역·지정학'
        : /연준|금리|물가|CPI|PCE/.test(n.title)
          ? '물가·금리'
          : /반도체|AI|나스닥|빅테크/.test(n.title)
            ? '기술·AI'
            : /국채|채권|환율|달러|금/.test(n.title)
              ? '채권·환율'
              : '글로벌 증시',
      light: n.sentiment === 'positive' ? 'green' : n.sentiment === 'negative' ? 'red' : 'yellow',
      text: trimSummary(n.title, 54)
    }));
  }

  // KST 시각 갱신
  const kst = new Date(Date.now() + 9 * 60 * 60 * 1000);
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const y = kst.getUTCFullYear();
  const m = String(kst.getUTCMonth() + 1).padStart(2, '0');
  const d = String(kst.getUTCDate()).padStart(2, '0');
  const hh = String(kst.getUTCHours()).padStart(2, '0');
  const mm = String(kst.getUTCMinutes()).padStart(2, '0');
  data.meta.updatedAt = `${y}-${m}-${d}T${hh}:${mm}:00+09:00`;
  if (combinedGlobal.length) data.meta.newsUpdatedAt = data.meta.updatedAt;
  data.meta.updatedLabel = `자료 ${m}.${d} ${hh}:${mm} · 15분 자동`;
  data.meta.dataProvidedAt = `${m}.${d} (${days[kst.getUTCDay()]}) ${hh}:${mm}`;
  data.meta.sourceMode = okCount > 0 ? 'live' : 'snapshot';

  const serialized = JSON.stringify(data, null, 2);
  fs.writeFileSync(jsonPath, serialized, 'utf8');
  fs.writeFileSync(jsPath, `window.MARKET_DATA = ${serialized};\n`, 'utf8');
  console.log(`업데이트 완료: 성공 항목 ${okCount}개 (${data.meta.updatedLabel})`);
}

main();
