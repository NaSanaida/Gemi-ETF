window.MARKET_DATA = {
    "meta":  {
                 "updatedAt":  "2026-12-03T11:20:00+09:00",
                 "updatedLabel":  "자료 12.03 11:20 · 공식 동기화",
                 "sourceMode":  "live",
                 "dataSources":  [
                                     "Yahoo Finance",
                                     "FRED",
                                     "Bloomberg",
                                     "Google News"
                                 ],
                 "newsUpdatedAt":  "2026-12-03T02:15:59.000Z"
             },
    "overview":  {
                     "headline":  "분할 매수 · 방어 우선",
                     "subHeadline":  "환율은 싼 편, 증시는 불안. 우량·배당·단기채부터 나눠 담으세요.",
                     "todayActions":  [
                                          {
                                              "tag":  "환전",
                                              "light":  "green",
                                              "text":  "1,343원 · 분할 환전 유리",
                                              "tickers":  [
                                                              "SGOV"
                                                          ]
                                          },
                                          {
                                              "tag":  "매수",
                                              "light":  "green",
                                              "text":  "우량·배당 중심 나눠 담기",
                                              "tickers":  [
                                                              "SPLG",
                                                              "SCHD",
                                                              "VT"
                                                          ]
                                          },
                                          {
                                              "tag":  "주의",
                                              "light":  "red",
                                              "text":  "3배 레버리지 추격 금지",
                                              "tickers":  [
                                                              "SOXL",
                                                              "TQQQ",
                                                              "NRGU"
                                                          ]
                                          }
                                      ],
                     "quickPicks":  [
                                        {
                                            "title":  "적립 매수 유리",
                                            "light":  "green",
                                            "note":  "저보수·방어력",
                                            "tickers":  [
                                                            "SPLG",
                                                            "VT",
                                                            "SCHD"
                                                        ]
                                        },
                                        {
                                            "title":  "국채·에너지 헤지",
                                            "light":  "green",
                                            "note":  "이자·유가 방어",
                                            "tickers":  [
                                                            "SGOV",
                                                            "IEF",
                                                            "XLE"
                                                        ]
                                        },
                                        {
                                            "title":  "3배 레버리지 주의",
                                            "light":  "red",
                                            "note":  "VIX 28 고변동",
                                            "tickers":  [
                                                            "SOXL",
                                                            "TQQQ",
                                                            "NRGU"
                                                        ]
                                        }
                                    ],
                     "recommendations":  {
                                             "topPicks":  [
                                                              {
                                                                  "ticker":  "SCHD",
                                                                  "role":  "하락장 방어 · 배당 1위",
                                                                  "reason":  "기술주 조정 속 가치주 순환매 수혜 · PER 15배 저평가"
                                                              },
                                                              {
                                                                  "ticker":  "SGOV",
                                                                  "role":  "달러 현금 파킹 1위",
                                                                  "reason":  "원금 변동 거의 없이 연 4.0%대 월이자 · 급락 시 저가 매수 탄약"
                                                              },
                                                              {
                                                                  "ticker":  "SPLG",
                                                                  "role":  "소액 적립 대표지수 1위",
                                                                  "reason":  "연 0.02% 최저 보수 · 미국 GDP 4.3% 성장 + 고점 대비 -5% 조정"
                                                              }
                                                          ],
                                             "portfolios":  [
                                                                {
                                                                    "id":  "safe",
                                                                    "name":  "안정 · 적립형",
                                                                    "tag":  "초보·방어 추천",
                                                                    "light":  "green",
                                                                    "summary":  "하락장 흔들림을 최소화하며 배당·이자로 꾸준히 모으는 조합",
                                                                    "expectedYield":  "연 2.8%",
                                                                    "riskText":  "낮음 (2/5)",
                                                                    "allocations":  [
                                                                                        {
                                                                                            "ticker":  "SPLG",
                                                                                            "pct":  35,
                                                                                            "role":  "미국 대표지수"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "SCHD",
                                                                                            "pct":  30,
                                                                                            "role":  "우량 배당성장"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "SGOV",
                                                                                            "pct":  20,
                                                                                            "role":  "달러 이자 파킹"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "IEF",
                                                                                            "pct":  15,
                                                                                            "role":  "중기국채 방어"
                                                                                        }
                                                                                    ]
                                                                },
                                                                {
                                                                    "id":  "balanced",
                                                                    "name":  "균형 · 글로벌 배당성장형",
                                                                    "tag":  "직장인 표준",
                                                                    "light":  "green",
                                                                    "summary":  "미국·전세계 성장 + 배당 + 채권·에너지로 모든 변수(전쟁·금리)에 대응",
                                                                    "expectedYield":  "연 2.4%",
                                                                    "riskText":  "보통 (3/5)",
                                                                    "allocations":  [
                                                                                        {
                                                                                            "ticker":  "VT",
                                                                                            "pct":  30,
                                                                                            "role":  "전세계 초분산"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "QQQM",
                                                                                            "pct":  25,
                                                                                            "role":  "나스닥 성장"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "SCHD",
                                                                                            "pct":  20,
                                                                                            "role":  "배당 방어"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "TLT",
                                                                                            "pct":  15,
                                                                                            "role":  "장기국채 헤지"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "XLE",
                                                                                            "pct":  10,
                                                                                            "role":  "유가·전쟁 헤지"
                                                                                        }
                                                                                    ]
                                                                },
                                                                {
                                                                    "id":  "aggressive",
                                                                    "name":  "공격 · 조정장 역발상형",
                                                                    "tag":  "변동성 감내",
                                                                    "light":  "yellow",
                                                                    "summary":  "기술·반도체 중심이되, 현금(SGOV) 15%를 쥐고 레버리지는 10% 이내로 제한",
                                                                    "expectedYield":  "연 1.2%",
                                                                    "riskText":  "높음 (4/5)",
                                                                    "allocations":  [
                                                                                        {
                                                                                            "ticker":  "QQQM",
                                                                                            "pct":  40,
                                                                                            "role":  "나스닥 핵심"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "SOXX",
                                                                                            "pct":  20,
                                                                                            "role":  "미국 반도체"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "VOO",
                                                                                            "pct":  15,
                                                                                            "role":  "S\u0026P500 중심"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "SGOV",
                                                                                            "pct":  15,
                                                                                            "role":  "급락 매수 현금"
                                                                                        },
                                                                                        {
                                                                                            "ticker":  "SOXL",
                                                                                            "pct":  10,
                                                                                            "role":  "소액 3배 반등용"
                                                                                        }
                                                                                    ]
                                                                }
                                                            ]
                                         },
                     "fxSignal":  {
                                      "light":  "green",
                                      "label":  "환전 유리",
                                      "score":  66,
                                      "summary":  "1년 중 싼 편 (하위 34%)"
                                  },
                     "marketSentiment":  {
                                             "light":  "yellow",
                                             "label":  "공포 구간",
                                             "fearGreed":  32,
                                             "fearGreedLabel":  "극단적 공포",
                                             "vix":  18.38,
                                             "summary":  "변동성 큼 · 분할 매수 권장",
                                             "fearGreedExact":  32.4,
                                             "fearGreedSource":  "CNN 공식",
                                             "fearGreedPrev":  35,
                                             "fearGreed1w":  20.9,
                                             "fearGreedTs":  "2026-12-02T23:59:53+00:00",
                                             "rating":  "fear"
                                         },
                     "macroSignal":  {
                                         "light":  "red",
                                         "label":  "금리·관세 경계",
                                         "summary":  "성장 4.3% 견조, 물가 3.7% 부담"
                                     },
                     "dailyBriefing":  [
                                           "환율: 1,343원 (1년 평균 아래) → 달러 나눠 바꾸기 좋은 가격대",
                                           "전략: 현금은 SGOV로 연 4%대 이자 받으며, SPLG·SCHD 분할 진입",
                                           "주의: 12월 FOMC·관세 이슈로 반도체(SOXX)·레버리지(TQQQ) 급등락 경계"
                                       ]
                 },
    "fx":  {
               "usdKrw":  1318.93,
               "changePct":  -0.56,
               "dxy":  104.91,
               "dxyChangePct":  0.18,
               "krUsRateGap":  -0.75,
               "percentile1Y":  1,
               "percentile5Y":  58,
               "ma20":  1337.91,
               "ma60":  1343.08,
               "ma120":  1361.4,
               "high52w":  1554.48,
               "low52w":  1318.93,
               "light":  "green",
               "recommendation":  "1년 평균보다 낮아 분할 환전에 유리해요",
               "plan":  [
                            {
                                "zone":  "1,320원 이하",
                                "ratio":  "50%",
                                "status":  "대기",
                                "desc":  "연중 저점권 · 적극 환전"
                            },
                            {
                                "zone":  "1,320 ~ 1,355원",
                                "ratio":  "30%",
                                "status":  "현재 구간",
                                "desc":  "이평선 아래 · 정기 분할 환전"
                            },
                            {
                                "zone":  "1,355원 이상",
                                "ratio":  "20%",
                                "status":  "보수적",
                                "desc":  "부담 구간 · 소액만 환전"
                            }
                        ],
               "history":  [
                               {
                                   "date":  "2025-12-03",
                                   "value":  1467.36
                               },
                               {
                                   "date":  "2025-12-17",
                                   "value":  1471.74
                               },
                               {
                                   "date":  "2026-01-02",
                                   "value":  1443.64
                               },
                               {
                                   "date":  "2026-01-16",
                                   "value":  1468.84
                               },
                               {
                                   "date":  "2026-01-30",
                                   "value":  1428.76
                               },
                               {
                                   "date":  "2026-02-13",
                                   "value":  1440.9
                               },
                               {
                                   "date":  "2026-02-27",
                                   "value":  1432.32
                               },
                               {
                                   "date":  "2026-03-13",
                                   "value":  1470.58
                               },
                               {
                                   "date":  "2026-03-27",
                                   "value":  1508.36
                               },
                               {
                                   "date":  "2026-04-09",
                                   "value":  1473.28
                               },
                               {
                                   "date":  "2026-04-23",
                                   "value":  1479.95
                               },
                               {
                                   "date":  "2026-05-07",
                                   "value":  1454.79
                               },
                               {
                                   "date":  "2026-05-21",
                                   "value":  1504.4
                               },
                               {
                                   "date":  "2026-06-04",
                                   "value":  1533.07
                               },
                               {
                                   "date":  "2026-06-18",
                                   "value":  1537.56
                               },
                               {
                                   "date":  "2026-07-02",
                                   "value":  1542.13
                               },
                               {
                                   "date":  "2026-07-16",
                                   "value":  1478.85
                               },
                               {
                                   "date":  "2026-07-30",
                                   "value":  1420.6
                               },
                               {
                                   "date":  "2026-08-13",
                                   "value":  1416.85
                               },
                               {
                                   "date":  "2026-08-27",
                                   "value":  1380.45
                               },
                               {
                                   "date":  "2026-09-10",
                                   "value":  1348.17
                               },
                               {
                                   "date":  "2026-09-24",
                                   "value":  1367.36
                               },
                               {
                                   "date":  "2026-10-08",
                                   "value":  1342.99
                               },
                               {
                                   "date":  "2026-10-22",
                                   "value":  1325.99
                               },
                               {
                                   "date":  "2026-11-06",
                                   "value":  1356.34
                               },
                               {
                                   "date":  "2026-11-20",
                                   "value":  1334.79
                               },
                               {
                                   "date":  "2026-12-03",
                                   "value":  1319.98
                               }
                           ]
           },
    "macro":  {
                  "indicators":  [
                                     {
                                         "id":  "gdp",
                                         "name":  "미국 GDP 성장률",
                                         "value":  "4.3%",
                                         "numValue":  4.3,
                                         "unit":  "%",
                                         "prev":  "2.2%",
                                         "delta":  "+2.1%p",
                                         "period":  "FRED 26-07",
                                         "light":  "green",
                                         "tag":  "경기 탄탄",
                                         "impact":  "소비·기업투자 호조로 실적 하단 지지",
                                         "verdictHeadline":  "미국 경기가 예상보다 훨씬 탄탄해 침체 걱정이 크게 줄었어요.",
                                         "targetLine":  2,
                                         "targetLabel":  "장기 잠재성장률 2.0%",
                                         "nextRelease":  "12.23 (수) 22:30 · 3분기 GDP 확정치",
                                         "history":  [
                                                         {
                                                             "date":  "61-10-01",
                                                             "value":  8.1
                                                         },
                                                         {
                                                             "date":  "67-01-01",
                                                             "value":  3.6
                                                         },
                                                         {
                                                             "date":  "72-04-01",
                                                             "value":  9.4
                                                         },
                                                         {
                                                             "date":  "77-07-01",
                                                             "value":  7.4
                                                         },
                                                         {
                                                             "date":  "82-10-01",
                                                             "value":  0.2
                                                         },
                                                         {
                                                             "date":  "88-01-01",
                                                             "value":  2.1
                                                         },
                                                         {
                                                             "date":  "93-04-01",
                                                             "value":  2.3
                                                         },
                                                         {
                                                             "date":  "98-07-01",
                                                             "value":  5.1
                                                         },
                                                         {
                                                             "date":  "03-10-01",
                                                             "value":  4.7
                                                         },
                                                         {
                                                             "date":  "09-01-01",
                                                             "value":  -4.5
                                                         },
                                                         {
                                                             "date":  "14-04-01",
                                                             "value":  5.3
                                                         },
                                                         {
                                                             "date":  "19-07-01",
                                                             "value":  4.8
                                                         },
                                                         {
                                                             "date":  "24-10-01",
                                                             "value":  2.4
                                                         },
                                                         {
                                                             "date":  "26-07-01",
                                                             "value":  4.3
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "3.0% 이상",
                                                           "status":  "강한 확장",
                                                           "light":  "green",
                                                           "meaning":  "기업 실적 호조 (단, 금리 인상 경계 동반)",
                                                           "current":  true
                                                       },
                                                       {
                                                           "range":  "1.5% ~ 3.0%",
                                                           "status":  "골디락스",
                                                           "light":  "green",
                                                           "meaning":  "물가 자극 없는 이상적 성장 구간",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "1.5% 미만",
                                                           "status":  "침체 우려",
                                                           "light":  "red",
                                                           "meaning":  "주식 조정 · 장기국채(TLT) 강세",
                                                           "current":  false
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "VOO",
                                                                               "SPLG",
                                                                               "VTI",
                                                                               "SCHD"
                                                                           ],
                                                               "reason":  "미국 내수·대형주 기업 이익 확대"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "TLT"
                                                                       ],
                                                           "reason":  "경기 과열 시 금리 인하 지연 부담"
                                                       },
                                         "actionChecklist":  [
                                                                 "경기 침체 공포로 주식을 전량 매도할 필요 없음",
                                                                 "미국 전체 성장 수혜인 SPLG·VOO·VTI 중심 유지",
                                                                 "다만 과열로 물가가 뛰는지 CPI와 함께 확인"
                                                             ]
                                     },
                                     {
                                         "id":  "cpi",
                                         "name":  "미국 소비자물가(CPI)",
                                         "value":  "3.7%",
                                         "numValue":  3.7,
                                         "unit":  "%",
                                         "prev":  "3.4%",
                                         "delta":  "+0.3%p",
                                         "period":  "FRED 26-09",
                                         "light":  "red",
                                         "tag":  "목표(2%) 상회",
                                         "impact":  "물가 고착화로 기술주 밸류에이션 부담",
                                         "verdictHeadline":  "물가가 연준 목표(2%)의 거의 2배로 재상승해 증시 발목을 잡고 있어요.",
                                         "targetLine":  2,
                                         "targetLabel":  "연준 목표 2.0%",
                                         "nextRelease":  "12.10 (목) 22:30 · 미국 11월 CPI (BLS 공식)",
                                         "history":  [
                                                         {
                                                             "date":  "25-09",
                                                             "value":  3
                                                         },
                                                         {
                                                             "date":  "25-11",
                                                             "value":  2.7
                                                         },
                                                         {
                                                             "date":  "25-12",
                                                             "value":  2.7
                                                         },
                                                         {
                                                             "date":  "26-01",
                                                             "value":  2.4
                                                         },
                                                         {
                                                             "date":  "26-02",
                                                             "value":  2.4
                                                         },
                                                         {
                                                             "date":  "26-03",
                                                             "value":  3.3
                                                         },
                                                         {
                                                             "date":  "26-04",
                                                             "value":  3.8
                                                         },
                                                         {
                                                             "date":  "26-05",
                                                             "value":  4.2
                                                         },
                                                         {
                                                             "date":  "26-06",
                                                             "value":  3.5
                                                         },
                                                         {
                                                             "date":  "26-07",
                                                             "value":  3.3
                                                         },
                                                         {
                                                             "date":  "26-08",
                                                             "value":  3.4
                                                         },
                                                         {
                                                             "date":  "26-09",
                                                             "value":  3.7
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "2.5% 이하",
                                                           "status":  "물가 안정",
                                                           "light":  "green",
                                                           "meaning":  "금리 인하 기대 → 기술주·장기채 강세",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "2.5% ~ 3.2%",
                                                           "status":  "경계 구간",
                                                           "light":  "yellow",
                                                           "meaning":  "금리 동결 장기화 · 종목 장세",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "3.2% 초과",
                                                           "status":  "고물가 부담",
                                                           "light":  "red",
                                                           "meaning":  "금리 인상 우려 → 고밸류 성장주 조정",
                                                           "current":  true
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "SGOV",
                                                                               "SCHD",
                                                                               "GLD"
                                                                           ],
                                                               "reason":  "고금리 이자 수취 및 실물·가치 방어"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "QQQ",
                                                                           "QQQM",
                                                                           "TQQQ",
                                                                           "TLT"
                                                                       ],
                                                           "reason":  "할인율 상승으로 성장주·장기채 압박"
                                                       },
                                         "actionChecklist":  [
                                                                 "12월 10일 11월 CPI가 직전(3.7%) 아래로 둔화되는지 최우선 확인",
                                                                 "물가 진정 전까지 나스닥·레버리지 추격 매수 자제",
                                                                 "현금 대기 자금은 SGOV에 넣어 고금리 이자 활용"
                                                             ]
                                     },
                                     {
                                         "id":  "fed",
                                         "name":  "연준 기준금리",
                                         "value":  "3.75~4.00%",
                                         "numValue":  3.88,
                                         "unit":  "%",
                                         "prev":  "3.88%",
                                         "delta":  "직전과 동일 (동결)",
                                         "period":  "FRED 26-11",
                                         "light":  "red",
                                         "tag":  "3.75~4.00% 유지",
                                         "impact":  "추가 인상 우려로 성장주 단기 압박",
                                         "verdictHeadline":  "미국 기준금리 3.75~4.00% 유지 중 — 12월 10일 FOMC 결정·점도표 주목",
                                         "targetLine":  3,
                                         "targetLabel":  "중립금리 추정 3.0%",
                                         "nextRelease":  "12.10 (목) 04:00 KST (미국 12.09 수) · 12월 FOMC 금리 결정",
                                         "history":  [
                                                         {
                                                             "date":  "05-04-01",
                                                             "value":  2.79
                                                         },
                                                         {
                                                             "date":  "07-01-01",
                                                             "value":  5.25
                                                         },
                                                         {
                                                             "date":  "08-10-01",
                                                             "value":  0.97
                                                         },
                                                         {
                                                             "date":  "10-07-01",
                                                             "value":  0.18
                                                         },
                                                         {
                                                             "date":  "12-04-01",
                                                             "value":  0.14
                                                         },
                                                         {
                                                             "date":  "14-01-01",
                                                             "value":  0.07
                                                         },
                                                         {
                                                             "date":  "15-10-01",
                                                             "value":  0.12
                                                         },
                                                         {
                                                             "date":  "17-07-01",
                                                             "value":  1.15
                                                         },
                                                         {
                                                             "date":  "19-04-01",
                                                             "value":  2.42
                                                         },
                                                         {
                                                             "date":  "21-01-01",
                                                             "value":  0.09
                                                         },
                                                         {
                                                             "date":  "22-10-01",
                                                             "value":  3.08
                                                         },
                                                         {
                                                             "date":  "24-07-01",
                                                             "value":  5.33
                                                         },
                                                         {
                                                             "date":  "26-04-01",
                                                             "value":  3.64
                                                         },
                                                         {
                                                             "date":  "26-11-01",
                                                             "value":  3.88
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "인하 사이클",
                                                           "status":  "유동성 확대",
                                                           "light":  "green",
                                                           "meaning":  "주식·채권 동반 상승 우호적 환경",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "동결 유지",
                                                           "status":  "관망 국면",
                                                           "light":  "yellow",
                                                           "meaning":  "실적 좋은 우량주 중심 완만한 상승",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "인상 재개 우려",
                                                           "status":  "긴축 경계",
                                                           "light":  "red",
                                                           "meaning":  "단기 변동성 확대 · 방어/현금 비중 중요",
                                                           "current":  true
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "SGOV",
                                                                               "JEPI",
                                                                               "SCHD"
                                                                           ],
                                                               "reason":  "초단기채 이자 상승 · 저변동 방어"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "TQQQ",
                                                                           "SOXX",
                                                                           "QQQM",
                                                                           "XLK"
                                                                       ],
                                                           "reason":  "자금 조달 비용 상승 · 밸류 부담"
                                                       },
                                         "actionChecklist":  [
                                                                 "12월 10일(목) 04:00 KST FOMC 금리 결정·점도표 확인",
                                                                 "금리 확정 전에는 전체 예산의 30~50%만 분할 집행",
                                                                 "발표 직후 변동성 확대 시 우량 지수(SPLG·VOO) 분할 매수"
                                                             ]
                                     },
                                     {
                                         "id":  "unemp",
                                         "name":  "미국 실업률",
                                         "value":  "4.1%",
                                         "numValue":  4.1,
                                         "unit":  "%",
                                         "prev":  "4.2%",
                                         "delta":  "-0.1%p",
                                         "period":  "FRED 26-10",
                                         "light":  "green",
                                         "tag":  "고용 안정",
                                         "impact":  "탄탄한 고용으로 침체 가능성 낮음",
                                         "verdictHeadline":  "일하는 사람이 많아 소비가 꺾이지 않는 안정적인 고용 상태예요.",
                                         "targetLine":  4.5,
                                         "targetLabel":  "침체 경계선 4.5%",
                                         "nextRelease":  "12.04 (금) 22:30 · 미국 11월 고용보고서 (BLS 공식)",
                                         "history":  [
                                                         {
                                                             "date":  "05-02-01",
                                                             "value":  5.4
                                                         },
                                                         {
                                                             "date":  "06-11-01",
                                                             "value":  4.5
                                                         },
                                                         {
                                                             "date":  "08-08-01",
                                                             "value":  6.1
                                                         },
                                                         {
                                                             "date":  "10-05-01",
                                                             "value":  9.6
                                                         },
                                                         {
                                                             "date":  "12-02-01",
                                                             "value":  8.3
                                                         },
                                                         {
                                                             "date":  "13-11-01",
                                                             "value":  6.9
                                                         },
                                                         {
                                                             "date":  "15-08-01",
                                                             "value":  5.1
                                                         },
                                                         {
                                                             "date":  "17-05-01",
                                                             "value":  4.4
                                                         },
                                                         {
                                                             "date":  "19-02-01",
                                                             "value":  3.8
                                                         },
                                                         {
                                                             "date":  "20-11-01",
                                                             "value":  6.7
                                                         },
                                                         {
                                                             "date":  "22-08-01",
                                                             "value":  3.6
                                                         },
                                                         {
                                                             "date":  "24-05-01",
                                                             "value":  3.9
                                                         },
                                                         {
                                                             "date":  "26-03-01",
                                                             "value":  4.3
                                                         },
                                                         {
                                                             "date":  "26-10-01",
                                                             "value":  4.1
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "4.3% 이하",
                                                           "status":  "고용 탄탄",
                                                           "light":  "green",
                                                           "meaning":  "미국 소비 견조 · 경기 침체 확률 낮음",
                                                           "current":  true
                                                       },
                                                       {
                                                           "range":  "4.4% ~ 4.8%",
                                                           "status":  "둔화 신호",
                                                           "light":  "yellow",
                                                           "meaning":  "금리 인하 명분 커지나 경기 둔화 경계",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "4.9% 이상",
                                                           "status":  "침체 경보",
                                                           "light":  "red",
                                                           "meaning":  "주식 약세 · 안전자산(TLT·GLD) 강세",
                                                           "current":  false
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "VOO",
                                                                               "SPLG",
                                                                               "VTI"
                                                                           ],
                                                               "reason":  "꾸준한 미국 가계 소비·고용 유지"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "TLT"
                                                                       ],
                                                           "reason":  "고용 강세 지속 시 빠른 금리 인하 지연"
                                                       },
                                         "actionChecklist":  [
                                                                 "실업률 4.5% 미만 유지 시 미국 주식 장기 보유 유지",
                                                                 "12월 4일 발표에서 4.2~4.3%로 소폭 둔화되면 증시엔 호재",
                                                                 "급격한 실업률 상승(4.6%↑) 시 채권 비중 확대 검토"
                                                             ]
                                     },
                                     {
                                         "id":  "spread",
                                         "name":  "장단기 금리차",
                                         "value":  "+0.21%",
                                         "numValue":  0.21,
                                         "unit":  "%",
                                         "prev":  "+0.22%",
                                         "delta":  "-0.01%p",
                                         "period":  "FRED 26-12-02",
                                         "light":  "green",
                                         "tag":  "정상 구간",
                                         "impact":  "역전 해소 상태, 금융·가치주에 우호적",
                                         "verdictHeadline":  "10년물 금리가 2년물보다 높은 정상 구조로, 금융·배당주에 우호적이에요.",
                                         "targetLine":  0,
                                         "targetLabel":  "역전 기준선 0.0%",
                                         "nextRelease":  "매일 미국 채권시장 마감 시 자동 반영",
                                         "history":  [
                                                         {
                                                             "date":  "25-11-18",
                                                             "value":  0.54
                                                         },
                                                         {
                                                             "date":  "25-12-18",
                                                             "value":  0.66
                                                         },
                                                         {
                                                             "date":  "26-01-21",
                                                             "value":  0.66
                                                         },
                                                         {
                                                             "date":  "26-02-20",
                                                             "value":  0.6
                                                         },
                                                         {
                                                             "date":  "26-03-23",
                                                             "value":  0.51
                                                         },
                                                         {
                                                             "date":  "26-04-21",
                                                             "value":  0.52
                                                         },
                                                         {
                                                             "date":  "26-05-20",
                                                             "value":  0.53
                                                         },
                                                         {
                                                             "date":  "26-06-22",
                                                             "value":  0.27
                                                         },
                                                         {
                                                             "date":  "26-07-22",
                                                             "value":  0.36
                                                         },
                                                         {
                                                             "date":  "26-08-20",
                                                             "value":  0.5
                                                         },
                                                         {
                                                             "date":  "26-09-21",
                                                             "value":  0.2
                                                         },
                                                         {
                                                             "date":  "26-10-21",
                                                             "value":  0.32
                                                         },
                                                         {
                                                             "date":  "26-11-20",
                                                             "value":  0.29
                                                         },
                                                         {
                                                             "date":  "26-12-02",
                                                             "value":  0.21
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "+0.1% ~ +1.0%",
                                                           "status":  "정상 우상향",
                                                           "light":  "green",
                                                           "meaning":  "건강한 채권 구조 · 금융/배당 가치주 유리",
                                                           "current":  true
                                                       },
                                                       {
                                                           "range":  "-0.1% ~ +0.1%",
                                                           "status":  "경계 중립",
                                                           "light":  "yellow",
                                                           "meaning":  "경기 방향성 탐색 구간",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "-0.1% 미만",
                                                           "status":  "금리 역전",
                                                           "light":  "red",
                                                           "meaning":  "중기 경기 침체 선행 경고 신호",
                                                           "current":  false
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "SCHD",
                                                                               "VOO",
                                                                               "JEPI"
                                                                           ],
                                                               "reason":  "은행·가치주 수익성 개선 구간"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "TLT"
                                                                       ],
                                                           "reason":  "장기물 금리(4.8~4.9%)가 높게 유지"
                                                       },
                                         "actionChecklist":  [
                                                                 "금리차 정상화 구간에서는 배당·가치 ETF(SCHD) 비중 유리",
                                                                 "10년물 금리 5% 근접 시 장기국채(TLT) 분할 매수 기회",
                                                                 "단기 금리 급등 여부와 함께 2년물 추이 주시"
                                                             ]
                                     },
                                     {
                                         "id":  "vix",
                                         "name":  "VIX 공포지수",
                                         "value":  "18.38",
                                         "numValue":  18.38,
                                         "unit":  "pt",
                                         "prev":  "19.26",
                                         "delta":  "-0.88pt",
                                         "period":  "Yahoo 1Y",
                                         "light":  "yellow",
                                         "tag":  "경계 완화",
                                         "impact":  "18~24 구간 · 급락 공포 진정, 우량주 분할 매수",
                                         "verdictHeadline":  "VIX 18.38 — 18~24 구간 · 급락 공포 진정, 우량주 분할 매수",
                                         "targetLine":  20,
                                         "targetLabel":  "경계 기준선 20",
                                         "nextRelease":  "매일 미국 증시 마감 시 자동 반영",
                                         "history":  [
                                                         {
                                                             "date":  "25-12-02",
                                                             "value":  16.59
                                                         },
                                                         {
                                                             "date":  "25-12-15",
                                                             "value":  16.5
                                                         },
                                                         {
                                                             "date":  "25-12-29",
                                                             "value":  14.2
                                                         },
                                                         {
                                                             "date":  "26-01-12",
                                                             "value":  15.12
                                                         },
                                                         {
                                                             "date":  "26-01-26",
                                                             "value":  16.15
                                                         },
                                                         {
                                                             "date":  "26-02-06",
                                                             "value":  20.37
                                                         },
                                                         {
                                                             "date":  "26-02-20",
                                                             "value":  19.09
                                                         },
                                                         {
                                                             "date":  "26-03-05",
                                                             "value":  23.75
                                                         },
                                                         {
                                                             "date":  "26-03-18",
                                                             "value":  25.09
                                                         },
                                                         {
                                                             "date":  "26-03-31",
                                                             "value":  25.25
                                                         },
                                                         {
                                                             "date":  "26-04-14",
                                                             "value":  18.36
                                                         },
                                                         {
                                                             "date":  "26-04-27",
                                                             "value":  18.02
                                                         },
                                                         {
                                                             "date":  "26-05-08",
                                                             "value":  17.19
                                                         },
                                                         {
                                                             "date":  "26-05-21",
                                                             "value":  16.76
                                                         },
                                                         {
                                                             "date":  "26-06-03",
                                                             "value":  16.06
                                                         },
                                                         {
                                                             "date":  "26-06-16",
                                                             "value":  16.41
                                                         },
                                                         {
                                                             "date":  "26-06-30",
                                                             "value":  16.45
                                                         },
                                                         {
                                                             "date":  "26-07-14",
                                                             "value":  16.5
                                                         },
                                                         {
                                                             "date":  "26-07-27",
                                                             "value":  18.67
                                                         },
                                                         {
                                                             "date":  "26-08-07",
                                                             "value":  14.9
                                                         },
                                                         {
                                                             "date":  "26-08-20",
                                                             "value":  16.01
                                                         },
                                                         {
                                                             "date":  "26-09-02",
                                                             "value":  15.2
                                                         },
                                                         {
                                                             "date":  "26-09-15",
                                                             "value":  17.2
                                                         },
                                                         {
                                                             "date":  "26-09-28",
                                                             "value":  16.07
                                                         },
                                                         {
                                                             "date":  "26-10-09",
                                                             "value":  14.84
                                                         },
                                                         {
                                                             "date":  "26-10-22",
                                                             "value":  19.03
                                                         },
                                                         {
                                                             "date":  "26-11-04",
                                                             "value":  16.61
                                                         },
                                                         {
                                                             "date":  "26-11-17",
                                                             "value":  25.46
                                                         },
                                                         {
                                                             "date":  "26-11-30",
                                                             "value":  21.96
                                                         },
                                                         {
                                                             "date":  "26-12-02",
                                                             "value":  18.38
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "15 미만",
                                                           "status":  "안정 · 낙관",
                                                           "light":  "green",
                                                           "meaning":  "완만한 상승장 (단, 과열 방심 주의)",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "15 ~ 25",
                                                           "status":  "보통 · 경계",
                                                           "light":  "yellow",
                                                           "meaning":  "일반적인 등락 · 정기 적립식 적합",
                                                           "current":  true
                                                       },
                                                       {
                                                           "range":  "25 초과",
                                                           "status":  "공포 · 고변동",
                                                           "light":  "red",
                                                           "meaning":  "단기 급락 위험 / 장기 분할매수 기회 공존",
                                                           "current":  false
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "JEPI",
                                                                               "JEPQ",
                                                                               "SGOV",
                                                                               "TLT"
                                                                           ],
                                                               "reason":  "커버드콜 옵션 수익 증가 · 안전자산 선호"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "TQQQ",
                                                                           "SOXX",
                                                                           "SMH"
                                                                       ],
                                                           "reason":  "고변동 구간에서 레버리지 음의 복리 타격"
                                                       },
                                         "actionChecklist":  [
                                                                 "VIX 25 이상에서는 3배 레버리지(TQQQ·SOXL) 신규 진입 자제",
                                                                 "공포 구간은 오히려 우량 지수(SPLG·VOO·VT) 분할 매수 기회",
                                                                 "VIX가 20 아래로 안정되면 기술주(QQQM) 비중 확대 검토"
                                                             ]
                                     },
                                     {
                                         "id":  "oil",
                                         "name":  "WTI 국제유가",
                                         "value":  "$87.16",
                                         "numValue":  87.16,
                                         "unit":  "달러",
                                         "prev":  "$86.41",
                                         "delta":  "+$0.75",
                                         "period":  "Yahoo 1Y",
                                         "light":  "red",
                                         "tag":  "$85 돌파 · 물가 자극",
                                         "impact":  "$85 돌파 · 인플레 재자극, 에너지(XLE) 유리·기술주 부담",
                                         "verdictHeadline":  "WTI $87.16 — $85 돌파 · 인플레 재자극, 에너지(XLE) 유리·기술주 부담",
                                         "targetLine":  75,
                                         "targetLabel":  "물가 안정선 $75",
                                         "nextRelease":  "매주 수요일 23:30 · 미 에너지정보청(EIA) 원유재고",
                                         "history":  [
                                                         {
                                                             "date":  "25-12-02",
                                                             "value":  58.64
                                                         },
                                                         {
                                                             "date":  "25-12-15",
                                                             "value":  56.82
                                                         },
                                                         {
                                                             "date":  "25-12-29",
                                                             "value":  58.08
                                                         },
                                                         {
                                                             "date":  "26-01-12",
                                                             "value":  59.5
                                                         },
                                                         {
                                                             "date":  "26-01-26",
                                                             "value":  60.63
                                                         },
                                                         {
                                                             "date":  "26-02-06",
                                                             "value":  63.55
                                                         },
                                                         {
                                                             "date":  "26-02-20",
                                                             "value":  66.39
                                                         },
                                                         {
                                                             "date":  "26-03-05",
                                                             "value":  81.01
                                                         },
                                                         {
                                                             "date":  "26-03-18",
                                                             "value":  96.32
                                                         },
                                                         {
                                                             "date":  "26-03-31",
                                                             "value":  101.38
                                                         },
                                                         {
                                                             "date":  "26-04-14",
                                                             "value":  91.28
                                                         },
                                                         {
                                                             "date":  "26-04-27",
                                                             "value":  96.37
                                                         },
                                                         {
                                                             "date":  "26-05-08",
                                                             "value":  95.42
                                                         },
                                                         {
                                                             "date":  "26-05-21",
                                                             "value":  96.35
                                                         },
                                                         {
                                                             "date":  "26-06-04",
                                                             "value":  93.04
                                                         },
                                                         {
                                                             "date":  "26-06-17",
                                                             "value":  76.79
                                                         },
                                                         {
                                                             "date":  "26-07-01",
                                                             "value":  68.58
                                                         },
                                                         {
                                                             "date":  "26-07-15",
                                                             "value":  79.6
                                                         },
                                                         {
                                                             "date":  "26-07-28",
                                                             "value":  79.26
                                                         },
                                                         {
                                                             "date":  "26-08-10",
                                                             "value":  82.13
                                                         },
                                                         {
                                                             "date":  "26-08-21",
                                                             "value":  87.06
                                                         },
                                                         {
                                                             "date":  "26-09-03",
                                                             "value":  91.3
                                                         },
                                                         {
                                                             "date":  "26-09-17",
                                                             "value":  101.91
                                                         },
                                                         {
                                                             "date":  "26-09-30",
                                                             "value":  90.42
                                                         },
                                                         {
                                                             "date":  "26-10-13",
                                                             "value":  94.14
                                                         },
                                                         {
                                                             "date":  "26-10-26",
                                                             "value":  101.76
                                                         },
                                                         {
                                                             "date":  "26-11-06",
                                                             "value":  90.83
                                                         },
                                                         {
                                                             "date":  "26-11-19",
                                                             "value":  83.21
                                                         },
                                                         {
                                                             "date":  "26-12-03",
                                                             "value":  87.16
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "$75 이하",
                                                           "status":  "물가 안정",
                                                           "light":  "green",
                                                           "meaning":  "에너지 비용 부담 완화 · 증시 전반 우호적",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "$75 ~ $82",
                                                           "status":  "중립 경계",
                                                           "light":  "yellow",
                                                           "meaning":  "원유·에너지 기업 실적 양호 · 물가 주시",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "$82 초과",
                                                           "status":  "인플레 압박",
                                                           "light":  "red",
                                                           "meaning":  "물가 재상승 우려 → 에너지(XLE·USO) 강세, 성장주 부담",
                                                           "current":  true
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "XLE",
                                                                               "USO",
                                                                               "NRGU",
                                                                               "GLD"
                                                                           ],
                                                               "reason":  "유가 상승이 정유·에너지 이익에 직접 반영"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "QQQM",
                                                                           "TLT",
                                                                           "SOXL"
                                                                       ],
                                                           "reason":  "물가 자극 → 고금리 장기화 우려"
                                                       },
                                         "actionChecklist":  [
                                                                 "중동 전쟁·유가 리스크 대비 포트폴리오 5~10%는 XLE·GLD로 헤지",
                                                                 "3배 에너지(NRGU)는 유가 급락 시 손실이 크므로 단기·소액만",
                                                                 "유가가 $75 아래로 진정되면 인플레 완화 호재로 주식 비중 확대"
                                                             ]
                                     },
                                     {
                                         "id":  "us10y",
                                         "name":  "미국 10년물 국채금리",
                                         "value":  "5.08%",
                                         "numValue":  5.08,
                                         "unit":  "%",
                                         "prev":  "5.05%",
                                         "delta":  "+0.03%p",
                                         "period":  "Yahoo 1Y",
                                         "light":  "red",
                                         "tag":  "5% 돌파 · 금리 압박",
                                         "impact":  "5.0% 돌파 · 장기채(TLT)·고밸류 기술주 압박, SGOV 유리",
                                         "verdictHeadline":  "미국 10년물 5.08% — 5.0% 돌파 · 장기채(TLT)·고밸류 기술주 압박, SGOV 유리",
                                         "targetLine":  4.5,
                                         "targetLabel":  "증시 부담선 4.5%",
                                         "nextRelease":  "매일 미국 채권시장 마감 시 자동 반영",
                                         "history":  [
                                                         {
                                                             "date":  "25-12-02",
                                                             "value":  4.09
                                                         },
                                                         {
                                                             "date":  "25-12-15",
                                                             "value":  4.18
                                                         },
                                                         {
                                                             "date":  "25-12-29",
                                                             "value":  4.12
                                                         },
                                                         {
                                                             "date":  "26-01-12",
                                                             "value":  4.19
                                                         },
                                                         {
                                                             "date":  "26-01-26",
                                                             "value":  4.21
                                                         },
                                                         {
                                                             "date":  "26-02-06",
                                                             "value":  4.21
                                                         },
                                                         {
                                                             "date":  "26-02-20",
                                                             "value":  4.09
                                                         },
                                                         {
                                                             "date":  "26-03-05",
                                                             "value":  4.15
                                                         },
                                                         {
                                                             "date":  "26-03-18",
                                                             "value":  4.26
                                                         },
                                                         {
                                                             "date":  "26-03-31",
                                                             "value":  4.31
                                                         },
                                                         {
                                                             "date":  "26-04-14",
                                                             "value":  4.26
                                                         },
                                                         {
                                                             "date":  "26-04-27",
                                                             "value":  4.34
                                                         },
                                                         {
                                                             "date":  "26-05-08",
                                                             "value":  4.36
                                                         },
                                                         {
                                                             "date":  "26-05-21",
                                                             "value":  4.59
                                                         },
                                                         {
                                                             "date":  "26-06-04",
                                                             "value":  4.48
                                                         },
                                                         {
                                                             "date":  "26-06-17",
                                                             "value":  4.46
                                                         },
                                                         {
                                                             "date":  "26-07-01",
                                                             "value":  4.47
                                                         },
                                                         {
                                                             "date":  "26-07-15",
                                                             "value":  4.55
                                                         },
                                                         {
                                                             "date":  "26-07-28",
                                                             "value":  4.6
                                                         },
                                                         {
                                                             "date":  "26-08-10",
                                                             "value":  4.7
                                                         },
                                                         {
                                                             "date":  "26-08-21",
                                                             "value":  4.74
                                                         },
                                                         {
                                                             "date":  "26-09-03",
                                                             "value":  4.76
                                                         },
                                                         {
                                                             "date":  "26-09-17",
                                                             "value":  4.95
                                                         },
                                                         {
                                                             "date":  "26-09-30",
                                                             "value":  5.29
                                                         },
                                                         {
                                                             "date":  "26-10-13",
                                                             "value":  5.22
                                                         },
                                                         {
                                                             "date":  "26-10-26",
                                                             "value":  4.99
                                                         },
                                                         {
                                                             "date":  "26-11-06",
                                                             "value":  4.86
                                                         },
                                                         {
                                                             "date":  "26-11-19",
                                                             "value":  5.05
                                                         },
                                                         {
                                                             "date":  "26-12-02",
                                                             "value":  5.08
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "4.2% 이하",
                                                           "status":  "증시 우호",
                                                           "light":  "green",
                                                           "meaning":  "성장주·장기채(TLT) 동반 강세 환경",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "4.2% ~ 4.9%",
                                                           "status":  "고금리 경계",
                                                           "light":  "yellow",
                                                           "meaning":  "장기채 분할 매수 메리트 발생 · 성장주 변동성",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "4.9% 초과",
                                                           "status":  "금리 쇼크",
                                                           "light":  "red",
                                                           "meaning":  "주식 밸류에이션 급압박 · 단기채(SGOV) 피신",
                                                           "current":  true
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "TLT",
                                                                               "IEF",
                                                                               "SGOV"
                                                                           ],
                                                               "reason":  "연 4.5% 내외 높은 채권 이자 · 금리 하락 시 시세차익"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "QQQ",
                                                                           "QQQM",
                                                                           "TQQQ"
                                                                       ],
                                                           "reason":  "장기 할인율 상승으로 기술주 밸류 부담"
                                                       },
                                         "actionChecklist":  [
                                                                 "10년물 4.8~5.0% 구간은 중기채(IEF)·장기채(TLT) 분할 매수 매력대",
                                                                 "금리 변동성이 부담되면 TLT 대신 중기국채(IEF)로 안정성 확보",
                                                                 "4.5% 이하로 하락 전환 시 기술주(QQQM) 반등 탄력 주목"
                                                             ]
                                     },
                                     {
                                         "id":  "us2y",
                                         "name":  "미국 2년물 국채금리",
                                         "value":  "4.84%",
                                         "numValue":  4.84,
                                         "unit":  "%",
                                         "prev":  "4.74%",
                                         "delta":  "+0.10%p",
                                         "period":  "FRED 26-12-01",
                                         "light":  "red",
                                         "tag":  "연준 금리 반영",
                                         "impact":  "12월 연준 인상 우려 선반영 · 단기채(SGOV·SHY) 이자 매력",
                                         "verdictHeadline":  "2년물 금리는 연준 기준금리를 가장 먼저 반영해요. 단기채 이자가 매력적입니다.",
                                         "targetLine":  4,
                                         "targetLabel":  "기준금리 상단 4.0%",
                                         "nextRelease":  "매일 미국 채권시장 마감 시 자동 반영",
                                         "history":  [
                                                         {
                                                             "date":  "25-11-17",
                                                             "value":  3.6
                                                         },
                                                         {
                                                             "date":  "25-12-17",
                                                             "value":  3.49
                                                         },
                                                         {
                                                             "date":  "26-01-20",
                                                             "value":  3.6
                                                         },
                                                         {
                                                             "date":  "26-02-19",
                                                             "value":  3.47
                                                         },
                                                         {
                                                             "date":  "26-03-20",
                                                             "value":  3.88
                                                         },
                                                         {
                                                             "date":  "26-04-20",
                                                             "value":  3.72
                                                         },
                                                         {
                                                             "date":  "26-05-19",
                                                             "value":  4.13
                                                         },
                                                         {
                                                             "date":  "26-06-18",
                                                             "value":  4.19
                                                         },
                                                         {
                                                             "date":  "26-07-21",
                                                             "value":  4.26
                                                         },
                                                         {
                                                             "date":  "26-08-19",
                                                             "value":  4.19
                                                         },
                                                         {
                                                             "date":  "26-09-18",
                                                             "value":  4.76
                                                         },
                                                         {
                                                             "date":  "26-10-20",
                                                             "value":  4.79
                                                         },
                                                         {
                                                             "date":  "26-11-19",
                                                             "value":  4.76
                                                         },
                                                         {
                                                             "date":  "26-12-01",
                                                             "value":  4.84
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "3.8% 이하",
                                                           "status":  "금리 인하 반영",
                                                           "light":  "green",
                                                           "meaning":  "증시 유동성 호재 · 성장주 강세",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "3.8% ~ 4.4%",
                                                           "status":  "동결 구간",
                                                           "light":  "yellow",
                                                           "meaning":  "안정적 단기 이자 · 균형 투자 적합",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "4.4% 초과",
                                                           "status":  "긴축 경계",
                                                           "light":  "red",
                                                           "meaning":  "초단기채(SGOV)·단기채(SHY)에 유리, 성장주 경계",
                                                           "current":  true
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "SGOV",
                                                                               "SHY"
                                                                           ],
                                                               "reason":  "원금 변동 최소화하며 연 4%대 확정 이자 수취"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "TQQQ",
                                                                           "SOXL",
                                                                           "QQQM"
                                                                       ],
                                                           "reason":  "단기 차입금리 상승 및 연준 매파 기조 반영"
                                                       },
                                         "actionChecklist":  [
                                                                 "단기 금리가 높을 때는 현금을 놀리지 말고 SGOV·SHY에 파킹",
                                                                 "2년물 금리가 꺾이기 시작하면 연준 기조 전환 신호로 해석",
                                                                 "장단기(2년·10년) 금리를 함께 보며 채권 만기 비중 조절"
                                                             ]
                                     },
                                     {
                                         "id":  "hy",
                                         "name":  "하이일드 신용스프레드",
                                         "value":  "3.51%",
                                         "numValue":  3.51,
                                         "unit":  "%",
                                         "prev":  "3.60%",
                                         "delta":  "-0.09%p",
                                         "period":  "FRED 26-12-01",
                                         "light":  "green",
                                         "tag":  "신용 위기 없음",
                                         "impact":  "위기 경계선(5%) 아래 안정 · 폭락장보다 건전한 조정 신호",
                                         "verdictHeadline":  "기업 부도 위험을 뜻하는 신용스프레드가 3.51%로 4% 미만 안정 구간입니다.",
                                         "targetLine":  5,
                                         "targetLabel":  "침체·위기 경계 5.0%",
                                         "nextRelease":  "매일 FRED(ICE BofA 지수) 자동 반영",
                                         "history":  [
                                                         {
                                                             "date":  "25-12-04",
                                                             "value":  2.88
                                                         },
                                                         {
                                                             "date":  "26-01-06",
                                                             "value":  2.79
                                                         },
                                                         {
                                                             "date":  "26-02-03",
                                                             "value":  2.85
                                                         },
                                                         {
                                                             "date":  "26-03-03",
                                                             "value":  3.08
                                                         },
                                                         {
                                                             "date":  "26-04-01",
                                                             "value":  3.16
                                                         },
                                                         {
                                                             "date":  "26-04-30",
                                                             "value":  2.83
                                                         },
                                                         {
                                                             "date":  "26-05-29",
                                                             "value":  2.72
                                                         },
                                                         {
                                                             "date":  "26-06-26",
                                                             "value":  2.83
                                                         },
                                                         {
                                                             "date":  "26-07-27",
                                                             "value":  2.81
                                                         },
                                                         {
                                                             "date":  "26-08-25",
                                                             "value":  2.7
                                                         },
                                                         {
                                                             "date":  "26-09-23",
                                                             "value":  2.73
                                                         },
                                                         {
                                                             "date":  "26-10-22",
                                                             "value":  3.4
                                                         },
                                                         {
                                                             "date":  "26-11-20",
                                                             "value":  3.76
                                                         },
                                                         {
                                                             "date":  "26-12-01",
                                                             "value":  3.51
                                                         }
                                                     ],
                                         "zones":  [
                                                       {
                                                           "range":  "4.0% 미만",
                                                           "status":  "신용 안정",
                                                           "light":  "green",
                                                           "meaning":  "기업 자금조달 원활 · 증시 조정은 매수 기회 성격",
                                                           "current":  true
                                                       },
                                                       {
                                                           "range":  "4.0% ~ 5.0%",
                                                           "status":  "스트레스 증가",
                                                           "light":  "yellow",
                                                           "meaning":  "중소형주·고위험 자산 축소 필요",
                                                           "current":  false
                                                       },
                                                       {
                                                           "range":  "5.0% 초과",
                                                           "status":  "금융위기 경보",
                                                           "light":  "red",
                                                           "meaning":  "대형 침체·신용경색 위험 → 국채·현금 대피",
                                                           "current":  false
                                                       }
                                                   ],
                                         "beneficiaries":  {
                                                               "tickers":  [
                                                                               "SPLG",
                                                                               "VOO",
                                                                               "VT",
                                                                               "SCHD"
                                                                           ],
                                                               "reason":  "기업 부실 위험 낮아 실적 기반 우상향 유지"
                                                           },
                                         "pressured":  {
                                                           "tickers":  [
                                                                           "SQQQ"
                                                                       ],
                                                           "reason":  "시스템 붕괴 없는 장세에서는 인버스 장기 보유 불리"
                                                       },
                                         "actionChecklist":  [
                                                                 "증시 변동성이 커져도 신용스프레드가 4% 미만이면 시스템 위기 아님",
                                                                 "패닉 셀링 대신 우량 지수(SPLG·VT·SCHD) 분할 매수 근거로 활용",
                                                                 "만약 5.0%를 급돌파하면 주식 비중을 줄이고 SGOV·TLT로 대피"
                                                             ]
                                     }
                                 ],
                  "treasuryGuide":  [
                                        {
                                            "term":  "초단기 (0~3개월)",
                                            "ticker":  "SGOV",
                                            "yield":  "4.08%",
                                            "risk":  "매우 낮음",
                                            "role":  "달러 파킹 · 급락 대비 현금 대기"
                                        },
                                        {
                                            "term":  "단기 (1~3년)",
                                            "ticker":  "SHY",
                                            "yield":  "4.15%",
                                            "risk":  "낮음",
                                            "role":  "2년물 금리 추종 · 안전한 이자 방어"
                                        },
                                        {
                                            "term":  "중기 (7~10년)",
                                            "ticker":  "IEF",
                                            "yield":  "4.30%",
                                            "risk":  "보통",
                                            "role":  "10년물 기준 · TLT보다 덜 흔들리는 균형채"
                                        },
                                        {
                                            "term":  "장기 (20년+)",
                                            "ticker":  "TLT",
                                            "yield":  "4.42%",
                                            "risk":  "다소 높음",
                                            "role":  "주식 폭락 헤지 · 금리 인하 시 큰 시세차익"
                                        }
                                    ],
                  "globalStory":  [
                                      {
                                          "step":  "1",
                                          "stage":  "발단 · 관세 \u0026 지정학",
                                          "light":  "red",
                                          "title":  "미 무역법 301조 관세 + 중동·에너지 긴장",
                                          "desc":  "수입 물가와 글로벌 공급망 비용이 다시 자극받는 출발점"
                                      },
                                      {
                                          "step":  "2",
                                          "stage":  "전개 · 미국 경기 강세",
                                          "light":  "yellow",
                                          "title":  "3분기 GDP 4.3% + 실업률 4.1% 탄탄",
                                          "desc":  "경기가 너무 강해 물가(3.7%)가 쉽게 꺾이지 않는 역설 발생"
                                      },
                                      {
                                          "step":  "3",
                                          "stage":  "충격 · 연준 긴축 경계",
                                          "light":  "red",
                                          "title":  "12월 FOMC 인상 우려 + VIX 28 급등",
                                          "desc":  "금리 부담이 커지며 고밸류 AI·반도체(SOXX·QQQM) 차익실현 집중"
                                      },
                                      {
                                          "step":  "4",
                                          "stage":  "자금 이동 · 현재 국면",
                                          "light":  "green",
                                          "title":  "배당(SCHD) · 파킹(SGOV) · 국채(TLT)로 분산",
                                          "desc":  "환율(1,343원) 안정 속 우량 지수 분할 + 안전자산 병행 전략 우세"
                                      }
                                  ],
                  "geopolitics":  [
                                      {
                                          "id":  "war",
                                          "title":  "중동·러-우 전쟁 및 에너지 항로",
                                          "status":  "긴장 유지",
                                          "light":  "red",
                                          "trigger":  "호르무즈·홍해 해상 물류 차질 및 국제유가($80↑) 급등 여부",
                                          "chain":  "유가 급등 → 미국 물가(CPI) 재상승 → 금리 인하 지연 → 성장주 흔들림",
                                          "good":  [
                                                       "GLD",
                                                       "SGOV"
                                                   ],
                                          "bad":  [
                                                      "QQQM",
                                                      "TLT",
                                                      "TQQQ"
                                                  ]
                                      },
                                      {
                                          "id":  "trade",
                                          "title":  "미·중 패권 및 대만·관세 갈등",
                                          "status":  "경계 높음",
                                          "light":  "red",
                                          "trigger":  "무역법 301조 관세 품목 발표 및 첨단 반도체 수출 규제 확대",
                                          "chain":  "공급망 재편 비용 증가 → 반도체·빅테크 마진 압박 · 아시아 파운드리 변동성",
                                          "good":  [
                                                       "SCHD",
                                                       "SPLG",
                                                       "VTI"
                                                   ],
                                          "bad":  [
                                                      "SOXX",
                                                      "SMH",
                                                      "XLK"
                                                  ]
                                      },
                                      {
                                          "id":  "debt",
                                          "title":  "미국 재정적자 \u0026 국채 발행 부담",
                                          "status":  "주시 필요",
                                          "light":  "yellow",
                                          "trigger":  "미국 10년물 국채금리 5.0% 돌파 여부 및 국채 입찰 수요 부진",
                                          "chain":  "국채 공급 과잉 → 장기금리 급등 → 장기채(TLT) 변동성 및 주식 할인율 압박",
                                          "good":  [
                                                       "SGOV",
                                                       "GLD"
                                                   ],
                                          "bad":  [
                                                      "TLT",
                                                      "QQQ"
                                                  ]
                                      },
                                      {
                                          "id":  "fxshock",
                                          "title":  "엔화·달러 급변 (엔캐리 청산 등)",
                                          "status":  "보통",
                                          "light":  "yellow",
                                          "trigger":  "일본은행(BOJ) 금리 인상 시사 또는 달러 인덱스(DXY) 106 돌파",
                                          "chain":  "글로벌 자금 일시 회수 → 단기 투매 발생 (직후 우량 지수 저가 매수 기회)",
                                          "good":  [
                                                       "SGOV",
                                                       "JEPI"
                                                   ],
                                          "bad":  [
                                                      "TQQQ",
                                                      "SMH"
                                                  ]
                                      }
                                  ],
                  "globalSummary":  [
                                        {
                                            "topic":  "AI·빅테크",
                                            "light":  "yellow",
                                            "text":  "[연합뉴스 12.03 11:15] \"앨리스 황, 엔비디아에 정부관계 일자리 요청했다\""
                                        },
                                        {
                                            "topic":  "AI·빅테크",
                                            "light":  "yellow",
                                            "text":  "[연합뉴스 12.03 10:18] 美국방부 고위인사 \"엔비디아는 미국의 최고 보배\" 엄호"
                                        },
                                        {
                                            "topic":  "AI·빅테크",
                                            "light":  "yellow",
                                            "text":  "[연합뉴스 12.03 10:09] 美하원 외교위원장 \"엔비디아 법무총괄 진술, 젠슨황과 배치돼\""
                                        }
                                    ],
                  "globalNews":  [
                                     {
                                         "id":  "cf-news-1",
                                         "title":  "\"앨리스 황, 엔비디아에 정부관계 일자리 요청했다\"",
                                         "source":  "연합뉴스",
                                         "publishedAt":  "12.03 11:15",
                                         "publishedTs":  1796264159000,
                                         "sentiment":  "neutral",
                                         "impactLevel":  "보통",
                                         "summary":  "엔비디아 젠슨 황 최고경영자(CE0)와 내연 관계로 중국 스파이 의혹을 받는 메가스피드의 앨리스 황이 황 CE...",
                                         "digest":  {
                                                        "what":  "엔비디아 젠슨 황 최고경영자(CE0)와 내연 관계로 중국 스파이 의혹을 받는 메가스피드의 앨리스 황이 황 CE...",
                                                        "impact":  "단기 매물 소화 과정에서 NVDA·SOXX·SMH 등락폭이 확대될 수 있습니다.",
                                                        "action":  "200일선 지지 여부를 확인하며 3회 이상 나눠 진입하는 전략이 안전합니다."
                                                    },
                                         "affectedEtfs":  [
                                                              "NVDA",
                                                              "SOXX",
                                                              "SMH",
                                                              "QQQM"
                                                          ],
                                         "url":  "https://www.yna.co.kr/view/AKR20261203085300009"
                                     },
                                     {
                                         "id":  "cf-news-4",
                                         "title":  "美국방부 고위인사 \"엔비디아는 미국의 최고 보배\" 엄호",
                                         "source":  "연합뉴스",
                                         "publishedAt":  "12.03 10:18",
                                         "publishedTs":  1796260738000,
                                         "sentiment":  "neutral",
                                         "impactLevel":  "보통",
                                         "summary":  "미국 국방부의 고위 관리가 오픈 소스 인공지능(AI) 분야에서 중국과 경쟁하려면 엔비디아의 역할이 중요하다면서...",
                                         "digest":  {
                                                        "what":  "미국 국방부의 고위 관리가 오픈 소스 인공지능(AI) 분야에서 중국과 경쟁하려면 엔비디아의 역할이 중요하다면서...",
                                                        "impact":  "단기 매물 소화 과정에서 NVDA·SOXX·SMH 등락폭이 확대될 수 있습니다.",
                                                        "action":  "200일선 지지 여부를 확인하며 3회 이상 나눠 진입하는 전략이 안전합니다."
                                                    },
                                         "affectedEtfs":  [
                                                              "NVDA",
                                                              "SOXX",
                                                              "SMH",
                                                              "QQQM"
                                                          ],
                                         "url":  "https://www.yna.co.kr/view/AKR20261203067000009"
                                     },
                                     {
                                         "id":  "cf-news-5",
                                         "title":  "美하원 외교위원장 \"엔비디아 법무총괄 진술, 젠슨황과 배치돼\"",
                                         "source":  "연합뉴스",
                                         "publishedAt":  "12.03 10:09",
                                         "publishedTs":  1796260153000,
                                         "sentiment":  "neutral",
                                         "impactLevel":  "보통",
                                         "summary":  "엔비디아 법무총괄 임원이 미국 하원의 비공개 청문회에서 젠슨 황 최고경영자(CEO)의 증언과 배치되는...",
                                         "digest":  {
                                                        "what":  "엔비디아 법무총괄 임원이 미국 하원의 비공개 청문회에서 젠슨 황 최고경영자(CEO)의 증언과 배치되는...",
                                                        "impact":  "단기 매물 소화 과정에서 NVDA·SOXX·SMH 등락폭이 확대될 수 있습니다.",
                                                        "action":  "200일선 지지 여부를 확인하며 3회 이상 나눠 진입하는 전략이 안전합니다."
                                                    },
                                         "affectedEtfs":  [
                                                              "NVDA",
                                                              "SOXX",
                                                              "SMH",
                                                              "QQQM"
                                                          ],
                                         "url":  "https://www.yna.co.kr/view/AKR20261203063400091"
                                     },
                                     {
                                         "id":  "cf-news-6",
                                         "title":  "합병 앞둔 스페이스X·테슬라, 테라팹서 이미 \u0027한 회사\u0027",
                                         "source":  "연합뉴스",
                                         "publishedAt":  "12.03 09:46",
                                         "publishedTs":  1796258807000,
                                         "sentiment":  "neutral",
                                         "impactLevel":  "보통",
                                         "summary":  "일론 머스크가 스페이스X와 테슬라의 합작 반도체 프로젝트 \u0027테라팹\u0027에서 이미 양사의 경계를 허물고 있으나 핵심...",
                                         "digest":  {
                                                        "what":  "일론 머스크가 스페이스X와 테슬라의 합작 반도체 프로젝트 \u0027테라팹\u0027에서 이미 양사의 경계를 허물고 있으나 핵심...",
                                                        "impact":  "단기 매물 소화 과정에서 QQQM·MSFT·AAPL 등락폭이 확대될 수 있습니다.",
                                                        "action":  "200일선 지지 여부를 확인하며 3회 이상 나눠 진입하는 전략이 안전합니다."
                                                    },
                                         "affectedEtfs":  [
                                                              "QQQM",
                                                              "MSFT",
                                                              "AAPL",
                                                              "GOOGL"
                                                          ],
                                         "url":  "https://www.yna.co.kr/view/AKR20261203053800009"
                                     },
                                     {
                                         "id":  "cf-news-8",
                                         "title":  "엔비디아 주춤한 사이 메타, 구글 AI칩 도입 추진…5년 장기계약",
                                         "source":  "연합뉴스",
                                         "publishedAt":  "12.03 09:06",
                                         "publishedTs":  1796256374000,
                                         "sentiment":  "neutral",
                                         "impactLevel":  "보통",
                                         "summary":  "페이스북·인스타그램 운영사 메타가 구글 합작법인에서 인공지능(AI) 반도체를 빌리는 협상을 진행하는 ...",
                                         "digest":  {
                                                        "what":  "페이스북·인스타그램 운영사 메타가 구글 합작법인에서 인공지능(AI) 반도체를 빌리는 협상을 진행하는 ...",
                                                        "impact":  "단기 매물 소화 과정에서 NVDA·SOXX·SMH 등락폭이 확대될 수 있습니다.",
                                                        "action":  "200일선 지지 여부를 확인하며 3회 이상 나눠 진입하는 전략이 안전합니다."
                                                    },
                                         "affectedEtfs":  [
                                                              "NVDA",
                                                              "SOXX",
                                                              "SMH",
                                                              "QQQM"
                                                          ],
                                         "url":  "https://www.yna.co.kr/view/AKR20261203035400091"
                                     },
                                     {
                                         "id":  "cf-news-11",
                                         "title":  "버핏 “내가 죽으면 주가 오를 것” 예언했는데…버크셔해서웨이, 안정적 보합",
                                         "source":  "매일경제",
                                         "publishedAt":  "12.03 08:31",
                                         "publishedTs":  1796254295000,
                                         "sentiment":  "positive",
                                         "impactLevel":  "보통",
                                         "summary":  "‘오마하의 현인’ 워런 버핏의 별세 이후 첫 거래일인 2일(현지시간) 버크셔해서웨이(이하 버크셔) 주가는 큰 변동 없이 보합권에서 거래됐다. 버핏의 부재에도 시장이 비교적…",
                                         "digest":  {
                                                        "what":  "‘오마하의 현인’ 워런 버핏의 별세 이후 첫 거래일인 2일(현지시간) 버크셔해서웨이(이하 버크셔) 주가는 큰 변동 없이 보합권에서 거래됐다. 버핏의 부재에도 시장이 비교적 안정적인..",
                                                        "impact":  "SPLG·VOO·QQQM의 실적·수급 전망에 우호적인 흐름입니다.",
                                                        "action":  "기존 적립식 투자 원칙을 지키며 관련 종목 신호등 점수를 함께 확인하세요."
                                                    },
                                         "affectedEtfs":  [
                                                              "SPLG",
                                                              "VOO",
                                                              "QQQM"
                                                          ],
                                         "url":  "https://www.mk.co.kr/news/world/12224698"
                                     },
                                     {
                                         "id":  "cf-news-12",
                                         "title":  "11시간 조사에 ‘모르쇠’ 일관한 젠슨 황…트럼프는 엔비디아 지분 취득 거론",
                                         "source":  "매일경제",
                                         "publishedAt":  "12.02 21:41",
                                         "publishedTs":  1796215310000,
                                         "sentiment":  "neutral",
                                         "impactLevel":  "보통",
                                         "summary":  "젠슨 황 美의회 청문회 출석 황, 반도체 中 우회반출 부인 “앨리스 황 첩자라 생각 안해” 금지업체 거래 등 의혹 남아 트럼프, 여전히 젠슨 황 두둔 지분 취득 거론에 주…",
                                         "digest":  {
                                                        "what":  "젠슨 황 美의회 청문회 출석 황, 반도체 中 우회반출 부인 “앨리스 황 첩자라 생각 안해” 금지업체 거래 등 의혹 남아 트럼프, 여전히 젠슨 황 두둔 지분 취득 거론에 주가 반등중..",
                                                        "impact":  "단기 매물 소화 과정에서 NVDA·SOXX·SMH 등락폭이 확대될 수 있습니다.",
                                                        "action":  "200일선 지지 여부를 확인하며 3회 이상 나눠 진입하는 전략이 안전합니다."
                                                    },
                                         "affectedEtfs":  [
                                                              "NVDA",
                                                              "SOXX",
                                                              "SMH",
                                                              "QQQM"
                                                          ],
                                         "url":  "https://www.mk.co.kr/news/world/12224466"
                                     }
                                 ],
                  "calendar":  [
                                   {
                                       "dDay":  "D-1",
                                       "date":  "12.04 (금) 22:30",
                                       "event":  "미국 11월 고용보고서 (BLS 공식)",
                                       "importance":  "매우 높음",
                                       "note":  "미 노동통계국 실업률·비농업 고용 발표"
                                   },
                                   {
                                       "dDay":  "D-7",
                                       "date":  "12.10 (목) 04:00",
                                       "event":  "12월 FOMC 금리 결정·점도표 (연준 공식)",
                                       "importance":  "매우 높음",
                                       "note":  "미국 현지 12.09(수) 14:00 ET 기준금리·경제전망 발표"
                                   },
                                   {
                                       "dDay":  "D-7",
                                       "date":  "12.10 (목) 22:30",
                                       "event":  "미국 11월 소비자물가 CPI (BLS 공식)",
                                       "importance":  "매우 높음",
                                       "note":  "미 노동통계국 11월 소비자물가지수 발표"
                                   },
                                   {
                                       "dDay":  "D-15",
                                       "date":  "12.18 (금)",
                                       "event":  "네 마녀의 날 (선물·옵션 만기)",
                                       "importance":  "높음",
                                       "note":  "미국 주가지수 선물·옵션 동시 만기일"
                                   },
                                   {
                                       "dDay":  "D-20",
                                       "date":  "12.23 (수) 22:30",
                                       "event":  "미국 11월 PCE 물가 (BEA 공식)",
                                       "importance":  "매우 높음",
                                       "note":  "미 상무부 경제분석국 개인소득·지출 물가 발표"
                                   }
                               ]
              },
    "etfs":  [
                 {
                     "ticker":  "SCHD",
                     "name":  "Schwab U.S. Dividend Equity",
                     "krName":  "미국 배당성장 100",
                     "category":  "배당·인컴",
                     "expenseRatio":  "0.06%",
                     "dividendYield":  "3.68%",
                     "forwardPE":  "15.4배",
                     "price":  35.12,
                     "changePct":  0.42,
                     "return1M":  1.6,
                     "return3M":  4.2,
                     "return1Y":  12.1,
                     "high52w":  36.1,
                     "low52w":  29.85,
                     "mddFromHigh":  -2.71,
                     "rsi14":  49.2,
                     "ma200":  33.4,
                     "ma200DiffPct":  5.15,
                     "score":  81,
                     "light":  "green",
                     "actionBadge":  "매수 유리",
                     "strategy":  "3회 분할 매수",
                     "entryRatio":  "1회 30%",
                     "riskLevel":  2,
                     "compareTip":  "성장(SPLG·QQQM)과 반반 섞으면 하락장 방어력이 크게 높아져요.",
                     "actionSummary":  "하락장 방어력이 뛰어나고 PER 15배로 부담이 적어요.",
                     "breakdown":  {
                                       "valuation":  82,
                                       "technical":  74,
                                       "newsSentiment":  86,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "기술주 조정 속 배당·가치주 자금 유입",
                                         "PER 15.4배로 시장 평균 대비 저평가",
                                         "배당률 3.68% · 10년 이상 배당성장"
                                     ],
                     "bearFactors":  [
                                         "국채 금리 5% 근접 시 단기 상단 제한",
                                         "강세장 재개 시 기술주보다 상승 완만"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  30.99,
                                         "ma200":  30.99
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  31.42,
                                         "ma200":  31.2
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  31.38,
                                         "ma200":  31.26
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  31.49,
                                         "ma200":  31.32
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  31.68,
                                         "ma200":  31.39
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  32.13,
                                         "ma200":  31.51
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  32.59,
                                         "ma200":  31.67
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  33,
                                         "ma200":  31.83
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  33.24,
                                         "ma200":  31.99
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  33.34,
                                         "ma200":  32.13
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  33.25,
                                         "ma200":  32.23
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  33.28,
                                         "ma200":  32.44
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  33.68,
                                         "ma200":  32.64
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  34.06,
                                         "ma200":  32.89
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  34.46,
                                         "ma200":  33.16
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  34.81,
                                         "ma200":  33.44
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  34.91,
                                         "ma200":  33.69
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  34.79,
                                         "ma200":  33.89
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  34.85,
                                         "ma200":  34.06
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  35.1,
                                         "ma200":  34.23
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  35.38,
                                         "ma200":  34.42
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  35.9,
                                         "ma200":  34.66
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  36.1,
                                         "ma200":  34.91
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  36.1,
                                         "ma200":  35.13
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  35.71,
                                         "ma200":  35.28
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  35.12,
                                         "ma200":  35.34
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "빅테크 조정장 속 가치·배당주 순환매, SCHD 상대 강세",
                                      "source":  "ETF 리포트",
                                      "publishedAt":  "11.25 20:15",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "기술주 차익실현 자금이 배당 ETF로 이동",
                                      "url":  "https://news.google.com/search?q=SCHD%20%EB%B0%B0%EB%8B%B9%20ETF%20%EA%B0%80%EC%B9%98%EC%A3%BC%20%EC%88%9C%ED%99%98%EB%A7%A4\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "미국 우량 배당기업, 견조한 실적으로 배당금 인상 지속",
                                      "source":  "배당 인사이트",
                                      "publishedAt":  "11.24 16:40",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "꾸준한 분배금 증가로 장기 보유 매력 상승",
                                      "url":  "https://news.google.com/search?q=SCHD%20%EB%B0%B0%EB%8B%B9%20%EC%84%B1%EC%9E%A5%20%EB%AF%B8%EA%B5%AD%20%EB%B0%B0%EB%8B%B9%EC%A3%BC\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "미 국채 금리 4.8~4.9% 유지, 배당주 단기 상단 제약",
                                      "source":  "채권·주식",
                                      "publishedAt":  "11.23 11:30",
                                      "sentiment":  "negative",
                                      "impactLevel":  "보통",
                                      "summary":  "높은 채권 금리가 단기 주가 탄력을 일부 제한",
                                      "url":  "https://news.google.com/search?q=%EB%AF%B8%EA%B5%AD%20%EA%B5%AD%EC%B1%84%20%EA%B8%88%EB%A6%AC%20%EB%B0%B0%EB%8B%B9%EC%A3%BC%20SCHD\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "VIX 28 변동성 장세, SCHD·VOO 혼합 포트폴리오 방어 효과",
                                      "source":  "포트폴리오",
                                      "publishedAt":  "11.22 09:00",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "하락장 계좌 흔들림을 줄이는 핵심 분산 자산",
                                      "url":  "https://news.google.com/search?q=SCHD%20VOO%20%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4%20%EB%B6%84%EC%82%B0%ED%88%AC%EC%9E%90\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  88,
                     "flowLabel":  "강한 순매수",
                     "priceZones":  {
                                        "buyLow":  31.4,
                                        "buyHigh":  33.21,
                                        "fairHigh":  35.02,
                                        "overPrice":  35.02,
                                        "status":  "추격 주의 구간",
                                        "light":  "red",
                                        "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                    }
                 },
                 {
                     "ticker":  "SGOV",
                     "name":  "iShares 0-3 Month Treasury Bond",
                     "krName":  "미국 초단기국채 파킹",
                     "category":  "채권·금",
                     "expenseRatio":  "0.09%",
                     "dividendYield":  "4.08%",
                     "forwardPE":  "-",
                     "price":  100.66,
                     "changePct":  0.02,
                     "return1M":  0.3,
                     "return3M":  1,
                     "return1Y":  4.2,
                     "high52w":  100.82,
                     "low52w":  100.18,
                     "mddFromHigh":  -0.16,
                     "rsi14":  52,
                     "ma200":  100.45,
                     "ma200DiffPct":  0.21,
                     "score":  80,
                     "light":  "green",
                     "actionBadge":  "현금 파킹 유리",
                     "strategy":  "대기 자금 수시 매수",
                     "entryRatio":  "여유 달러 100%",
                     "riskLevel":  1,
                     "compareTip":  "환전해 둔 달러를 그냥 두는 대신 넣어두면 매달 연 4%대 이자를 받아요.",
                     "actionSummary":  "원금 변동이 거의 없이 연 4%대 월이자를 받는 달러 파킹통장이에요.",
                     "breakdown":  {
                                       "valuation":  84,
                                       "technical":  80,
                                       "newsSentiment":  82,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "고금리(3.75~4.00%) 유지로 안정적 월이자",
                                         "만기 0~3개월 초단기국채로 가격 변동 극소",
                                         "증시 급락 시 언제든 팔아 저가 매수 탄약 활용"
                                     ],
                     "bearFactors":  [
                                         "원/달러 환율 급락 시 원화 환산 수익 감소",
                                         "연준 금리 인하 전환 시 분배율 점진 하락"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  100.33,
                                         "ma200":  100.33
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  100.36,
                                         "ma200":  100.34
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  100.36,
                                         "ma200":  100.35
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  100.38,
                                         "ma200":  100.36
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  100.41,
                                         "ma200":  100.37
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  100.46,
                                         "ma200":  100.38
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  100.52,
                                         "ma200":  100.4
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  100.55,
                                         "ma200":  100.42
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  100.57,
                                         "ma200":  100.44
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  100.59,
                                         "ma200":  100.45
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  100.58,
                                         "ma200":  100.46
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  100.61,
                                         "ma200":  100.49
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  100.66,
                                         "ma200":  100.52
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  100.7,
                                         "ma200":  100.55
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  100.75,
                                         "ma200":  100.58
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  100.78,
                                         "ma200":  100.62
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  100.77,
                                         "ma200":  100.64
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  100.77,
                                         "ma200":  100.67
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  100.8,
                                         "ma200":  100.69
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  100.79,
                                         "ma200":  100.71
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  100.77,
                                         "ma200":  100.73
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  100.77,
                                         "ma200":  100.74
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  100.76,
                                         "ma200":  100.76
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  100.72,
                                         "ma200":  100.76
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  100.69,
                                         "ma200":  100.76
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  100.66,
                                         "ma200":  100.75
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "연준 고금리 장기화 전망, 초단기국채 SGOV 연 4%대 월배당 매력 유지",
                                      "source":  "채권 리포트",
                                      "publishedAt":  "11.25 17:10",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "12월 인상 경계 속에서도 원금 손실 없이 이자 수취",
                                      "url":  "https://news.google.com/search?q=SGOV%20%EB%AF%B8%EA%B5%AD%20%EC%B4%88%EB%8B%A8%EA%B8%B0%EA%B5%AD%EC%B1%84%20%ED%8C%8C%ED%82%B9%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "VIX 28 급등에 관망 자금, 달러 파킹 ETF(SGOV)로 대거 이동",
                                      "source":  "ETF 플로우",
                                      "publishedAt":  "11.24 20:05",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "증시 방향성 확인 전 안전한 달러 대기처로 인기",
                                      "url":  "https://news.google.com/search?q=SGOV%20%EB%8B%AC%EB%9F%AC%20%ED%8C%8C%ED%82%B9%20ETF%20%EC%9E%90%EA%B8%88%20%EC%9C%A0%EC%9E%85\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "원화 투자자는 환율 변동 리스크만 유의해 분할 환전 필요",
                                      "source":  "환율 가이드",
                                      "publishedAt":  "11.22 14:00",
                                      "sentiment":  "neutral",
                                      "impactLevel":  "보통",
                                      "summary":  "현재 환율 1,343원대는 1년 하위권으로 부담 낮음",
                                      "url":  "https://news.google.com/search?q=SGOV%20%ED%99%98%EC%9C%A8%20%EB%A6%AC%EC%8A%A4%ED%81%AC\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  92,
                     "flowLabel":  "강한 순매수",
                     "priceZones":  {
                                        "buyLow":  100.18,
                                        "buyHigh":  100.81,
                                        "fairHigh":  101.02,
                                        "overPrice":  101.02,
                                        "status":  "수시 매수 구간",
                                        "light":  "green",
                                        "note":  "초단기국채 특성상 가격 변동이 거의 없어 언제든 파킹 가능"
                                    }
                 },
                 {
                     "ticker":  "SPLG",
                     "name":  "SPDR Portfolio S\u0026P 500 ETF",
                     "krName":  "S\u0026P 500 초저보수 미니",
                     "category":  "대표지수",
                     "expenseRatio":  "0.02%",
                     "dividendYield":  "1.28%",
                     "forwardPE":  "20.8배",
                     "price":  84.61,
                     "changePct":  -0.66,
                     "return1M":  -3.7,
                     "return3M":  0.9,
                     "return1Y":  16.5,
                     "high52w":  89.25,
                     "low52w":  71.8,
                     "mddFromHigh":  -5.2,
                     "rsi14":  37.9,
                     "ma200":  81.6,
                     "ma200DiffPct":  3.69,
                     "score":  77,
                     "light":  "green",
                     "actionBadge":  "소액 적립 1순위",
                     "strategy":  "3~5회 분할 매수",
                     "entryRatio":  "1회 25%",
                     "riskLevel":  2,
                     "compareTip":  "VOO($661·보수 0.03%)와 똑같은 S\u0026P500인데 1주 약 11만원·보수 0.02%로 가장 저렴해요.",
                     "actionSummary":  "VOO와 동일한 S\u0026P 500을 가장 낮은 보수(0.02%)와 소액으로 모을 수 있어요.",
                     "breakdown":  {
                                       "valuation":  76,
                                       "technical":  78,
                                       "newsSentiment":  70,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "S\u0026P 500 ETF 중 최저 운용보수(연 0.02%)",
                                         "1주 약 11만원대로 매월 적립식 매수 편리",
                                         "미국 GDP 4.3% 호조 + 고점 대비 -5.2% 조정"
                                     ],
                     "bearFactors":  [
                                         "12월 FOMC·관세 이슈로 단기 출렁임",
                                         "빅테크 비중 30%대로 기술주 하락 시 동반 조정"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  71.8,
                                         "ma200":  71.8
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  73.71,
                                         "ma200":  72.76
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  74.98,
                                         "ma200":  73.5
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  76.42,
                                         "ma200":  74.23
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  77.24,
                                         "ma200":  74.83
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  77.28,
                                         "ma200":  75.24
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  77.31,
                                         "ma200":  75.53
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  78.18,
                                         "ma200":  75.87
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  79.39,
                                         "ma200":  76.26
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  80.64,
                                         "ma200":  76.7
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  81.99,
                                         "ma200":  77.18
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  82.77,
                                         "ma200":  78.17
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  82.86,
                                         "ma200":  79.01
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  82.98,
                                         "ma200":  79.73
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  83.1,
                                         "ma200":  80.34
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  84.25,
                                         "ma200":  80.98
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  85.48,
                                         "ma200":  81.72
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  86.5,
                                         "ma200":  82.56
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  87.53,
                                         "ma200":  83.41
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  87.87,
                                         "ma200":  84.18
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  87.91,
                                         "ma200":  84.84
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  87.83,
                                         "ma200":  85.37
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  88.73,
                                         "ma200":  85.91
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  87.38,
                                         "ma200":  86.32
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  86.72,
                                         "ma200":  86.66
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  84.61,
                                         "ma200":  86.8
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "소액 적립식 투자자 사이 SPLG 인기 급증… 연 0.02% 최저 보수 강점",
                                      "source":  "ETF 트렌드",
                                      "publishedAt":  "11.25 19:20",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "VOO·SPY 대비 낮은 1주 가격과 최저 보수로 장기 복리 유리",
                                      "url":  "https://news.google.com/search?q=SPLG%20VOO%20%EB%B9%84%EA%B5%90%20S%26P500%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "미국 3분기 GDP 4.3% 상향, S\u0026P 500 실적 신뢰 확인",
                                      "source":  "경제 브리핑",
                                      "publishedAt":  "11.25 21:35",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "미국 대형주 전반의 기초 체력 입증",
                                      "url":  "https://news.google.com/search?q=SPLG%20S%26P500%20%EB%AF%B8%EA%B5%AD%20GDP\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "관세·금리 경계에 11월 약세, 공포 구간 분할 매수 전략 유효",
                                      "source":  "월가 데일리",
                                      "publishedAt":  "11.25 07:45",
                                      "sentiment":  "negative",
                                      "impactLevel":  "보통",
                                      "summary":  "단기 변동성을 활용해 3~5회 나눠 담기 적합",
                                      "url":  "https://news.google.com/search?q=%EB%AF%B8%EA%B5%AD%20%EC%A6%9D%EC%8B%9C%20%EA%B4%80%EC%84%B8%20S%26P500\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  82,
                     "flowLabel":  "강한 순매수",
                     "priceZones":  {
                                        "buyLow":  76.7,
                                        "buyHigh":  82.11,
                                        "fairHigh":  86.57,
                                        "overPrice":  86.57,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "VOO",
                     "name":  "Vanguard S\u0026P 500 ETF",
                     "krName":  "미국 S\u0026P 500 대표",
                     "category":  "대표지수",
                     "expenseRatio":  "0.03%",
                     "dividendYield":  "1.26%",
                     "forwardPE":  "20.8배",
                     "price":  661.8,
                     "changePct":  -0.68,
                     "return1M":  -3.8,
                     "return3M":  0.9,
                     "return1Y":  16.4,
                     "high52w":  698.4,
                     "low52w":  562.1,
                     "mddFromHigh":  -5.24,
                     "rsi14":  37.8,
                     "ma200":  638.5,
                     "ma200DiffPct":  3.65,
                     "score":  75,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "strategy":  "3~5회 분할 매수",
                     "entryRatio":  "1회 25%",
                     "riskLevel":  2,
                     "compareTip":  "1주 약 89만원이 부담된다면 같은 지수인 SPLG($84.6·보수 0.02%)를 보세요.",
                     "actionSummary":  "고점 대비 5.2% 조정 + 환율 안정으로 적립식 분할 매수 적기예요.",
                     "breakdown":  {
                                       "valuation":  74,
                                       "technical":  78,
                                       "newsSentiment":  68,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "미국 3분기 GDP 4.3%로 실적 탄탄",
                                         "RSI 37.8 · 고점 대비 5% 과열 해소",
                                         "연 0.03% 초저보수 · 글로벌 대표 지수"
                                     ],
                     "bearFactors":  [
                                         "12월 금리 인상 · 관세 이슈 변동성",
                                         "상위 빅테크 비중(30%대) 흔들림 영향"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  571.24,
                                         "ma200":  571.24
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  583.63,
                                         "ma200":  577.43
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  589.94,
                                         "ma200":  581.6
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  591.56,
                                         "ma200":  584.09
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  596.17,
                                         "ma200":  586.51
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  600.56,
                                         "ma200":  588.85
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  606.14,
                                         "ma200":  591.32
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  616.82,
                                         "ma200":  594.51
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  628.48,
                                         "ma200":  598.28
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  635.26,
                                         "ma200":  601.98
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  638.48,
                                         "ma200":  605.3
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  637.47,
                                         "ma200":  611.32
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  638.51,
                                         "ma200":  616.31
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  644.27,
                                         "ma200":  621.25
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  656.49,
                                         "ma200":  627.15
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  664.42,
                                         "ma200":  633.35
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  672.97,
                                         "ma200":  639.94
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  677.66,
                                         "ma200":  646.44
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  677.29,
                                         "ma200":  651.94
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  678.02,
                                         "ma200":  656.44
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  681.19,
                                         "ma200":  660.62
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  690.78,
                                         "ma200":  665.37
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  698.4,
                                         "ma200":  670.91
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  692.37,
                                         "ma200":  675.81
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  680.9,
                                         "ma200":  679.14
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  661.8,
                                         "ma200":  679.62
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 3분기 GDP 4.3% 상향, S\u0026P 500 실적 신뢰 확인",
                                      "source":  "경제 브리핑",
                                      "publishedAt":  "11.25 21:35",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "미국 대형주 전반의 이익 성장세 지지",
                                      "url":  "https://news.google.com/search?q=VOO%20S%26P500%20%EB%AF%B8%EA%B5%AD%20GDP%20%EC%8B%A4%EC%A0%81\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "공포지수 15 진입… 과거 극단적 공포 구간서 중기 반등 우세",
                                      "source":  "마켓 통계",
                                      "publishedAt":  "11.25 14:20",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "적립식 투자자에게 유리한 평균단가 구간",
                                      "url":  "https://news.google.com/search?q=S%26P500%20%EA%B3%B5%ED%8F%AC%ED%83%90%EC%9A%95%EC%A7%80%EC%88%98%20%EB%B0%98%EB%93%B1\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "관세 우려와 12월 금리 경계에 미 증시 11월 약세",
                                      "source":  "월가 데일리",
                                      "publishedAt":  "11.25 07:45",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "단기 출렁임 대비해 분할 진입 필요",
                                      "url":  "https://news.google.com/search?q=%EB%AF%B8%EA%B5%AD%20%EC%A6%9D%EC%8B%9C%20%EA%B4%80%EC%84%B8%2012%EC%9B%94%20FOMC%20S%26P500\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "하락장 속 VOO·VTI 저보수 지수 ETF로 기관·개인 자금 유입",
                                      "source":  "ETF 플로우",
                                      "publishedAt":  "11.24 19:10",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "장기 저가 매수 수급이 꾸준히 유입 중",
                                      "url":  "https://news.google.com/search?q=VOO%20ETF%20%EC%9E%90%EA%B8%88%20%EC%9C%A0%EC%9E%85\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  76,
                     "flowLabel":  "강한 순매수",
                     "priceZones":  {
                                        "buyLow":  600.19,
                                        "buyHigh":  642.53,
                                        "fairHigh":  677.45,
                                        "overPrice":  677.45,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "VTI",
                     "name":  "Vanguard Total Stock Market",
                     "krName":  "미국 전체주식 3,600",
                     "category":  "대표지수",
                     "expenseRatio":  "0.03%",
                     "dividendYield":  "1.22%",
                     "forwardPE":  "20.1배",
                     "price":  353.84,
                     "changePct":  -0.61,
                     "return1M":  -3.5,
                     "return3M":  1.4,
                     "return1Y":  16.9,
                     "high52w":  372.5,
                     "low52w":  298.6,
                     "mddFromHigh":  -5.01,
                     "rsi14":  38.6,
                     "ma200":  340.8,
                     "ma200DiffPct":  3.83,
                     "score":  74,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "strategy":  "3~5회 분할 매수",
                     "entryRatio":  "1회 25%",
                     "riskLevel":  2,
                     "compareTip":  "VOO(대형주 500개)에 미국 중소형주 3,100개까지 함께 담고 싶을 때 선택하세요.",
                     "actionSummary":  "미국 대형·중소형주 전체를 0.03% 보수로 나눠 담기 좋아요.",
                     "breakdown":  {
                                       "valuation":  74,
                                       "technical":  76,
                                       "newsSentiment":  70,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "미국 3,600개 기업 초분산 투자",
                                         "미국 내수 성장(GDP 4.3%) 직접 수혜",
                                         "연 0.03% 최저 보수 · 고점 대비 -5%"
                                     ],
                     "bearFactors":  [
                                         "금리 상승 시 중소형주 이자 부담",
                                         "단기 증시 변동성(VIX 28) 노출"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  304.8,
                                         "ma200":  304.8
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  310.55,
                                         "ma200":  307.68
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  311.92,
                                         "ma200":  309.09
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  313.75,
                                         "ma200":  310.26
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  316.67,
                                         "ma200":  311.54
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  320.85,
                                         "ma200":  313.09
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  325.26,
                                         "ma200":  314.83
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  331.73,
                                         "ma200":  316.94
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  335.07,
                                         "ma200":  318.96
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  336.2,
                                         "ma200":  320.68
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  338.25,
                                         "ma200":  322.28
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  338.99,
                                         "ma200":  325.39
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  342.08,
                                         "ma200":  328.25
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  346.53,
                                         "ma200":  331.4
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  352,
                                         "ma200":  334.88
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  356.26,
                                         "ma200":  338.47
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  358.02,
                                         "ma200":  341.85
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  359.97,
                                         "ma200":  345.01
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  359.41,
                                         "ma200":  347.53
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  360.16,
                                         "ma200":  349.81
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  364.27,
                                         "ma200":  352.36
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  370.06,
                                         "ma200":  355.25
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  372.5,
                                         "ma200":  358.3
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  370.67,
                                         "ma200":  360.9
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  361.39,
                                         "ma200":  362.25
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  353.84,
                                         "ma200":  362.41
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 내수 경기 호조, 중소형주까지 담은 VTI 분산 매력 부각",
                                      "source":  "미국 증시",
                                      "publishedAt":  "11.25 18:10",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "대형주 편중을 완화하며 내수 성장 수혜",
                                      "url":  "https://news.google.com/search?q=VTI%20%EB%AF%B8%EA%B5%AD%20%EC%A0%84%EC%B2%B4%EC%A3%BC%EC%8B%9D%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "연준 금리 경계에 중소형주 변동성 확대, 적립식 접근 유효",
                                      "source":  "마켓 리포트",
                                      "publishedAt":  "11.24 13:20",
                                      "sentiment":  "negative",
                                      "impactLevel":  "보통",
                                      "summary":  "고금리 구간에선 분할 매수가 안정적",
                                      "url":  "https://news.google.com/search?q=%EB%AF%B8%EA%B5%AD%20%EC%A4%91%EC%86%8C%ED%98%95%EC%A3%BC%20%EA%B8%88%EB%A6%AC%20VTI\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "VOO vs VTI, 초저보수 0.03%로 미국 시장 장기 우상향 추종",
                                      "source":  "ETF 비교",
                                      "publishedAt":  "11.22 16:00",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "장기 수익률 99% 유사, 취향 따라 선택",
                                      "url":  "https://news.google.com/search?q=VOO%20VTI%20%EB%B9%84%EA%B5%90%20%EB%AF%B8%EA%B5%AD%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  58,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  320.35,
                                        "buyHigh":  342.7,
                                        "fairHigh":  361.32,
                                        "overPrice":  361.32,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "SPY",
                     "name":  "SPDR S\u0026P 500 ETF Trust",
                     "krName":  "S\u0026P 500 원조(최대거래)",
                     "category":  "대표지수",
                     "expenseRatio":  "0.09%",
                     "dividendYield":  "1.21%",
                     "forwardPE":  "20.8배",
                     "price":  706.99,
                     "changePct":  -0.65,
                     "return1M":  -3.7,
                     "return3M":  0.8,
                     "return1Y":  16.3,
                     "high52w":  745.2,
                     "low52w":  601.4,
                     "mddFromHigh":  -5.13,
                     "rsi14":  38,
                     "ma200":  682.1,
                     "ma200DiffPct":  3.65,
                     "score":  73,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "strategy":  "3~5회 분할 매수",
                     "entryRatio":  "1회 25%",
                     "riskLevel":  2,
                     "compareTip":  "단기 매매·옵션 유동성이 최고지만, 장기 적립은 SPLG(0.02%)·VOO(0.03%)가 보수 유리해요.",
                     "actionSummary":  "세계 최대 거래량의 S\u0026P 500 원조 ETF예요. 장기 보유라면 SPLG·VOO와 비교해 보세요.",
                     "breakdown":  {
                                       "valuation":  73,
                                       "technical":  77,
                                       "newsSentiment":  68,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "세계 최고 유동성으로 호가 스프레드 최소",
                                         "미국 3분기 GDP 4.3% · 대형주 이익 탄탄",
                                         "고점 대비 -5.1% 건전한 조정 구간"
                                     ],
                     "bearFactors":  [
                                         "운용보수 0.09%로 SPLG(0.02%) 대비 다소 높음",
                                         "12월 FOMC · 관세 단기 변동성"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  608.49,
                                         "ma200":  608.49
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  624.38,
                                         "ma200":  616.43
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  633.43,
                                         "ma200":  622.1
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  638.1,
                                         "ma200":  626.1
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  637.99,
                                         "ma200":  628.48
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  640.64,
                                         "ma200":  630.5
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  647.43,
                                         "ma200":  632.92
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  655.55,
                                         "ma200":  635.75
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  670.68,
                                         "ma200":  639.63
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  680.27,
                                         "ma200":  643.7
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  683.9,
                                         "ma200":  647.35
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  686.04,
                                         "ma200":  654.4
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  685.1,
                                         "ma200":  659.92
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  688.22,
                                         "ma200":  664.9
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  695.14,
                                         "ma200":  670.09
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  708.07,
                                         "ma200":  676.46
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  717.28,
                                         "ma200":  683.43
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  722.6,
                                         "ma200":  690.26
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  727.84,
                                         "ma200":  696.83
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  725.08,
                                         "ma200":  701.78
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  729.93,
                                         "ma200":  706.29
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  734.43,
                                         "ma200":  710.88
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  741.85,
                                         "ma200":  715.96
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  737.5,
                                         "ma200":  720.72
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  728.35,
                                         "ma200":  724.37
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  706.99,
                                         "ma200":  725.45
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 3분기 GDP 4.3% 상향에 SPY·VOO 등 S\u0026P 500 하방 지지",
                                      "source":  "월가 속보",
                                      "publishedAt":  "11.25 21:40",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "경기 침체 우려 완화로 대표 지수 신뢰 유지",
                                      "url":  "https://news.google.com/search?q=SPY%20S%26P500%20ETF%20%EB%AF%B8%EA%B5%AD%20%EC%A6%9D%EC%8B%9C\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "관세·금리 인상 경계 속 S\u0026P 500 11월 조정, 분할 매수 구간 평가",
                                      "source":  "마켓 브리핑",
                                      "publishedAt":  "11.25 08:10",
                                      "sentiment":  "negative",
                                      "impactLevel":  "보통",
                                      "summary":  "12월 FOMC 전후 변동성을 활용한 분할 접근 유리",
                                      "url":  "https://news.google.com/search?q=SPY%2012%EC%9B%94%20FOMC%20%EA%B4%80%EC%84%B8\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  45,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  641.17,
                                        "buyHigh":  685.58,
                                        "fairHigh":  722.84,
                                        "overPrice":  722.84,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "JEPI",
                     "name":  "JPMorgan Equity Premium Income",
                     "krName":  "미국 저변동 월배당",
                     "category":  "배당·인컴",
                     "expenseRatio":  "0.35%",
                     "dividendYield":  "7.85%",
                     "forwardPE":  "17.6배",
                     "price":  55.9,
                     "changePct":  0.18,
                     "return1M":  -0.9,
                     "return3M":  1.4,
                     "return1Y":  6.2,
                     "high52w":  58.9,
                     "low52w":  51.4,
                     "mddFromHigh":  -5.09,
                     "rsi14":  46.8,
                     "ma200":  55.2,
                     "ma200DiffPct":  1.27,
                     "score":  73,
                     "light":  "green",
                     "actionBadge":  "월배당 유리",
                     "strategy":  "분할 매수 · 월배당 재투자",
                     "entryRatio":  "1회 25%",
                     "riskLevel":  2,
                     "compareTip":  "더 높은 월배당(9~10%)과 나스닥 노출을 원하면 JEPQ, 안정성은 JEPI가 우위예요.",
                     "actionSummary":  "변동성(VIX 28)이 클수록 옵션 수익이 늘어 월배당에 유리해요.",
                     "breakdown":  {
                                       "valuation":  74,
                                       "technical":  72,
                                       "newsSentiment":  76,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "고변동성 장세에서 콜옵션 수익 확대",
                                         "연 7.85% 월배당으로 현금흐름 확보",
                                         "최근 1개월 -0.9%로 뛰어난 하락 방어"
                                     ],
                     "bearFactors":  [
                                         "증시 V자 급반등 시 상승폭 제한",
                                         "매월 분배금 배당소득세(15.4%) 발생"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  52.69,
                                         "ma200":  52.69
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  53.3,
                                         "ma200":  53
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  53.79,
                                         "ma200":  53.26
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  53.91,
                                         "ma200":  53.42
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  54,
                                         "ma200":  53.54
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  54.04,
                                         "ma200":  53.62
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  54.57,
                                         "ma200":  53.76
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  54.94,
                                         "ma200":  53.9
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  55.53,
                                         "ma200":  54.09
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  56.06,
                                         "ma200":  54.28
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  56.1,
                                         "ma200":  54.45
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  56.09,
                                         "ma200":  54.76
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  56.17,
                                         "ma200":  55.02
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  56.38,
                                         "ma200":  55.25
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  56.99,
                                         "ma200":  55.53
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  57.53,
                                         "ma200":  55.85
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  57.99,
                                         "ma200":  56.21
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  58.12,
                                         "ma200":  56.54
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  58.22,
                                         "ma200":  56.83
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  58.24,
                                         "ma200":  57.08
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  58.2,
                                         "ma200":  57.28
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  58.56,
                                         "ma200":  57.5
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  58.16,
                                         "ma200":  57.69
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  57.74,
                                         "ma200":  57.83
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  56.98,
                                         "ma200":  57.88
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  55.9,
                                         "ma200":  57.79
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "VIX 28 돌파, 커버드콜 월배당 JEPI 옵션 프리미엄 수혜 기대",
                                      "source":  "인컴 ETF",
                                      "publishedAt":  "11.25 15:30",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "변동성 확대로 월분배 재원 탄탄해짐",
                                      "url":  "https://news.google.com/search?q=JEPI%20%EC%9B%94%EB%B0%B0%EB%8B%B9%20ETF%20%EB%B3%80%EB%8F%99%EC%84%B1%20%EC%BB%A4%EB%B2%84%EB%93%9C%EC%BD%9C\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "11월 급락장 속 JEPI 낙폭 -1% 미만 방어, 현금흐름 자금 유입",
                                      "source":  "ETF 트렌드",
                                      "publishedAt":  "11.24 12:15",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "기술주 급락 피로감으로 방어형 수요 증가",
                                      "url":  "https://news.google.com/search?q=JEPI%20%EB%B0%A9%EC%96%B4%EB%A0%A5%20%EB%AF%B8%EA%B5%AD%20%EC%9B%94%EB%B0%B0%EB%8B%B9\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "급반등장에서는 상방 제한 구조, 지수 ETF와 병행 권장",
                                      "source":  "투자 가이드",
                                      "publishedAt":  "11.21 09:40",
                                      "sentiment":  "neutral",
                                      "impactLevel":  "보통",
                                      "summary":  "SPLG·QQQM과 섞으면 성장·현금흐름 균형",
                                      "url":  "https://news.google.com/search?q=JEPI%20%EC%BB%A4%EB%B2%84%EB%93%9C%EC%BD%9C%20%EC%9E%A5%EB%8B%A8%EC%A0%90\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  72,
                     "flowLabel":  "강한 순매수",
                     "priceZones":  {
                                        "buyLow":  51.89,
                                        "buyHigh":  54.19,
                                        "fairHigh":  57.13,
                                        "overPrice":  57.13,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "TLT",
                     "name":  "iShares 20+ Year Treasury Bond",
                     "krName":  "미국 20년+ 장기국채",
                     "category":  "채권·금",
                     "expenseRatio":  "0.15%",
                     "dividendYield":  "4.42%",
                     "forwardPE":  "-",
                     "price":  81.85,
                     "changePct":  0.94,
                     "return1M":  2.8,
                     "return3M":  -1.9,
                     "return1Y":  -6.4,
                     "high52w":  94.2,
                     "low52w":  78.4,
                     "mddFromHigh":  -13.11,
                     "rsi14":  54.6,
                     "ma200":  85.1,
                     "ma200DiffPct":  -3.82,
                     "score":  72,
                     "light":  "green",
                     "actionBadge":  "방어·분할 유리",
                     "strategy":  "3~5회 분할 · 주식 헤지",
                     "entryRatio":  "1회 20%",
                     "riskLevel":  3,
                     "compareTip":  "원금 변동이 싫다면 SGOV(초단기), 향후 금리 하락 시 시세차익까지 노리면 TLT예요.",
                     "actionSummary":  "연 4.4% 이자를 받으며 증시 급락을 방어(헤지)하기 좋은 구간이에요.",
                     "breakdown":  {
                                       "valuation":  78,
                                       "technical":  66,
                                       "newsSentiment":  76,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "주식 급락 시 안전자산 자금 유입",
                                         "연 4.42% 높은 월배당 이자 수익",
                                         "52주 저점($78.4) 근접해 가격 메리트"
                                     ],
                     "bearFactors":  [
                                         "12월 금리 인상 시 장기금리 재상승 위험",
                                         "만기가 길어 금리 변동에 가격 출렁임 큼"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  86.85,
                                         "ma200":  86.85
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  87.69,
                                         "ma200":  87.27
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  88.54,
                                         "ma200":  87.69
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  90.01,
                                         "ma200":  88.27
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  90.57,
                                         "ma200":  88.73
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  90.67,
                                         "ma200":  89.06
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  90.87,
                                         "ma200":  89.31
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  90.44,
                                         "ma200":  89.45
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  91.2,
                                         "ma200":  89.65
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  92.03,
                                         "ma200":  89.89
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  92.88,
                                         "ma200":  90.16
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  93.61,
                                         "ma200":  90.77
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  94.14,
                                         "ma200":  91.36
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  93.73,
                                         "ma200":  91.83
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  93.75,
                                         "ma200":  92.17
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  92.66,
                                         "ma200":  92.36
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  91.57,
                                         "ma200":  92.44
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  91.1,
                                         "ma200":  92.46
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  90.72,
                                         "ma200":  92.49
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  89.93,
                                         "ma200":  92.37
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  88.34,
                                         "ma200":  92.04
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  86.51,
                                         "ma200":  91.46
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  84.96,
                                         "ma200":  90.67
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  83.76,
                                         "ma200":  89.73
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  83.13,
                                         "ma200":  88.77
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  81.85,
                                         "ma200":  87.68
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "증시 투매 속 미 국채 피난, 10년물 4.84% 하락에 TLT 반등",
                                      "source":  "채권 속보",
                                      "publishedAt":  "11.25 06:30",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "주식 손실을 방어하는 안전자산 역할 확인",
                                      "url":  "https://news.google.com/search?q=TLT%20%EB%AF%B8%EA%B5%AD%20%EC%9E%A5%EA%B8%B0%EA%B5%AD%EC%B1%84%20%EA%B8%88%EB%A6%AC%20%EC%95%88%EC%A0%84%EC%9E%90%EC%82%B0\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "월 4.4% 이자 받으며 내년 경기 둔화 대비, 장기채 헤지 수요 증가",
                                      "source":  "채권 전략",
                                      "publishedAt":  "11.24 18:00",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "고금리 이자 수취와 향후 금리 하락 대비",
                                      "url":  "https://news.google.com/search?q=TLT%20%EC%9B%94%EB%B0%B0%EB%8B%B9%20%EC%9E%A5%EA%B8%B0%EC%B1%84%20%ED%88%AC%EC%9E%90\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "물가 3.7% 고착화와 12월 인상 경계, 채권 반등폭 제한",
                                      "source":  "거시경제",
                                      "publishedAt":  "11.24 10:15",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "단기 금리 5% 재돌파 위험에 분할 접근",
                                      "url":  "https://news.google.com/search?q=%EB%AF%B8%EA%B5%AD%20%EC%9D%B8%ED%94%8C%EB%A0%88%EC%9D%B4%EC%85%98%20%EA%B5%AD%EC%B1%84%20%EA%B8%88%EB%A6%AC%20TLT\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  78,
                     "flowLabel":  "강한 순매수",
                     "priceZones":  {
                                        "buyLow":  79.99,
                                        "buyHigh":  85.95,
                                        "fairHigh":  91.37,
                                        "overPrice":  91.37,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간"
                                    }
                 },
                 {
                     "ticker":  "JEPQ",
                     "name":  "JPMorgan Nasdaq Equity Premium",
                     "krName":  "나스닥 고배당 월배당",
                     "category":  "배당·인컴",
                     "expenseRatio":  "0.35%",
                     "dividendYield":  "9.85%",
                     "forwardPE":  "24.5배",
                     "price":  53.06,
                     "changePct":  -0.82,
                     "return1M":  -4.1,
                     "return3M":  -0.4,
                     "return1Y":  9.8,
                     "high52w":  57.9,
                     "low52w":  45.2,
                     "mddFromHigh":  -8.36,
                     "rsi14":  39.4,
                     "ma200":  51.8,
                     "ma200DiffPct":  2.43,
                     "score":  68,
                     "light":  "green",
                     "actionBadge":  "고배당 분할 유리",
                     "strategy":  "4회 분할 · 배당 재투자",
                     "entryRatio":  "1회 20%",
                     "riskLevel":  3,
                     "compareTip":  "나스닥에 투자하되 매달 약 9~10%대 현금흐름을 원할 때(성장은 QQQM 우위).",
                     "actionSummary":  "나스닥 조정으로 고점 대비 -8.4% 할인 중이며, VIX 급등으로 월배당 재원이 커졌어요.",
                     "breakdown":  {
                                       "valuation":  72,
                                       "technical":  74,
                                       "newsSentiment":  58,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "연 9.8%대 높은 월배당 현금흐름",
                                         "나스닥 변동성 확대 → 옵션 프리미엄 증가",
                                         "고점 대비 -8.4% · 200일선 위 지지"
                                     ],
                     "bearFactors":  [
                                         "나스닥 급락 시 원금 하락 노출 (JEPI보다 변동 큼)",
                                         "급반등 시 QQQM 대비 주가 상승폭 제한"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  48.67,
                                         "ma200":  48.67
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  49.5,
                                         "ma200":  49.08
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  49.88,
                                         "ma200":  49.35
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  50.11,
                                         "ma200":  49.54
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  50.19,
                                         "ma200":  49.67
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  50.5,
                                         "ma200":  49.81
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  51.64,
                                         "ma200":  50.07
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  52.43,
                                         "ma200":  50.36
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  52.93,
                                         "ma200":  50.65
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  53.34,
                                         "ma200":  50.92
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  53.34,
                                         "ma200":  51.14
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  53.41,
                                         "ma200":  51.57
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  53.51,
                                         "ma200":  51.93
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  54.46,
                                         "ma200":  52.35
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  55.34,
                                         "ma200":  52.83
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  55.91,
                                         "ma200":  53.35
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  56.56,
                                         "ma200":  53.9
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  56.59,
                                         "ma200":  54.35
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  56.55,
                                         "ma200":  54.72
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  56.54,
                                         "ma200":  55.05
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  57.22,
                                         "ma200":  55.4
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  57.9,
                                         "ma200":  55.82
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  57.15,
                                         "ma200":  56.16
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  56.35,
                                         "ma200":  56.42
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  54.88,
                                         "ma200":  56.45
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  53.06,
                                         "ma200":  56.25
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "나스닥 변동성 확대에 JEPQ 옵션 수익 급증, 연 9%대 월배당 주목",
                                      "source":  "월배당 리포트",
                                      "publishedAt":  "11.25 16:20",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "하락장에서도 높은 월분배금으로 손실 완충",
                                      "url":  "https://news.google.com/search?q=JEPQ%20%EB%82%98%EC%8A%A4%EB%8B%A5%20%EC%9B%94%EB%B0%B0%EB%8B%B9%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "빅테크 조정으로 JEPQ 주가도 소폭 하락, 분할 매수 기회 평가",
                                      "source":  "ETF 분석",
                                      "publishedAt":  "11.24 14:45",
                                      "sentiment":  "neutral",
                                      "impactLevel":  "보통",
                                      "summary":  "원금 변동 감안해 SCHD·JEPI와 분산 보유 권장",
                                      "url":  "https://news.google.com/search?q=JEPQ%20JEPI%20%EB%B9%84%EA%B5%90%20%EB%AF%B8%EA%B5%AD%20%EC%9B%94%EB%B0%B0%EB%8B%B9\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "기술주 급락장 지속 시 커버드콜도 하방 노출 유의",
                                      "source":  "투자 주의",
                                      "publishedAt":  "11.23 11:10",
                                      "sentiment":  "negative",
                                      "impactLevel":  "보통",
                                      "summary":  "일괄 매수보다 나스닥 과매도 구간 분할 접근",
                                      "url":  "https://news.google.com/search?q=JEPQ%20%ED%95%98%EB%9D%BD%EC%9E%A5%20%EB%A6%AC%EC%8A%A4%ED%81%AC\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  42,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  48.69,
                                        "buyHigh":  52.32,
                                        "fairHigh":  56.16,
                                        "overPrice":  56.16,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "QQQM",
                     "name":  "Invesco NASDAQ 100 ETF",
                     "krName":  "나스닥 100 저보수 미니",
                     "category":  "기술·반도체",
                     "expenseRatio":  "0.15%",
                     "dividendYield":  "0.60%",
                     "forwardPE":  "25.9배",
                     "price":  262.78,
                     "changePct":  -1.42,
                     "return1M":  -6.7,
                     "return3M":  -1.4,
                     "return1Y":  19.1,
                     "high52w":  288.4,
                     "low52w":  215.2,
                     "mddFromHigh":  -8.88,
                     "rsi14":  33.6,
                     "ma200":  252.9,
                     "ma200DiffPct":  3.91,
                     "score":  65,
                     "light":  "yellow",
                     "actionBadge":  "과매도 · 분할",
                     "strategy":  "5회 분할 매수",
                     "entryRatio":  "1회 15~20%",
                     "riskLevel":  3,
                     "compareTip":  "QQQ($632·보수 0.20%)와 완전 동일 지수! 장기 적립식은 QQQM(0.15%)이 유리해요.",
                     "actionSummary":  "QQQ의 저보수 버전이에요. RSI 33 과매도지만 12월 금리 전까지 천천히 나눠 사세요.",
                     "breakdown":  {
                                       "valuation":  66,
                                       "technical":  80,
                                       "newsSentiment":  42,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "QQQ 대비 연 보수 0.05%p 저렴 + 1주 가격 절반 이하",
                                         "고점 대비 -8.9% · RSI 33.6 과매도 진입",
                                         "200일선($252.9) 지지대 근접"
                                     ],
                     "bearFactors":  [
                                         "AI 설비투자 수익성 논쟁으로 단기 투심 위축",
                                         "12월 연준 금리 인상 경계 · 관세 리스크"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  218.23,
                                         "ma200":  218.23
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  222.33,
                                         "ma200":  220.28
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  228.2,
                                         "ma200":  222.92
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  234.46,
                                         "ma200":  225.8
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  239.94,
                                         "ma200":  228.63
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  243.51,
                                         "ma200":  231.11
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  244.74,
                                         "ma200":  233.06
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  244.28,
                                         "ma200":  234.46
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  247.62,
                                         "ma200":  235.92
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  250.75,
                                         "ma200":  237.41
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  256.13,
                                         "ma200":  239.11
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  261.63,
                                         "ma200":  243.05
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  266.89,
                                         "ma200":  247.1
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  266.58,
                                         "ma200":  250.59
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  267.81,
                                         "ma200":  253.63
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  268.11,
                                         "ma200":  256.19
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  271.58,
                                         "ma200":  258.74
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  277.25,
                                         "ma200":  261.69
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  282.43,
                                         "ma200":  265.16
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  285.7,
                                         "ma200":  268.62
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  288.16,
                                         "ma200":  272.02
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  287.33,
                                         "ma200":  274.86
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  280.81,
                                         "ma200":  276.6
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  273.88,
                                         "ma200":  277.24
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  268.19,
                                         "ma200":  277.39
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  262.78,
                                         "ma200":  276.93
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "장기 투자자 QQQ 대신 QQQM 선택 가속… 0.15% 저보수 매력",
                                      "source":  "ETF 비교",
                                      "publishedAt":  "11.25 18:30",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "동일 나스닥 100 추종에 보수 절감 + 소액 적립 최적화",
                                      "url":  "https://news.google.com/search?q=QQQM%20QQQ%20%EC%B0%A8%EC%9D%B4%20%EB%82%98%EC%8A%A4%EB%8B%A5100%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "AI 투자 수익성 의구심에 나스닥 기술주 11월 조정",
                                      "source":  "월가 뉴스",
                                      "publishedAt":  "11.25 23:05",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "단기 변동성 커져 12월 FOMC 전후 분할 매수 유리",
                                      "url":  "https://news.google.com/search?q=QQQM%20%EB%82%98%EC%8A%A4%EB%8B%A5%20%EA%B8%B0%EC%88%A0%EC%A3%BC%20%EC%A1%B0%EC%A0%95\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "나스닥 100 RSI 33대 과매도 도달, 중기 분할 매수 구간 진입",
                                      "source":  "차트 분석",
                                      "publishedAt":  "11.25 11:20",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "200일 이동평균선 부근 반등 지지력 주목",
                                      "url":  "https://news.google.com/search?q=QQQM%20RSI%20%EA%B3%BC%EB%A7%A4%EB%8F%84%20%EB%B6%84%ED%95%A0%EB%A7%A4%EC%88%98\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  22,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  237.73,
                                        "buyHigh":  255.43,
                                        "fairHigh":  279.75,
                                        "overPrice":  279.75,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "GLD",
                     "name":  "SPDR Gold Shares",
                     "krName":  "국제 금 현물 ETF",
                     "category":  "채권·금",
                     "expenseRatio":  "0.40%",
                     "dividendYield":  "0.00%",
                     "forwardPE":  "-",
                     "price":  333.6,
                     "changePct":  -1.12,
                     "return1M":  -4.2,
                     "return3M":  5.4,
                     "return1Y":  26.8,
                     "high52w":  359.8,
                     "low52w":  258.1,
                     "mddFromHigh":  -7.28,
                     "rsi14":  43.5,
                     "ma200":  312.4,
                     "ma200DiffPct":  6.79,
                     "score":  64,
                     "light":  "yellow",
                     "actionBadge":  "중립 · 분산",
                     "strategy":  "포트폴리오 5~10% 분산",
                     "entryRatio":  "1회 20%",
                     "riskLevel":  2,
                     "compareTip":  "이자는 없지만 물가(3.7%)·관세 불안을 방어하는 보험 역할로 소량 보유하세요.",
                     "actionSummary":  "단기 차익실현 조정 중. 인플레이션·관세 방어용 소액 분산이 적절해요.",
                     "breakdown":  {
                                       "valuation":  62,
                                       "technical":  68,
                                       "newsSentiment":  54,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "고점 대비 -7.3% 건강한 조정 구간",
                                         "물가 3.7% · 관세 갈등 속 헤지 가치",
                                         "각국 중앙은행 금 매수 기조 유지"
                                     ],
                     "bearFactors":  [
                                         "증시 급락 시 현금화(마진콜) 매도 압력",
                                         "강달러·금리 인상 우려는 무이자 금에 부담"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  258.46,
                                         "ma200":  258.46
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  271.44,
                                         "ma200":  264.95
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  280.25,
                                         "ma200":  270.05
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  284.35,
                                         "ma200":  273.62
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  286.81,
                                         "ma200":  276.26
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  288.21,
                                         "ma200":  278.25
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  290.61,
                                         "ma200":  280.02
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  295.77,
                                         "ma200":  281.99
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  301.38,
                                         "ma200":  284.14
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  310.26,
                                         "ma200":  286.75
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  316.69,
                                         "ma200":  289.48
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  319.41,
                                         "ma200":  295.02
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  321.01,
                                         "ma200":  299.52
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  321.93,
                                         "ma200":  303.31
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  323.38,
                                         "ma200":  306.86
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  329.38,
                                         "ma200":  310.73
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  337.6,
                                         "ma200":  315.22
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  345.42,
                                         "ma200":  320.2
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  349.06,
                                         "ma200":  325.05
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  349.69,
                                         "ma200":  329.44
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  351.39,
                                         "ma200":  333.18
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  352.68,
                                         "ma200":  336.45
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  357.28,
                                         "ma200":  339.89
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  350.12,
                                         "ma200":  342.54
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  344.85,
                                         "ma200":  344.62
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  333.6,
                                         "ma200":  345.55
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "국제 금값 단기 후퇴… 증시 마진콜 청산 및 강달러 영향",
                                      "source":  "원자재",
                                      "publishedAt":  "11.25 19:45",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "주식 손실 메우기용 단기 매도세 유입",
                                      "url":  "https://news.google.com/search?q=GLD%20%EA%B5%AD%EC%A0%9C%20%EA%B8%88%EC%8B%9C%EC%84%B8%20%ED%95%98%EB%9D%BD%20%EB%8B%AC%EB%9F%AC\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "관세 갈등·고물가 환경 속 금의 중장기 헤지 가치 재부각",
                                      "source":  "자산배분",
                                      "publishedAt":  "11.24 14:30",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "포트폴리오 5~10% 분산 방어용으로 유효",
                                      "url":  "https://news.google.com/search?q=%EA%B8%88%20ETF%20GLD%20%EC%9D%B8%ED%94%8C%EB%A0%88%EC%9D%B4%EC%85%98%20%ED%97%A4%EC%A7%80\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "신흥국 중앙은행 금 매입 지속, 200일선 중기 지지력 기대",
                                      "source":  "원자재 리포트",
                                      "publishedAt":  "11.22 11:00",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "구조적 수요가 급락 하방을 받쳐줌",
                                      "url":  "https://news.google.com/search?q=%EC%A4%91%EC%95%99%EC%9D%80%ED%96%89%20%EA%B8%88%20%EB%A7%A4%EC%9E%85%20GLD\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  -18,
                     "flowLabel":  "매수·매도 균형",
                     "priceZones":  {
                                        "buyLow":  293.66,
                                        "buyHigh":  315.52,
                                        "fairHigh":  349.01,
                                        "overPrice":  349.01,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "QQQ",
                     "name":  "Invesco QQQ Trust",
                     "krName":  "나스닥 100 대표",
                     "category":  "기술·반도체",
                     "expenseRatio":  "0.20%",
                     "dividendYield":  "0.58%",
                     "forwardPE":  "25.9배",
                     "price":  632.5,
                     "changePct":  -1.45,
                     "return1M":  -6.8,
                     "return3M":  -1.5,
                     "return1Y":  18.9,
                     "high52w":  694.2,
                     "low52w":  518.4,
                     "mddFromHigh":  -8.89,
                     "rsi14":  33.4,
                     "ma200":  609.1,
                     "ma200DiffPct":  3.84,
                     "score":  62,
                     "light":  "yellow",
                     "actionBadge":  "중립 · 분할",
                     "strategy":  "5회 분할 매수",
                     "entryRatio":  "1회 15%",
                     "riskLevel":  3,
                     "compareTip":  "장기 보유 목적이시면 똑같은 지수에 보수가 더 싼 QQQM($262·0.15%)을 추천해요.",
                     "actionSummary":  "RSI 33 과매도 구간이지만 12월 금리·AI 우려로 천천히 나눠 사세요.",
                     "breakdown":  {
                                       "valuation":  64,
                                       "technical":  80,
                                       "newsSentiment":  38,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "고점 대비 -8.9% · RSI 33 과매도 진입",
                                         "200일 이동평균선($609) 지지대 근접",
                                         "빅테크 클라우드·AI 매출 두 자릿수 성장"
                                     ],
                     "bearFactors":  [
                                         "AI 설비투자 수익화 지연 논쟁",
                                         "12월 연준 금리 인상 우려 직접 타격",
                                         "관세 이슈로 글로벌 기술주 변동성 확대"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  537.12,
                                         "ma200":  537.12
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  540.37,
                                         "ma200":  538.74
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  548.6,
                                         "ma200":  542.03
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  555.71,
                                         "ma200":  545.45
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  569.54,
                                         "ma200":  550.27
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  583.61,
                                         "ma200":  555.83
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  593.17,
                                         "ma200":  561.16
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  600.41,
                                         "ma200":  566.07
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  605.8,
                                         "ma200":  570.48
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  604.58,
                                         "ma200":  573.89
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  608.71,
                                         "ma200":  577.06
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  622.25,
                                         "ma200":  584.8
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  633.3,
                                         "ma200":  593.24
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  644,
                                         "ma200":  601.92
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  652.39,
                                         "ma200":  610.71
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  656.81,
                                         "ma200":  618.64
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  656.13,
                                         "ma200":  625.23
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  662,
                                         "ma200":  631.49
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  667.12,
                                         "ma200":  637.55
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  677.56,
                                         "ma200":  644.08
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  692.22,
                                         "ma200":  652.04
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  694.2,
                                         "ma200":  659.82
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  686.04,
                                         "ma200":  665.62
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  662.64,
                                         "ma200":  668.28
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  644.7,
                                         "ma200":  668.35
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  632.5,
                                         "ma200":  666.54
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "AI 투자 수익성 의구심에 나스닥 급락, 빅테크 차익실현",
                                      "source":  "월가 뉴스",
                                      "publishedAt":  "11.25 23:05",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "단기 과열 해소 과정으로 변동성 지속",
                                      "url":  "https://news.google.com/search?q=QQQ%20%EB%82%98%EC%8A%A4%EB%8B%A5%20%EA%B8%B0%EC%88%A0%EC%A3%BC%20AI%20%ED%88%AC%EC%9E%90%20%EC%A1%B0%EC%A0%95\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "연준 12월 금리 인상 경계, 성장주 밸류에이션 압박",
                                      "source":  "금리 속보",
                                      "publishedAt":  "11.25 17:50",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "FOMC 결과 확인 전까지 보수적 분할 유리",
                                      "url":  "https://news.google.com/search?q=%EB%82%98%EC%8A%A4%EB%8B%A5%20QQQ%20%EC%97%B0%EC%A4%80%20%EA%B8%88%EB%A6%AC%20%EC%9D%B8%EC%83%81\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "나스닥 100 RSI 30대 초반, 단기 과매도 반등 구간 근접",
                                      "source":  "차트 분석",
                                      "publishedAt":  "11.25 11:20",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "200일선 부근 저가 매수세 유입 가능",
                                      "url":  "https://news.google.com/search?q=QQQ%20RSI%20%EA%B3%BC%EB%A7%A4%EB%8F%84%20%EB%B0%98%EB%93%B1\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "빅테크 클라우드·기업용 AI 매출 전년 대비 견조한 성장",
                                      "source":  "실적 리뷰",
                                      "publishedAt":  "11.23 19:00",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "주가 조정과 달리 핵심 실적은 견고",
                                      "url":  "https://news.google.com/search?q=%EB%AF%B8%EA%B5%AD%20%EB%B9%85%ED%85%8C%ED%81%AC%20%ED%81%B4%EB%9D%BC%EC%9A%B0%EB%93%9C%20AI%20%EC%8B%A4%EC%A0%81\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  -42,
                     "flowLabel":  "순매도 우위",
                     "priceZones":  {
                                        "buyLow":  572.55,
                                        "buyHigh":  615.19,
                                        "fairHigh":  673.37,
                                        "overPrice":  673.37,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "XLK",
                     "name":  "Technology Select Sector SPDR",
                     "krName":  "미국 테크 섹터",
                     "category":  "기술·반도체",
                     "expenseRatio":  "0.09%",
                     "dividendYield":  "0.68%",
                     "forwardPE":  "26.4배",
                     "price":  158.4,
                     "changePct":  -1.62,
                     "return1M":  -7.9,
                     "return3M":  -2.8,
                     "return1Y":  17.2,
                     "high52w":  177.2,
                     "low52w":  129.5,
                     "mddFromHigh":  -10.61,
                     "rsi14":  32.8,
                     "ma200":  154.9,
                     "ma200DiffPct":  2.26,
                     "score":  57,
                     "light":  "yellow",
                     "actionBadge":  "중립 · 관망",
                     "strategy":  "200일선 지지 확인 후 분할",
                     "entryRatio":  "1회 15%",
                     "riskLevel":  3,
                     "compareTip":  "QQQM보다 애플·MS·엔비디아 집중도가 높고 보수(0.09%)가 저렴해요.",
                     "actionSummary":  "고점 대비 10.6% 하락. 200일선($155) 지지 확인 후 접근하세요.",
                     "breakdown":  {
                                       "valuation":  62,
                                       "technical":  74,
                                       "newsSentiment":  34,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "고점 대비 -10.6% · RSI 32.8 과매도",
                                         "0.09% 저렴한 보수로 빅테크 핵심 투자"
                                     ],
                     "bearFactors":  [
                                         "상위 3개 종목 집중도가 높아 출렁임 큼",
                                         "금리 인상·관세 이슈에 민감한 섹터"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  137.1,
                                         "ma200":  137.1
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  138.92,
                                         "ma200":  138.01
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  140.01,
                                         "ma200":  138.68
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  141.47,
                                         "ma200":  139.38
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  143.89,
                                         "ma200":  140.28
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  148.31,
                                         "ma200":  141.62
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  151.77,
                                         "ma200":  143.07
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  153.17,
                                         "ma200":  144.33
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  154.5,
                                         "ma200":  145.46
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  154.68,
                                         "ma200":  146.38
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  155.6,
                                         "ma200":  147.22
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  157.65,
                                         "ma200":  149.09
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  160.97,
                                         "ma200":  151.09
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  163.98,
                                         "ma200":  153.27
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  166.75,
                                         "ma200":  155.57
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  167.66,
                                         "ma200":  157.73
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  168.6,
                                         "ma200":  159.58
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  168.67,
                                         "ma200":  161.11
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  170.11,
                                         "ma200":  162.65
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  172.74,
                                         "ma200":  164.31
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  175.91,
                                         "ma200":  166.24
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  177.2,
                                         "ma200":  168.2
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  174.9,
                                         "ma200":  169.77
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  168.42,
                                         "ma200":  170.45
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  162.13,
                                         "ma200":  170.28
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  158.4,
                                         "ma200":  169.52
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "빅테크 AI 자본지출 검증 국면, 테크 섹터 10% 조정",
                                      "source":  "테크 마켓",
                                      "publishedAt":  "11.25 21:00",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "고밸류 소프트웨어·하드웨어 전반 재조정",
                                      "url":  "https://news.google.com/search?q=XLK%20%EB%AF%B8%EA%B5%AD%20%EA%B8%B0%EC%88%A0%EC%A3%BC%20ETF%20%EC%A1%B0%EC%A0%95\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "주요 테크 기업 자사주 매입과 풍부한 현금, 하방 완충",
                                      "source":  "기업 실적",
                                      "publishedAt":  "11.24 17:20",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "대형주 현금창출력이 중기 펀더멘털 지지",
                                      "url":  "https://news.google.com/search?q=%EB%AF%B8%EA%B5%AD%20%EB%B9%85%ED%85%8C%ED%81%AC%20%EC%9E%90%EC%82%AC%EC%A3%BC%20%EB%A7%A4%EC%9E%85%20XLK\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "12월 FOMC 이후 금리 불확실성 해소 여부 주목",
                                      "source":  "섹터 전망",
                                      "publishedAt":  "11.23 14:10",
                                      "sentiment":  "neutral",
                                      "impactLevel":  "보통",
                                      "summary":  "방향성 확인 전 소액 분할 대응 권장",
                                      "url":  "https://news.google.com/search?q=XLK%2012%EC%9B%94%20FOMC%20%EA%B8%B0%EC%88%A0%EC%A3%BC%20%EC%A0%84%EB%A7%9D\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  -48,
                     "flowLabel":  "순매도 우위",
                     "priceZones":  {
                                        "buyLow":  145.61,
                                        "buyHigh":  156.45,
                                        "fairHigh":  171.88,
                                        "overPrice":  171.88,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "SOXX",
                     "name":  "iShares Semiconductor ETF",
                     "krName":  "미국 반도체 30",
                     "category":  "기술·반도체",
                     "expenseRatio":  "0.35%",
                     "dividendYield":  "0.74%",
                     "forwardPE":  "24.2배",
                     "price":  124.8,
                     "changePct":  -2.38,
                     "return1M":  -11.4,
                     "return3M":  -6.2,
                     "return1Y":  14.5,
                     "high52w":  149.6,
                     "low52w":  98.5,
                     "mddFromHigh":  -16.58,
                     "rsi14":  31.2,
                     "ma200":  127.4,
                     "ma200DiffPct":  -2.04,
                     "score":  46,
                     "light":  "red",
                     "actionBadge":  "변동성 주의",
                     "strategy":  "바닥 확인 후 소액 분할",
                     "entryRatio":  "1회 10%",
                     "riskLevel":  4,
                     "compareTip":  "SMH보다 종목 비중이 고르게 분산되어 있어 반도체 내에서는 상대적으로 덜 출렁여요.",
                     "actionSummary":  "가격은 많이 내렸지만 관세·자금 유출 악재가 겹쳐 바닥 확인이 필요해요.",
                     "breakdown":  {
                                       "valuation":  72,
                                       "technical":  62,
                                       "newsSentiment":  22,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "고점 대비 -16.6% · RSI 31 가격 메리트",
                                         "미국 핵심 반도체 30종목 고른 분산"
                                     ],
                     "bearFactors":  [
                                         "무역법 301조 관세로 공급망 직접 타격",
                                         "200일 이동평균선($127.4) 하향 이탈",
                                         "기관 단기 자금 유출 지속 중"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  107.48,
                                         "ma200":  107.48
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  109.71,
                                         "ma200":  108.6
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  112.53,
                                         "ma200":  109.91
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  116.81,
                                         "ma200":  111.63
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  120.01,
                                         "ma200":  113.31
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  123.62,
                                         "ma200":  115.03
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  125.27,
                                         "ma200":  116.49
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  125.77,
                                         "ma200":  117.65
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  126.39,
                                         "ma200":  118.62
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  127.45,
                                         "ma200":  119.5
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  130.82,
                                         "ma200":  120.53
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  134.21,
                                         "ma200":  122.96
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  136.75,
                                         "ma200":  125.42
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  139.37,
                                         "ma200":  127.86
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  140.15,
                                         "ma200":  129.98
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  140.38,
                                         "ma200":  131.83
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  140.44,
                                         "ma200":  133.36
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  142.47,
                                         "ma200":  134.93
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  145.92,
                                         "ma200":  136.76
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  149.59,
                                         "ma200":  138.87
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  149.6,
                                         "ma200":  140.88
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  146.6,
                                         "ma200":  142.32
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  140.25,
                                         "ma200":  142.87
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  133.28,
                                         "ma200":  142.55
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  128.61,
                                         "ma200":  141.57
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  124.8,
                                         "ma200":  140.18
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "백악관 무역법 301조 관세 검토, 반도체 공급망 직격탄 우려",
                                      "source":  "국제 무역",
                                      "publishedAt":  "11.25 22:30",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "수출 제약 및 제조 비용 상승 우려로 악재",
                                      "url":  "https://news.google.com/search?q=SOXX%20%EB%B0%98%EB%8F%84%EC%B2%B4%20ETF%20%EB%AF%B8%EA%B5%AD%20%EA%B4%80%EC%84%B8\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "엔비디아·AMD 급락… 미국 반도체 ETF 자금 유출 확대",
                                      "source":  "반도체 뉴스",
                                      "publishedAt":  "11.25 06:40",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "차익실현 매물 집중되며 200일선 이탈",
                                      "url":  "https://news.google.com/search?q=SOXX%20%EC%97%94%EB%B9%84%EB%94%94%EC%95%84%20AMD%20%EB%B0%98%EB%8F%84%EC%B2%B4%20ETF%20%ED%95%98%EB%9D%BD\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "단기 조정에도 내년 데이터센터 AI 가속기 수요 전망 견고",
                                      "source":  "테크 분석",
                                      "publishedAt":  "11.24 15:10",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "거품 해소 후 중장기 반등 여력 존재",
                                      "url":  "https://news.google.com/search?q=AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%20%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0%20%EC%88%98%EC%9A%94%20%EC%A0%84%EB%A7%9D\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "반도체 변동성 확대, 관세 윤곽 확인 후 분할 접근 권고",
                                      "source":  "투자 전략",
                                      "publishedAt":  "11.23 13:00",
                                      "sentiment":  "neutral",
                                      "impactLevel":  "보통",
                                      "summary":  "성급한 일괄 매수보다 추세 안정 확인",
                                      "url":  "https://news.google.com/search?q=%EB%AF%B8%EA%B5%AD%20%EB%B0%98%EB%8F%84%EC%B2%B4%20ETF%20%ED%88%AC%EC%9E%90%20%EC%A0%84%EB%9E%B5\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  -72,
                     "flowLabel":  "강한 순매도",
                     "priceZones":  {
                                        "buyLow":  119.76,
                                        "buyHigh":  128.67,
                                        "fairHigh":  145.11,
                                        "overPrice":  145.11,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간"
                                    }
                 },
                 {
                     "ticker":  "SMH",
                     "name":  "VanEck Semiconductor ETF",
                     "krName":  "글로벌 AI 반도체",
                     "category":  "기술·반도체",
                     "expenseRatio":  "0.35%",
                     "dividendYield":  "0.45%",
                     "forwardPE":  "25.8배",
                     "price":  434.2,
                     "changePct":  -2.65,
                     "return1M":  -12.6,
                     "return3M":  -5.8,
                     "return1Y":  21.4,
                     "high52w":  514.8,
                     "low52w":  342,
                     "mddFromHigh":  -15.66,
                     "rsi14":  30.8,
                     "ma200":  442.5,
                     "ma200DiffPct":  -1.88,
                     "score":  44,
                     "light":  "red",
                     "actionBadge":  "변동성 주의",
                     "strategy":  "추세 반등 확인 후 진입",
                     "entryRatio":  "관망 · 1회 10%",
                     "riskLevel":  4,
                     "compareTip":  "엔비디아·TSMC 집중도가 매우 높아 반등 탄력도 크지만 하락폭도 큽니다.",
                     "actionSummary":  "엔비디아·TSMC 집중도가 높아 관세 악재에 가장 민감해요. 확인 후 진입하세요.",
                     "breakdown":  {
                                       "valuation":  68,
                                       "technical":  58,
                                       "newsSentiment":  20,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "엔비디아·TSMC 글로벌 1등 기업 집중",
                                         "고점 대비 -15.7% · RSI 30.8 과매도"
                                     ],
                     "bearFactors":  [
                                         "반도체 ETF 중 단기 자금 유출 최대",
                                         "관세·아시아 파운드리 리스크 직접 노출",
                                         "200일선($442.5) 하회로 하락 추세 중"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  355.66,
                                         "ma200":  355.66
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  361.75,
                                         "ma200":  358.71
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  372.96,
                                         "ma200":  363.46
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  382.49,
                                         "ma200":  368.22
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  401.86,
                                         "ma200":  374.94
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  414.06,
                                         "ma200":  381.46
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  419.56,
                                         "ma200":  386.91
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  424.88,
                                         "ma200":  391.65
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  426.05,
                                         "ma200":  395.47
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  431.41,
                                         "ma200":  399.07
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  437.95,
                                         "ma200":  402.6
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  451.14,
                                         "ma200":  411.28
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  463.83,
                                         "ma200":  420.56
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  475.36,
                                         "ma200":  429.87
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  480.7,
                                         "ma200":  438.8
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  480.12,
                                         "ma200":  445.91
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  478.73,
                                         "ma200":  451.79
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  485.65,
                                         "ma200":  457.8
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  499.37,
                                         "ma200":  464.57
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  513.84,
                                         "ma200":  472.55
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  514.8,
                                         "ma200":  480.14
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  509.16,
                                         "ma200":  486.61
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  486.63,
                                         "ma200":  489.84
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  463.37,
                                         "ma200":  489.79
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  443.87,
                                         "ma200":  486.93
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  434.2,
                                         "ma200":  482.7
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "반도체 ETF SMH 자금 유출 가속, 엔비디아·TSMC 약세",
                                      "source":  "월가 속보",
                                      "publishedAt":  "11.25 22:50",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "AI 주도주 집중 구조로 하락폭 확대",
                                      "url":  "https://news.google.com/search?q=SMH%20%EB%B0%98%EB%8F%84%EC%B2%B4%20ETF%20%EC%97%94%EB%B9%84%EB%94%94%EC%95%84%20%EC%9E%90%EA%B8%88%20%EC%9C%A0%EC%B6%9C\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "미국 관세 예고에 아시아 파운드리·반도체 밸류체인 긴장",
                                      "source":  "국제 경제",
                                      "publishedAt":  "11.25 16:40",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "TSMC·ASML 비중이 높아 단기 경계감 커짐",
                                      "url":  "https://news.google.com/search?q=SMH%20TSMC%20%EB%AF%B8%EA%B5%AD%20%EA%B4%80%EC%84%B8%20%EB%B0%98%EB%8F%84%EC%B2%B4\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "AI 반도체 실적 성장은 유효, 조정 마무리 시 반등 후보 1순위",
                                      "source":  "테크 분석",
                                      "publishedAt":  "11.24 11:05",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "악재 진정 후 가장 빠른 반등 탄력 기대",
                                      "url":  "https://news.google.com/search?q=SMH%20AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%20%EC%9E%A5%EA%B8%B0%20%EC%A0%84%EB%A7%9D\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  -84,
                     "flowLabel":  "강한 순매도",
                     "priceZones":  {
                                        "buyLow":  415.95,
                                        "buyHigh":  446.92,
                                        "fairHigh":  499.36,
                                        "overPrice":  499.36,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간"
                                    }
                 },
                 {
                     "ticker":  "TQQQ",
                     "name":  "ProShares UltraPro QQQ (3x)",
                     "krName":  "나스닥 100 3배 레버리지",
                     "category":  "레버리지",
                     "expenseRatio":  "0.88%",
                     "dividendYield":  "0.92%",
                     "forwardPE":  "-",
                     "price":  46.19,
                     "changePct":  -4.35,
                     "return1M":  -20.8,
                     "return3M":  -9.4,
                     "return1Y":  34.2,
                     "high52w":  64.8,
                     "low52w":  31.5,
                     "mddFromHigh":  -28.72,
                     "rsi14":  29.5,
                     "ma200":  49.4,
                     "ma200DiffPct":  -6.5,
                     "score":  32,
                     "light":  "red",
                     "actionBadge":  "고위험 · 진입 자제",
                     "strategy":  "VIX 20 이하 안정 후 검토",
                     "entryRatio":  "관망 권장",
                     "riskLevel":  5,
                     "compareTip":  "VIX 28 고변동 장세에서는 횡보만 해도 원금이 녹아요. 일반 투자는 QQQM 권장.",
                     "actionSummary":  "VIX 28 고변동 구간에서 3배 레버리지는 음의 복리 손실이 커 진입을 자제하세요.",
                     "breakdown":  {
                                       "valuation":  58,
                                       "technical":  34,
                                       "newsSentiment":  20,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "고점 대비 -28.7% 급락 · RSI 29.5 극단 과매도",
                                         "강세장 전환 시 나스닥 3배 상승 탄력"
                                     ],
                     "bearFactors":  [
                                         "VIX 28 고변동 구간에서 음의 복리(계좌 녹음) 심화",
                                         "200일선(-6.5%) 하향 이탈 · 하락 추세",
                                         "연 0.88% 높은 운용보수 및 12월 FOMC 리스크"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  34.58,
                                         "ma200":  34.58
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  36.28,
                                         "ma200":  35.43
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  37.55,
                                         "ma200":  36.14
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  39.17,
                                         "ma200":  36.89
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  42.25,
                                         "ma200":  37.97
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  45.33,
                                         "ma200":  39.19
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  47.19,
                                         "ma200":  40.34
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  47.8,
                                         "ma200":  41.27
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  47.77,
                                         "ma200":  41.99
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  48.02,
                                         "ma200":  42.59
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  50.14,
                                         "ma200":  43.28
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  51.76,
                                         "ma200":  44.84
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  54.74,
                                         "ma200":  46.52
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  57.27,
                                         "ma200":  48.31
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  57.71,
                                         "ma200":  50
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  58.26,
                                         "ma200":  51.45
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  58.6,
                                         "ma200":  52.66
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  59.8,
                                         "ma200":  53.81
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  61.61,
                                         "ma200":  55.06
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  63.54,
                                         "ma200":  56.5
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  64.8,
                                         "ma200":  58.02
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  62.86,
                                         "ma200":  59.18
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  58.67,
                                         "ma200":  59.81
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  53.58,
                                         "ma200":  59.7
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  48.36,
                                         "ma200":  58.89
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  46.19,
                                         "ma200":  57.84
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "VIX 28 급등에 3배 레버리지 TQQQ 한 달 -20% 급락, 변동성 경보",
                                      "source":  "월가 속보",
                                      "publishedAt":  "11.25 23:20",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "고변동 하락장에서 3배 추종 상품 손실 확대",
                                      "url":  "https://news.google.com/search?q=TQQQ%20%EB%82%98%EC%8A%A4%EB%8B%A5%203%EB%B0%B0%20%EB%A0%88%EB%B2%84%EB%A6%AC%EC%A7%80%20%EA%B8%89%EB%9D%BD\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "12월 금리 인상·관세 변수 앞둔 레버리지 ETF, 손절·현금관리 필수",
                                      "source":  "투자 경고",
                                      "publishedAt":  "11.25 14:10",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "VIX 20 이하 진정 전까지 QQQM 등 1배수 상품 안전",
                                      "url":  "https://news.google.com/search?q=TQQQ%20%EB%A6%AC%EC%8A%A4%ED%81%AC%2012%EC%9B%94%20FOMC\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "RSI 30 하회 단기 기술적 반등 기대감도 공존, 초소액 대응만",
                                      "source":  "트레이딩",
                                      "publishedAt":  "11.24 10:30",
                                      "sentiment":  "neutral",
                                      "impactLevel":  "보통",
                                      "summary":  "장기 적립보다 단기 반등 확인 후 소액 접근 영역",
                                      "url":  "https://news.google.com/search?q=TQQQ%20RSI%20%EA%B3%BC%EB%A7%A4%EB%8F%84\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  -64,
                     "flowLabel":  "강한 순매도",
                     "priceZones":  {
                                        "buyLow":  46.44,
                                        "buyHigh":  49.89,
                                        "fairHigh":  62.86,
                                        "overPrice":  62.86,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간"
                                    }
                 },
                 {
                     "ticker":  "VT",
                     "name":  "Vanguard Total World Stock ETF",
                     "krName":  "전 세계 주식 9,800",
                     "category":  "대표지수",
                     "expenseRatio":  "0.07%",
                     "dividendYield":  "1.85%",
                     "forwardPE":  "17.9배",
                     "price":  147.55,
                     "changePct":  -0.38,
                     "return1M":  -2.4,
                     "return3M":  1.8,
                     "return1Y":  14.8,
                     "high52w":  154.9,
                     "low52w":  124.2,
                     "mddFromHigh":  -4.74,
                     "rsi14":  41.5,
                     "ma200":  141.6,
                     "ma200DiffPct":  4.2,
                     "score":  76,
                     "light":  "green",
                     "actionBadge":  "글로벌 분산 유리",
                     "strategy":  "3~5회 분할 · 장기 적립",
                     "entryRatio":  "1회 25%",
                     "riskLevel":  2,
                     "compareTip":  "미국(62%) + 유럽·일본·신흥국(38%)까지 ETF 1개로 전 세계 경제에 투자해요.",
                     "actionSummary":  "미국 관세·단일국가 리스크를 줄이면서 전 세계 주식에 초분산 투자하기 좋아요.",
                     "breakdown":  {
                                       "valuation":  76,
                                       "technical":  74,
                                       "newsSentiment":  72,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "미국 외 유럽·아시아·신흥국까지 9,800개 기업 분산",
                                         "선행 PER 17.9배로 미국 단독(20.8배) 대비 밸류 부담 낮음",
                                         "연 0.07% 저보수 · 배당률 1.85%로 안정적"
                                     ],
                     "bearFactors":  [
                                         "강달러·관세 갈등 시 비미국 증시 단기 약세 가능",
                                         "미국 빅테크 단독 랠리 때는 VOO·QQQM보다 완만"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  130.28,
                                         "ma200":  130.28
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  131.1,
                                         "ma200":  130.69
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  131.55,
                                         "ma200":  130.98
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  132.06,
                                         "ma200":  131.25
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  133.69,
                                         "ma200":  131.74
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  135.25,
                                         "ma200":  132.32
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  137.48,
                                         "ma200":  133.06
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  139.47,
                                         "ma200":  133.86
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  141.25,
                                         "ma200":  134.68
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  141.42,
                                         "ma200":  135.36
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  141.06,
                                         "ma200":  135.87
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  142.16,
                                         "ma200":  136.95
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  143.62,
                                         "ma200":  138.09
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  145.45,
                                         "ma200":  139.36
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  147.77,
                                         "ma200":  140.78
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  149,
                                         "ma200":  142.18
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  149.5,
                                         "ma200":  143.47
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  148.77,
                                         "ma200":  144.5
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  149.88,
                                         "ma200":  145.44
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  150.28,
                                         "ma200":  146.26
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  152.89,
                                         "ma200":  147.31
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  154.71,
                                         "ma200":  148.55
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  154.9,
                                         "ma200":  149.71
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  153.54,
                                         "ma200":  150.61
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  150.21,
                                         "ma200":  151.04
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  147.55,
                                         "ma200":  151.02
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 기술주 변동성 커지며 전 세계 분산 ETF(VT) 자금 유입 증가",
                                      "source":  "ETF 플로우",
                                      "publishedAt":  "11.25 17:40",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "미국 편중 위험을 낮추려는 장기 적립 자금 유입",
                                      "url":  "https://news.google.com/search?q=VT%20%EC%A0%84%EC%84%B8%EA%B3%84%20%EC%A3%BC%EC%8B%9D%20ETF%20%EB%B6%84%EC%82%B0%ED%88%AC%EC%9E%90\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "글로벌 관세 우려 속 비미국 증시 단기 경계감, 장기 분할 유효",
                                      "source":  "글로벌 마켓",
                                      "publishedAt":  "11.24 15:20",
                                      "sentiment":  "neutral",
                                      "impactLevel":  "보통",
                                      "summary":  "특정 국가 리스크 회피 목적의 1개 완성형 포트폴리오",
                                      "url":  "https://news.google.com/search?q=VT%20VOO%20%EB%B9%84%EA%B5%90%20%EA%B8%80%EB%A1%9C%EB%B2%8C%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  64,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  133.1,
                                        "buyHigh":  142.51,
                                        "fairHigh":  150.25,
                                        "overPrice":  150.25,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "IEF",
                     "name":  "iShares 7-10 Year Treasury Bond",
                     "krName":  "미국 중기국채 7~10년",
                     "category":  "채권·금",
                     "expenseRatio":  "0.15%",
                     "dividendYield":  "4.30%",
                     "forwardPE":  "-",
                     "price":  92.36,
                     "changePct":  0.52,
                     "return1M":  1.5,
                     "return3M":  -0.6,
                     "return1Y":  -1.8,
                     "high52w":  97.4,
                     "low52w":  89.8,
                     "mddFromHigh":  -5.17,
                     "rsi14":  53.2,
                     "ma200":  93.4,
                     "ma200DiffPct":  -1.11,
                     "score":  75,
                     "light":  "green",
                     "actionBadge":  "중기채 균형 유리",
                     "strategy":  "주식 20% 헤지 분할 매수",
                     "entryRatio":  "1회 25%",
                     "riskLevel":  2,
                     "compareTip":  "TLT(20년+)는 변동성이 너무 크고 SGOV(초단기)는 차익이 없을 때, 가장 균형 잡힌 중기국채예요.",
                     "actionSummary":  "10년물 금리 4.85%의 높은 이자를 받으면서 TLT보다 변동성이 절반 이하로 안정적이에요.",
                     "breakdown":  {
                                       "valuation":  77,
                                       "technical":  72,
                                       "newsSentiment":  76,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "10년물 4.85% 고금리 구간 · 연 4.3% 월분배 이자",
                                         "장기채(TLT) 대비 가격 출렁임이 절반 수준으로 안정",
                                         "증시 급락 시 국채 안전자산 유입 수혜"
                                     ],
                     "bearFactors":  [
                                         "10년물 금리 5% 재돌파 시 단기 가격 소폭 하락 가능",
                                         "금리 급락 시 시세차익 폭은 TLT보다 작음"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  94.26,
                                         "ma200":  94.26
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  94.35,
                                         "ma200":  94.3
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  94.28,
                                         "ma200":  94.3
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  94.66,
                                         "ma200":  94.39
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  95.04,
                                         "ma200":  94.52
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  95.51,
                                         "ma200":  94.68
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  95.97,
                                         "ma200":  94.87
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  96.12,
                                         "ma200":  95.02
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  95.94,
                                         "ma200":  95.13
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  95.93,
                                         "ma200":  95.21
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  96.02,
                                         "ma200":  95.28
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  96.49,
                                         "ma200":  95.48
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  96.92,
                                         "ma200":  95.72
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  97.4,
                                         "ma200":  96
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  97.4,
                                         "ma200":  96.25
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  97.4,
                                         "ma200":  96.46
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  96.75,
                                         "ma200":  96.58
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  96.24,
                                         "ma200":  96.6
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  95.89,
                                         "ma200":  96.58
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  95.55,
                                         "ma200":  96.54
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  95.18,
                                         "ma200":  96.48
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  94.93,
                                         "ma200":  96.38
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  94.23,
                                         "ma200":  96.17
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  93.43,
                                         "ma200":  95.85
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  92.65,
                                         "ma200":  95.42
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  92.36,
                                         "ma200":  94.96
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 10년물 금리 4.85%대 진정… 중기국채 IEF 안정적 방어력 부각",
                                      "source":  "채권 리포트",
                                      "publishedAt":  "11.25 19:00",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "장기채 변동성이 부담스러운 투자자의 핵심 대안",
                                      "url":  "https://news.google.com/search?q=IEF%20%EB%AF%B8%EA%B5%AD%20%EC%A4%91%EA%B8%B0%EA%B5%AD%EC%B1%84%20TLT%20%EB%B9%84%EA%B5%90\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "물가 3.7% 고착화 속 중기 듀레이션 분산 전략 추천",
                                      "source":  "채권 전략",
                                      "publishedAt":  "11.24 11:30",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "단기(SGOV)·중기(IEF)·장기(TLT) 분할 보유 유리",
                                      "url":  "https://news.google.com/search?q=IEF%20%EB%AF%B8%EA%B5%AD%20%EA%B5%AD%EC%B1%84%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  66,
                     "flowLabel":  "강한 순매수",
                     "priceZones":  {
                                        "buyLow":  89.8,
                                        "buyHigh":  93.39,
                                        "fairHigh":  97.13,
                                        "overPrice":  97.13,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간"
                                    }
                 },
                 {
                     "ticker":  "SHY",
                     "name":  "iShares 1-3 Year Treasury Bond",
                     "krName":  "미국 단기국채 1~3년",
                     "category":  "채권·금",
                     "expenseRatio":  "0.15%",
                     "dividendYield":  "4.15%",
                     "forwardPE":  "-",
                     "price":  81.57,
                     "changePct":  0.08,
                     "return1M":  0.4,
                     "return3M":  0.9,
                     "return1Y":  3.8,
                     "high52w":  82.45,
                     "low52w":  80.7,
                     "mddFromHigh":  -1.07,
                     "rsi14":  51,
                     "ma200":  81.65,
                     "ma200DiffPct":  -0.1,
                     "score":  76,
                     "light":  "green",
                     "actionBadge":  "단기채 안정 유리",
                     "strategy":  "안전자산 · 수시 분할 매수",
                     "entryRatio":  "여유자금 50%",
                     "riskLevel":  1,
                     "compareTip":  "SGOV(0~3개월)보다 만기가 살짝 길어, 향후 금리 인하 시 소폭 가격 상승도 기대할 수 있어요.",
                     "actionSummary":  "미국 2년물 국채(4.62%)를 추종해 원금이 매우 안정적이고 월이자가 꼬박꼬박 나와요.",
                     "breakdown":  {
                                       "valuation":  79,
                                       "technical":  76,
                                       "newsSentiment":  76,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "미국 2년물 4.62% 고금리 수혜 · 연 4.15% 월배당",
                                         "52주 변동폭 ±1% 내외로 원금 방어력 최상위",
                                         "금리 인하 전환 시 SGOV보다 소폭의 자본차익 추가"
                                     ],
                     "bearFactors":  [
                                         "환율 하락 시 원화 환산 수익 감소 가능",
                                         "주식 강세장에서는 수익률이 연 4%대로 제한"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  81.09,
                                         "ma200":  81.09
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  81.17,
                                         "ma200":  81.13
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  81.28,
                                         "ma200":  81.18
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  81.43,
                                         "ma200":  81.24
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  81.58,
                                         "ma200":  81.31
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  81.66,
                                         "ma200":  81.37
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  81.71,
                                         "ma200":  81.42
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  81.74,
                                         "ma200":  81.46
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  81.77,
                                         "ma200":  81.49
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  81.86,
                                         "ma200":  81.53
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  81.99,
                                         "ma200":  81.57
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  82.11,
                                         "ma200":  81.66
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  82.22,
                                         "ma200":  81.76
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  82.3,
                                         "ma200":  81.85
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  82.3,
                                         "ma200":  81.93
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  82.35,
                                         "ma200":  82
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  82.37,
                                         "ma200":  82.07
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  82.3,
                                         "ma200":  82.12
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  82.26,
                                         "ma200":  82.17
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  82.27,
                                         "ma200":  82.21
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  82.15,
                                         "ma200":  82.24
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  82,
                                         "ma200":  82.24
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  81.88,
                                         "ma200":  82.22
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  81.68,
                                         "ma200":  82.17
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  81.62,
                                         "ma200":  82.11
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  81.57,
                                         "ma200":  82.04
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 2년물 금리 4.62% 고공행진, 단기국채 SHY·SGOV 자금 유입",
                                      "source":  "채권 속보",
                                      "publishedAt":  "11.25 16:50",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "고금리 장기화 구간에서 가장 안전한 이자 수익처",
                                      "url":  "https://news.google.com/search?q=SHY%20%EB%AF%B8%EA%B5%AD%20%EB%8B%A8%EA%B8%B0%EA%B5%AD%EC%B1%84%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "12월 FOMC 앞두고 단기채로 변동성 피난하는 투자자 증가",
                                      "source":  "ETF 트렌드",
                                      "publishedAt":  "11.24 14:10",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "현금 대기 및 포트폴리오 변동성 완충 역할",
                                      "url":  "https://news.google.com/search?q=SHY%20SGOV%20%EB%B9%84%EA%B5%90%20%EB%AF%B8%EA%B5%AD%20%EB%8B%A8%EA%B8%B0%EC%B1%84\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  68,
                     "flowLabel":  "강한 순매수",
                     "priceZones":  {
                                        "buyLow":  80.7,
                                        "buyHigh":  83.93,
                                        "fairHigh":  87.29,
                                        "overPrice":  87.29,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간"
                                    }
                 },
                 {
                     "ticker":  "XLE",
                     "name":  "Energy Select Sector SPDR Fund",
                     "krName":  "미국 에너지 · 석유 대표",
                     "category":  "채권·금",
                     "expenseRatio":  "0.09%",
                     "dividendYield":  "3.25%",
                     "forwardPE":  "13.8배",
                     "price":  61.1,
                     "changePct":  1.24,
                     "return1M":  5.4,
                     "return3M":  7.8,
                     "return1Y":  15.2,
                     "high52w":  62.8,
                     "low52w":  49.6,
                     "mddFromHigh":  -2.71,
                     "rsi14":  61.4,
                     "ma200":  56.2,
                     "ma200DiffPct":  8.72,
                     "score":  71,
                     "light":  "green",
                     "actionBadge":  "유가·전쟁 헤지",
                     "strategy":  "포트폴리오 5~10% 분산",
                     "entryRatio":  "1회 20%",
                     "riskLevel":  3,
                     "compareTip":  "유가·전쟁에 대비할 때 3배 레버리지(NRGU)보다 훨씬 안전하고 배당(3.25%)도 주는 1배수 정석 ETF예요.",
                     "actionSummary":  "WTI 유가 $83 돌파와 중동 긴장의 직접 수혜! PER 13.8배·배당 3.25%로 전쟁·인플레 헤지에 좋아요.",
                     "breakdown":  {
                                       "valuation":  76,
                                       "technical":  62,
                                       "newsSentiment":  80,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "WTI 국제유가 $83 돌파 · 중동 에너지 긴장 직접 수혜",
                                         "엑슨모빌·셰브론 등 초우량 석유기업 · 배당률 3.25%",
                                         "선행 PER 13.8배로 기술주 대비 현저히 저렴"
                                     ],
                     "bearFactors":  [
                                         "중동 긴장 완화 또는 경기 둔화로 유가 급락 시 동반 조정",
                                         "최근 1개월 +5.4% 상승해 단기 추격보다 분할 접근"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  52.41,
                                         "ma200":  52.41
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  53.11,
                                         "ma200":  52.76
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  54.18,
                                         "ma200":  53.23
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  54.95,
                                         "ma200":  53.66
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  55.6,
                                         "ma200":  54.05
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  56.06,
                                         "ma200":  54.38
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  55.83,
                                         "ma200":  54.59
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  55.96,
                                         "ma200":  54.76
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  56.24,
                                         "ma200":  54.93
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  57.28,
                                         "ma200":  55.16
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  58.03,
                                         "ma200":  55.42
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  58.55,
                                         "ma200":  55.98
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  59.05,
                                         "ma200":  56.52
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  59.03,
                                         "ma200":  56.96
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  58.88,
                                         "ma200":  57.32
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  58.97,
                                         "ma200":  57.63
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  59.79,
                                         "ma200":  57.96
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  60.59,
                                         "ma200":  58.4
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  61.01,
                                         "ma200":  58.86
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  61.53,
                                         "ma200":  59.34
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  61.53,
                                         "ma200":  59.72
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  61.38,
                                         "ma200":  60.03
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  61.7,
                                         "ma200":  60.31
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  61.91,
                                         "ma200":  60.57
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  62.8,
                                         "ma200":  60.92
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  61.1,
                                         "ma200":  61.12
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "WTI 유가 $83 돌파·중동 항로 긴장… 미국 에너지 ETF(XLE) 강세",
                                      "source":  "원자재 뉴스",
                                      "publishedAt":  "11.25 22:00",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "기술주 급락장 속 유가 상승 수혜로 뚜렷한 방어·상승 흐름",
                                      "url":  "https://news.google.com/search?q=XLE%20%EB%AF%B8%EA%B5%AD%20%EC%97%90%EB%84%88%EC%A7%80%20ETF%20%EA%B5%AD%EC%A0%9C%EC%9C%A0%EA%B0%80\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "미국 대형 석유기업 배당·자사주 매입 확대, 인플레 헤지 매력",
                                      "source":  "에너지 리포트",
                                      "publishedAt":  "11.24 15:40",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "고물가·전쟁 리스크를 상쇄하는 실물 기반 배당 자산",
                                      "url":  "https://news.google.com/search?q=XLE%20%EC%97%91%EC%8A%A8%EB%AA%A8%EB%B9%8C%20%EC%85%B0%EB%B8%8C%EB%A1%A0%20%EB%B0%B0%EB%8B%B9\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  62,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  52.83,
                                        "buyHigh":  56.76,
                                        "fairHigh":  60.92,
                                        "overPrice":  60.92,
                                        "status":  "추격 주의 구간",
                                        "light":  "red",
                                        "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                    }
                 },
                 {
                     "ticker":  "USO",
                     "name":  "United States Oil Fund",
                     "krName":  "WTI 국제유가 선물",
                     "category":  "채권·금",
                     "expenseRatio":  "0.60%",
                     "dividendYield":  "0.00%",
                     "forwardPE":  "-",
                     "price":  139.89,
                     "changePct":  1.68,
                     "return1M":  6.9,
                     "return3M":  9.2,
                     "return1Y":  18.4,
                     "high52w":  143.5,
                     "low52w":  112.4,
                     "mddFromHigh":  -2.52,
                     "rsi14":  64.2,
                     "ma200":  127.8,
                     "ma200DiffPct":  9.46,
                     "score":  59,
                     "light":  "yellow",
                     "actionBadge":  "유가 급등 · 분할",
                     "strategy":  "단기 헤지 · 소액 분할",
                     "entryRatio":  "1회 10~15%",
                     "riskLevel":  4,
                     "compareTip":  "장기 보유 시 선물 롤오버 비용(보수 0.60%)이 발생하므로 장기 헤지는 XLE(배당 3.25%·보수 0.09%)가 유리해요.",
                     "actionSummary":  "WTI 국제유가를 직접 추종해요. 최근 급등(RSI 64)으로 추격 매수보다 눌림목 단기 헤지가 적합해요.",
                     "breakdown":  {
                                       "valuation":  55,
                                       "technical":  54,
                                       "newsSentiment":  72,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "중동·해상 물류 위협 시 국제유가 상승에 즉각 연동",
                                         "인플레이션 재상승 국면에서 주식 손실 상쇄 효과"
                                     ],
                     "bearFactors":  [
                                         "연 0.60% 높은 보수 및 원유 선물 롤오버 비용(장기 보유 불리)",
                                         "단기 급등(고점 대비 -2.5%)으로 유가 진정 시 빠른 되돌림"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  116.9,
                                         "ma200":  116.9
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  120.15,
                                         "ma200":  118.52
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  122.13,
                                         "ma200":  119.73
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  123.61,
                                         "ma200":  120.7
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  124.4,
                                         "ma200":  121.44
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  124.54,
                                         "ma200":  121.96
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  125.03,
                                         "ma200":  122.39
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  125.58,
                                         "ma200":  122.79
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  127.89,
                                         "ma200":  123.36
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  129.97,
                                         "ma200":  124.02
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  131.51,
                                         "ma200":  124.7
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  131.76,
                                         "ma200":  126.05
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  132.14,
                                         "ma200":  127.14
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  132.08,
                                         "ma200":  128.05
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  132.82,
                                         "ma200":  128.88
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  134.14,
                                         "ma200":  129.77
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  136.54,
                                         "ma200":  130.86
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  138.38,
                                         "ma200":  132.07
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  138.83,
                                         "ma200":  133.28
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  139.45,
                                         "ma200":  134.33
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  138.98,
                                         "ma200":  135.15
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  139.41,
                                         "ma200":  135.87
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  140.32,
                                         "ma200":  136.64
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  142.84,
                                         "ma200":  137.62
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  143.5,
                                         "ma200":  138.66
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  139.89,
                                         "ma200":  139.3
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "WTI 원유 $83~84선 상승, 중동 공급 차질 우려에 USO 강세",
                                      "source":  "원자재 속보",
                                      "publishedAt":  "11.25 21:10",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "지정학 리스크가 유가 선물 ETF에 단기 상승 동력 제공",
                                      "url":  "https://news.google.com/search?q=USO%20WTI%20%EA%B5%AD%EC%A0%9C%EC%9C%A0%EA%B0%80%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "원유 선물 ETF는 장기 보유 시 롤오버 비용 유의, 단기 헤지 적합",
                                      "source":  "투자 가이드",
                                      "publishedAt":  "11.23 13:40",
                                      "sentiment":  "neutral",
                                      "impactLevel":  "보통",
                                      "summary":  "중장기 에너지 투자는 XLE가 비용·배당 면에서 유리",
                                      "url":  "https://news.google.com/search?q=USO%20XLE%20%EB%B9%84%EA%B5%90%20%EC%9B%90%EC%9C%A0%20ETF\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  38,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  120.13,
                                        "buyHigh":  129.08,
                                        "fairHigh":  139.2,
                                        "overPrice":  139.2,
                                        "status":  "추격 주의 구간",
                                        "light":  "red",
                                        "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                    }
                 },
                 {
                     "ticker":  "SOXL",
                     "name":  "Direxion Daily Semi Bull 3X",
                     "krName":  "미국 반도체 3배 레버리지",
                     "category":  "레버리지",
                     "expenseRatio":  "0.76%",
                     "dividendYield":  "0.82%",
                     "forwardPE":  "-",
                     "price":  32.02,
                     "changePct":  -6.85,
                     "return1M":  -31.2,
                     "return3M":  -19.8,
                     "return1Y":  22.5,
                     "high52w":  54.6,
                     "low52w":  19.8,
                     "mddFromHigh":  -41.36,
                     "rsi14":  28.4,
                     "ma200":  36.8,
                     "ma200DiffPct":  -12.99,
                     "score":  30,
                     "light":  "red",
                     "actionBadge":  "초고위험 · 관망",
                     "strategy":  "관세·VIX 진정 후 초소액",
                     "entryRatio":  "관망 (5% 이하)",
                     "riskLevel":  5,
                     "compareTip":  "반도체 1배수(SOXX)가 15% 빠질 때 SOXL은 -41% 급락해요. VIX 20 이하 안정 전엔 SOXX가 안전합니다.",
                     "actionSummary":  "서학개미 거래량 최상위지만 고점 대비 -41% 급락 + 관세 악재 + VIX 28 구간이라 섣불리 물타기하면 위험해요.",
                     "breakdown":  {
                                       "valuation":  62,
                                       "technical":  28,
                                       "newsSentiment":  16,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "고점 대비 -41.4% · RSI 28.4 극단적 과매도 구간",
                                         "반도체 반등장 전환 시 압도적인 단기 수익 탄력"
                                     ],
                     "bearFactors":  [
                                         "무역법 301조 관세·AI 조정 악재가 3배로 증폭 타격",
                                         "200일선(-13%) 대폭 하회 · VIX 28에서 음의 복리 극심",
                                         "하루 ±7~10% 급등락으로 원금 손실 위험 매우 높음"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  26.77,
                                         "ma200":  26.77
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  30.18,
                                         "ma200":  28.48
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  31.97,
                                         "ma200":  29.64
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  32.21,
                                         "ma200":  30.28
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  32.13,
                                         "ma200":  30.65
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  33.57,
                                         "ma200":  31.14
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  35.09,
                                         "ma200":  31.7
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  38,
                                         "ma200":  32.49
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  40.48,
                                         "ma200":  33.38
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  42.41,
                                         "ma200":  34.28
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  42.43,
                                         "ma200":  35.02
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  43.23,
                                         "ma200":  36.52
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  42.93,
                                         "ma200":  37.68
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  43.94,
                                         "ma200":  38.77
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  46.33,
                                         "ma200":  40.05
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  49.45,
                                         "ma200":  41.62
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  51.57,
                                         "ma200":  43.26
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  51.78,
                                         "ma200":  44.78
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  51.85,
                                         "ma200":  46.04
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  51.87,
                                         "ma200":  47.07
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  53.1,
                                         "ma200":  48.04
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  50.06,
                                         "ma200":  48.74
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  46.43,
                                         "ma200":  49.03
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  42.61,
                                         "ma200":  49
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  37.95,
                                         "ma200":  48.45
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  32.02,
                                         "ma200":  47.15
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "관세·반도체 투매에 3배 레버리지 SOXL 한 달 -31% 급락, 개인 매수세 경계",
                                      "source":  "월가 속보",
                                      "publishedAt":  "11.25 23:30",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "서학개미 저가 매수가 몰리나 하락 추세 중 3배 손실 위험 극대화",
                                      "url":  "https://news.google.com/search?q=SOXL%20%EB%B0%98%EB%8F%84%EC%B2%B4%203%EB%B0%B0%20%EB%A0%88%EB%B2%84%EB%A6%AC%EC%A7%80%20%EA%B8%89%EB%9D%BD\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "SOXL 200일선 크게 이탈… VIX 25 초과 구간서 레버리지 보유 주의",
                                      "source":  "리스크 리포트",
                                      "publishedAt":  "11.25 14:45",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "바닥 확인 전 추격 물타기보다 SOXX 1배수 분할이 안전",
                                      "url":  "https://news.google.com/search?q=SOXL%20SOXX%20%EC%B0%A8%EC%9D%B4%20%EB%B3%80%EB%8F%99%EC%84%B1\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  -88,
                     "flowLabel":  "강한 순매도",
                     "priceZones":  {
                                        "buyLow":  34.59,
                                        "buyHigh":  37.17,
                                        "fairHigh":  52.96,
                                        "overPrice":  52.96,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간"
                                    }
                 },
                 {
                     "ticker":  "NRGU",
                     "name":  "MicroSectors U.S. Big Oil 3X ETN",
                     "krName":  "미국 빅오일 3배 레버리지",
                     "category":  "레버리지",
                     "expenseRatio":  "0.95%",
                     "dividendYield":  "0.00%",
                     "forwardPE":  "-",
                     "price":  45.83,
                     "changePct":  3.42,
                     "return1M":  14.8,
                     "return3M":  21.5,
                     "return1Y":  32.4,
                     "high52w":  48.9,
                     "low52w":  29.4,
                     "mddFromHigh":  -6.28,
                     "rsi14":  63.8,
                     "ma200":  37.9,
                     "ma200DiffPct":  20.92,
                     "score":  48,
                     "light":  "yellow",
                     "actionBadge":  "유가 급등 · 고변동",
                     "strategy":  "단기 트레이딩 · 익절 관리",
                     "entryRatio":  "5% 이하 소액",
                     "riskLevel":  5,
                     "compareTip":  "엑슨모빌 등 미국 대형 석유주 10개를 3배 추종하는 ETN(만기·신용위험 존재). 장기 투자는 XLE(1배수) 권장!",
                     "actionSummary":  "유가 $83 돌파로 최근 한 달 +14.8% 급등했지만 200일선 대비 +21% 과열권이라 추격 매수는 위험해요.",
                     "breakdown":  {
                                       "valuation":  45,
                                       "technical":  38,
                                       "newsSentiment":  74,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "WTI 유가 $83 돌파·중동 긴장 시 3배 레버리지 급등 탄력",
                                         "미국 빅오일 10개 기업 집중 수혜"
                                     ],
                     "bearFactors":  [
                                         "200일선 대비 +20.9% 단기 과열 · 유가 반락 시 -10% 이상 급락",
                                         "ETN 구조(발행사 신용위험) + 연 0.95% 고보수 · 장기 보유 부적합"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  35.2,
                                         "ma200":  35.2
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  36.03,
                                         "ma200":  35.62
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  36.45,
                                         "ma200":  35.89
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  36.54,
                                         "ma200":  36.06
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  36.87,
                                         "ma200":  36.22
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  37.83,
                                         "ma200":  36.49
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  39.32,
                                         "ma200":  36.89
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  40.16,
                                         "ma200":  37.3
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  41.17,
                                         "ma200":  37.73
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  40.95,
                                         "ma200":  38.05
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  41.25,
                                         "ma200":  38.34
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  41.2,
                                         "ma200":  38.89
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  42.04,
                                         "ma200":  39.43
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  42.96,
                                         "ma200":  40.03
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  44.41,
                                         "ma200":  40.74
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  44.98,
                                         "ma200":  41.48
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  45.2,
                                         "ma200":  42.15
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  45.34,
                                         "ma200":  42.7
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  44.87,
                                         "ma200":  43.12
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  45.46,
                                         "ma200":  43.51
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  46.53,
                                         "ma200":  44.02
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  47.37,
                                         "ma200":  44.58
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  48.67,
                                         "ma200":  45.26
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  48.9,
                                         "ma200":  45.88
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  48.9,
                                         "ma200":  46.42
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  45.83,
                                         "ma200":  46.55
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "국제유가 $83 돌파에 빅오일 3배 NRGU 한 달 +15% 급등",
                                      "source":  "에너지 마켓",
                                      "publishedAt":  "11.25 22:15",
                                      "sentiment":  "positive",
                                      "impactLevel":  "높음",
                                      "summary":  "중동 리스크와 유가 강세에 힘입어 레버리지 에너지 강세",
                                      "url":  "https://news.google.com/search?q=NRGU%20%EB%AF%B8%EA%B5%AD%20%EB%B9%85%EC%98%A4%EC%9D%BC%203%EB%B0%B0%20ETN%20%EC%9C%A0%EA%B0%80\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "NRGU 단기 과열권 진입… 유가 진정 시 3배 급락 및 ETN 구조 유의",
                                      "source":  "투자 주의",
                                      "publishedAt":  "11.24 16:30",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "추격 매수보다 분할 익절·XLE 1배수 전환 전략 권장",
                                      "url":  "https://news.google.com/search?q=NRGU%20XLE%20%EC%B0%A8%EC%9D%B4%20%EB%A0%88%EB%B2%84%EB%A6%AC%EC%A7%80%20%EC%A3%BC%EC%9D%98\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  28,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  35.63,
                                        "buyHigh":  38.28,
                                        "fairHigh":  47.43,
                                        "overPrice":  47.43,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "고점 대비 과열이 식은 구간 · 정기 분할 매수에 무리 없음"
                                    }
                 },
                 {
                     "ticker":  "SQQQ",
                     "name":  "ProShares UltraPro Short QQQ",
                     "krName":  "나스닥 100 3배 인버스(하락)",
                     "category":  "레버리지",
                     "expenseRatio":  "0.95%",
                     "dividendYield":  "4.10%",
                     "forwardPE":  "-",
                     "price":  49.6,
                     "changePct":  4.22,
                     "return1M":  21.4,
                     "return3M":  4.2,
                     "return1Y":  -44.8,
                     "high52w":  92.4,
                     "low52w":  37.8,
                     "mddFromHigh":  -46.32,
                     "rsi14":  68.5,
                     "ma200":  51.2,
                     "ma200DiffPct":  -3.12,
                     "score":  38,
                     "light":  "red",
                     "actionBadge":  "단기 헤지 전용",
                     "strategy":  "장기 보유 금지 · 단기 헤지",
                     "entryRatio":  "헤지용 5% 이하",
                     "riskLevel":  5,
                     "compareTip":  "나스닥이 떨어질 때 3배 오르는 상품! 1년 수익 -45%처럼 장기 보유 시 원금이 녹으니 단기 보험용만 쓰세요.",
                     "actionSummary":  "11월 기술주 하락으로 한 달 +21% 급등해 단기 과열(RSI 68.5) 상태예요. 지금 추격 매수는 위험합니다.",
                     "breakdown":  {
                                       "valuation":  35,
                                       "technical":  32,
                                       "newsSentiment":  52,
                                       "fxBonus":  66
                                   },
                     "bullFactors":  [
                                         "나스닥 급락장 시 보유 기술주 손실을 단기적으로 상쇄(헤지)",
                                         "11월 기술주 조정으로 단기 매수 수급 급증"
                                     ],
                     "bearFactors":  [
                                         "나스닥 반등 시 3배 급락 · RSI 68.5 단기 과열 구간",
                                         "장기 우상향 증시 구조상 장기 보유 시 음의 복리로 원금 급감"
                                     ],
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  91.73,
                                         "ma200":  91.73
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  92.09,
                                         "ma200":  91.91
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  88.76,
                                         "ma200":  90.86
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  87.82,
                                         "ma200":  90.1
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  87.59,
                                         "ma200":  89.6
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  87.04,
                                         "ma200":  89.17
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  86.63,
                                         "ma200":  88.81
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  85.57,
                                         "ma200":  88.4
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  82.58,
                                         "ma200":  87.76
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  78.27,
                                         "ma200":  86.81
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  75.58,
                                         "ma200":  85.79
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  74,
                                         "ma200":  84.18
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  74.39,
                                         "ma200":  82.57
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  73.51,
                                         "ma200":  81.18
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  73.17,
                                         "ma200":  79.85
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  70.94,
                                         "ma200":  78.33
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  66.6,
                                         "ma200":  76.48
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  62.6,
                                         "ma200":  74.29
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  60.22,
                                         "ma200":  71.99
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  60.95,
                                         "ma200":  70.02
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  60.98,
                                         "ma200":  68.45
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  59.36,
                                         "ma200":  66.97
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  57.66,
                                         "ma200":  65.49
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  54.17,
                                         "ma200":  63.65
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  49.47,
                                         "ma200":  61.47
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  49.6,
                                         "ma200":  59.32
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "나스닥 11월 급락에 3배 인버스 SQQQ 한 달 +21% 급등, 단기 헤지 몰려",
                                      "source":  "월가 트레이딩",
                                      "publishedAt":  "11.25 23:10",
                                      "sentiment":  "positive",
                                      "impactLevel":  "보통",
                                      "summary":  "하락장 방어 수급이 몰렸으나 나스닥 과매도(RSI 33) 구간 진입 주의",
                                      "url":  "https://news.google.com/search?q=SQQQ%20%EB%82%98%EC%8A%A4%EB%8B%A5%203%EB%B0%B0%20%EC%9D%B8%EB%B2%84%EC%8A%A4%20%EA%B8%89%EB%93%B1\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  },
                                  {
                                      "title":  "나스닥 RSI 과매도 도달… SQQQ 추격 매수 시 반등장 급락 주의",
                                      "source":  "투자 경고",
                                      "publishedAt":  "11.25 13:50",
                                      "sentiment":  "negative",
                                      "impactLevel":  "높음",
                                      "summary":  "공포지수 15 구간에서는 인버스 신규 추격보다 분할 익절 영역",
                                      "url":  "https://news.google.com/search?q=SQQQ%20%EC%9D%B8%EB%B2%84%EC%8A%A4%20%EB%A6%AC%EC%8A%A4%ED%81%AC%20%EC%A3%BC%EC%9D%98\u0026hl=ko\u0026gl=KR\u0026ceid=KR:ko"
                                  }
                              ],
                     "flowScore":  35,
                     "flowLabel":  "순매수 우위",
                     "priceZones":  {
                                        "buyLow":  48.13,
                                        "buyHigh":  51.71,
                                        "fairHigh":  89.63,
                                        "overPrice":  89.63,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 매수 구간"
                                    }
                 },
                 {
                     "ticker":  "DIA",
                     "name":  "SPDR Dow Jones Industrial Average",
                     "krName":  "다우존스 30 (월배당)",
                     "category":  "대표지수",
                     "price":  442.8,
                     "changePct":  0.35,
                     "high52w":  451.2,
                     "low52w":  372.4,
                     "mddFromHigh":  -1.86,
                     "rsi14":  53.4,
                     "ma200":  412.5,
                     "ma200DiffPct":  7.35,
                     "return1M":  2.1,
                     "return3M":  5.8,
                     "return1Y":  18.4,
                     "dividendYield":  "1.62%",
                     "expenseRatio":  "0.16%",
                     "forwardPE":  "20.8x",
                     "score":  70,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "actionSummary":  "미국 전통 우량주 30종 분산 + 월배당 · 나스닥 조정 시 뛰어난 방어력",
                     "strategy":  "월배당 분할 적립",
                     "entryRatio":  "20%",
                     "riskLevel":  2,
                     "compareTip":  "S\u0026P500(SPLG)보다 기술주 비중이 낮고 월배당이 나오는 전통 우량 지수예요.",
                     "flowScore":  28,
                     "flowLabel":  "가치주 순유입",
                     "bullFactors":  [
                                         "미국 전통 우량주 30개 분산 및 월배당 지급",
                                         "고변동 장세에서 나스닥 대비 낙폭 방어 우수"
                                     ],
                     "bearFactors":  [
                                         "빅테크 급등장에서는 QQQM 대비 탄력이 낮음",
                                         "30개 종목 가격가중 방식 특성"
                                     ],
                     "breakdown":  {
                                       "valuation":  70,
                                       "technical":  66,
                                       "newsSentiment":  72,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  383.62,
                                        "buyHigh":  410.59,
                                        "fairHigh":  433.15,
                                        "overPrice":  433.15,
                                        "status":  "추격 주의 구간",
                                        "light":  "red",
                                        "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  373.99,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  378.11,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  382.15,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  386.02,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  389.66,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  393,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  396.01,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  398.68,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  401,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  403.02,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  404.76,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  406.3,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  407.72,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  409.09,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  410.5,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  412.04,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  413.79,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  415.79,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  418.12,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  420.78,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  423.79,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  427.13,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  430.76,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  434.62,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  438.66,
                                         "ma200":  412.5
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  442.8,
                                         "ma200":  412.5
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "다우존스 30, 금융·산업재 강세 속 월배당 방어 ETF로 자금 유입",
                                      "digest":  {
                                                     "what":  "다우존스 30, 금융·산업재 강세 속 월배당 방어 ETF로 자금 유입",
                                                     "action":  "월배당 분할 적립 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "미국 전통 우량주 30종 분산 + 월배당 · 나스닥 조정 시 뛰어난 방어력"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "CNBC",
                                      "sentiment":  "positive",
                                      "summary":  "미국 전통 우량주 30종 분산 + 월배당 · 나스닥 조정 시 뛰어난 방어력",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "IWM",
                     "name":  "iShares Russell 2000 ETF",
                     "krName":  "러셀 2000 (미국 중소형)",
                     "category":  "대표지수",
                     "price":  228.4,
                     "changePct":  -0.75,
                     "high52w":  244.98,
                     "low52w":  189.2,
                     "mddFromHigh":  -6.77,
                     "rsi14":  47.2,
                     "ma200":  214.1,
                     "ma200DiffPct":  6.68,
                     "return1M":  -1.4,
                     "return3M":  4.2,
                     "return1Y":  21.6,
                     "dividendYield":  "1.28%",
                     "expenseRatio":  "0.19%",
                     "forwardPE":  "17.5x",
                     "score":  66,
                     "light":  "yellow",
                     "actionBadge":  "중립 · 분할",
                     "actionSummary":  "미국 내수 중소형주 2,000종 · 금리 인하 재개 시 가장 큰 반등 수혜 기대",
                     "strategy":  "금리 확인 분할",
                     "entryRatio":  "10~15%",
                     "riskLevel":  4,
                     "compareTip":  "미국 10년물 국채금리가 4.2% 아래로 내려오면 강한 반등이 나오는 대표 순환매 ETF입니다.",
                     "flowScore":  24,
                     "flowLabel":  "순환매 저가 유입",
                     "bullFactors":  [
                                         "대형주 대비 저평가(PER 17배) 및 미국 내수 규제 완화 수혜",
                                         "금리 인하 사이클 진입 시 중소형주 탄력 극대화"
                                     ],
                     "bearFactors":  [
                                         "고금리 장기화 시 중소기업 이자 부담 증가",
                                         "경기 둔화 국면에서 변동성이 대형주보다 큼"
                                     ],
                     "breakdown":  {
                                       "valuation":  74,
                                       "technical":  66,
                                       "newsSentiment":  58,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  199.11,
                                        "buyHigh":  218.38,
                                        "fairHigh":  235.18,
                                        "overPrice":  235.18,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  189.2,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  190.42,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  192.96,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  195.37,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  197.62,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  199.66,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  201.46,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  203.03,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  204.35,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  205.45,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  206.36,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  207.12,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  207.8,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  208.44,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  209.12,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  209.88,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  210.79,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  211.89,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  213.21,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  214.77,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  216.57,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  218.61,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  220.85,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  223.26,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  225.79,
                                         "ma200":  214.1
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  228.4,
                                         "ma200":  214.1
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "러셀 2000 중소형주, 금리 방향성 주시하며 순환매 대기",
                                      "digest":  {
                                                     "what":  "러셀 2000 중소형주, 금리 방향성 주시하며 순환매 대기",
                                                     "action":  "금리 확인 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "미국 내수 중소형주 2,000종 · 금리 인하 재개 시 가장 큰 반등 수혜 기대"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "Reuters",
                                      "sentiment":  "neutral",
                                      "summary":  "미국 내수 중소형주 2,000종 · 금리 인하 재개 시 가장 큰 반등 수혜 기대",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "DGRO",
                     "name":  "iShares Core Dividend Growth",
                     "krName":  "미국 배당성장 (DGRO)",
                     "category":  "배당·인컴",
                     "price":  62.4,
                     "changePct":  0.28,
                     "high52w":  65.1,
                     "low52w":  52.8,
                     "mddFromHigh":  -4.15,
                     "rsi14":  51,
                     "ma200":  58.9,
                     "ma200DiffPct":  5.94,
                     "return1M":  0.8,
                     "return3M":  3.9,
                     "return1Y":  17.8,
                     "dividendYield":  "2.26%",
                     "expenseRatio":  "0.08%",
                     "forwardPE":  "18.4x",
                     "score":  75,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "actionSummary":  "5년 연속 배당 인상 + 기술주(MS·애플) 포함 · SCHD와 시너지 최고의 배당성장 ETF",
                     "strategy":  "정기 적립 추천",
                     "entryRatio":  "25%",
                     "riskLevel":  2,
                     "compareTip":  "SCHD에 없는 마이크로소프트·애플이 들어 있어 SCHD와 반반 섞으면 완벽합니다.",
                     "flowScore":  38,
                     "flowLabel":  "배당성장 꾸준한 유입",
                     "bullFactors":  [
                                         "낮은 보수(0.08%)와 400개 이상 배당성장주 초분산",
                                         "기술·금융·헬스케어 균형으로 주가 성장과 배당 동시 추구"
                                     ],
                     "bearFactors":  [
                                         "초기 배당률(2.26%)은 SCHD(3.5%)보다 낮은 편",
                                         "단기 급등 탄력은 나스닥보다 완만함"
                                     ],
                     "breakdown":  {
                                       "valuation":  74,
                                       "technical":  72,
                                       "newsSentiment":  74,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  54.78,
                                        "buyHigh":  59.24,
                                        "fairHigh":  62.5,
                                        "overPrice":  62.5,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  52.97,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  53.56,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  54.14,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  54.69,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  55.21,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  55.67,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  56.09,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  56.46,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  56.77,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  57.03,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  57.25,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  57.44,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  57.61,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  57.77,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  57.94,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  58.12,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  58.34,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  58.6,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  58.91,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  59.28,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  59.69,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  60.16,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  60.68,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  61.23,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  61.81,
                                         "ma200":  58.9
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  62.4,
                                         "ma200":  58.9
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "배당성장 ETF DGRO, 기술주·가치주 균형 매력에 장기 적립 자금 유입",
                                      "digest":  {
                                                     "what":  "배당성장 ETF DGRO, 기술주·가치주 균형 매력에 장기 적립 자금 유입",
                                                     "action":  "정기 적립 추천 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "5년 연속 배당 인상 + 기술주(MS·애플) 포함 · SCHD와 시너지 최고의 배당성장 ETF"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "Bloomberg",
                                      "sentiment":  "positive",
                                      "summary":  "5년 연속 배당 인상 + 기술주(MS·애플) 포함 · SCHD와 시너지 최고의 배당성장 ETF",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "VIG",
                     "name":  "Vanguard Dividend Appreciation",
                     "krName":  "뱅가드 배당귀족 (VIG)",
                     "category":  "배당·인컴",
                     "price":  196.2,
                     "changePct":  0.22,
                     "high52w":  203.4,
                     "low52w":  166.8,
                     "mddFromHigh":  -3.54,
                     "rsi14":  50.4,
                     "ma200":  186.5,
                     "ma200DiffPct":  5.2,
                     "return1M":  -0.5,
                     "return3M":  3.4,
                     "return1Y":  16.9,
                     "dividendYield":  "1.74%",
                     "expenseRatio":  "0.06%",
                     "forwardPE":  "20.2x",
                     "score":  73,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "actionSummary":  "10년 이상 연속 배당 인상 초우량주 · 연 0.06% 초저보수로 하락장 방어 탁월",
                     "strategy":  "장기 적립 매수",
                     "entryRatio":  "25%",
                     "riskLevel":  2,
                     "compareTip":  "재무 건전성이 검증된 10년 증배 기업만 담아 장기 연금 계좌 핵심으로 손꼽힙니다.",
                     "flowScore":  35,
                     "flowLabel":  "연금·기관 순유입",
                     "bullFactors":  [
                                         "10년 연속 배당 성장 필터로 부실 기업 자동 제외",
                                         "연 0.06% 뱅가드 최저 수준 운용보수"
                                     ],
                     "bearFactors":  [
                                         "당장 현금흐름 배당률(1.7%)은 고배당주 대비 낮음",
                                         "금리 급등기 단기 횡보 가능"
                                     ],
                     "breakdown":  {
                                       "valuation":  72,
                                       "technical":  70,
                                       "newsSentiment":  72,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  173.45,
                                        "buyHigh":  185.09,
                                        "fairHigh":  195.26,
                                        "overPrice":  195.26,
                                        "status":  "추격 주의 구간",
                                        "light":  "red",
                                        "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  167.84,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  169.61,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  171.34,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  173,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  174.54,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  175.95,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  177.2,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  178.3,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  179.23,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  180.03,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  180.69,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  181.26,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  181.78,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  182.27,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  182.78,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  183.35,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  184.02,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  184.81,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  185.74,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  186.84,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  188.09,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  189.5,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  191.04,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  192.69,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  194.42,
                                         "ma200":  186.5
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  196.2,
                                         "ma200":  186.5
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "뱅가드 VIG, 변동성 장세 속 10년 연속 증배 우량주 선호 지속",
                                      "digest":  {
                                                     "what":  "뱅가드 VIG, 변동성 장세 속 10년 연속 증배 우량주 선호 지속",
                                                     "action":  "장기 적립 매수 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "10년 이상 연속 배당 인상 초우량주 · 연 0.06% 초저보수로 하락장 방어 탁월"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "WSJ",
                                      "sentiment":  "positive",
                                      "summary":  "10년 이상 연속 배당 인상 초우량주 · 연 0.06% 초저보수로 하락장 방어 탁월",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "DIVO",
                     "name":  "Amplify CWP Enhanced Dividend",
                     "krName":  "고배당 커버드콜 (DIVO)",
                     "category":  "배당·인컴",
                     "price":  41.2,
                     "changePct":  0.18,
                     "high52w":  43.1,
                     "low52w":  35.9,
                     "mddFromHigh":  -4.41,
                     "rsi14":  51.8,
                     "ma200":  39.2,
                     "ma200DiffPct":  5.1,
                     "return1M":  0.4,
                     "return3M":  3.1,
                     "return1Y":  14.8,
                     "dividendYield":  "4.72%",
                     "expenseRatio":  "0.56%",
                     "forwardPE":  "17.9x",
                     "score":  71,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "actionSummary":  "우량 배당주 + 선별 커버드콜 월배당(연 4.7%) · JEPI보다 주가 우상향 보존력 우수",
                     "strategy":  "월배당 현금흐름",
                     "entryRatio":  "15~20%",
                     "riskLevel":  2,
                     "compareTip":  "매달 배당을 받으면서 원금 성장도 놓치기 싫을 때 JEPI의 훌륭한 대안입니다.",
                     "flowScore":  29,
                     "flowLabel":  "월배당 자금 유입",
                     "bullFactors":  [
                                         "선별적 콜옵션 전략으로 JEPI 대비 주가 상승 여력 보존",
                                         "연 4.7% 안정적 월배당 지급"
                                     ],
                     "bearFactors":  [
                                         "운용보수(0.56%)가 일반 패시브 ETF보다 높음",
                                         "단기 폭등장에서는 지수 수익률을 소폭 하회"
                                     ],
                     "breakdown":  {
                                       "valuation":  72,
                                       "technical":  68,
                                       "newsSentiment":  70,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  36.46,
                                        "buyHigh":  39.22,
                                        "fairHigh":  41.38,
                                        "overPrice":  41.38,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  35.9,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  36.23,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  36.56,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  36.87,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  37.17,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  37.43,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  37.67,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  37.87,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  38.05,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  38.19,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  38.31,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  38.41,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  38.5,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  38.59,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  38.68,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  38.78,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  38.9,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  39.05,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  39.22,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  39.42,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  39.66,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  39.92,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  40.22,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  40.53,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  40.86,
                                         "ma200":  39.2
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  41.2,
                                         "ma200":  39.2
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "월배당 DIVO, 안정적 주가와 4%대 분배금으로 은퇴·현금흐름 투자자 관심",
                                      "digest":  {
                                                     "what":  "월배당 DIVO, 안정적 주가와 4%대 분배금으로 은퇴·현금흐름 투자자 관심",
                                                     "action":  "월배당 현금흐름 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "우량 배당주 + 선별 커버드콜 월배당(연 4.7%) · JEPI보다 주가 우상향 보존력 우수"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "CNBC",
                                      "sentiment":  "positive",
                                      "summary":  "우량 배당주 + 선별 커버드콜 월배당(연 4.7%) · JEPI보다 주가 우상향 보존력 우수",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "IGV",
                     "name":  "iShares Expanded Tech-Software",
                     "krName":  "미국 AI 소프트웨어 (IGV)",
                     "category":  "기술·반도체",
                     "price":  99.4,
                     "changePct":  0.68,
                     "high52w":  108.5,
                     "low52w":  75.2,
                     "mddFromHigh":  -8.39,
                     "rsi14":  54.2,
                     "ma200":  89.1,
                     "ma200DiffPct":  11.56,
                     "return1M":  4.8,
                     "return3M":  14.2,
                     "return1Y":  28.6,
                     "dividendYield":  "0.12%",
                     "expenseRatio":  "0.41%",
                     "forwardPE":  "34.5x",
                     "score":  68,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "actionSummary":  "MS·오라클·세일즈포스·팔란티어 집중 · 하드웨어(반도체) 다음 AI 소프트웨어 순환매 핵심",
                     "strategy":  "분할 적립",
                     "entryRatio":  "15%",
                     "riskLevel":  4,
                     "compareTip":  "반도체(SOXX)에 이어 AI 수익화가 본격화되는 소프트웨어 기업에 분산 투자합니다.",
                     "flowScore":  46,
                     "flowLabel":  "AI SW 순유입 확대",
                     "bullFactors":  [
                                         "AI 에이전트·기업용 구독 소프트웨어 매출 성장 본격화",
                                         "관세·제조 공급망 리스크에서 반도체보다 자유로움"
                                     ],
                     "bearFactors":  [
                                         "높은 밸류에이션으로 금리 상승 시 단기 변동성 확대",
                                         "개별 SW 실적 편차 존재"
                                     ],
                     "breakdown":  {
                                       "valuation":  66,
                                       "technical":  66,
                                       "newsSentiment":  76,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  82.86,
                                        "buyHigh":  90.88,
                                        "fairHigh":  104.16,
                                        "overPrice":  104.16,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  77.29,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  78.75,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  80.18,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  81.54,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  82.8,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  83.93,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  84.92,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  85.77,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  86.48,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  87.05,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  87.51,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  87.88,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  88.2,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  88.5,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  88.82,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  89.19,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  89.65,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  90.22,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  90.92,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  91.77,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  92.76,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  93.89,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  95.15,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  96.5,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  97.93,
                                         "ma200":  89.1
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  99.4,
                                         "ma200":  89.1
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "AI 투자 흐름, 반도체에서 소프트웨어(IGV)로 확산 조짐",
                                      "digest":  {
                                                     "what":  "AI 투자 흐름, 반도체에서 소프트웨어(IGV)로 확산 조짐",
                                                     "action":  "분할 적립 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "MS·오라클·세일즈포스·팔란티어 집중 · 하드웨어(반도체) 다음 AI 소프트웨어 순환매 핵심"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "Bloomberg",
                                      "sentiment":  "positive",
                                      "summary":  "MS·오라클·세일즈포스·팔란티어 집중 · 하드웨어(반도체) 다음 AI 소프트웨어 순환매 핵심",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "BOTZ",
                     "name":  "Global X Robotics \u0026 AI ETF",
                     "krName":  "글로벌 AI · 로보틱스",
                     "category":  "기술·반도체",
                     "price":  32.1,
                     "changePct":  -0.45,
                     "high52w":  35.4,
                     "low52w":  26.1,
                     "mddFromHigh":  -9.32,
                     "rsi14":  48.1,
                     "ma200":  30.8,
                     "ma200DiffPct":  4.22,
                     "return1M":  -2.1,
                     "return3M":  2.6,
                     "return1Y":  15.4,
                     "dividendYield":  "0.24%",
                     "expenseRatio":  "0.68%",
                     "forwardPE":  "31.2x",
                     "score":  67,
                     "light":  "yellow",
                     "actionBadge":  "중립 · 분할",
                     "actionSummary":  "엔비디아·인튜이티브서지컬·키엔스 등 휴머노이드·산업용 로봇 미래 테마 분산",
                     "strategy":  "장기 소액 분할",
                     "entryRatio":  "10%",
                     "riskLevel":  4,
                     "compareTip":  "미국뿐 아니라 일본·유럽 로봇 1등 기업까지 함께 담아 미래 자동화 테마에 분산됩니다.",
                     "flowScore":  21,
                     "flowLabel":  "테마 분할 유입",
                     "bullFactors":  [
                                         "휴머노이드·공장 자동화·수술 로봇 장기 메가트렌드",
                                         "고점 대비 -9% 조정으로 부담 완화"
                                     ],
                     "bearFactors":  [
                                         "보수(0.68%)가 다소 높고 단기 테마 변동성 존재",
                                         "엔화·글로벌 경기 민감도 보유"
                                     ],
                     "breakdown":  {
                                       "valuation":  70,
                                       "technical":  68,
                                       "newsSentiment":  64,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  28.64,
                                        "buyHigh":  31.42,
                                        "fairHigh":  33.98,
                                        "overPrice":  33.98,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  27.82,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  28.15,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  28.48,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  28.78,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  29.05,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  29.3,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  29.5,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  29.66,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  29.78,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  29.86,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  29.92,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  29.94,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  29.96,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  29.97,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  29.98,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  30.01,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  30.06,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  30.14,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  30.26,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  30.42,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  30.62,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  30.86,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  31.14,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  31.44,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  31.76,
                                         "ma200":  30.8
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  32.1,
                                         "ma200":  30.8
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "글로벌 휴머노이드·AI 로보틱스 상용화 가속…관련 ETF 재조명",
                                      "digest":  {
                                                     "what":  "글로벌 휴머노이드·AI 로보틱스 상용화 가속…관련 ETF 재조명",
                                                     "action":  "장기 소액 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "엔비디아·인튜이티브서지컬·키엔스 등 휴머노이드·산업용 로봇 미래 테마 분산"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "Reuters",
                                      "sentiment":  "positive",
                                      "summary":  "엔비디아·인튜이티브서지컬·키엔스 등 휴머노이드·산업용 로봇 미래 테마 분산",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "XLF",
                     "name":  "Financial Select Sector SPDR",
                     "krName":  "미국 금융 섹터 (XLF)",
                     "category":  "배당·인컴",
                     "price":  49.8,
                     "changePct":  0.44,
                     "high52w":  51.4,
                     "low52w":  36.8,
                     "mddFromHigh":  -3.11,
                     "rsi14":  60.5,
                     "ma200":  43.9,
                     "ma200DiffPct":  13.44,
                     "return1M":  6.2,
                     "return3M":  10.8,
                     "return1Y":  34.5,
                     "dividendYield":  "1.42%",
                     "expenseRatio":  "0.09%",
                     "forwardPE":  "16.4x",
                     "score":  66,
                     "light":  "yellow",
                     "actionBadge":  "중립 · 분할",
                     "actionSummary":  "버크셔·JP모건·비자·마스터카드 집중 · 규제 완화 및 장단기 금리 정상화 수혜",
                     "strategy":  "눌림목 분할",
                     "entryRatio":  "15%",
                     "riskLevel":  3,
                     "compareTip":  "기술주 비중이 높을 때 금융(XLF)을 섞으면 금리 변동 리스크를 잘 분산할 수 있어요.",
                     "flowScore":  42,
                     "flowLabel":  "금융 섹터 순유입",
                     "bullFactors":  [
                                         "미국 금융 규제 완화 및 M\u0026A 활성화 수혜",
                                         "PER 16배대 합리적 밸류에이션과 낮은 보수(0.09%)"
                                     ],
                     "bearFactors":  [
                                         "최근 급등으로 단기 RSI 60대 숨 고르기 구간",
                                         "예상치 못한 경기 침체 시 대손충당금 우려"
                                     ],
                     "breakdown":  {
                                       "valuation":  66,
                                       "technical":  56,
                                       "newsSentiment":  74,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  40.83,
                                        "buyHigh":  44.78,
                                        "fairHigh":  49.34,
                                        "overPrice":  49.34,
                                        "status":  "추격 주의 구간",
                                        "light":  "red",
                                        "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  37.03,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  37.79,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  38.54,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  39.26,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  39.94,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  40.56,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  41.11,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  41.61,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  42.04,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  42.42,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  42.74,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  43.03,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  43.29,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  43.54,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  43.81,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  44.09,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  44.42,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  44.79,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  45.22,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  45.72,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  46.27,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  46.89,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  47.57,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  48.28,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  49.03,
                                         "ma200":  43.9
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  49.8,
                                         "ma200":  43.9
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 금융 ETF XLF, 규제 완화·견조한 은행 실적에 자금 유입 지속",
                                      "digest":  {
                                                     "what":  "미국 금융 ETF XLF, 규제 완화·견조한 은행 실적에 자금 유입 지속",
                                                     "action":  "눌림목 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "버크셔·JP모건·비자·마스터카드 집중 · 규제 완화 및 장단기 금리 정상화 수혜"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "WSJ",
                                      "sentiment":  "positive",
                                      "summary":  "버크셔·JP모건·비자·마스터카드 집중 · 규제 완화 및 장단기 금리 정상화 수혜",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "XLV",
                     "name":  "Health Care Select Sector SPDR",
                     "krName":  "미국 헬스케어 (XLV)",
                     "category":  "배당·인컴",
                     "price":  144.2,
                     "changePct":  -0.52,
                     "high52w":  157.8,
                     "low52w":  134.1,
                     "mddFromHigh":  -8.62,
                     "rsi14":  39.2,
                     "ma200":  147.6,
                     "ma200DiffPct":  -2.3,
                     "return1M":  -5.4,
                     "return3M":  -6.8,
                     "return1Y":  7.2,
                     "dividendYield":  "1.58%",
                     "expenseRatio":  "0.09%",
                     "forwardPE":  "19.8x",
                     "score":  77,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "actionSummary":  "일라이릴리·유나이티드헬스·존슨앤존슨 분산 · RSI 39 과매도 진입한 대표 경기방어 섹터",
                     "strategy":  "적극 분할 매수",
                     "entryRatio":  "20%",
                     "riskLevel":  2,
                     "compareTip":  "고령화·비만약 성장성과 경기방어 성격을 동시에 지녔는데 지금 가장 눌린 저평가 섹터예요.",
                     "flowScore":  25,
                     "flowLabel":  "저평가 분할 유입",
                     "bullFactors":  [
                                         "고점 대비 -9%·RSI 39 과매도 진입으로 가격 매력 부각",
                                         "경기 침체에도 실적 흔들림이 적은 대표 방어 섹터"
                                     ],
                     "bearFactors":  [
                                         "미국 약가 정책 노이즈로 단기 투자심리 위축",
                                         "빅테크 급등장에서는 상대적으로 소외될 수 있음"
                                     ],
                     "breakdown":  {
                                       "valuation":  86,
                                       "technical":  80,
                                       "newsSentiment":  62,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  137.27,
                                        "buyHigh":  143.6,
                                        "fairHigh":  151.49,
                                        "overPrice":  151.49,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  134.51,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  135.31,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  136.08,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  136.81,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  137.46,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  138.03,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  138.49,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  138.85,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  139.11,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  139.28,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  139.36,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  139.39,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  139.37,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  139.34,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  139.33,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  139.35,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  139.44,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  139.6,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  139.86,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  140.22,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  140.68,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  141.25,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  141.9,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  142.62,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  143.39,
                                         "ma200":  147.6
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  144.2,
                                         "ma200":  147.6
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 헬스케어 XLV, 과매도 구간 진입하며 방어·저평가 매력 부각",
                                      "digest":  {
                                                     "what":  "미국 헬스케어 XLV, 과매도 구간 진입하며 방어·저평가 매력 부각",
                                                     "action":  "적극 분할 매수 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "일라이릴리·유나이티드헬스·존슨앤존슨 분산 · RSI 39 과매도 진입한 대표 경기방어 섹터"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "Bloomberg",
                                      "sentiment":  "positive",
                                      "summary":  "일라이릴리·유나이티드헬스·존슨앤존슨 분산 · RSI 39 과매도 진입한 대표 경기방어 섹터",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "SLV",
                     "name":  "iShares Silver Trust",
                     "krName":  "국제 은 시세 (SLV)",
                     "category":  "채권·금",
                     "price":  28.4,
                     "changePct":  -0.62,
                     "high52w":  31.95,
                     "low52w":  20.15,
                     "mddFromHigh":  -11.11,
                     "rsi14":  46.8,
                     "ma200":  26.9,
                     "ma200DiffPct":  5.58,
                     "return1M":  -5.8,
                     "return3M":  4.2,
                     "return1Y":  27.8,
                     "dividendYield":  "0.00%",
                     "expenseRatio":  "0.50%",
                     "forwardPE":  "-",
                     "score":  71,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "actionSummary":  "금(GLD) 대체 귀금속 + 태양광·AI 서버 산업용 은 수요 급증 · 고점 대비 -11% 조정",
                     "strategy":  "금과 병행 분할",
                     "entryRatio":  "10%",
                     "riskLevel":  3,
                     "compareTip":  "금(GLD)보다 변동성이 크지만 인플레이션·산업 수요가 겹칠 때 탄력이 더 좋습니다.",
                     "flowScore":  27,
                     "flowLabel":  "원자재 저가 매수",
                     "bullFactors":  [
                                         "태양광·전기차·AI 데이터센터 산업용 은 공급 부족 지속",
                                         "금 대비 상대적 저평가 구간 및 인플레 헤지"
                                     ],
                     "bearFactors":  [
                                         "배당/이자 없음 · 금(GLD)보다 가격 변동폭이 큼",
                                         "강달러 급등 시 단기 조정 압력"
                                     ],
                     "breakdown":  {
                                       "valuation":  76,
                                       "technical":  72,
                                       "newsSentiment":  66,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  25.02,
                                        "buyHigh":  27.44,
                                        "fairHigh":  30.67,
                                        "overPrice":  30.67,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  22.22,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  22.67,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  23.11,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  23.53,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  23.91,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  24.24,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  24.53,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  24.76,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  24.95,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  25.08,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  25.18,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  25.24,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  25.29,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  25.33,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  25.38,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  25.44,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  25.54,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  25.68,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  25.86,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  26.09,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  26.38,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  26.71,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  27.09,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  27.51,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  27.94,
                                         "ma200":  26.9
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  28.4,
                                         "ma200":  26.9
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "국제 은(SLV), 산업용 수요 견조 속 조정 구간 저가 매수 유입",
                                      "digest":  {
                                                     "what":  "국제 은(SLV), 산업용 수요 견조 속 조정 구간 저가 매수 유입",
                                                     "action":  "금과 병행 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "금(GLD) 대체 귀금속 + 태양광·AI 서버 산업용 은 수요 급증 · 고점 대비 -11% 조정"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "Reuters",
                                      "sentiment":  "positive",
                                      "summary":  "금(GLD) 대체 귀금속 + 태양광·AI 서버 산업용 은 수요 급증 · 고점 대비 -11% 조정",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "BND",
                     "name":  "Vanguard Total Bond Market",
                     "krName":  "미국 종합채권 (BND)",
                     "category":  "채권·금",
                     "price":  72.9,
                     "changePct":  0.14,
                     "high52w":  75.6,
                     "low52w":  70.1,
                     "mddFromHigh":  -3.57,
                     "rsi14":  49.5,
                     "ma200":  72.8,
                     "ma200DiffPct":  0.14,
                     "return1M":  -0.6,
                     "return3M":  -1.2,
                     "return1Y":  4.6,
                     "dividendYield":  "3.78%",
                     "expenseRatio":  "0.03%",
                     "forwardPE":  "-",
                     "score":  74,
                     "light":  "green",
                     "actionBadge":  "분할매수 유리",
                     "actionSummary":  "미국 국채+우량 회사채 1만 종 초분산 · 월배당(연 3.8%) + 연 0.03% 최저 보수",
                     "strategy":  "채권 기본 비중",
                     "entryRatio":  "20%",
                     "riskLevel":  1,
                     "compareTip":  "TLT는 변동성이 너무 크고 SGOV는 금리 인하 시세차익이 아쉬울 때 딱 중간 선택지예요.",
                     "flowScore":  33,
                     "flowLabel":  "안전자산 꾸준한 유입",
                     "bullFactors":  [
                                         "국채·MBS·투자등급 회사채 1만 종목 이상 초분산",
                                         "연 0.03% 초저보수 및 매월 안정적 이자 분배"
                                     ],
                     "bearFactors":  [
                                         "장기채(TLT)보다 금리 급락 시 자본차익 폭은 작음",
                                         "물가 급등 시 단기 가격 하락 가능"
                                     ],
                     "breakdown":  {
                                       "valuation":  74,
                                       "technical":  72,
                                       "newsSentiment":  72,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  70.1,
                                        "buyHigh":  73.6,
                                        "fairHigh":  77.28,
                                        "overPrice":  77.28,
                                        "status":  "적극 분할 구간",
                                        "light":  "green",
                                        "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  70.1,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  70.1,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  70.13,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  70.34,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  70.53,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  70.7,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  70.84,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  70.97,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  71.07,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  71.14,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  71.2,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  71.24,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  71.28,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  71.31,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  71.35,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  71.39,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  71.45,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  71.52,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  71.62,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  71.75,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  71.89,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  72.06,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  72.25,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  72.46,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  72.67,
                                         "ma200":  72.8
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  72.9,
                                         "ma200":  72.8
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "미국 종합채권 BND, 주식 변동성 확대 속 연 3.8% 월이자 방어 매력",
                                      "digest":  {
                                                     "what":  "미국 종합채권 BND, 주식 변동성 확대 속 연 3.8% 월이자 방어 매력",
                                                     "action":  "채권 기본 비중 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "미국 국채+우량 회사채 1만 종 초분산 · 월배당(연 3.8%) + 연 0.03% 최저 보수"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "CNBC",
                                      "sentiment":  "positive",
                                      "summary":  "미국 국채+우량 회사채 1만 종 초분산 · 월배당(연 3.8%) + 연 0.03% 최저 보수",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 },
                 {
                     "ticker":  "QLD",
                     "name":  "ProShares Ultra QQQ (2x)",
                     "krName":  "나스닥 100 2배 (QLD)",
                     "category":  "레버리지",
                     "price":  98.6,
                     "changePct":  -1.32,
                     "high52w":  112.4,
                     "low52w":  71.2,
                     "mddFromHigh":  -12.28,
                     "rsi14":  45.4,
                     "ma200":  93.8,
                     "ma200DiffPct":  5.12,
                     "return1M":  -5.2,
                     "return3M":  1.8,
                     "return1Y":  38.4,
                     "dividendYield":  "0.00%",
                     "expenseRatio":  "0.95%",
                     "forwardPE":  "-",
                     "score":  58,
                     "light":  "yellow",
                     "actionBadge":  "중립 · 분할",
                     "actionSummary":  "나스닥 100 일간 2배 추종 · 3배 TQQQ보다 음의 복리 손실이 크게 줄어든 중위험 레버리지",
                     "strategy":  "소액 눌림목 분할",
                     "entryRatio":  "10%",
                     "riskLevel":  4,
                     "compareTip":  "레버리지를 쓰고 싶다면 변동성 끌림이 심한 3배(TQQQ)보다 2배(QLD)가 장기 생존율이 훨씬 높아요.",
                     "flowScore":  31,
                     "flowLabel":  "2배 저가 분할 유입",
                     "bullFactors":  [
                                         "3배 TQQQ 대비 하락장 복리 녹음 현상이 현저히 적음",
                                         "고점 대비 -12% 조정으로 200일선 부근 근접"
                                     ],
                     "bearFactors":  [
                                         "VIX 25 이상 변동성 장세에서는 일간 등락폭 큼",
                                         "연 0.95% 높은 운용보수 및 횡보장 손실 주의"
                                     ],
                     "breakdown":  {
                                       "valuation":  72,
                                       "technical":  66,
                                       "newsSentiment":  56,
                                       "fxBonus":  74
                                   },
                     "priceZones":  {
                                        "buyLow":  87.23,
                                        "buyHigh":  95.68,
                                        "fairHigh":  107.9,
                                        "overPrice":  107.9,
                                        "status":  "적정 적립 구간",
                                        "light":  "yellow",
                                        "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                    },
                     "history":  [
                                     {
                                         "date":  "2025-12-01",
                                         "close":  71.24,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2025-12-15",
                                         "close":  73.05,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2025-12-29",
                                         "close":  74.82,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-01-12",
                                         "close":  76.5,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-01-26",
                                         "close":  78.05,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-02-09",
                                         "close":  79.45,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-02-23",
                                         "close":  80.68,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-03-09",
                                         "close":  81.73,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-03-23",
                                         "close":  82.61,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-04-06",
                                         "close":  83.31,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-04-20",
                                         "close":  83.88,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-05-04",
                                         "close":  84.34,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-05-18",
                                         "close":  84.74,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-06-01",
                                         "close":  85.11,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-06-15",
                                         "close":  85.5,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-06-29",
                                         "close":  85.97,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-07-13",
                                         "close":  86.53,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-07-27",
                                         "close":  87.24,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-08-10",
                                         "close":  88.11,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-08-24",
                                         "close":  89.15,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-09-07",
                                         "close":  90.38,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-09-21",
                                         "close":  91.78,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-10-05",
                                         "close":  93.34,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-10-19",
                                         "close":  95.01,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-11-02",
                                         "close":  96.78,
                                         "ma200":  93.8
                                     },
                                     {
                                         "date":  "2026-11-25",
                                         "close":  98.6,
                                         "ma200":  93.8
                                     }
                                 ],
                     "news":  [
                                  {
                                      "title":  "나스닥 2배 QLD, 3배 레버리지 대안으로 조정장 분할 매수 관심",
                                      "digest":  {
                                                     "what":  "나스닥 2배 QLD, 3배 레버리지 대안으로 조정장 분할 매수 관심",
                                                     "action":  "소액 눌림목 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                     "impact":  "나스닥 100 일간 2배 추종 · 3배 TQQQ보다 음의 복리 손실이 크게 줄어든 중위험 레버리지"
                                                 },
                                      "url":  "https://news.google.com",
                                      "source":  "Bloomberg",
                                      "sentiment":  "neutral",
                                      "summary":  "나스닥 100 일간 2배 추종 · 3배 TQQQ보다 음의 복리 손실이 크게 줄어든 중위험 레버리지",
                                      "publishedAt":  "11.27 07:20",
                                      "impactLevel":  "보통"
                                  }
                              ]
                 }
             ],
    "stocks":  [
                   {
                       "assetType":  "stock",
                       "ticker":  "NVDA",
                       "name":  "NVIDIA Corp.",
                       "krName":  "엔비디아",
                       "category":  "빅테크·AI",
                       "price":  136.4,
                       "changePct":  -1.45,
                       "high52w":  153.13,
                       "low52w":  86.62,
                       "mddFromHigh":  -10.93,
                       "rsi14":  46.2,
                       "ma200":  126.8,
                       "ma200DiffPct":  7.57,
                       "return1M":  -4.2,
                       "return3M":  7.8,
                       "return1Y":  48.5,
                       "dividendYield":  "0.03%",
                       "expenseRatio":  "46.2x",
                       "per":  "46.2x",
                       "marketCap":  "$3.35T",
                       "aum":  "$3.35T",
                       "score":  74,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "AI GPU 독점력과 블랙웰 출하 확대 지속 · 고점 대비 -11% 조정 구간",
                       "strategy":  "3~4회 분할 매수",
                       "entryRatio":  "15~20%",
                       "riskLevel":  4,
                       "compareTip":  "반도체 ETF(SOXX·SMH)와 병행하면 개별 실적 변동성을 줄일 수 있어요.",
                       "flowScore":  68,
                       "flowLabel":  "개인·기관 순매수 1위",
                       "breakdown":  {
                                         "valuation":  78,
                                         "technical":  74,
                                         "newsSentiment":  72,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  116.66,
                                          "buyHigh":  129.34,
                                          "fairHigh":  147,
                                          "overPrice":  147,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  91.85,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  94.95,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  97.98,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  100.84,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  103.47,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  105.82,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  107.85,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  109.55,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  110.92,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  111.99,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  112.8,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  113.42,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  113.91,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  114.36,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  114.85,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  115.46,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  116.27,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  117.33,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  118.7,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  120.4,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  122.43,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  124.77,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  127.4,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  130.26,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  133.28,
                                           "ma200":  126.8
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  136.4,
                                           "ma200":  126.8
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "엔비디아, 차세대 AI 가속기 데이터센터 수요 견조 확인",
                                        "digest":  {
                                                       "what":  "주요 클라우드 4사의 내년 AI 설비투자 상향으로 블랙웰 주문이 견조합니다.",
                                                       "action":  "실적 변동성을 고려해 200일선($127) 부근까지 3회 이상 분할 접근하세요.",
                                                       "impact":  "엔비디아 실적 가시성이 높아지며 고점 대비 조정 시 대기 매수세가 유입됩니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "positive",
                                        "summary":  "빅테크 AI 인프라 투자 지속으로 데이터센터 매출 성장세 유지",
                                        "publishedAt":  "11.26 07:10",
                                        "impactLevel":  "높음"
                                    },
                                    {
                                        "title":  "미중 반도체 수출 규제 경계감에 단기 차익실현 매물 출회",
                                        "digest":  {
                                                       "what":  "대중 수출 제한 강화 논의가 재부각되며 단기 변동성이 커졌습니다.",
                                                       "action":  "추격 매수보다 $125~$138 구간 분할 매수 전략이 유리합니다.",
                                                       "impact":  "중국향 비중 축소 우려가 있으나 북미·유럽 하이퍼스케일러 수요가 공백을 메우고 있습니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "negative",
                                        "summary":  "규제 노이즈로 단기 등락 확대되나 글로벌 수요가 상쇄",
                                        "publishedAt":  "11.25 22:30",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "AAPL",
                       "name":  "Apple Inc.",
                       "krName":  "애플",
                       "category":  "빅테크·AI",
                       "price":  228.5,
                       "changePct":  0.62,
                       "high52w":  246.8,
                       "low52w":  169.21,
                       "mddFromHigh":  -7.41,
                       "rsi14":  51.4,
                       "ma200":  214.3,
                       "ma200DiffPct":  6.63,
                       "return1M":  -1.8,
                       "return3M":  4.1,
                       "return1Y":  21.4,
                       "dividendYield":  "0.44%",
                       "expenseRatio":  "33.1x",
                       "per":  "33.1x",
                       "marketCap":  "$3.45T",
                       "aum":  "$3.45T",
                       "score":  69,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "서비스 매출 고마진과 자사주 매입으로 변동성 장세에서 방어력 우수",
                       "strategy":  "정기 적립 분할",
                       "entryRatio":  "20~25%",
                       "riskLevel":  3,
                       "compareTip":  "현금흐름과 브랜드 해자가 탄탄해 빅테크 중 변동성이 가장 낮은 편입니다.",
                       "flowScore":  34,
                       "flowLabel":  "기관 방어 매수 유입",
                       "breakdown":  {
                                         "valuation":  68,
                                         "technical":  66,
                                         "newsSentiment":  70,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  197.16,
                                          "buyHigh":  218.59,
                                          "fairHigh":  236.93,
                                          "overPrice":  236.93,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  188.22,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  191.37,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  194.43,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  197.3,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  199.9,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  202.18,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  204.08,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  205.6,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  206.73,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  207.51,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  207.99,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  208.24,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  208.34,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  208.4,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  208.5,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  208.75,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  209.22,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  210,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  211.13,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  212.64,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  214.54,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  216.81,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  219.4,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  222.27,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  225.33,
                                           "ma200":  214.3
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  228.5,
                                           "ma200":  214.3
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "애플 서비스 부문 매출 사상 최대…고마진 구조 안착",
                                        "digest":  {
                                                       "what":  "하드웨어 교체 주기 둔화에도 서비스 부문이 두 자릿수 성장을 이어가고 있습니다.",
                                                       "action":  "변동성 장세 핵심 방어 빅테크로 꾸준히 분할 적립하기 좋습니다.",
                                                       "impact":  "영업이익률 개선과 대규모 자사주 매입 여력을 뒷받침합니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "앱스토어·아이클라우드·애플페이 구독 매출이 실적 하단을 지지",
                                        "publishedAt":  "11.26 06:40",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "MSFT",
                       "name":  "Microsoft Corp.",
                       "krName":  "마이크로소프트",
                       "category":  "빅테크·AI",
                       "price":  418.2,
                       "changePct":  -0.38,
                       "high52w":  468.35,
                       "low52w":  366.5,
                       "mddFromHigh":  -10.71,
                       "rsi14":  43.8,
                       "ma200":  419.5,
                       "ma200DiffPct":  -0.31,
                       "return1M":  -3.6,
                       "return3M":  -1.2,
                       "return1Y":  12.6,
                       "dividendYield":  "0.78%",
                       "expenseRatio":  "32.4x",
                       "per":  "32.4x",
                       "marketCap":  "$3.11T",
                       "aum":  "$3.11T",
                       "score":  77,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "200일 이동평균선 부근 매력적 가격대 · 애저 AI 클라우드 성장 탄탄",
                       "strategy":  "적극 분할 적립",
                       "entryRatio":  "25%",
                       "riskLevel":  3,
                       "compareTip":  "클라우드·오피스·AI를 모두 갖춘 가장 균형 잡힌 미국 대표 성장주입니다.",
                       "flowScore":  52,
                       "flowLabel":  "저가 분할 매수 유입",
                       "breakdown":  {
                                         "valuation":  82,
                                         "technical":  78,
                                         "newsSentiment":  74,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  385.94,
                                          "buyHigh":  421.52,
                                          "fairHigh":  449.62,
                                          "overPrice":  449.62,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  371.4,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  375.3,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  379.07,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  382.59,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  385.77,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  388.51,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  390.76,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  392.51,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  393.75,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  394.53,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  394.92,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  395,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  394.9,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  394.73,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  394.62,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  394.7,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  395.08,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  395.86,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  397.1,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  398.83,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  401.08,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  403.82,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  406.99,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  410.51,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  414.28,
                                           "ma200":  419.5
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  418.2,
                                           "ma200":  419.5
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "마이크로소프트 애저 AI 워크로드 성장세 가속…기업용 코파일럿 확산",
                                        "digest":  {
                                                       "what":  "포춘 500대 기업 중 다수가 코파일럿 유료 좌석을 확대하고 있습니다.",
                                                       "action":  "현재 $410~$425 구간은 장기 투자자에게 매력적인 1차 분할 자리입니다.",
                                                       "impact":  "200일선 부근까지 내려온 주가에 밸류에이션 매력이 부각됩니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "WSJ",
                                        "sentiment":  "positive",
                                        "summary":  "기업용 클라우드·AI 구독 전환이 본격화되며 안정적 매출 확대",
                                        "publishedAt":  "11.26 05:20",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "AMZN",
                       "name":  "Amazon.com Inc.",
                       "krName":  "아마존",
                       "category":  "빅테크·AI",
                       "price":  204.8,
                       "changePct":  0.94,
                       "high52w":  218.4,
                       "low52w":  144.05,
                       "mddFromHigh":  -6.23,
                       "rsi14":  56.8,
                       "ma200":  186.2,
                       "ma200DiffPct":  9.99,
                       "return1M":  2.4,
                       "return3M":  11.5,
                       "return1Y":  38.2,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "39.8x",
                       "per":  "39.8x",
                       "marketCap":  "$2.15T",
                       "aum":  "$2.15T",
                       "score":  66,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "AWS 클라우드·광고 수익성 급개선 · 단기 상승 후 눌림목 분할 유리",
                       "strategy":  "눌림목 분할 매수",
                       "entryRatio":  "15~20%",
                       "riskLevel":  3,
                       "compareTip":  "이커머스 물류 효율화와 AWS 수익성 개선이 동시에 진행 중입니다.",
                       "flowScore":  41,
                       "flowLabel":  "기관 순매수 유지",
                       "breakdown":  {
                                         "valuation":  64,
                                         "technical":  62,
                                         "newsSentiment":  72,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  171.3,
                                          "buyHigh":  189.92,
                                          "fairHigh":  209.66,
                                          "overPrice":  209.66,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  148.19,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  151.93,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  155.58,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  159.05,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  162.27,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  165.17,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  167.71,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  169.88,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  171.69,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  173.16,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  174.34,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  175.3,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  176.12,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  176.89,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  177.71,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  178.67,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  179.85,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  181.31,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  183.11,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  185.28,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  187.82,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  190.71,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  193.92,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  197.39,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  201.04,
                                           "ma200":  186.2
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  204.8,
                                           "ma200":  186.2
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "아마존 AWS 영업이익률 최고 수준 경신…자체 AI 칩 도입 확대",
                                        "digest":  {
                                                       "what":  "자체 AI 칩 트레이니엄 도입으로 데이터센터 비용 효율이 높아졌습니다.",
                                                       "action":  "고점 추격보다 $190~$200 조정 시 분할 매수로 접근하세요.",
                                                       "impact":  "영업현금흐름 개선세가 뚜렷하지만 단기 주가가 200일선 위 10% 수준입니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "positive",
                                        "summary":  "클라우드와 리테일 광고 부문이 전체 이익 성장을 견인",
                                        "publishedAt":  "11.26 04:15",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "GOOGL",
                       "name":  "Alphabet Inc.",
                       "krName":  "구글 (알파벳)",
                       "category":  "빅테크·AI",
                       "price":  171.3,
                       "changePct":  -0.72,
                       "high52w":  193.31,
                       "low52w":  131.55,
                       "mddFromHigh":  -11.39,
                       "rsi14":  45.1,
                       "ma200":  166.9,
                       "ma200DiffPct":  2.64,
                       "return1M":  -2.9,
                       "return3M":  3.2,
                       "return1Y":  24.8,
                       "dividendYield":  "0.46%",
                       "expenseRatio":  "21.8x",
                       "per":  "21.8x",
                       "marketCap":  "$2.10T",
                       "aum":  "$2.10T",
                       "score":  78,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "빅테크 중 가장 낮은 PER(21배대) · 유튜브·클라우드·제미나이 AI 성장",
                       "strategy":  "적극 분할 매수",
                       "entryRatio":  "20~25%",
                       "riskLevel":  3,
                       "compareTip":  "M7 빅테크 중 밸류에이션 부담이 가장 적어 가성비 성장주로 꼽힙니다.",
                       "flowScore":  48,
                       "flowLabel":  "밸류 저가 매수 유입",
                       "breakdown":  {
                                         "valuation":  86,
                                         "technical":  76,
                                         "newsSentiment":  70,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  153.55,
                                          "buyHigh":  170.24,
                                          "fairHigh":  185.58,
                                          "overPrice":  185.58,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  137.26,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  139.85,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  142.36,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  144.73,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  146.88,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  148.77,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  150.36,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  151.65,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  152.63,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  153.32,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  153.79,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  154.06,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  154.23,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  154.35,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  154.51,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  154.79,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  155.25,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  155.94,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  156.92,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  158.2,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  159.79,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  161.67,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  163.82,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  166.18,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  168.7,
                                           "ma200":  166.9
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  171.3,
                                           "ma200":  166.9
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "알파벳, 구글 클라우드 매출 급증 및 제미나이 엔터프라이즈 채택 확대",
                                        "digest":  {
                                                       "what":  "반독점 소송 노이즈에도 검색 점유율과 클라우드 영업이익이 크게 늘었습니다.",
                                                       "action":  "200일선($167) 부근에서 중장기 분할 매수 우선순위가 높습니다.",
                                                       "impact":  "PER 21배 수준으로 S\u0026P500 평균과 비슷해 하방 경직성이 우수합니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "검색·유튜브 광고 견조에 클라우드 고성장이 더해지며 실적 호조",
                                        "publishedAt":  "11.26 03:30",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "META",
                       "name":  "Meta Platforms Inc.",
                       "krName":  "메타",
                       "category":  "빅테크·AI",
                       "price":  572.4,
                       "changePct":  0.45,
                       "high52w":  602.95,
                       "low52w":  334.19,
                       "mddFromHigh":  -5.07,
                       "rsi14":  55.2,
                       "ma200":  516.8,
                       "ma200DiffPct":  10.76,
                       "return1M":  -1.2,
                       "return3M":  9.4,
                       "return1Y":  64.2,
                       "dividendYield":  "0.35%",
                       "expenseRatio":  "26.9x",
                       "per":  "26.9x",
                       "marketCap":  "$1.45T",
                       "aum":  "$1.45T",
                       "score":  65,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "AI 광고 타겟팅 효율 극대화로 고수익 지속 · 1년 급등 후 적립 구간",
                       "strategy":  "조정 시 분할",
                       "entryRatio":  "15%",
                       "riskLevel":  4,
                       "compareTip":  "AI를 광고 매출에 가장 빠르게 수익화한 기업이나 AI 투자비 부담을 함께 보세요.",
                       "flowScore":  28,
                       "flowLabel":  "기관 매수 우위",
                       "breakdown":  {
                                         "valuation":  62,
                                         "technical":  60,
                                         "newsSentiment":  72,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  475.46,
                                          "buyHigh":  527.14,
                                          "fairHigh":  578.83,
                                          "overPrice":  578.83,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  348.6,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  362.9,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  376.86,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  390.17,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  402.56,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  413.8,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  423.77,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  432.39,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  439.68,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  445.75,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  450.78,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  455.01,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  458.75,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  462.32,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  466.05,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  470.28,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  475.29,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  481.35,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  488.63,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  497.23,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  507.17,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  518.41,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  530.78,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  544.08,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  558.04,
                                           "ma200":  516.8
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  572.4,
                                           "ma200":  516.8
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "메타 릴스·스레드 AI 추천 알고리즘 고도화로 광고 단가 상승",
                                        "digest":  {
                                                       "what":  "AI 기반 광고 자동화 도구가 중소 광고주 유입을 늘리고 있습니다.",
                                                       "action":  "급등 추격보다 $530~$560 눌림목에 나눠 담는 전략이 좋습니다.",
                                                       "impact":  "실적 대비 PER은 합리적이나 1년 상승폭이 커 단기 숨 고르기 구간입니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "positive",
                                        "summary":  "사용자 체류시간 증가와 광고 전환율 개선으로 현금흐름 탄탄",
                                        "publishedAt":  "11.25 23:40",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "TSLA",
                       "name":  "Tesla Inc.",
                       "krName":  "테슬라",
                       "category":  "빅테크·AI",
                       "price":  332.6,
                       "changePct":  -2.35,
                       "high52w":  358.64,
                       "low52w":  138.8,
                       "mddFromHigh":  -7.26,
                       "rsi14":  66.4,
                       "ma200":  224.5,
                       "ma200DiffPct":  48.15,
                       "return1M":  28.4,
                       "return3M":  49.2,
                       "return1Y":  39.6,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "92.5x",
                       "per":  "92.5x",
                       "marketCap":  "$1.06T",
                       "aum":  "$1.06T",
                       "score":  44,
                       "light":  "red",
                       "actionBadge":  "변동성 주의",
                       "actionSummary":  "자율주행·로보택시 기대감으로 단기 급등 · 200일선 대비 이격 커 추격 주의",
                       "strategy":  "소액 눌림목 대기",
                       "entryRatio":  "5~10%",
                       "riskLevel":  5,
                       "compareTip":  "변동성이 매우 크므로 포트폴리오 내 10% 이하로 관리하는 것이 안전합니다.",
                       "flowScore":  74,
                       "flowLabel":  "서학개미 거래 1위",
                       "breakdown":  {
                                         "valuation":  32,
                                         "technical":  36,
                                         "newsSentiment":  56,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  206.54,
                                          "buyHigh":  228.99,
                                          "fairHigh":  344.29,
                                          "overPrice":  344.29,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  238.25,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  246.4,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  254.27,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  261.61,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  268.19,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  273.84,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  278.45,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  281.95,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  284.36,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  285.78,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  286.35,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  286.26,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  285.77,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  285.14,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  284.64,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  284.55,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  285.11,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  286.51,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  288.91,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  292.4,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  296.99,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  302.63,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  309.2,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  316.53,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  324.4,
                                           "ma200":  224.5
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  332.6,
                                           "ma200":  224.5
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "테슬라 로보택시·규제 완화 기대 속 단기 급등에 밸류에이션 부담 부각",
                                        "digest":  {
                                                       "what":  "자율주행 규제 완화 기대감에 1개월 만에 28% 급등했습니다.",
                                                       "action":  "신규 진입은 일괄 매수를 피하고 충분한 조정 시 소액 분할로만 접근하세요.",
                                                       "impact":  "200일선($224) 대비 48% 높아 작은 악재에도 큰 조정이 나올 수 있습니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "neutral",
                                        "summary":  "미래 AI·로보틱스 모멘텀은 강하나 전기차 마진과 높은 변동성 경계",
                                        "publishedAt":  "11.26 06:10",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "AVGO",
                       "name":  "Broadcom Inc.",
                       "krName":  "브로드컴",
                       "category":  "반도체·SW",
                       "price":  164.2,
                       "changePct":  -0.92,
                       "high52w":  186.42,
                       "low52w":  105.1,
                       "mddFromHigh":  -11.92,
                       "rsi14":  47.5,
                       "ma200":  154.6,
                       "ma200DiffPct":  6.21,
                       "return1M":  -5.1,
                       "return3M":  4.8,
                       "return1Y":  68.4,
                       "dividendYield":  "1.29%",
                       "expenseRatio":  "34.8x",
                       "per":  "34.8x",
                       "marketCap":  "$768B",
                       "aum":  "$768B",
                       "score":  73,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "맞춤형 AI 칩(ASIC) 1위 + VM웨어 소프트웨어 현금흐름 · 배당성장 겸비",
                       "strategy":  "3회 분할 매수",
                       "entryRatio":  "15~20%",
                       "riskLevel":  4,
                       "compareTip":  "엔비디아 외에 빅테크 자체 AI 칩 수혜를 가장 크게 받는 핵심 반도체주입니다.",
                       "flowScore":  44,
                       "flowLabel":  "AI 반도체 순매수",
                       "breakdown":  {
                                         "valuation":  74,
                                         "technical":  72,
                                         "newsSentiment":  72,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  142.23,
                                          "buyHigh":  157.69,
                                          "fairHigh":  178.96,
                                          "overPrice":  178.96,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  105.1,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  105.1,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  105.98,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  109.96,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  113.67,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  117.03,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  120.01,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  122.57,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  124.74,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  126.54,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  128.02,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  129.26,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  130.35,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  131.38,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  132.47,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  133.71,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  135.19,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  136.98,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  139.14,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  141.7,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  144.67,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  148.03,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  151.73,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  155.71,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  159.9,
                                           "ma200":  154.6
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  164.2,
                                           "ma200":  154.6
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "브로드컴, 구글·메타 맞춤형 AI 가속기 수주 확대 전망",
                                        "digest":  {
                                                       "what":  "하이퍼스케일러들의 탈엔비디아 맞춤형 ASIC 수요가 브로드컴으로 집중됩니다.",
                                                       "action":  "반도체 핵심 종목으로 $152~$166 구간 분할 진입이 유효합니다.",
                                                       "impact":  "고점 대비 -12% 조정되며 200일선($155) 부근에서 매력이 높아졌습니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "빅테크 자체 AI 칩 설계 수요 증가로 2026~2027년 성장 가시성 확보",
                                        "publishedAt":  "11.25 21:50",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "AMD",
                       "name":  "Advanced Micro Devices",
                       "krName":  "AMD",
                       "category":  "반도체·SW",
                       "price":  138.9,
                       "changePct":  -1.68,
                       "high52w":  227.3,
                       "low52w":  131.8,
                       "mddFromHigh":  -38.89,
                       "rsi14":  36.2,
                       "ma200":  158.4,
                       "ma200DiffPct":  -12.31,
                       "return1M":  -10.4,
                       "return3M":  -8.6,
                       "return1Y":  12.1,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "41.2x",
                       "per":  "41.2x",
                       "marketCap":  "$225B",
                       "aum":  "$225B",
                       "score":  63,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "고점 대비 -39% 과매도 구간이나 200일선 하회 · 바닥 확인 후 분할 권장",
                       "strategy":  "바닥 확인 분할",
                       "entryRatio":  "10%",
                       "riskLevel":  4,
                       "compareTip":  "엔비디아 대안 AI 칩 점유율 확대 여부가 주가 반등의 핵심 열쇠입니다.",
                       "flowScore":  -28,
                       "flowLabel":  "단기 매도 우위",
                       "breakdown":  {
                                         "valuation":  84,
                                         "technical":  54,
                                         "newsSentiment":  48,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  145.73,
                                          "buyHigh":  161.57,
                                          "fairHigh":  218.21,
                                          "overPrice":  218.21,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  132.76,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  134.17,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  135.13,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  135.61,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  135.62,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  135.2,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  134.4,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  133.33,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  132.07,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  131.8,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  131.86,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  134,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  136.38,
                                           "ma200":  158.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  138.9,
                                           "ma200":  158.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "AMD 데이터센터 매출 성장에도 가이던스 보수적 제시로 주가 조정",
                                        "digest":  {
                                                       "what":  "데이터센터 GPU 매출이 확대 중이나 게이밍·임베디드 부진이 발목을 잡았습니다.",
                                                       "action":  "성급한 몰빵보다 $130~$140 지지 확인 후 소액 분할 대응하세요.",
                                                       "impact":  "RSI 36의 과매도 영역이지만 200일선 아래라 반등 확인이 필요합니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "negative",
                                        "summary":  "MI300 시리즈 매출은 늘고 있으나 시장 기대치 대비 속도 둔화 우려",
                                        "publishedAt":  "11.25 19:20",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "TSM",
                       "name":  "Taiwan Semiconductor (ADR)",
                       "krName":  "TSMC",
                       "category":  "반도체·SW",
                       "price":  183.5,
                       "changePct":  -0.84,
                       "high52w":  212.6,
                       "low52w":  99.1,
                       "mddFromHigh":  -13.69,
                       "rsi14":  46.8,
                       "ma200":  166.2,
                       "ma200DiffPct":  10.41,
                       "return1M":  -6.2,
                       "return3M":  8.1,
                       "return1Y":  82.5,
                       "dividendYield":  "1.34%",
                       "expenseRatio":  "24.6x",
                       "per":  "24.6x",
                       "marketCap":  "$952B",
                       "aum":  "$952B",
                       "score":  75,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "전 세계 첨단 AI 칩 독점 파운드리 · 고점 대비 -14% 조정에 PER 24배 매력",
                       "strategy":  "3회 분할 매수",
                       "entryRatio":  "15~20%",
                       "riskLevel":  4,
                       "compareTip":  "엔비디아·애플·AMD 누가 이겨도 결국 칩을 생산해 주는 AI 시대의 곡괭이 기업입니다.",
                       "flowScore":  39,
                       "flowLabel":  "글로벌 기관 순매수",
                       "breakdown":  {
                                         "valuation":  80,
                                         "technical":  74,
                                         "newsSentiment":  70,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  152.9,
                                          "buyHigh":  169.52,
                                          "fairHigh":  204.1,
                                          "overPrice":  204.1,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  100.55,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  106.12,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  111.56,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  116.72,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  121.49,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  125.77,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  129.52,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  132.7,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  135.31,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  137.41,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  139.08,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  140.4,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  141.52,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  142.56,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  143.67,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  145,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  146.65,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  148.75,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  151.36,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  154.53,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  158.27,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  162.55,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  167.31,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  172.47,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  177.9,
                                           "ma200":  166.2
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  183.5,
                                           "ma200":  166.2
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "TSMC 2나노·CoWoS 패키징 증설 가속…AI 고객사 수주 꽉 찼다",
                                        "digest":  {
                                                       "what":  "미국 애리조나 팹 수율도 안정화되며 지정학 리스크를 일부 완화하고 있습니다.",
                                                       "action":  "반도체 핵심 장기 종목으로 $170~$185 구간 분할 적립이 유리합니다.",
                                                       "impact":  "관세 노이즈로 -14% 눌려 실적 대비 밸류에이션 매력이 돋보입니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "positive",
                                        "summary":  "첨단 공정 단가 인상과 가동률 100%로 높은 영업이익률 지속",
                                        "publishedAt":  "11.26 02:10",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "PLTR",
                       "name":  "Palantir Technologies",
                       "krName":  "팔란티어",
                       "category":  "반도체·SW",
                       "price":  63.8,
                       "changePct":  1.95,
                       "high52w":  67.88,
                       "low52w":  15.66,
                       "mddFromHigh":  -6.01,
                       "rsi14":  74.2,
                       "ma200":  32.4,
                       "ma200DiffPct":  96.91,
                       "return1M":  42.5,
                       "return3M":  94.8,
                       "return1Y":  215.4,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "185.0x",
                       "per":  "185.0x",
                       "marketCap":  "$145B",
                       "aum":  "$145B",
                       "score":  41,
                       "light":  "red",
                       "actionBadge":  "변동성 주의",
                       "actionSummary":  "AI 소프트웨어(AIP) 고성장 + S\u0026P500 편입 랠리 · RSI 74 단기 과열 경계",
                       "strategy":  "추격 금지 · 조정 대기",
                       "entryRatio":  "5~10%",
                       "riskLevel":  5,
                       "compareTip":  "성장성은 압도적이나 밸류에이션(PER 185배) 부담이 커 조정 시에만 소액 접근하세요.",
                       "flowScore":  82,
                       "flowLabel":  "서학개미 순매수 급증",
                       "breakdown":  {
                                         "valuation":  22,
                                         "technical":  28,
                                         "newsSentiment":  74,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  29.81,
                                          "buyHigh":  33.05,
                                          "fairHigh":  65.16,
                                          "overPrice":  65.16,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  20.23,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  23.01,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  25.73,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  28.32,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  30.73,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  32.92,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  34.86,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  36.53,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  37.95,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  39.14,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  40.12,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  40.94,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  41.67,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  42.37,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  43.1,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  43.92,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  44.9,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  46.08,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  47.5,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  49.17,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  51.11,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  53.3,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  55.7,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  58.29,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  61.01,
                                           "ma200":  32.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  63.8,
                                           "ma200":  32.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "팔란티어, 미국 상업용 AI 플랫폼 계약 급증…단기 주가 과열 경고도 병존",
                                        "digest":  {
                                                       "what":  "국방·민간 AI 소프트웨어 수주가 폭발적으로 늘며 흑자 폭이 커지고 있습니다.",
                                                       "action":  "신규 추격 매수는 피하고 충분한 눌림목까지 기다리는 인내가 필요합니다.",
                                                       "impact":  "RSI 74·200일선 대비 +97% 이격으로 단기 급락 변동성 위험이 매우 큽니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "neutral",
                                        "summary":  "실적 서프라이즈로 1년 215% 급등했으나 월가 목표가 대비 크게 상회",
                                        "publishedAt":  "11.26 01:40",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "ORCL",
                       "name":  "Oracle Corp.",
                       "krName":  "오라클",
                       "category":  "반도체·SW",
                       "price":  184.6,
                       "changePct":  0.52,
                       "high52w":  198.31,
                       "low52w":  99.26,
                       "mddFromHigh":  -6.91,
                       "rsi14":  58.1,
                       "ma200":  148.2,
                       "ma200DiffPct":  24.56,
                       "return1M":  5.2,
                       "return3M":  29.4,
                       "return1Y":  56.8,
                       "dividendYield":  "0.87%",
                       "expenseRatio":  "31.2x",
                       "per":  "31.2x",
                       "marketCap":  "$512B",
                       "aum":  "$512B",
                       "score":  64,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "AI 데이터센터 클라우드(OCI) 수주 잔고 급증 · 단기 상승 후 적립 구간",
                       "strategy":  "눌림목 분할",
                       "entryRatio":  "15%",
                       "riskLevel":  3,
                       "compareTip":  "구글·MS·아마존과 멀티클라우드 제휴를 맺으며 제2의 전성기를 맞고 있습니다.",
                       "flowScore":  35,
                       "flowLabel":  "클라우드 수급 유입",
                       "breakdown":  {
                                         "valuation":  60,
                                         "technical":  58,
                                         "newsSentiment":  74,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  136.34,
                                          "buyHigh":  151.16,
                                          "fairHigh":  190.38,
                                          "overPrice":  190.38,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  117.73,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  122.37,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  126.9,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  131.18,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  135.12,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  138.64,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  141.69,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  144.24,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  146.3,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  147.91,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  149.14,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  150.08,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  150.83,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  151.52,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  152.27,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  153.21,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  154.43,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  156.04,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  158.1,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  160.64,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  163.68,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  167.2,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  171.14,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  175.41,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  179.93,
                                           "ma200":  148.2
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  184.6,
                                           "ma200":  148.2
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "오라클 클라우드 인프라 수주 잔고 사상 최고…AI 데이터센터 확장",
                                        "digest":  {
                                                       "what":  "기존 DB 고객의 클라우드 전환과 AI 학습 인프라 수주가 동시에 늘고 있습니다.",
                                                       "action":  "$165~$180 조정 시 나눠 담는 전략을 권장합니다.",
                                                       "impact":  "성장 전환이 확인됐으나 3개월 +29% 상승 후라 분할 진입이 안전합니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "WSJ",
                                        "sentiment":  "positive",
                                        "summary":  "오픈AI·메타 등 AI 기업들의 클라우드 인프라 계약 확대",
                                        "publishedAt":  "11.25 20:15",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "BRK-B",
                       "name":  "Berkshire Hathaway B",
                       "krName":  "버크셔 해서웨이 B",
                       "category":  "배당·가치",
                       "price":  468.9,
                       "changePct":  0.38,
                       "high52w":  484.82,
                       "low52w":  352.66,
                       "mddFromHigh":  -3.28,
                       "rsi14":  54.6,
                       "ma200":  432.5,
                       "ma200DiffPct":  8.42,
                       "return1M":  2.1,
                       "return3M":  4.6,
                       "return1Y":  29.4,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "21.4x",
                       "per":  "21.4x",
                       "marketCap":  "$1.01T",
                       "aum":  "$1.01T",
                       "score":  74,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "사상 최대 현금($3,250억) 보유 · 고변동(VIX 28) 장세 최고의 방어 가치주",
                       "strategy":  "핵심 방어 분할",
                       "entryRatio":  "25%",
                       "riskLevel":  2,
                       "compareTip":  "배당은 없지만 보험·철도·에너지·초대형 현금을 품은 사실상 우량 가치 ETF입니다.",
                       "flowScore":  46,
                       "flowLabel":  "안전자산 선호 유입",
                       "breakdown":  {
                                         "valuation":  76,
                                         "technical":  68,
                                         "newsSentiment":  76,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  397.9,
                                          "buyHigh":  436.34,
                                          "fairHigh":  465.43,
                                          "overPrice":  465.43,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  362.36,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  369.25,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  375.97,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  382.38,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  388.33,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  393.72,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  398.48,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  402.58,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  406.02,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  408.87,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  411.2,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  413.14,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  414.84,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  416.45,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  418.15,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  420.09,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  422.41,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  425.25,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  428.69,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  432.78,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  437.53,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  442.91,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  448.86,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  455.26,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  461.98,
                                           "ma200":  432.5
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  468.9,
                                           "ma200":  432.5
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "버크셔 해서웨이, 초단기 미국채 중심 역대 최대 현금 실탄 확보",
                                        "digest":  {
                                                       "what":  "3,250억 달러에 달하는 현금성 자산이 연 4%대 국채 이자를 벌어들이고 있습니다.",
                                                       "action":  "기술주 비중이 높은 포트폴리오의 균형을 잡는 핵심 방어주로 추천합니다.",
                                                       "impact":  "주식시장 급락 시에도 방어력이 뛰어나 변동성 장세 피난처로 주목받습니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "positive",
                                        "summary":  "고금리 이자 수익과 시장 조정 시 저가 매수 여력을 동시에 확보",
                                        "publishedAt":  "11.26 00:50",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "JPM",
                       "name":  "JPMorgan Chase \u0026 Co.",
                       "krName":  "JP모건",
                       "category":  "배당·가치",
                       "price":  242.4,
                       "changePct":  0.41,
                       "high52w":  250.25,
                       "low52w":  153.2,
                       "mddFromHigh":  -3.14,
                       "rsi14":  61.2,
                       "ma200":  208.6,
                       "ma200DiffPct":  16.2,
                       "return1M":  8.4,
                       "return3M":  12.6,
                       "return1Y":  54.2,
                       "dividendYield":  "2.06%",
                       "expenseRatio":  "13.2x",
                       "per":  "13.2x",
                       "marketCap":  "$685B",
                       "aum":  "$685B",
                       "score":  65,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "미국 1위 투자은행 · 금융 규제 완화 및 IB 실적 회복 수혜, 단기 상승 부담",
                       "strategy":  "조정 시 분할",
                       "entryRatio":  "15%",
                       "riskLevel":  3,
                       "compareTip":  "금리 고착화·경기 연착륙 국면에서 이자 이익과 투자은행 수수료가 동시에 견조합니다.",
                       "flowScore":  38,
                       "flowLabel":  "금융 섹터 순매수",
                       "breakdown":  {
                                         "valuation":  66,
                                         "technical":  54,
                                         "newsSentiment":  72,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  191.91,
                                          "buyHigh":  212.77,
                                          "fairHigh":  240.24,
                                          "overPrice":  240.24,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  157.2,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  162.54,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  167.75,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  172.74,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  177.39,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  181.62,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  185.4,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  188.68,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  191.49,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  193.86,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  195.85,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  197.56,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  199.08,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  200.54,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  202.07,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  203.77,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  205.76,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  208.12,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  210.92,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  214.2,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  217.97,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  222.2,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  226.85,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  231.82,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  237.04,
                                           "ma200":  208.6
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  242.4,
                                           "ma200":  208.6
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "JP모건, 탄탄한 순이자이익과 M\u0026A 수수료 반등으로 수익성 1위 수성",
                                        "digest":  {
                                                       "what":  "대형 은행 중 자본비율과 수익성이 가장 탄탄하며 배당 인상도 이어가고 있습니다.",
                                                       "action":  "$225~$240 구간에서 천천히 분할 적립하세요.",
                                                       "impact":  "PER 13배로 저렴하나 52주 고점 부근이라 분할 매수가 적합합니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "미국 경기 견조와 금융 규제 완화 기대로 은행주 실적 전망 상향",
                                        "publishedAt":  "11.25 18:40",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "KO",
                       "name":  "The Coca-Cola Co.",
                       "krName":  "코카콜라",
                       "category":  "배당·가치",
                       "price":  63.2,
                       "changePct":  0.22,
                       "high52w":  73.53,
                       "low52w":  57.93,
                       "mddFromHigh":  -14.05,
                       "rsi14":  41.5,
                       "ma200":  65.1,
                       "ma200DiffPct":  -2.92,
                       "return1M":  -4.8,
                       "return3M":  -10.2,
                       "return1Y":  8.4,
                       "dividendYield":  "3.07%",
                       "expenseRatio":  "22.1x",
                       "per":  "22.1x",
                       "marketCap":  "$272B",
                       "aum":  "$272B",
                       "score":  76,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "62년 연속 배당 인상 배당킹 · 고점 대비 -14% 눌림으로 배당률 3%대 회복",
                       "strategy":  "배당 적립 매수",
                       "entryRatio":  "25%",
                       "riskLevel":  2,
                       "compareTip":  "경기 침체나 증시 급락에도 흔들림이 적은 대표 필수소비재 배당주입니다.",
                       "flowScore":  26,
                       "flowLabel":  "배당 방어 매수",
                       "breakdown":  {
                                         "valuation":  82,
                                         "technical":  76,
                                         "newsSentiment":  68,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  59.89,
                                          "buyHigh":  66.18,
                                          "fairHigh":  70.59,
                                          "overPrice":  70.59,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  58.3,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  58.81,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  59.29,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  59.74,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  60.14,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  60.47,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  60.72,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  60.9,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  61,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  61.03,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  60.99,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  60.92,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  60.81,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  60.69,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  60.59,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  60.51,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  60.48,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  60.5,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  60.6,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  60.78,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  61.03,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  61.36,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  61.76,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  62.2,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  62.69,
                                           "ma200":  65.1
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  63.2,
                                           "ma200":  65.1
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "코카콜라, 필수소비재 조정 속 3%대 배당 매력과 가격 결정력 재부각",
                                        "digest":  {
                                                       "what":  "고점($73.5) 대비 -14% 내려오며 배당수익률이 3.07%까지 올라왔습니다.",
                                                       "action":  "SCHD와 함께 장기 배당 현금흐름용으로 분할 매수하기 좋은 자리입니다.",
                                                       "impact":  "VIX 28 고변동 장세에서 계좌 변동성을 낮춰주는 방어 역할을 합니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "positive",
                                        "summary":  "강달러 부담으로 단기 조정받았으나 글로벌 음료 가격 전가력 견조",
                                        "publishedAt":  "11.25 17:10",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "O",
                       "name":  "Realty Income Corp.",
                       "krName":  "리얼티 인컴 (월배당)",
                       "category":  "배당·가치",
                       "price":  56.4,
                       "changePct":  -0.35,
                       "high52w":  64.88,
                       "low52w":  50.65,
                       "mddFromHigh":  -13.07,
                       "rsi14":  42.8,
                       "ma200":  57.2,
                       "ma200DiffPct":  -1.4,
                       "return1M":  -6.1,
                       "return3M":  -8.4,
                       "return1Y":  5.2,
                       "dividendYield":  "5.60%",
                       "expenseRatio":  "13.6x",
                       "per":  "13.6x",
                       "marketCap":  "$49B",
                       "aum":  "$49B",
                       "score":  75,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "매달 배당 주는 대표 리츠(연 5.6%) · 200일선 이하 금리 부담 선반영 구간",
                       "strategy":  "월배당 분할 적립",
                       "entryRatio":  "20%",
                       "riskLevel":  2,
                       "compareTip":  "미국 10년물 국채금리가 4.5% 이하로 안정되면 주가 반등과 월배당을 동시에 노립니다.",
                       "flowScore":  31,
                       "flowLabel":  "월배당 개인 순매수",
                       "breakdown":  {
                                         "valuation":  84,
                                         "technical":  74,
                                         "newsSentiment":  64,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  52.62,
                                          "buyHigh":  58.34,
                                          "fairHigh":  62.28,
                                          "overPrice":  62.28,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  53.61,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  54,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  54.38,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  54.72,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  55.02,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  55.25,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  55.42,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  55.51,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  55.53,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  55.49,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  55.4,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  55.26,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  55.09,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  54.92,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  54.76,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  54.62,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  54.52,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  54.48,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  54.5,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  54.59,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  54.76,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  54.99,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  55.28,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  55.63,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  56,
                                           "ma200":  57.2
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  56.4,
                                           "ma200":  57.2
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "리얼티 인컴, 임대율 98%대 유지…연 5.6% 월배당 매력에 저가 매수 유입",
                                        "digest":  {
                                                       "what":  "매월 배당을 지급하며 30년 가까이 배당을 꾸준히 늘려온 대표 리츠입니다.",
                                                       "action":  "금리 변동성을 고려해 $53~$57 구간에서 천천히 분할 적립하세요.",
                                                       "impact":  "국채금리 반등으로 $56대까지 내려와 배당수익률이 5.6%로 매력적입니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "금리 상승 여파로 조정받았으나 우량 임차인 기반 배당 안정성 견조",
                                        "publishedAt":  "11.25 16:30",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "COST",
                       "name":  "Costco Wholesale Corp.",
                       "krName":  "코스트코",
                       "category":  "배당·가치",
                       "price":  958.4,
                       "changePct":  0.58,
                       "high52w":  976.5,
                       "low52w":  594.2,
                       "mddFromHigh":  -1.85,
                       "rsi14":  64.8,
                       "ma200":  838.9,
                       "ma200DiffPct":  14.24,
                       "return1M":  6.2,
                       "return3M":  8.4,
                       "return1Y":  61.2,
                       "dividendYield":  "0.48%",
                       "expenseRatio":  "54.2x",
                       "per":  "54.2x",
                       "marketCap":  "$425B",
                       "aum":  "$425B",
                       "score":  54,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "멤버십 갱신율 93% 초우량 소비재이나 PER 54배 고점권 · 눌림목 대기",
                       "strategy":  "조정 대기 · 소액 적립",
                       "entryRatio":  "10%",
                       "riskLevel":  2,
                       "compareTip":  "실적 안정성은 최상급이나 밸류에이션이 높아 급락장 조정 때 담는 게 유리합니다.",
                       "flowScore":  22,
                       "flowLabel":  "우량 소비재 매수",
                       "breakdown":  {
                                         "valuation":  42,
                                         "technical":  46,
                                         "newsSentiment":  72,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  771.79,
                                          "buyHigh":  855.68,
                                          "fairHigh":  937.44,
                                          "overPrice":  937.44,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  594.54,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  616.7,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  638.38,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  659.13,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  678.57,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  696.39,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  712.39,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  726.47,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  738.66,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  749.12,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  758.09,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  765.94,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  773.07,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  779.96,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  787.09,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  794.93,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  803.88,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  814.32,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  826.49,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  840.55,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  856.52,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  874.32,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  893.74,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  914.48,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  936.15,
                                           "ma200":  838.9
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  958.4,
                                           "ma200":  838.9
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "코스트코, 멤버십 연회비 인상 효과 본격화…동일점포 매출 고성장 지속",
                                        "digest":  {
                                                       "what":  "북미 멤버십 갱신율 93%와 연회비 인상으로 이익 안정성이 독보적입니다.",
                                                       "action":  "신규 일괄 진입보다 시장 조정 시 분할 적립으로 접근하세요.",
                                                       "impact":  "다만 PER 54배·52주 고점 부근이라 단기 가격 부담이 큽니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "WSJ",
                                        "sentiment":  "positive",
                                        "summary":  "고물가 속 가성비 소비 집중으로 회원 수와 객단가 모두 상승",
                                        "publishedAt":  "11.25 15:20",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "LLY",
                       "name":  "Eli Lilly and Co.",
                       "krName":  "일라이 릴리",
                       "category":  "헬스·에너지·방산",
                       "price":  762.5,
                       "changePct":  -0.95,
                       "high52w":  972.53,
                       "low52w":  565.1,
                       "mddFromHigh":  -21.6,
                       "rsi14":  38.4,
                       "ma200":  832.4,
                       "ma200DiffPct":  -8.4,
                       "return1M":  -14.2,
                       "return3M":  -18.5,
                       "return1Y":  28.6,
                       "dividendYield":  "0.68%",
                       "expenseRatio":  "58.4x",
                       "per":  "58.4x",
                       "marketCap":  "$724B",
                       "aum":  "$724B",
                       "score":  74,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "글로벌 비만치료제(젭바운드) 1위 · 고점 대비 -22% 조정, RSI 38 과매도 진입",
                       "strategy":  "역발상 분할 매수",
                       "entryRatio":  "15~20%",
                       "riskLevel":  3,
                       "compareTip":  "빅테크와 상관관계가 낮은 헬스케어 성장주로 섹터 분산 효과가 뛰어납니다.",
                       "flowScore":  32,
                       "flowLabel":  "낙폭과대 저가 매수",
                       "breakdown":  {
                                         "valuation":  82,
                                         "technical":  80,
                                         "newsSentiment":  60,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  765.81,
                                          "buyHigh":  849.05,
                                          "fairHigh":  933.63,
                                          "overPrice":  933.63,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  592.92,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  607.81,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  622.18,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  635.57,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  647.56,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  657.83,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  666.15,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  672.42,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  676.69,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  679.11,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  679.94,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  679.58,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  678.45,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  677.07,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  675.94,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  675.56,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  676.38,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  678.77,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  683.01,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  689.27,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  697.56,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  707.8,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  719.77,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  733.15,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  747.51,
                                           "ma200":  832.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  762.5,
                                           "ma200":  832.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "일라이 릴리, 비만·당뇨 치료제 공급 확대 속 주가 -22% 조정에 저가 매수 주목",
                                        "digest":  {
                                                       "what":  "생산 설비 증설로 내년 공급 병목이 해소되며 매출 고성장이 예상됩니다.",
                                                       "action":  "기술주 편중을 줄이면서 성장성을 챙길 수 있는 핵심 분할 후보입니다.",
                                                       "impact":  "고점($972) 대비 22% 하락해 RSI 38의 매력적인 분할 구간에 들어왔습니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "positive",
                                        "summary":  "단기 재고 이슈로 조정받았으나 글로벌 비만약 시장 점유율 압도적 1위",
                                        "publishedAt":  "11.26 01:05",
                                        "impactLevel":  "높음"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "XOM",
                       "name":  "Exxon Mobil Corp.",
                       "krName":  "엑슨모빌",
                       "category":  "헬스·에너지·방산",
                       "price":  119.4,
                       "changePct":  0.74,
                       "high52w":  126.34,
                       "low52w":  95.77,
                       "mddFromHigh":  -5.49,
                       "rsi14":  53.1,
                       "ma200":  115.8,
                       "ma200DiffPct":  3.11,
                       "return1M":  1.8,
                       "return3M":  2.4,
                       "return1Y":  16.5,
                       "dividendYield":  "3.32%",
                       "expenseRatio":  "14.6x",
                       "per":  "14.6x",
                       "marketCap":  "$528B",
                       "aum":  "$528B",
                       "score":  72,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "미국 1위 석유·에너지 기업 · 중동 지정학·유가 상승 헤지 + 3.3% 고배당",
                       "strategy":  "헤지 목적 분할",
                       "entryRatio":  "15~20%",
                       "riskLevel":  3,
                       "compareTip":  "중동 분쟁이나 인플레이션 재점화 시 기술주 하락을 방어해 주는 천연 헤지주입니다.",
                       "flowScore":  36,
                       "flowLabel":  "인플레 헤지 매수",
                       "breakdown":  {
                                         "valuation":  74,
                                         "technical":  68,
                                         "newsSentiment":  72,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  106.54,
                                          "buyHigh":  113.71,
                                          "fairHigh":  121.29,
                                          "overPrice":  121.29,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  102.49,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  103.77,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  105.02,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  106.19,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  107.26,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  108.2,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  108.99,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  109.63,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  110.12,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  110.46,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  110.69,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  110.83,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  110.92,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  110.98,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  111.06,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  111.2,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  111.43,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  111.78,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  112.26,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  112.9,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  113.69,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  114.63,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  115.69,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  116.86,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  118.11,
                                           "ma200":  115.8
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  119.4,
                                           "ma200":  115.8
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "엑슨모빌, 퍼미안 분지 증산과 42년 연속 배당 인상으로 현금흐름 과시",
                                        "digest":  {
                                                       "what":  "파이어니어 인수 시너지로 저원가 원유 생산 비중이 크게 늘었습니다.",
                                                       "action":  "XLE ETF 대신 개별 1등 에너지주로 5~10% 분산 보유하기 좋습니다.",
                                                       "impact":  "지정학 갈등·유가 급등 시 포트폴리오 방어와 3.3% 배당을 동시에 제공합니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "positive",
                                        "summary":  "유가 $70대에서도 높은 수익성을 내며 자사주 매입·배당 확대 지속",
                                        "publishedAt":  "11.25 22:10",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "assetType":  "stock",
                       "ticker":  "LMT",
                       "name":  "Lockheed Martin Corp.",
                       "krName":  "록히드 마틴",
                       "category":  "헬스·에너지·방산",
                       "price":  534.8,
                       "changePct":  0.62,
                       "high52w":  618.95,
                       "low52w":  413.92,
                       "mddFromHigh":  -13.6,
                       "rsi14":  44.2,
                       "ma200":  498.4,
                       "ma200DiffPct":  7.3,
                       "return1M":  -8.5,
                       "return3M":  -4.1,
                       "return1Y":  19.8,
                       "dividendYield":  "2.46%",
                       "expenseRatio":  "19.2x",
                       "per":  "19.2x",
                       "marketCap":  "$127B",
                       "aum":  "$127B",
                       "score":  73,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "세계 1위 방산주(F-35·미사일) · 고점 대비 -14% 조정, 지정학 리스크 헤지",
                       "strategy":  "지정학 헤지 분할",
                       "entryRatio":  "15%",
                       "riskLevel":  2,
                       "compareTip":  "글로벌 국방비 증액 수혜와 2.5% 배당을 겸비한 대표적인 지정학 방어주입니다.",
                       "flowScore":  29,
                       "flowLabel":  "방산 저가 매수",
                       "breakdown":  {
                                         "valuation":  78,
                                         "technical":  74,
                                         "newsSentiment":  68,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  458.53,
                                          "buyHigh":  508.37,
                                          "fairHigh":  594.19,
                                          "overPrice":  594.19,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  446.41,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  454.02,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  461.38,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  468.24,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  474.4,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  479.68,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  483.99,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  487.27,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  489.54,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  490.88,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  491.42,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  491.36,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  490.92,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  490.34,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  489.9,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  489.83,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  490.36,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  491.69,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  493.95,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  497.21,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  501.51,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  506.79,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  512.93,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  519.78,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  527.14,
                                           "ma200":  498.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  534.8,
                                           "ma200":  498.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "록히드 마틴, 역대 최대 수주 잔고($1,650억) 기반으로 안정적 실적 전망",
                                        "digest":  {
                                                       "what":  "정부 예산 효율화 우려로 고점 대비 -14% 조정받았으나 수주 잔고가 사상 최대입니다.",
                                                       "action":  "단기 조정 구간($515~$540)에서 방어 비중 5~10% 분산 매수에 적합합니다.",
                                                       "impact":  "전쟁·지정학 긴장 고조 시 증시 하락을 방어하는 헤지 성격이 강합니다."
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "미 국방부·유럽 NATO 방위비 확대로 중장기 매출 가시성 확보",
                                        "publishedAt":  "11.25 19:55",
                                        "impactLevel":  "보통"
                                    }
                                ]
                   },
                   {
                       "ticker":  "NFLX",
                       "name":  "Netflix Inc.",
                       "krName":  "넷플릭스",
                       "category":  "빅테크·AI",
                       "price":  878.4,
                       "changePct":  0.82,
                       "high52w":  908,
                       "low52w":  457.2,
                       "mddFromHigh":  -3.26,
                       "rsi14":  63.2,
                       "ma200":  688.5,
                       "ma200DiffPct":  27.58,
                       "return1M":  14.2,
                       "return3M":  24.8,
                       "return1Y":  84.6,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "45.2x",
                       "forwardPE":  "45.2x",
                       "score":  57,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "광고 요금제·라이브 스포츠 흥행으로 글로벌 OTT 독주 · 단기 급등 후 조정 대기",
                       "strategy":  "눌림목 분할",
                       "entryRatio":  "10~15%",
                       "riskLevel":  4,
                       "compareTip":  "계정 공유 단속 이후 가입자·현금흐름이 급증했으나 200일선 대비 이격이 커 분할 접근하세요.",
                       "flowScore":  41,
                       "flowLabel":  "실적 모멘텀 유입",
                       "bullFactors":  [
                                           "글로벌 OTT 압도적 1위 및 광고형 요금제 고마진 성장",
                                           "라이브 스포츠·오징어게임 등 강력한 콘텐츠 IP"
                                       ],
                       "bearFactors":  [
                                           "1년 +85% 급등으로 단기 밸류에이션·차익실현 부담",
                                           "배당 없음"
                                       ],
                       "breakdown":  {
                                         "valuation":  46,
                                         "technical":  48,
                                         "newsSentiment":  78,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  640.31,
                                          "buyHigh":  702.27,
                                          "fairHigh":  871.68,
                                          "overPrice":  871.68,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  475.84,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  499.79,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  523.24,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  545.74,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  566.88,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  586.36,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  603.95,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  619.56,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  633.23,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  645.1,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  655.44,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  664.62,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  673.07,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  681.27,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  689.71,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  698.88,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  709.21,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  721.06,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  734.7,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  750.29,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  767.85,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  787.3,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  808.43,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  830.91,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  854.36,
                                           "ma200":  688.5
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  878.4,
                                           "ma200":  688.5
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "넷플릭스, 광고 요금제 성장과 라이브 콘텐츠 흥행으로 수익성 급상승",
                                        "digest":  {
                                                       "what":  "넷플릭스, 광고 요금제 성장과 라이브 콘텐츠 흥행으로 수익성 급상승",
                                                       "action":  "눌림목 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "광고 요금제·라이브 스포츠 흥행으로 글로벌 OTT 독주 · 단기 급등 후 조정 대기"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "광고 요금제·라이브 스포츠 흥행으로 글로벌 OTT 독주 · 단기 급등 후 조정 대기",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "45.2x",
                       "marketCap":  "$376B",
                       "aum":  "$376B"
                   },
                   {
                       "ticker":  "CRM",
                       "name":  "Salesforce Inc.",
                       "krName":  "세일즈포스",
                       "category":  "빅테크·AI",
                       "price":  334.2,
                       "changePct":  0.64,
                       "high52w":  348.8,
                       "low52w":  212,
                       "mddFromHigh":  -4.19,
                       "rsi14":  59.8,
                       "ma200":  282.4,
                       "ma200DiffPct":  18.34,
                       "return1M":  12.4,
                       "return3M":  27.6,
                       "return1Y":  48.2,
                       "dividendYield":  "0.48%",
                       "expenseRatio":  "33.4x",
                       "forwardPE":  "33.4x",
                       "score":  65,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "기업용 AI 에이전트(Agentforce) 수주 확대 · 소프트웨어 섹터 대장주 반등",
                       "strategy":  "조정 시 분할",
                       "entryRatio":  "15%",
                       "riskLevel":  3,
                       "compareTip":  "하드웨어 다음 AI 소프트웨어 시대의 대표 수혜주로 첫 배당도 시작했습니다.",
                       "flowScore":  37,
                       "flowLabel":  "AI SW 기관 매수",
                       "bullFactors":  [
                                           "기업용 자율 AI 에이전트(Agentforce) 채택 가속",
                                           "높은 구독 유지율과 영업이익률 개선"
                                       ],
                       "bearFactors":  [
                                           "3개월 +27% 단기 급등으로 숨 고르기 가능",
                                           "기업 IT 지출 둔화 시 성장 속도 영향"
                                       ],
                       "breakdown":  {
                                         "valuation":  60,
                                         "technical":  58,
                                         "newsSentiment":  76,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  262.63,
                                          "buyHigh":  288.05,
                                          "fairHigh":  334.85,
                                          "overPrice":  334.85,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  225.51,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  232.24,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  238.82,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  245.11,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  250.98,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  256.35,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  261.15,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  265.35,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  268.96,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  272.02,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  274.62,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  276.87,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  278.9,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  280.84,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  282.87,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  285.11,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  287.71,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  290.76,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  294.36,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  298.56,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  303.35,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  308.71,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  314.58,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  320.87,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  327.44,
                                           "ma200":  282.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  334.2,
                                           "ma200":  282.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "세일즈포스, AI 에이전트 수주 확대에 월가 목표가 잇단 상향",
                                        "digest":  {
                                                       "what":  "세일즈포스, AI 에이전트 수주 확대에 월가 목표가 잇단 상향",
                                                       "action":  "조정 시 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "기업용 AI 에이전트(Agentforce) 수주 확대 · 소프트웨어 섹터 대장주 반등"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "positive",
                                        "summary":  "기업용 AI 에이전트(Agentforce) 수주 확대 · 소프트웨어 섹터 대장주 반등",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "33.4x",
                       "marketCap":  "$320B",
                       "aum":  "$320B"
                   },
                   {
                       "ticker":  "UBER",
                       "name":  "Uber Technologies Inc.",
                       "krName":  "우버",
                       "category":  "빅테크·AI",
                       "price":  71.8,
                       "changePct":  -0.95,
                       "high52w":  87,
                       "low52w":  54.84,
                       "mddFromHigh":  -17.47,
                       "rsi14":  42.5,
                       "ma200":  72.4,
                       "ma200DiffPct":  -0.83,
                       "return1M":  -9.2,
                       "return3M":  -3.4,
                       "return1Y":  26.4,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "26.8x",
                       "forwardPE":  "26.8x",
                       "score":  74,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "자율주행 로보택시 파트너십(웨이모) 확대 · 고점 대비 -17% 눌림에 현금흐름 흑자 탄탄",
                       "strategy":  "3회 분할 매수",
                       "entryRatio":  "15%",
                       "riskLevel":  4,
                       "compareTip":  "로보택시 위협 우려로 눌렸지만 실제로는 웨이모 등 자율주행의 플랫폼 파트너로 수혜를 입습니다.",
                       "flowScore":  29,
                       "flowLabel":  "낙폭 저가 매수",
                       "bullFactors":  [
                                           "글로벌 모빌리티·배달 1위 및 강력한 잉여현금흐름 흑자",
                                           "구글 웨이모 등 자율주행 플랫폼 협업 확대"
                                       ],
                       "bearFactors":  [
                                           "테슬라 로보택시 경쟁 우려에 따른 단기 노이즈",
                                           "노동 규제 및 보험 비용 변수"
                                       ],
                       "breakdown":  {
                                         "valuation":  82,
                                         "technical":  76,
                                         "newsSentiment":  66,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  67.33,
                                          "buyHigh":  73.85,
                                          "fairHigh":  83.52,
                                          "overPrice":  83.52,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  56.8,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  57.96,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  59.08,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  60.14,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  61.1,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  61.94,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  62.65,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  63.21,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  63.64,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  63.94,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  64.13,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  64.23,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  64.29,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  64.32,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  64.38,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  64.48,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  64.67,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  64.97,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  65.39,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  65.95,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  66.66,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  67.5,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  68.45,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  69.51,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  70.63,
                                           "ma200":  72.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  71.8,
                                           "ma200":  72.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "우버, 자율주행 파트너십 확대 속 고점 대비 -17% 조정에 저평가 주목",
                                        "digest":  {
                                                       "what":  "우버, 자율주행 파트너십 확대 속 고점 대비 -17% 조정에 저평가 주목",
                                                       "action":  "3회 분할 매수 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "자율주행 로보택시 파트너십(웨이모) 확대 · 고점 대비 -17% 눌림에 현금흐름 흑자 탄탄"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "WSJ",
                                        "sentiment":  "positive",
                                        "summary":  "자율주행 로보택시 파트너십(웨이모) 확대 · 고점 대비 -17% 눌림에 현금흐름 흑자 탄탄",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "26.8x",
                       "marketCap":  "$151B",
                       "aum":  "$151B"
                   },
                   {
                       "ticker":  "MU",
                       "name":  "Micron Technology Inc.",
                       "krName":  "마이크론 (HBM 메모리)",
                       "category":  "반도체·SW",
                       "price":  101.6,
                       "changePct":  -1.82,
                       "high52w":  157.54,
                       "low52w":  79.15,
                       "mddFromHigh":  -35.51,
                       "rsi14":  41.2,
                       "ma200":  112.4,
                       "ma200DiffPct":  -9.61,
                       "return1M":  -6.8,
                       "return3M":  1.5,
                       "return1Y":  34.2,
                       "dividendYield":  "0.45%",
                       "expenseRatio":  "14.2x",
                       "forwardPE":  "14.2x",
                       "score":  72,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "엔비디아향 AI HBM3E 메모리 공급 확대 · 고점 대비 -35% 조정, 선행 PER 14배대",
                       "strategy":  "역발상 분할 매수",
                       "entryRatio":  "10~15%",
                       "riskLevel":  4,
                       "compareTip":  "SK하이닉스·삼성전자와 글로벌 HBM 3강이며, 사이클 변동성이 커 분할 매수가 필수입니다.",
                       "flowScore":  26,
                       "flowLabel":  "HBM 저가 유입",
                       "bullFactors":  [
                                           "AI 데이터센터용 HBM3E 완판 및 2026년 물량 확보",
                                           "고점 대비 -35% 조정으로 선행 PER 14배 저평가"
                                       ],
                       "bearFactors":  [
                                           "PC·스마트폰 레거시 D램 수요 둔화 우려",
                                           "메모리 업황 사이클 특성상 높은 변동성"
                                       ],
                       "breakdown":  {
                                         "valuation":  86,
                                         "technical":  72,
                                         "newsSentiment":  62,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  104.53,
                                          "buyHigh":  114.65,
                                          "fairHigh":  151.24,
                                          "overPrice":  151.24,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  79.15,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  79.15,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  80.42,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  82.57,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  84.48,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  86.11,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  87.4,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  88.35,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  88.96,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  89.26,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  89.3,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  89.13,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  88.83,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  88.49,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  88.2,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  88.03,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  88.06,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  88.36,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  88.96,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  89.91,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  91.2,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  92.82,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  94.73,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  96.87,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  99.18,
                                           "ma200":  112.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  101.6,
                                           "ma200":  112.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "마이크론, AI HBM3E 출하 급증에도 메모리 사이클 경계로 변동성 확대",
                                        "digest":  {
                                                       "what":  "마이크론, AI HBM3E 출하 급증에도 메모리 사이클 경계로 변동성 확대",
                                                       "action":  "역발상 분할 매수 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "엔비디아향 AI HBM3E 메모리 공급 확대 · 고점 대비 -35% 조정, 선행 PER 14배대"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "neutral",
                                        "summary":  "엔비디아향 AI HBM3E 메모리 공급 확대 · 고점 대비 -35% 조정, 선행 PER 14배대",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "14.2x",
                       "marketCap":  "$113B",
                       "aum":  "$113B"
                   },
                   {
                       "ticker":  "QCOM",
                       "name":  "Qualcomm Inc.",
                       "krName":  "퀄컴",
                       "category":  "반도체·SW",
                       "price":  158.4,
                       "changePct":  -0.78,
                       "high52w":  230.63,
                       "low52w":  135.2,
                       "mddFromHigh":  -31.32,
                       "rsi14":  40.6,
                       "ma200":  176.8,
                       "ma200DiffPct":  -10.41,
                       "return1M":  -7.4,
                       "return3M":  -8.9,
                       "return1Y":  21.2,
                       "dividendYield":  "2.14%",
                       "expenseRatio":  "16.5x",
                       "forwardPE":  "16.5x",
                       "score":  73,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "온디바이스 AI 스마트폰·전장 칩 선두 · 고점 대비 -31% 조정에 PER 16배·배당 2.1%",
                       "strategy":  "가치 분할 매수",
                       "entryRatio":  "15%",
                       "riskLevel":  3,
                       "compareTip":  "AI PC·차량용 반도체로 다변화 중이며 반도체주 중 밸류에이션과 배당 매력이 높습니다.",
                       "flowScore":  18,
                       "flowLabel":  "저평가 분할 유입",
                       "bullFactors":  [
                                           "PER 16배대 저렴한 밸류에이션과 2.1% 배당 수익률",
                                           "온디바이스 AI 폰 및 자동차 전장 반도체 매출 고성장"
                                       ],
                       "bearFactors":  [
                                           "애플 자체 모뎀 칩 전환 우려",
                                           "중국 스마트폰 시장 의존도 변수"
                                       ],
                       "breakdown":  {
                                         "valuation":  86,
                                         "technical":  74,
                                         "newsSentiment":  60,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  164.42,
                                          "buyHigh":  180.34,
                                          "fairHigh":  221.4,
                                          "overPrice":  221.4,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  135.2,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  135.2,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  136.12,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  138.59,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  140.76,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  142.58,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  144.01,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  145.01,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  145.6,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  145.82,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  145.71,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  145.35,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  144.84,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  144.27,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  143.76,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  143.4,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  143.29,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  143.49,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  144.08,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  145.08,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  146.5,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  148.32,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  150.49,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  152.95,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  155.61,
                                           "ma200":  176.8
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  158.4,
                                           "ma200":  176.8
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "퀄컴, 차량용·AI PC 신사업 다변화 속 고점 대비 -31% 저평가 매력",
                                        "digest":  {
                                                       "what":  "퀄컴, 차량용·AI PC 신사업 다변화 속 고점 대비 -31% 저평가 매력",
                                                       "action":  "가치 분할 매수 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "온디바이스 AI 스마트폰·전장 칩 선두 · 고점 대비 -31% 조정에 PER 16배·배당 2.1%"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "온디바이스 AI 스마트폰·전장 칩 선두 · 고점 대비 -31% 조정에 PER 16배·배당 2.1%",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "16.5x",
                       "marketCap":  "$176B",
                       "aum":  "$176B"
                   },
                   {
                       "ticker":  "ASML",
                       "name":  "ASML Holding N.V.",
                       "krName":  "ASML (반도체 노광장비)",
                       "category":  "반도체·SW",
                       "price":  672.5,
                       "changePct":  -1.15,
                       "high52w":  1110.09,
                       "low52w":  645.2,
                       "mddFromHigh":  -39.42,
                       "rsi14":  36.8,
                       "ma200":  852.4,
                       "ma200DiffPct":  -21.11,
                       "return1M":  -8.6,
                       "return3M":  -24.2,
                       "return1Y":  -3.5,
                       "dividendYield":  "1.02%",
                       "expenseRatio":  "31.8x",
                       "forwardPE":  "31.8x",
                       "score":  75,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "전 세계 EUV 초미세 노광장비 100% 독점 · 고점 대비 -39%·RSI 36 극단적 과매도 구간",
                       "strategy":  "장기 역발상 분할",
                       "entryRatio":  "15%",
                       "riskLevel":  4,
                       "compareTip":  "대체 불가능한 기술 독점 기업이 단기 수주 지연으로 -39% 빠져 장기 분할 매수 최상급 자리예요.",
                       "flowScore":  34,
                       "flowLabel":  "독점주 저가 분할",
                       "bullFactors":  [
                                           "최첨단 EUV·High-NA 노광장비 전 세계 100% 독점",
                                           "고점 대비 -39%·RSI 36의 드문 장기 할인 구간"
                                       ],
                       "bearFactors":  [
                                           "대중 수출 규제 강화 및 2025년 수주 가이던스 하향",
                                           "단기 200일선 하회로 바닥 다지기 시간 필요"
                                       ],
                       "breakdown":  {
                                         "valuation":  90,
                                         "technical":  78,
                                         "newsSentiment":  56,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  792.73,
                                          "buyHigh":  869.45,
                                          "fairHigh":  1065.69,
                                          "overPrice":  1065.69,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  696.89,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  704,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  710.61,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  716.23,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  720.46,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  722.96,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  723.51,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  722.03,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  718.54,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  713.21,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  706.3,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  698.18,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  689.31,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  680.18,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  671.31,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  663.18,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  656.25,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  650.89,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  647.38,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  645.87,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  646.4,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  648.88,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  653.08,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  658.69,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  665.29,
                                           "ma200":  852.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  672.5,
                                           "ma200":  852.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "ASML, 대중 규제 여파로 -39% 급락…장기 독점력 믿는 저가 매수 유입",
                                        "digest":  {
                                                       "what":  "ASML, 대중 규제 여파로 -39% 급락…장기 독점력 믿는 저가 매수 유입",
                                                       "action":  "장기 역발상 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "전 세계 EUV 초미세 노광장비 100% 독점 · 고점 대비 -39%·RSI 36 극단적 과매도 구간"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "neutral",
                                        "summary":  "전 세계 EUV 초미세 노광장비 100% 독점 · 고점 대비 -39%·RSI 36 극단적 과매도 구간",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "31.8x",
                       "marketCap":  "$265B",
                       "aum":  "$265B"
                   },
                   {
                       "ticker":  "ARM",
                       "name":  "Arm Holdings plc",
                       "krName":  "ARM (AI 칩 설계)",
                       "category":  "반도체·SW",
                       "price":  134.8,
                       "changePct":  -1.95,
                       "high52w":  188.75,
                       "low52w":  61.4,
                       "mddFromHigh":  -28.58,
                       "rsi14":  45.8,
                       "ma200":  128.6,
                       "ma200DiffPct":  4.82,
                       "return1M":  -10.2,
                       "return3M":  3.4,
                       "return1Y":  112.5,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "78.4x",
                       "forwardPE":  "78.4x",
                       "score":  59,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "전 세계 모바일·AI 데이터센터 저전력 CPU 설계 로열티 독점 · 높은 PER 변동성 주의",
                       "strategy":  "소액 분할 접근",
                       "entryRatio":  "10%",
                       "riskLevel":  5,
                       "compareTip":  "매출총이익률 95%의 로열티 비즈니스이나 PER이 높아 반드시 소액 분할로 대응하세요.",
                       "flowScore":  24,
                       "flowLabel":  "AI 설계주 분할",
                       "bullFactors":  [
                                           "엔비디아 그레이스 CPU·빅테크 자체 AI 칩 설계 로열티 급증",
                                           "95%대 초고마진 IP 라이선스 구조"
                                       ],
                       "bearFactors":  [
                                           "PER 78배의 높은 밸류에이션 부담",
                                           "변동성이 커 실적 발표 전후 급등락 잦음"
                                       ],
                       "breakdown":  {
                                         "valuation":  54,
                                         "technical":  66,
                                         "newsSentiment":  64,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  119.6,
                                          "buyHigh":  131.17,
                                          "fairHigh":  181.2,
                                          "overPrice":  181.2,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  63.44,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  68.51,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  73.44,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  78.1,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  82.38,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  86.19,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  89.46,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  92.18,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  94.35,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  96,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  97.23,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  98.13,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  98.82,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  99.44,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  100.13,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  101.03,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  102.25,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  103.91,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  106.07,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  108.78,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  112.04,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  115.84,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  120.12,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  124.77,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  129.7,
                                           "ma200":  128.6
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  134.8,
                                           "ma200":  128.6
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "ARM, 데이터센터 AI 저전력 아키텍처 채택 확대로 로열티 성장",
                                        "digest":  {
                                                       "what":  "ARM, 데이터센터 AI 저전력 아키텍처 채택 확대로 로열티 성장",
                                                       "action":  "소액 분할 접근 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "전 세계 모바일·AI 데이터센터 저전력 CPU 설계 로열티 독점 · 높은 PER 변동성 주의"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "positive",
                                        "summary":  "전 세계 모바일·AI 데이터센터 저전력 CPU 설계 로열티 독점 · 높은 PER 변동성 주의",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "78.4x",
                       "marketCap":  "$142B",
                       "aum":  "$142B"
                   },
                   {
                       "ticker":  "V",
                       "name":  "Visa Inc.",
                       "krName":  "비자",
                       "category":  "배당·가치",
                       "price":  311.5,
                       "changePct":  0.42,
                       "high52w":  316.4,
                       "low52w":  245.1,
                       "mddFromHigh":  -1.55,
                       "rsi14":  61.4,
                       "ma200":  278.4,
                       "ma200DiffPct":  11.89,
                       "return1M":  7.2,
                       "return3M":  12.4,
                       "return1Y":  24.8,
                       "dividendYield":  "0.76%",
                       "expenseRatio":  "29.4x",
                       "forwardPE":  "29.4x",
                       "score":  67,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "전 세계 결제망 1위·영업이익률 67% · 인플레이션·소비 성장에 자동 연동되는 초우량주",
                       "strategy":  "조정 시 적립",
                       "entryRatio":  "15~20%",
                       "riskLevel":  2,
                       "compareTip":  "물가가 오르면 결제액도 함께 늘어 수수료가 증가하는 완벽한 인플레이션 방어 성장주입니다.",
                       "flowScore":  38,
                       "flowLabel":  "우량 결제주 순유입",
                       "bullFactors":  [
                                           "영업이익률 67%·전 세계 독과점 결제 네트워크",
                                           "인플레이션 시 결제금액 증가로 실적 자연 헤지"
                                       ],
                       "bearFactors":  [
                                           "52주 고점 부근으로 단기 RSI 61 숨 고르기 필요",
                                           "미국 법무부 직불카드 반독점 소송 노이즈"
                                       ],
                       "breakdown":  {
                                         "valuation":  62,
                                         "technical":  56,
                                         "newsSentiment":  76,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  258.91,
                                          "buyHigh":  283.97,
                                          "fairHigh":  303.74,
                                          "overPrice":  303.74,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  249.6,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  253.32,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  256.96,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  260.44,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  263.72,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  266.73,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  269.44,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  271.84,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  273.93,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  275.73,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  277.3,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  278.68,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  279.95,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  281.17,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  282.43,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  283.81,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  285.38,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  287.18,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  289.27,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  291.66,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  294.37,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  297.37,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  300.65,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  304.13,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  307.77,
                                           "ma200":  278.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  311.5,
                                           "ma200":  278.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "비자(Visa), 글로벌 해외여행·소비 결제 견조 속 신고가 근접",
                                        "digest":  {
                                                       "what":  "비자(Visa), 글로벌 해외여행·소비 결제 견조 속 신고가 근접",
                                                       "action":  "조정 시 적립 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "전 세계 결제망 1위·영업이익률 67% · 인플레이션·소비 성장에 자동 연동되는 초우량주"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "WSJ",
                                        "sentiment":  "positive",
                                        "summary":  "전 세계 결제망 1위·영업이익률 67% · 인플레이션·소비 성장에 자동 연동되는 초우량주",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "29.4x",
                       "marketCap":  "$612B",
                       "aum":  "$612B"
                   },
                   {
                       "ticker":  "MA",
                       "name":  "Mastercard Inc.",
                       "krName":  "마스터카드",
                       "category":  "배당·가치",
                       "price":  524.8,
                       "changePct":  0.38,
                       "high52w":  535.2,
                       "low52w":  404.6,
                       "mddFromHigh":  -1.94,
                       "rsi14":  59.6,
                       "ma200":  469.2,
                       "ma200DiffPct":  11.85,
                       "return1M":  4.8,
                       "return3M":  10.6,
                       "return1Y":  28.4,
                       "dividendYield":  "0.52%",
                       "expenseRatio":  "34.8x",
                       "forwardPE":  "34.8x",
                       "score":  66,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "글로벌 결제망 양강 + 사이버보안·데이터 부가서비스 고성장 · 꾸준한 우상향",
                       "strategy":  "조정 시 분할",
                       "entryRatio":  "15%",
                       "riskLevel":  2,
                       "compareTip":  "비자보다 해외 결제·부가서비스 성장률이 약간 더 높은 글로벌 초우량 복리 주식입니다.",
                       "flowScore":  32,
                       "flowLabel":  "기관 우량주 매수",
                       "bullFactors":  [
                                           "해외 크로스보더 결제 및 부가서비스 매출 두 자릿수 성장",
                                           "강력한 자사주 매입과 13년 연속 배당 성장"
                                       ],
                       "bearFactors":  [
                                           "비자 대비 다소 높은 PER(34.8배)",
                                           "단기 52주 고점권이라 분할 진입 권장"
                                       ],
                       "breakdown":  {
                                         "valuation":  60,
                                         "technical":  58,
                                         "newsSentiment":  74,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  436.36,
                                          "buyHigh":  478.58,
                                          "fairHigh":  513.79,
                                          "overPrice":  513.79,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  408.72,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  415.64,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  422.41,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  428.91,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  435.01,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  440.63,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  445.7,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  450.2,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  454.14,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  457.56,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  460.53,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  463.17,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  465.6,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  467.95,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  470.37,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  473.01,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  475.98,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  479.39,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  483.32,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  487.82,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  492.88,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  498.5,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  504.59,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  511.09,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  517.86,
                                           "ma200":  469.2
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  524.8,
                                           "ma200":  469.2
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "마스터카드, 해외 결제 호조와 보안 서비스 확대로 안정 성장 지속",
                                        "digest":  {
                                                       "what":  "마스터카드, 해외 결제 호조와 보안 서비스 확대로 안정 성장 지속",
                                                       "action":  "조정 시 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "글로벌 결제망 양강 + 사이버보안·데이터 부가서비스 고성장 · 꾸준한 우상향"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "글로벌 결제망 양강 + 사이버보안·데이터 부가서비스 고성장 · 꾸준한 우상향",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "34.8x",
                       "marketCap":  "$484B",
                       "aum":  "$484B"
                   },
                   {
                       "ticker":  "WMT",
                       "name":  "Walmart Inc.",
                       "krName":  "월마트",
                       "category":  "배당·가치",
                       "price":  89.6,
                       "changePct":  0.65,
                       "high52w":  91.8,
                       "low52w":  49.85,
                       "mddFromHigh":  -2.4,
                       "rsi14":  66.8,
                       "ma200":  71.2,
                       "ma200DiffPct":  25.84,
                       "return1M":  9.4,
                       "return3M":  18.2,
                       "return1Y":  72.4,
                       "dividendYield":  "0.93%",
                       "expenseRatio":  "36.2x",
                       "forwardPE":  "36.2x",
                       "score":  56,
                       "light":  "yellow",
                       "actionBadge":  "중립 · 분할",
                       "actionSummary":  "고물가 시대 가성비 소비 1위 + 이커머스·광고 수익 급증 · 단기 급등 후 눌림 대기",
                       "strategy":  "눌림목 적립",
                       "entryRatio":  "10~15%",
                       "riskLevel":  2,
                       "compareTip":  "경기 불황에도 매출이 오르는 필수소비재 1위이나 1년 +72% 올라 조정 시 분할이 좋아요.",
                       "flowScore":  44,
                       "flowLabel":  "소비재 방어 순유입",
                       "bullFactors":  [
                                           "고물가 속 고소득층 고객 유입 및 온라인·광고 고성장",
                                           "51년 연속 배당 인상 배당킹"
                                       ],
                       "bearFactors":  [
                                           "1년 +72% 급등으로 PER 36배 역사적 상단",
                                           "관세 인상 시 수입 상품 원가 부담 변수"
                                       ],
                       "breakdown":  {
                                         "valuation":  46,
                                         "technical":  44,
                                         "newsSentiment":  78,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  66.22,
                                          "buyHigh":  72.62,
                                          "fairHigh":  88.13,
                                          "overPrice":  88.13,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  51.97,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  54.21,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  56.39,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  58.49,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  60.47,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  62.29,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  63.93,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  65.39,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  66.67,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  67.78,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  68.75,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  69.61,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  70.4,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  71.17,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  71.97,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  72.83,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  73.79,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  74.9,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  76.18,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  77.64,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  79.28,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  81.1,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  83.07,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  85.17,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  87.36,
                                           "ma200":  71.2
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  89.6,
                                           "ma200":  71.2
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "월마트, 이커머스·광고 사업 호조로 연간 실적 전망 상향",
                                        "digest":  {
                                                       "what":  "월마트, 이커머스·광고 사업 호조로 연간 실적 전망 상향",
                                                       "action":  "눌림목 적립 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "고물가 시대 가성비 소비 1위 + 이커머스·광고 수익 급증 · 단기 급등 후 눌림 대기"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "positive",
                                        "summary":  "고물가 시대 가성비 소비 1위 + 이커머스·광고 수익 급증 · 단기 급등 후 눌림 대기",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "36.2x",
                       "marketCap":  "$718B",
                       "aum":  "$718B"
                   },
                   {
                       "ticker":  "PEP",
                       "name":  "PepsiCo Inc.",
                       "krName":  "펩시코",
                       "category":  "배당·가치",
                       "price":  161.4,
                       "changePct":  0.15,
                       "high52w":  183.41,
                       "low52w":  157.8,
                       "mddFromHigh":  -12,
                       "rsi14":  38.6,
                       "ma200":  170.2,
                       "ma200DiffPct":  -5.17,
                       "return1M":  -4.6,
                       "return3M":  -7.8,
                       "return1Y":  -3.2,
                       "dividendYield":  "3.36%",
                       "expenseRatio":  "20.1x",
                       "forwardPE":  "20.1x",
                       "score":  77,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "52년 연속 배당 인상 배당킹 · 52주 저점 부근 RSI 38 과매도, 배당수익률 3.4% 매력",
                       "strategy":  "배당 적극 분할",
                       "entryRatio":  "20~25%",
                       "riskLevel":  2,
                       "compareTip":  "음료(펩시)뿐 아니라 스낵(프리토레이) 매출이 절반 이상이며 지금 코카콜라보다 더 눌린 자리예요.",
                       "flowScore":  22,
                       "flowLabel":  "고배당 저가 매수",
                       "bullFactors":  [
                                           "52년 연속 배당 인상 + 3.36% 매력적 배당수익률",
                                           "52주 저점 부근 RSI 38로 하방 경직성 우수"
                                       ],
                       "bearFactors":  [
                                           "비만치료제 확산에 따른 스낵 수요 둔화 우려",
                                           "북미 판매량 회복 속도 점검 필요"
                                       ],
                       "breakdown":  {
                                         "valuation":  86,
                                         "technical":  80,
                                         "newsSentiment":  64,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  158.29,
                                          "buyHigh":  166.9,
                                          "fairHigh":  176.07,
                                          "overPrice":  176.07,
                                          "status":  "적극 분할 구간",
                                          "light":  "green",
                                          "note":  "200일선 부근 또는 고점 대비 충분히 눌린 저평가 구간"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  166.74,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  166.97,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  167.18,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  167.33,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  167.4,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  167.38,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  167.25,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  167.01,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  166.65,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  166.2,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  165.66,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  165.05,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  164.4,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  163.74,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  163.09,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  162.49,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  161.94,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  161.49,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  161.14,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  160.89,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  160.76,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  160.74,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  160.81,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  160.96,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  161.16,
                                           "ma200":  170.2
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  161.4,
                                           "ma200":  170.2
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "펩시코, 52주 저점권 진입에 3.4% 배당킹 저평가 매수세 유입",
                                        "digest":  {
                                                       "what":  "펩시코, 52주 저점권 진입에 3.4% 배당킹 저평가 매수세 유입",
                                                       "action":  "배당 적극 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "52년 연속 배당 인상 배당킹 · 52주 저점 부근 RSI 38 과매도, 배당수익률 3.4% 매력"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "positive",
                                        "summary":  "52년 연속 배당 인상 배당킹 · 52주 저점 부근 RSI 38 과매도, 배당수익률 3.4% 매력",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "20.1x",
                       "marketCap":  "$222B",
                       "aum":  "$222B"
                   },
                   {
                       "ticker":  "PG",
                       "name":  "Procter \u0026 Gamble Co.",
                       "krName":  "P\u0026G (프록터앤갬블)",
                       "category":  "배당·가치",
                       "price":  174.2,
                       "changePct":  0.26,
                       "high52w":  178.9,
                       "low52w":  143.1,
                       "mddFromHigh":  -2.63,
                       "rsi14":  54.1,
                       "ma200":  166.8,
                       "ma200DiffPct":  4.44,
                       "return1M":  3.2,
                       "return3M":  2.1,
                       "return1Y":  16.8,
                       "dividendYield":  "2.31%",
                       "expenseRatio":  "25.8x",
                       "forwardPE":  "25.8x",
                       "score":  71,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "68년 연속 배당 인상 글로벌 생필품 1위 · 어떤 폭락장에서도 버티는 초방어 배당주",
                       "strategy":  "방어 적립 매수",
                       "entryRatio":  "20%",
                       "riskLevel":  1,
                       "compareTip":  "페브리즈·다우니·질레트·오랄비 등 매일 쓰는 생필품이라 경기 침체 방어력이 최상급입니다.",
                       "flowScore":  27,
                       "flowLabel":  "생필품 방어 유입",
                       "bullFactors":  [
                                           "68년 연속 배당 인상이라는 압도적 현금흐름 안정성",
                                           "VIX 급등·경기 침체 시 최강의 계좌 방어력"
                                       ],
                       "bearFactors":  [
                                           "높은 성장성보다는 안정적 복리·방어 목적에 적합",
                                           "원자재·환율 변동에 따른 마진 영향"
                                       ],
                       "breakdown":  {
                                         "valuation":  70,
                                         "technical":  68,
                                         "newsSentiment":  72,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  155.12,
                                          "buyHigh":  162.8,
                                          "fairHigh":  171.74,
                                          "overPrice":  171.74,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  149.14,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  150.77,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  152.35,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  153.86,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  155.26,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  156.53,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  157.66,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  158.62,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  159.43,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  160.09,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  160.64,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  161.09,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  161.49,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  161.86,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  162.26,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  162.71,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  163.25,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  163.92,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  164.72,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  165.68,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  166.8,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  168.07,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  169.47,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  170.98,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  172.57,
                                           "ma200":  166.8
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  174.2,
                                           "ma200":  166.8
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "P\u0026G, 변동성 장세 속 68년 연속 증배 생필품 대장주로 방어력 부각",
                                        "digest":  {
                                                       "what":  "P\u0026G, 변동성 장세 속 68년 연속 증배 생필품 대장주로 방어력 부각",
                                                       "action":  "방어 적립 매수 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "68년 연속 배당 인상 글로벌 생필품 1위 · 어떤 폭락장에서도 버티는 초방어 배당주"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "WSJ",
                                        "sentiment":  "positive",
                                        "summary":  "68년 연속 배당 인상 글로벌 생필품 1위 · 어떤 폭락장에서도 버티는 초방어 배당주",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "25.8x",
                       "marketCap":  "$410B",
                       "aum":  "$410B"
                   },
                   {
                       "ticker":  "UNH",
                       "name":  "UnitedHealth Group Inc.",
                       "krName":  "유나이티드헬스",
                       "category":  "헬스·에너지·방산",
                       "price":  594.5,
                       "changePct":  0.48,
                       "high52w":  630.73,
                       "low52w":  436.38,
                       "mddFromHigh":  -5.74,
                       "rsi14":  53.8,
                       "ma200":  539.4,
                       "ma200DiffPct":  10.22,
                       "return1M":  4.2,
                       "return3M":  1.6,
                       "return1Y":  10.4,
                       "dividendYield":  "1.41%",
                       "expenseRatio":  "21.5x",
                       "forwardPE":  "21.5x",
                       "score":  73,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "미국 1위 건강보험·헬스케어 플랫폼 · 미국 고령화 수혜 및 다우지수 최대 비중 우량주",
                       "strategy":  "방어 분할 적립",
                       "entryRatio":  "15~20%",
                       "riskLevel":  2,
                       "compareTip":  "미국 의료보험(UHC)과 헬스데이터(Optum) 양대 축으로 꾸준히 이익이 성장하는 헬스케어 1등주예요.",
                       "flowScore":  31,
                       "flowLabel":  "헬스케어 기관 유입",
                       "bullFactors":  [
                                           "미국 최대 건강보험+옵텀(Optum) 의료 데이터 시너지",
                                           "15년 이상 두 자릿수 배당 성장 및 경기방어력"
                                       ],
                       "bearFactors":  [
                                           "메디케어 정부 보험 수가 정책 변화 리스크",
                                           "의료비 지급률(MLR) 상승 여부 점검 필요"
                                       ],
                       "breakdown":  {
                                         "valuation":  76,
                                         "technical":  70,
                                         "newsSentiment":  70,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  501.64,
                                          "buyHigh":  550.19,
                                          "fairHigh":  605.5,
                                          "overPrice":  605.5,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  538.5,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  544.12,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  549.53,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  554.53,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  558.94,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  562.64,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  565.52,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  567.55,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  568.74,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  569.15,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  568.91,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  568.17,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  567.11,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  565.94,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  564.87,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  564.12,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  563.88,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  564.28,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  565.46,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  567.48,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  570.35,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  574.03,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  578.44,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  583.43,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  588.84,
                                           "ma200":  539.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  594.5,
                                           "ma200":  539.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "유나이티드헬스, 정책 불확실성 완화 기대 속 안정적 실적 성장 유지",
                                        "digest":  {
                                                       "what":  "유나이티드헬스, 정책 불확실성 완화 기대 속 안정적 실적 성장 유지",
                                                       "action":  "방어 분할 적립 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "미국 1위 건강보험·헬스케어 플랫폼 · 미국 고령화 수혜 및 다우지수 최대 비중 우량주"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "positive",
                                        "summary":  "미국 1위 건강보험·헬스케어 플랫폼 · 미국 고령화 수혜 및 다우지수 최대 비중 우량주",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "21.5x",
                       "marketCap":  "$548B",
                       "aum":  "$548B"
                   },
                   {
                       "ticker":  "JNJ",
                       "name":  "Johnson \u0026 Johnson",
                       "krName":  "존슨앤존슨",
                       "category":  "헬스·에너지·방산",
                       "price":  154.6,
                       "changePct":  -0.22,
                       "high52w":  168.85,
                       "low52w":  143.13,
                       "mddFromHigh":  -8.44,
                       "rsi14":  42.4,
                       "ma200":  155.4,
                       "ma200DiffPct":  -0.51,
                       "return1M":  -4.1,
                       "return3M":  -5.2,
                       "return1Y":  2.4,
                       "dividendYield":  "3.21%",
                       "expenseRatio":  "15.4x",
                       "forwardPE":  "15.4x",
                       "score":  76,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "미국 단 2곳뿐인 AAA 신용등급 · 62년 연속 배당킹, PER 15배·배당 3.2% 초안정 저평가",
                       "strategy":  "초안정 배당 분할",
                       "entryRatio":  "20%",
                       "riskLevel":  1,
                       "compareTip":  "마이크로소프트와 함께 미국 정부보다 신용등급이 높은 AAA 초우량 제약·의료기기 기업입니다.",
                       "flowScore":  23,
                       "flowLabel":  "안전자산 배당 매수",
                       "bullFactors":  [
                                           "AAA 최고 신용등급 + 62년 연속 배당 인상(연 3.2%)",
                                           "PER 15배대 저평가 + 항암제·의료기기 고마진 집중"
                                       ],
                       "bearFactors":  [
                                           "활석(탈크) 소송 관련 합의 진행 노이즈",
                                           "주가 폭발력보다는 배당·원금 방어에 초점"
                                       ],
                       "breakdown":  {
                                         "valuation":  86,
                                         "technical":  76,
                                         "newsSentiment":  66,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  144.52,
                                          "buyHigh":  153.65,
                                          "fairHigh":  162.1,
                                          "overPrice":  162.1,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  150.98,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  151.57,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  152.14,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  152.65,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  153.08,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  153.42,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  153.65,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  153.76,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  153.77,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  153.67,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  153.49,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  153.24,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  152.95,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  152.64,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  152.35,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  152.1,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  151.91,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  151.81,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  151.82,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  151.93,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  152.16,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  152.5,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  152.93,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  153.44,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  154,
                                           "ma200":  155.4
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  154.6,
                                           "ma200":  155.4
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "존슨앤존슨, AAA 신용등급과 3.2% 배당 매력으로 방어 자금 유입",
                                        "digest":  {
                                                       "what":  "존슨앤존슨, AAA 신용등급과 3.2% 배당 매력으로 방어 자금 유입",
                                                       "action":  "초안정 배당 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "미국 단 2곳뿐인 AAA 신용등급 · 62년 연속 배당킹, PER 15배·배당 3.2% 초안정 저평가"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Reuters",
                                        "sentiment":  "positive",
                                        "summary":  "미국 단 2곳뿐인 AAA 신용등급 · 62년 연속 배당킹, PER 15배·배당 3.2% 초안정 저평가",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "15.4x",
                       "marketCap":  "$372B",
                       "aum":  "$372B"
                   },
                   {
                       "ticker":  "CVX",
                       "name":  "Chevron Corp.",
                       "krName":  "셰브론",
                       "category":  "헬스·에너지·방산",
                       "price":  161.2,
                       "changePct":  0.56,
                       "high52w":  167.11,
                       "low52w":  135.37,
                       "mddFromHigh":  -3.54,
                       "rsi14":  56.4,
                       "ma200":  153.8,
                       "ma200DiffPct":  4.81,
                       "return1M":  6.4,
                       "return3M":  9.1,
                       "return1Y":  12.8,
                       "dividendYield":  "4.04%",
                       "expenseRatio":  "14.8x",
                       "forwardPE":  "14.8x",
                       "score":  74,
                       "light":  "green",
                       "actionBadge":  "분할매수 유리",
                       "actionSummary":  "버크셔 핵심 보유 에너지주 · 연 4.0% 고배당 + 유가·중동 지정학 리스크 완벽 헤지",
                       "strategy":  "배당·헤지 분할",
                       "entryRatio":  "15~20%",
                       "riskLevel":  3,
                       "compareTip":  "엑슨모빌보다 배당률(4.0%)이 높고 워런 버핏의 버크셔가 대규모로 보유한 대표 에너지 배당주입니다.",
                       "flowScore":  34,
                       "flowLabel":  "고배당 에너지 유입",
                       "bullFactors":  [
                                           "연 4.04% 고배당 + 37년 연속 배당 인상",
                                           "중동 분쟁·유가 급등 시 기술주 하락 완벽 방어"
                                       ],
                       "bearFactors":  [
                                           "국제유가 $60 이하 급락 시 실적 둔화",
                                           "친환경 전환 장기 규제 변수"
                                       ],
                       "breakdown":  {
                                         "valuation":  76,
                                         "technical":  66,
                                         "newsSentiment":  74,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  143.03,
                                          "buyHigh":  152.07,
                                          "fairHigh":  160.43,
                                          "overPrice":  160.43,
                                          "status":  "추격 주의 구간",
                                          "light":  "red",
                                          "note":  "52주 고점 근접 · 일괄 매수보다 눌림목 대기 권장"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  142.91,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  144.19,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  145.44,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  146.63,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  147.71,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  148.68,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  149.52,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  150.21,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  150.77,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  151.21,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  151.53,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  151.78,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  151.97,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  152.15,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  152.34,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  152.58,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  152.91,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  153.34,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  153.9,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  154.59,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  155.43,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  156.39,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  157.48,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  158.66,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  159.91,
                                           "ma200":  153.8
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  161.2,
                                           "ma200":  153.8
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "셰브론, 연 4% 고배당과 퍼미안 증산 모멘텀에 에너지주 강세",
                                        "digest":  {
                                                       "what":  "셰브론, 연 4% 고배당과 퍼미안 증산 모멘텀에 에너지주 강세",
                                                       "action":  "배당·헤지 분할 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "버크셔 핵심 보유 에너지주 · 연 4.0% 고배당 + 유가·중동 지정학 리스크 완벽 헤지"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "Bloomberg",
                                        "sentiment":  "positive",
                                        "summary":  "버크셔 핵심 보유 에너지주 · 연 4.0% 고배당 + 유가·중동 지정학 리스크 완벽 헤지",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "14.8x",
                       "marketCap":  "$292B",
                       "aum":  "$292B"
                   },
                   {
                       "ticker":  "RKLB",
                       "name":  "Rocket Lab USA Inc.",
                       "krName":  "로켓랩 (우주항공)",
                       "category":  "헬스·에너지·방산",
                       "price":  21.4,
                       "changePct":  2.45,
                       "high52w":  24.8,
                       "low52w":  3.47,
                       "mddFromHigh":  -13.71,
                       "rsi14":  72.4,
                       "ma200":  8.95,
                       "ma200DiffPct":  139.11,
                       "return1M":  88.5,
                       "return3M":  240,
                       "return1Y":  390,
                       "dividendYield":  "0.00%",
                       "expenseRatio":  "-",
                       "forwardPE":  "적자(성장)",
                       "score":  43,
                       "light":  "red",
                       "actionBadge":  "변동성 주의",
                       "actionSummary":  "스페이스X 대항마 상장 우주발사체 1위 · 1년 +390% 폭등으로 RSI 72 단기 과열 경계",
                       "strategy":  "추격 금지 · 소액 조정 대기",
                       "entryRatio":  "5%",
                       "riskLevel":  5,
                       "compareTip":  "스페이스X 비상장 대안으로 서학개미 인기 폭발이지만 아직 적자 성장주라 5% 이내 소액만 권장해요.",
                       "flowScore":  76,
                       "flowLabel":  "서학개미 우주 테마 급등",
                       "bullFactors":  [
                                           "소형 발사체 일렉트론 50회+ 발사 성공 및 중형 뉴트론 개발",
                                           "상장된 스페이스X 유일 실질 대항마로 우주 테마 대장주"
                                       ],
                       "bearFactors":  [
                                           "1년 +390% 폭등·RSI 72 과열로 급락 조정 위험 매우 큼",
                                           "아직 순이익 적자 상태인 고위험 성장주"
                                       ],
                       "breakdown":  {
                                         "valuation":  20,
                                         "technical":  28,
                                         "newsSentiment":  74,
                                         "fxBonus":  74
                                     },
                       "priceZones":  {
                                          "buyLow":  8.32,
                                          "buyHigh":  9.13,
                                          "fairHigh":  23.81,
                                          "overPrice":  23.81,
                                          "status":  "적정 적립 구간",
                                          "light":  "yellow",
                                          "note":  "과열이 식은 적정 구간 · 분할 적립에 무리 없음"
                                      },
                       "history":  [
                                       {
                                           "date":  "2025-12-01",
                                           "close":  4.37,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2025-12-15",
                                           "close":  5.42,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2025-12-29",
                                           "close":  6.45,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-01-12",
                                           "close":  7.44,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-01-26",
                                           "close":  8.36,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-02-09",
                                           "close":  9.2,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-02-23",
                                           "close":  9.95,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-03-09",
                                           "close":  10.61,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-03-23",
                                           "close":  11.17,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-04-06",
                                           "close":  11.65,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-04-20",
                                           "close":  12.06,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-05-04",
                                           "close":  12.41,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-05-18",
                                           "close":  12.73,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-06-01",
                                           "close":  13.04,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-06-15",
                                           "close":  13.36,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-06-29",
                                           "close":  13.71,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-07-13",
                                           "close":  14.12,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-07-27",
                                           "close":  14.6,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-08-10",
                                           "close":  15.17,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-08-24",
                                           "close":  15.82,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-09-07",
                                           "close":  16.57,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-09-21",
                                           "close":  17.41,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-10-05",
                                           "close":  18.33,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-10-19",
                                           "close":  19.31,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-11-02",
                                           "close":  20.34,
                                           "ma200":  8.95
                                       },
                                       {
                                           "date":  "2026-11-25",
                                           "close":  21.4,
                                           "ma200":  8.95
                                       }
                                   ],
                       "news":  [
                                    {
                                        "title":  "로켓랩, 뉴트론 로켓 계약 확보에 연초 대비 4배 급등…과열 경계도",
                                        "digest":  {
                                                       "what":  "로켓랩, 뉴트론 로켓 계약 확보에 연초 대비 4배 급등…과열 경계도",
                                                       "action":  "추격 금지 · 소액 조정 대기 전략으로 변동성에 맞춰 나눠 접근하세요.",
                                                       "impact":  "스페이스X 대항마 상장 우주발사체 1위 · 1년 +390% 폭등으로 RSI 72 단기 과열 경계"
                                                   },
                                        "url":  "https://news.google.com",
                                        "source":  "CNBC",
                                        "sentiment":  "neutral",
                                        "summary":  "스페이스X 대항마 상장 우주발사체 1위 · 1년 +390% 폭등으로 RSI 72 단기 과열 경계",
                                        "publishedAt":  "11.27 07:20",
                                        "impactLevel":  "보통"
                                    }
                                ],
                       "assetType":  "stock",
                       "per":  "적자(성장)",
                       "marketCap":  "$10.6B",
                       "aum":  "$10.6B"
                   }
               ]
}
