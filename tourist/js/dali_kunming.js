/**
 * ==========================================================================
 * DALI · KUNMING (YUNNAN) 3-NIGHT 4-DAY INTEGRATED TRAVEL RECIPE (js/dali_kunming.js)
 * Integrates:
 * - Plan 1B (Current Main): Dali 1N + Kunming 2N (2026.11.12 Thu ~ 11.15 Sun, 3 Pax)
 * - Plan 2 (Preserved): Kunming 3N Only (Shilin Stone Forest + Xishan + City)
 * - Interactive Yunnan High-Speed Rail & City Vector Route Map + Option Switchers
 * - Dali-Kunming Food, Tea, Coffee & 11월 Wild Mushroom Deck (v3 PPT)
 * - Bilingual Place Directory (Korean / Simplified Chinese / Pinyin) & Ordering Phrasebook
 * ==========================================================================
 */

const yunnanPlansData = {
  plan1b: {
    id: "dali-kunming-1b",
    subtitle: "DALI · KUNMING / 大理 · 昆明 (2026.11.12 목 ~ 11.15 일 · 3명)",
    title: "대리·쿤밍 3박 4일 통합 트래블 레시피 (1B 기본안)",
    desc: "창산과 얼하이 호수가 품은 다리 고성·숭성사 삼탑의 백족 정취(1박)와 봄의 도시 쿤밍의 서산 용문·전지호 케이블카·곤명노가·순청 허마 쇼핑·취호 산책(2박)을 고속열차로 매끄럽게 이은 최신 확정 흐름입니다.",
    metaTags: [
      { icon: "🚄", text: "쿤밍역↔다리역 고속열차 (2h)" },
      { icon: "🏯", text: "숭성사 삼탑 2.5h & 얼하이 1곳" },
      { icon: "🚠", text: "서산 용문 & 전지호 케이블카" },
      { icon: "🛒", text: "곤명노가 & 순청 B1 허마 쇼핑 2h" }
    ],
    stats: {
      badge: "다리 1박 · 쿤밍 2박",
      summary: "다리 서위 인미화원 객잔(大理舍予隐秘花园客栈 · 南门新村66号) 1박 후 19:30 열차로 복귀해 쿤밍 리바이 디자인호텔(官渡区永安路49号)에서 2박합니다. 식사·객실 휴식·송역 여유를 최우선으로 보호합니다.",
      duration: "3박 4일 (11/12~15)",
      style: "핵심 집중 & 버퍼 보호"
    },
    fatigueBadge: "1B 기준 · 식사·휴식·송역 여유 최우선",
    fatigueRows: [
      {
        dayIndex: 0,
        optionKey: "d1-base",
        dayLabel: "D1 · 11/12(목)",
        route: "쿤밍공항 → 쿤밍역(15:52) → 다리역(17:54) → 서위 객잔 → 고성 남문",
        evalText: "🟢 이동 중심 · 산책 조절",
        evalClass: "green",
        note: "도착 지연 시 고성 산책(30분)부터 줄이고 가까운 저녁 식사와 수면을 우선 확보"
      },
      {
        dayIndex: 1,
        optionKey: "d2-longkan",
        dayLabel: "D2 · 11/13(금)",
        route: "서위 객잔 → 숭성사 삼탑(2.5h) → 점심 → 얼하이 1곳(1h) → 17:50 송역 → 19:30 열차",
        evalText: "🟢 핵심 관람 · 송역 엄수",
        evalClass: "green",
        note: "08:30 늦은 출발 시 오후 고성 자유시간을 줄여 17:50 차량 출발 유지 (삼도차는 검토 후보)"
      },
      {
        dayIndex: 2,
        optionKey: "d3-optA",
        dayLabel: "D3 주간 · A안 기준",
        route: "호텔 → 용문(90분)·케이블카 → A 가까운 호안(40분) → 객실 휴식(75분) → 노가·순청 쇼핑(2h)",
        evalText: "🟢 21:30 숙소 복귀 쾌적",
        evalClass: "green",
        note: "해경공원/해경대패 30~40분 산책 후 15:30 호텔 복귀·휴식, 순청 B1 허마 구매 후 디디 복귀"
      },
      {
        dayIndex: 2,
        optionKey: "d3-optC",
        dayLabel: "D3 주간 · C안 대안",
        route: "용문·케이블카 → C 동쪽 해변/해홍습지(60~90분) → 휴식 → 노가·순청 쇼핑",
        evalText: "🟡 22시대 복귀 예상",
        evalClass: "yellow",
        note: "동쪽 별도 접근 추가. 같은 휴식·쇼핑 유지 시 복귀가 늦어져 동쪽 체류 축소 또는 두난 생략 비교"
      },
      {
        dayIndex: 2,
        optionKey: "d3-dounan",
        dayLabel: "D3 야간 · 두난 선택",
        route: "21:30 구매품 숙소 보관 → 두난 꽃시장(22:55~23:40 거래장 45분) → 호텔",
        evalText: "🟡 익일 00:25~00:55 귀환",
        evalClass: "yellow",
        note: "노가·순청 쇼핑 후 체력·시간을 보고 결정하는 별도 선택 블록 (피로 시 과감히 생략)"
      },
      {
        dayIndex: 3,
        optionKey: "d4-huanggong",
        dayLabel: "D4 · 11/15(일)",
        route: "체크아웃·짐 보관 → 취호(45분) + 골목 1곳(65분) → 점심 → 12:45 호텔 → 그룹별 공항",
        evalText: "🟢 공항 연결 여유 최우선",
        evalClass: "green",
        note: "국제선 직항 13:00 출발 / 국내선 환승 16:00~16:15 출발. 전날 늦으면 골목·카페 체류부터 축소"
      }
    ],
    days: [
      {
        id: "dk-d1",
        dayNum: "Day 1",
        date: "11/12(목)",
        location: "쿤밍공항 → 다리 고성",
        theme: "공항에서 다리 고성으로, 남문 저녁과 짧은 산책",
        intensity: "보통 (이동 중심)",
        badge: "15:52 다리행 열차 · 고성 1박",
        rainyPlan: "☔ 지연·우천 대안: 항공이나 차량이 지연되면 21시 귀환을 억지로 맞추려 식사를 서두르지 않고 고성 야간 산책(30분)부터 줄여 따뜻한 백족 저녁 식사와 수면을 확보합니다.",
        routeKey: "d1-base",
        options: [
          {
            key: "d1-base",
            label: "🚄 기본 연결 (공항→쿤밍역 15:52→다리 고성)",
            routeNodes: ["kmg_airport", "km_station", "dali_station", "dali_oldtown"],
            summary: "정오 착륙 후 쿤밍 호텔 경유 없이 바로 쿤밍역 북광장으로 이동해 15:52 열차(약 3시간 52분 연결 여유)에 탑승합니다."
          }
        ],
        timeline: [
          {
            time: "11:30 ~ 12:00",
            name: "쿤밍 창수이국제공항 국내선 도착 (昆明长水国际机场)",
            status: "famous",
            statusLabel: "도착 · 수하물",
            desc: "국내선 착륙 후 수하물 수취 및 화장실을 다녀와 차량에 합류합니다. 일반 택시는 B1층 3번문 맞은편, 디디 호출차는 B3층 H구역 승차장을 이용합니다.",
            visualId: "draw-gzairport",
            location: "쿤밍 창수이공항 → 쿤밍역 북광장",
            cost: "택시/디디 약 80~140위안/대 (50~80분)"
          },
          {
            time: "14:30 ~ 15:52",
            name: "쿤밍역 도착 · 여권 검표 & 간단한 점심 (昆明站 北广场)",
            status: "famous",
            statusLabel: "고속열차 대기",
            desc: "호텔 경유 없이 쿤밍역 북광장 입구(昆明站北广场进站口)로 직행합니다. 여권 원본 확인·보안검색 후 역내에서 멀리 나가지 않고 간단한 점심/포장식을 해결합니다.",
            visualId: "draw-skyline",
            location: "쿤밍역 (남역·북역과 구별 필수)",
            cost: "예약 완료 (표시가 29,129원/인 · 3인 87,387원)"
          },
          {
            time: "15:52 ~ 17:54",
            name: "쿤밍역 → 다리역 고속열차 이동 (D3948 참고)",
            status: "famous",
            statusLabel: "고속열차 2h",
            desc: "15:52 출발 다리행 열차(기존 조회 D3948 기준 17:54 다리역 도착, 2시간 02분 소요)로 이동하며 전날·당일 이동 피로를 회복합니다.",
            visualId: "draw-laoshan",
            location: "昆明站 → 大理站",
            cost: "2등석 지정석 (예약표 편명·좌석 확인)"
          },
          {
            time: "17:54 ~ 19:20",
            name: "다리역 출역 → 서위 인미화원 객잔 체크인 & 객실 휴식",
            status: "famous",
            statusLabel: "숙소 체크인",
            desc: "다리역에서 고성 남문 바로 밖 숙소(大理舍予隐秘花园客栈 · 南门新村66号)까지 차량으로 약 30~45분 이동합니다. 체크인 후 30~45분간 짐 정리 및 휴식을 취합니다.",
            visualId: "draw-badaguan",
            location: "다리 고성 남문 밖 (南门新村66号)",
            cost: "역→고성 차량 약 40~80위안/대 (호텔 접역 60위안 참고)"
          },
          {
            time: "19:30 ~ 21:00",
            name: "고성 남문 저녁 식사 & 복흥로·오화루 산책 30분 (大理古城)",
            status: "famous",
            statusLabel: "백족 미식 · 야경",
            desc: "숙소에서 가까운 남문·복흥로(复兴路) 초입·오화루(五华楼) 방향 한 구간만 가볍게 산책하고, 진화샤오아메이(산라위·박하 갈비튀김) 또는 뎬쥔야오(야생버섯 훠궈)에서 저녁 식사 후 21시 전후 귀환합니다.",
            visualId: "draw-chinesepagoda",
            location: "大理古城 南门 · 复兴路 · 五华楼",
            cost: "산라위 소분 38~58위안 / 고성 산책 무료"
          }
        ]
      },
      {
        id: "dk-d2",
        dayNum: "Day 2",
        date: "11/13(금)",
        location: "숭성사 삼탑 · 얼하이 호안",
        theme: "삼탑 핵심 2.5시간 & 얼하이 호안 1곳, 19:30 열차 복귀",
        intensity: "중간 (차량+점심 분할)",
        badge: "삼탑 · 용감/재촌 · 19:30 열차",
        rainyPlan: "☔ 늦은 출발·날씨 대안: 08:30 출발 시 삼탑을 09:00~11:30으로 늦추고 오후 고성 선택 산책을 줄여 17:50 송역 차량 출발을 지킵니다. 호수 날씨가 나쁘면 카페/로비 휴식 후 가까운 고성 골목만 보완합니다.",
        routeKey: "d2-longkan",
        options: [
          {
            key: "d2-longkan",
            label: "🌊 용감고도 우선 (龙龛古渡 · 호안 1시간)",
            routeNodes: ["dali_oldtown", "three_pagodas", "erhai_longkan", "dali_station", "km_station"],
            summary: "우선 제안 코스: 삼탑 2.5h 관람 및 고성 점심 후 서안의 용감고도(龙龛古渡) 수변을 약 1시간 산책하고 고성으로 돌아옵니다."
          },
          {
            key: "d2-caicun",
            label: "🛶 재촌 호안 대체 (才村 · 혼잡/날씨 대안)",
            routeNodes: ["dali_oldtown", "three_pagodas", "erhai_longkan", "dali_station", "km_station"],
            summary: "대체 호안 코스: 당일 용감 진입 혼잡이나 차량 승하차 여건에 따라 재촌(才村) 호안 1시간 산책으로 교체합니다 (두 곳 연속 방문 안 함)."
          },
          {
            key: "d2-sandaocha",
            label: "🍵 백족 삼도차·카오차 후보 검토 (白族三道茶)",
            routeNodes: ["dali_oldtown", "three_pagodas", "erhai_longkan", "dali_station", "km_station"],
            summary: "검토 후보: 고성 내 전통 다관(인민로 상단·홍룡정) 화로 카오차 또는 봉양차실 삼도차 체험은 운영·소요시간 확인 후 오후 자유시간(75분)/호안과 교체 검토합니다."
          }
        ],
        timeline: [
          {
            time: "07:00 ~ 08:30",
            name: "조식 · 체크아웃 · 저녁까지 짐 보관 & 삼탑 이동",
            status: "famous",
            statusLabel: "출발 준비",
            desc: "출발 전 숙소 조식 시간·짐 보관·저녁 송역 차량 픽업 지점을 확인하고(조식 미포함 시 북문 시장·남문 간식 활용), 17시대까지 짐 보관을 맡긴 뒤 08:00(늦어도 08:30) 삼탑으로 출발합니다.",
            visualId: "draw-badaguan",
            location: "서위 객잔(남문) → 숭성사 삼탑",
            cost: "디디/택시 약 15~25분"
          },
          {
            time: "08:30 ~ 11:00",
            name: "숭성사 삼탑 핵심 관람 2시간 30분 (崇圣寺三塔)",
            status: "famous",
            statusLabel: "다리 대표 명소",
            desc: "천년의 역사를 간직한 세 탑(천순탑 외)과 주요 사찰 중심 구간에 집중합니다. 전체 3~5시간 상부 종주를 의무화하지 않으며 전동차 활용을 검토해 체력을 아낍니다.",
            visualId: "draw-threepagodas",
            location: "崇圣寺三塔 (Chongsheng Si Santa)",
            cost: "입장권 및 전동차 현장/사전 확인"
          },
          {
            time: "11:00 ~ 12:30",
            name: "고성권 이동 · 점심 식사 & 착석 휴식",
            status: "famous",
            statusLabel: "점심 · 휴식",
            desc: "고성 권역으로 돌아와 추이루예(翠麓野 백족 가정식: 산라위·구파카오러우) 또는 얼쓰·량지미셴 식당에서 여유 있게 앉아 점심 식사와 휴식을 취합니다.",
            visualId: "draw-food-mixian",
            location: "大理古城 홍룡정·서문촌 일대",
            cost: "얼쓰 12~18위안 / 백족 정식 실비"
          },
          {
            time: "12:30 ~ 15:00",
            name: "얼하이 호안 1곳 산책 약 1시간 (洱海 · 龙龛古渡 우선 / 才村 대체)",
            status: "famous",
            statusLabel: "얼하이 수변",
            desc: "차량 호출·보행 접근(45분) 후 얼하이 서안 물가인 용감고도(龙龛古渡, 우선) 또는 재촌(才村, 대체) 중 한 곳만 골라 약 1시간 동안 호수 바람과 수변 풍경을 즐긴 뒤 15:00 전후 고성으로 복귀합니다.",
            visualId: "draw-erhailake",
            location: "龙龛古渡 / 龙龛码头 (또는 才村)",
            cost: "무료 호안 산책 (차량 호출 여유 확보)"
          },
          {
            time: "15:00 ~ 16:15",
            name: "고성 추가 산책 또는 전통 찻집 카오차·카페 휴식",
            status: "hidden",
            statusLabel: "여유 자유시간",
            desc: "D1에 못 본 남문·복흥로·오화루·홍룡정 인근을 산책하거나 다관에서 백족 화로 카오차(烤茶)·카오루산·메이구이탕위안을 맛보며 쉬어갑니다.",
            visualId: "draw-food-sandaocha",
            location: "大理古城 인민로·홍룡정·남문",
            cost: "카오루산 5~15위안 / 차·커피 실비"
          },
          {
            time: "16:15 ~ 17:50",
            name: "숙소 인근 이른 저녁 → 호텔 짐 회수 & 송역 차량 합류",
            status: "famous",
            statusLabel: "짐 회수 · 송역",
            desc: "긴 대기가 없는 가까운 식당에서 16:15~17:15 이른 저녁을 먹고, 17:15~17:50 숙소에서 짐 회수·화장실·차량 적재(3명+짐 3개)를 마칩니다.",
            visualId: "draw-food-dumpling",
            location: "서위 객잔(南门新村66号) 승차점",
            cost: "송역 차량 사전 예약 구상 (호텔 표시 60위안 참고)"
          },
          {
            time: "17:50 ~ 19:30+",
            name: "다리역 이동(18:50 목표) → 19:30 예약 열차로 쿤밍 복귀",
            status: "famous",
            statusLabel: "19:30 열차 변경완료",
            desc: "17:50 숙소 출발해 늦어도 19:00 전 다리역 도착을 목표로 합니다. 19:30 열차로 쿤밍 도착 후(昆明站/昆明南站 실제 도착역 확인) 쿤밍 리바이 디자인호텔(官渡区永安路49号, 2박)에 체크인합니다.",
            visualId: "draw-skyline",
            location: "大理站 → 昆明/昆明南 → 昆明·丽柏酒店",
            cost: "19:30편 변경 완료 (도착역·시각 확인)"
          }
        ]
      },
      {
        id: "dk-d3",
        dayNum: "Day 3",
        date: "11/14(토)",
        location: "서산 용문 · 전지호 · 노가 · 순청",
        theme: "용문·전지호 케이블카, 객실 휴식 후 노가·순청 허마 쇼핑",
        intensity: "보통~높음 (오후 휴식 75분 포함)",
        badge: "용문 · 호안 A/C · 순청 쇼핑 2h",
        rainyPlan: "☔ 지연·체력 대안: D2 복귀가 늦어 출발을 30분 늦추거나 케이블카 대기 발생 시 오후 호안 산책 범위부터 줄이고, 객실 휴식(75분)·순청 저녁·허마 쇼핑(120분)을 최우선으로 지킵니다.",
        routeKey: "d3-optA",
        options: [
          {
            key: "d3-optA",
            label: "🟢 A안 가까운 호안 (해경공원/해경대패 40분 · 기준표)",
            routeNodes: ["km_station", "xishan_longmen", "haigeng_A", "km_oldstreet"],
            summary: "기준표(A안): 케이블카 하행 후 점심 + 해경공원/해경대패 30~40분 산책 → 15:30 호텔 귀환·75분 휴식 → 노가·순청 쇼핑 후 21:30 숙소 복귀에 가장 잘 맞습니다."
          },
          {
            key: "d3-optC",
            label: "🌅 C안 동쪽 풍경 (해경 동쪽선착장 / 해홍습지 60~90분)",
            routeNodes: ["km_station", "xishan_longmen", "haihong_C", "km_oldstreet"],
            summary: "대안(C안): 별도 동쪽 접근 + 해경 동쪽 선착장 해변 또는 해홍습지 60~90분 관람 → 16:00~16:30 호텔 귀환 목표 (동일 쇼핑 유지 시 숙소 복귀 약 22시대)."
          },
          {
            key: "d3-dounan",
            label: "🌸 야간 두난 꽃시장 별도 선택 (斗南花市 · 자정 이후 귀환 예시)",
            routeNodes: ["km_station", "xishan_longmen", "haigeng_A", "km_oldstreet", "dounan_market"],
            summary: "야간 별도 선택 블록: 21:30 순청 구매품을 숙소에 둔 뒤 재출발(21:45~22:55 이동 → 22:55~23:40 주 거래장 45분 → 익일 00:25~00:55 귀환 예시). 체력 확인 후 결정합니다."
          }
        ],
        timeline: [
          {
            time: "08:00 ~ 10:30",
            name: "조식 후 출발 → 고요 관광객센터(高峣游客中心) · 섭이묘광장 접근",
            status: "famous",
            statusLabel: "서산 단방향 진입",
            desc: "점심이 13시경이 될 수 있어 간단한 간식을 챙겨 09:00 호텔에서 차량으로 고요 관광객센터로 이동합니다. 연계권 B 발권 확인 후 친환경 셔틀·전동차로 섭이묘광장(聂耳墓广场)을 거쳐 용문으로 진입합니다.",
            visualId: "draw-laoshan",
            location: "高峣游客中心 → 聂耳墓广场",
            cost: "서산 연계권 B 약 110위안/인 참고 (11/13까지 확인)"
          },
          {
            time: "10:30 ~ 12:00",
            name: "서산 용문 핵심 관람 약 90분 (西山 龙门)",
            status: "famous",
            statusLabel: "절벽 석각 · 전망",
            desc: "깎아지른 절벽에 조각된 용문 석각과 절벽길을 따라 탁 트인 전지호(滇池) 파노라마를 감상합니다. 계단과 현장 단방향 안내를 따르며 산 내부 용문삭도(龙门索道) 운행에 의존하지 않습니다.",
            visualId: "draw-xishangate",
            location: "西山 龙门 (Longmen)",
            cost: "연계권 B 포함 (계단 보행 유의)"
          },
          {
            time: "12:00 ~ 13:50",
            name: "전동차 복귀 → 전지호 케이블카(滇池索道) 하행 & 호숫가 점심",
            status: "famous",
            statusLabel: "호수 횡단 케이블카",
            desc: "전동차로 복귀해 전지호 위를 가로지르는 전지호 케이블카(滇池索道)로 하행합니다. 13:00~13:50 호숫가 권역 식당에서 점심 식사와 착석 휴식을 취합니다.",
            visualId: "draw-xishangate",
            location: "滇池索道 → 전지호 호숫가 식당",
            cost: "케이블카 편도 (연계권 B 포함 여부 확인)"
          },
          {
            time: "13:50 ~ 15:30",
            name: "전지호 호안 산책 (A 가까운 호안 40분 기준 / C 동쪽 대안) → 호텔 귀환",
            status: "famous",
            statusLabel: "호안 A/C 택일",
            desc: "기준표(A안)는 해경공원(海埂公园) 또는 해경대패(海埂大坝) 열린 구간을 30~40분 산책한 뒤 15:30 호텔로 귀환합니다. (C안 선택 시 해경 동쪽 선착장/해홍습지 60~90분 후 16:00~16:30 호텔 귀환).",
            visualId: "draw-erhailake",
            location: "海埂公园 / 海埂大坝 (또는 海埂东码头 / 海洪湿地)",
            cost: "무료 수변 산책 (민족촌 유료 내부 미배정)"
          },
          {
            time: "15:30 ~ 16:45",
            name: "호텔 객실 휴식 75분 (샤워 · 다리 휴식)",
            status: "hidden",
            statusLabel: "체력 회복 버퍼",
            desc: "오전 용문 계단 보행의 피로를 풀기 위해 호텔 객실에서 75분간 충분히 쉽니다. 예약에 호텔 애프터눈티가 포함되어 있고 시간이 맞으면 함께 활용합니다.",
            visualId: "draw-badaguan",
            location: "昆明·丽柏酒店 (官渡区永安路49号)",
            cost: "객실 휴식 확보"
          },
          {
            time: "16:45 ~ 18:00",
            name: "곤명노가 옛거리 구경 45분 (昆明老街 · 문명가/전왕가/광화가)",
            status: "famous",
            statusLabel: "전통 거리 산책",
            desc: "차량으로 곤명노가에 접근해 문명가(文明街)·전왕가(钱王街)·광화가(光华街) 중 가까운 한 구간을 45분간 구경합니다. 자화 꽃파이(嘉华鲜花饼 갓 구운 것)나 비둔 카페(比顿咖啡)를 가볍게 들릅니다.",
            visualId: "draw-chinesepagoda",
            location: "昆明老街 (正义路64号 · 文明街34号)",
            cost: "갓 구운 셴화빙 낱개 5~6위안"
          },
          {
            time: "18:00 ~ 21:30",
            name: "순청 저녁 식사(45분) → 순청 몰 & B1 허마 쇼핑(120분) → 디디로 숙소",
            status: "famous",
            statusLabel: "주 쇼핑 120분 완결",
            desc: "사용자 변경 반영: 노가에서 순청 쇼핑센터(顺城购物中心)로 연결해 저녁 식사(이커인 마오루점·푸자오러우 성리탕점·젠신위안 등 45분) 후, 19:00~21:00 몰 구경(40분) + B1 허마셴성(盒马鲜生 60분: 뎬홍·윈난 커피·꽃파이·간식) + 결제·포장(20분)을 마치고 디디로 21:30 숙소에 복귀합니다. (두난 꽃시장은 이후 별도 선택).",
            visualId: "draw-food-qiguoji",
            location: "顺城购物中心 (东风西路11号) & B1 盒马鲜生",
            cost: "치궈지 일인 80위안대 / 디디 복귀 약 15~30분"
          }
        ]
      },
      {
        id: "dk-d4",
        dayNum: "Day 4",
        date: "11/15(일)",
        location: "취호 · 골목 1곳 · 공항 출발",
        theme: "취호 수변 45분 + 골목 한 곳, 이른 공동 점심 후 그룹별 공항",
        intensity: "낮음 (여유 마무리)",
        badge: "취호 · 골목 1곳 · 12:45 호텔 귀환",
        rainyPlan: "☔ 전날 야간 피로·우천 대안: 전날 두난까지 다녀와 피로가 남거나 비가 오면 골목·카페 체류 시간을 줄이고 이른 공동 점심(11:20)과 12:45 호텔 짐 회수·공항 출발 시각을 흔들림 없이 유지합니다.",
        routeKey: "d4-huanggong",
        options: [
          {
            key: "d4-huanggong",
            label: "☕ D4-1 황공동가 + 카페 (黄公东街 · 가장 여유 있는 추천)",
            routeNodes: ["km_station", "cuihu_alley", "kmg_airport"],
            summary: "황공동가(黄公东街): 취호 동쪽 노란 벽 거리 사진(20~30분) + 윈난 커피 카페 착석 휴식(20~30분)으로 피로 부담이 가장 적은 우선 비교안입니다."
          },
          {
            key: "d4-wenlin",
            label: "📚 D4-2 문림가·문화항 (文林街·文化巷 · 책방·작은 가게)",
            routeNodes: ["km_station", "cuihu_alley", "kmg_airport"],
            summary: "문림가·문화항(文林街·文化巷): 취호 북서쪽 책방·카페·문구 골목 45~60분 산책 후 원린제 돤스샤오궈(端仕小锅)에서 이른 점심으로 바로 연결하기 좋습니다."
          },
          {
            key: "d4-laojie",
            label: "🏮 D4-3 곤명노가 보완 구경 (昆明老街 · 미방문 구간 40분)",
            routeNodes: ["km_station", "cuihu_alley", "km_oldstreet", "kmg_airport"],
            summary: "곤명노가 보완: 노가는 D3에 배정되었으나 D3에 못 본 구간을 더 보고 싶을 때 연결 이동을 먼저 확보하고 남는 약 40분간 가볍게 구경합니다."
          }
        ],
        timeline: [
          {
            time: "08:00 ~ 09:30",
            name: "조식 · 짐 정리 · 체크아웃/짐 보관 → 취호 이동",
            status: "famous",
            statusLabel: "체크아웃 · 보관",
            desc: "전날 밤 구매품을 미리 패킹해 두고 조식 후 체크아웃·호텔 짐 보관을 마칩니다. 09:00 호텔에서 차량을 호출해 취호로 이동합니다.",
            visualId: "draw-badaguan",
            location: "昆明·丽柏酒店 → 翠湖",
            cost: "차량 호출·이동 약 20~30분"
          },
          {
            time: "09:30 ~ 10:15",
            name: "취호 공원 대표 수변 산책 45분 (翠湖)",
            status: "famous",
            statusLabel: "도심 호수 정취",
            desc: "정자와 연못, 버드나무와 시민들의 활기찬 아침 풍경이 어우러진 취호 대표 수변 한 구간을 45분간 여유롭게 산책합니다 (공원 전체 완주 의무 없음).",
            visualId: "draw-cuihulake",
            location: "翠湖公园 (Cuihu)",
            cost: "무료"
          },
          {
            time: "10:15 ~ 11:20",
            name: "추가 골목 1곳 산책 & 카페 65분 (황공동가 / 문림가 / 노가 중 택일)",
            status: "hidden",
            statusLabel: "골목 1곳 택일",
            desc: "연결 이동을 포함해 65분 블록 안에서 황공동가(黄公东街 거리 사진+카페) 또는 문림가·문화항(文林街 책방·카페), 곤명노가 보완 구경 중 한 곳만 집중해 즐깁니다.",
            visualId: "draw-cuihulake",
            location: "黄公东街 / 文林街·文化巷 / 昆明老街 중 1곳",
            cost: "윈난 커피 한 잔 약 20~35위안"
          },
          {
            time: "11:20 ~ 12:45",
            name: "이른 공동 점심(45분) → 12:45 호텔 귀환 & 짐 회수",
            status: "famous",
            statusLabel: "공동 점심 · 짐 회수",
            desc: "선택한 골목 인근 대기 짧은 식당(돤스샤오궈 샤오궈미셴·루얼쓰 등)에서 11:20~12:05 이른 공동 점심을 먹고 12:45까지 호텔로 귀환해 짐을 찾습니다.",
            visualId: "draw-food-mixian",
            location: "골목 인근 식당 → 昆明·丽柏酒店",
            cost: "샤오궈미셴 약 15~18위안"
          },
          {
            time: "13:00 / 16:00~16:15",
            name: "두 그룹별 창수이국제공항 출발 (13:00 국제선 직항 / 16:00 국내선 환승)",
            status: "famous",
            statusLabel: "그룹별 공항 이동",
            desc: "17:45 국제선 직항 그룹은 13:00 전후 호텔 출발(공항 14:00~14:30 도착 목표)하며, 20:15 국내선 후 국제선 환승 그룹은 인근 카페/로비 휴식 후 16:00~16:15 호텔을 출발(공항 17:00~17:45 도착 목표)합니다.",
            visualId: "draw-gzairport",
            location: "호텔 → 昆明长水国际机场",
            cost: "공항 차량 60~90분 배정"
          }
        ]
      }
    ]
  },

  plan2: {
    id: "kunming-only-plan2",
    subtitle: "PRESERVED PLAN 2 / 昆明 3박 4일 집중 보존본 (석림 · 서산 · 시내)",
    title: "쿤밍 3박 4일 집중 레시피 (2안 보존본 · 석림 포함)",
    desc: "다리 열차 이동 없이 쿤밍 리바이 호텔에서 3박하며 D1 취호·우징루 시장·노가, D2 이른 석림(대석림·소석림·아스마 바위 3h)과 시내 차·커피 구매, D3 서산 용문·전지호 케이블카·두난 야간을 모두 돌아보는 보존 플랜입니다.",
    metaTags: [
      { icon: "🪨", text: "D2 이른 석림 대석림·소석림 3h" },
      { icon: "🚠", text: "D3 서산 용문 & 전지호 케이블카" },
      { icon: "🧺", text: "우징루 130호 근거리 시장 & 허마" },
      { icon: "🌸", text: "두난 야간 화훼시장 도매 구경" }
    ],
    stats: {
      badge: "쿤밍 3박 집중 보존본",
      summary: "다리 왕복 열차를 제외하고 쿤밍 1개 호텔(리바이 3박)에 머물며 세계자연유산 석림(石林)과 서산·용문·전지호를 양일 핵심 관광으로 배치한 보존 설계안입니다.",
      duration: "3박 4일 (쿤밍 3박)",
      style: "석림·서산 자연 + 시장·미식"
    },
    fatigueBadge: "2안 보존본 · D2 이른 석림 + D3 서산·용문 구조",
    fatigueRows: [
      {
        dayIndex: 0,
        optionKey: "p2-d1",
        dayLabel: "D1 · 11/12(목)",
        route: "공항 → 리바이 호텔 → 취호(60분) → 우징루 130호 시장 → 호텔 보관 → 저녁 노가 후보",
        evalText: "🟢 구매품 호텔 보관 후 외출",
        evalClass: "green",
        note: "숙소 도보 16분/차량 8분 거리 우징루 시장 과일·간식 구매품을 호텔에 두고 저녁 외출"
      },
      {
        dayIndex: 1,
        optionKey: "p2-d2",
        dayLabel: "D2 · 11/13(금)",
        route: "07:00 호텔 → 석림 대·소석림(3h) → 15:00 호텔 휴식·티 → 17~19시 시내 구매·저녁",
        evalText: "🟡 조기 출발 · 오후 객실 휴식",
        evalClass: "yellow",
        note: "대석림(석림승경·검봉지·망봉정)+소석림(아스마) 핵심 3시간 관람 후 오후 호텔 휴식으로 피로 조절"
      },
      {
        dayIndex: 2,
        optionKey: "p2-d3",
        dayLabel: "D3 · 11/14(토)",
        route: "호텔 → 고요센터 → 서산 용문 → 전지호 케이블카 → 해경대패 → 휴식 후 두난 야간",
        evalText: "🟢 산 진입 → 호수 하행 단방향",
        evalClass: "green",
        note: "다음 날 조기 출발이 없으므로 오후 호텔 휴식(16~18시) 후 20:30~21:30 두난 야간 꽃시장 우선 검토"
      },
      {
        dayIndex: 3,
        optionKey: "p2-d4",
        dayLabel: "D4 · 11/15(일)",
        route: "느긋한 아침 또는 근거리 허마 대열성점 보완 → 11시 점심 → 12시 호텔 → 그룹별 공항",
        evalText: "🟢 여유 귀국 준비",
        evalClass: "green",
        note: "D2에 마트를 못 봤을 때만 가까운 하오웨톈디 허마(도보 16분) 30~45분 보완"
      }
    ],
    days: [
      {
        id: "p2-d1",
        dayNum: "Day 1",
        date: "11/12(목)",
        location: "취호 · 우징루 시장 · 노가",
        theme: "취호 산책 & 숙소 근처 우징루 시장 구매 후 저녁 곤명노가",
        intensity: "낮음",
        badge: "취호 · 우징루 130호 · 노가",
        rainyPlan: "☔ 피로·우천 대안: 전날 야간 이동 피로가 크면 저녁 노가 재외출을 생략하고 호텔 인근 복조루(기차역 진장점)에서 치궈지 저녁 식사 후 일찍 수면을 확보합니다.",
        routeKey: "p2-d1",
        options: [
          {
            key: "p2-d1",
            label: "🧺 D1 기본 (취호 → 우징루 130호 시장 → 호텔 짐 보관 → 노가 저녁)",
            routeNodes: ["kmg_airport", "km_station", "cuihu_alley", "km_oldstreet"],
            summary: "우징루 130호 시장(호텔에서 차량 8분/도보 16분)에서 현지 과일·간식을 사서 호텔에 먼저 두고 가볍게 저녁 노가로 나갑니다."
          }
        ],
        timeline: [
          {
            time: "12:00 ~ 15:00",
            name: "창수이공항 도착 → 쿤밍 리바이 호텔 체크인 & 휴식",
            status: "famous",
            statusLabel: "체크인 · 휴식",
            desc: "정오 국내선 도착 후 호텔(官渡区永安路49号)에 체크인하고 점심 및 휴식을 취합니다.",
            visualId: "draw-gzairport",
            location: "昆明·丽柏酒店 (3박 기준 보존안)",
            cost: "차량 이동"
          },
          {
            time: "15:40 ~ 17:45",
            name: "취호 공원(45~60분) → 우징루 130호 시장 과일·간식 구매(30~45분)",
            status: "famous",
            statusLabel: "공원 & 생활시장",
            desc: "취호 수변을 산책한 뒤 숙소에서 가까운 우징루 130호 농무시장(吴井路130号, 시장 내 자화병우 평화점 포함)에서 현지에서 먹을 과일·간식을 구매해 호텔에 가져다 둡니다.",
            visualId: "draw-cuihulake",
            location: "翠湖公园 → 吴井路130号海鲜农贸市场",
            cost: "과일·간식 실비"
          },
          {
            time: "18:30 ~ 20:30",
            name: "곤명노가 산책 & 저녁 식사 재외출 후보 (昆明老街)",
            status: "famous",
            statusLabel: "노가 저녁 후보",
            desc: "컨디션이 괜찮으면 차량으로 곤명노가(전왕가·문명가)로 이동해 일과인(一颗印)·복조루(福照楼)·건신원(建新园) 중 한 곳에서 저녁을 먹고 20:30~21시 전후 귀환합니다.",
            visualId: "draw-food-qiguoji",
            location: "昆明老街 钱王街 · 文明街",
            cost: "치궈지/과교미선 실비"
          }
        ]
      },
      {
        id: "p2-d2",
        dayNum: "Day 2",
        date: "11/13(금)",
        location: "석림 풍경구 · 시내 구매",
        theme: "오전 이른 석림(대석림·소석림 3h) & 늦은 오후 차·커피 주 구매",
        intensity: "중상 (오후 호텔 휴식 포함)",
        badge: "석림 A코스 · 시내 구매 2h",
        rainyPlan: "☔ 우천·교통 지연 시: 석림 내부 계단(망봉정)을 생략하고 평탄한 소석림·아스마 바위 위주로 관람하며, 귀환이 늦어지면 마트 방문은 D4 오전으로 넘깁니다.",
        routeKey: "p2-d2",
        options: [
          {
            key: "p2-d2",
            label: "🪨 D2 석림 공식 보행 A코스 + 오후 시내 차·커피·선물 구매",
            routeNodes: ["km_station", "shilin_karst", "km_oldstreet"],
            summary: "07:00 호텔 출발 → 석림호·석림승경·천균일발·연화봉/검봉지·망봉정·소석림 아스마 바위(3시간) → 15:00 호텔 귀환·휴식 → 17~19시 시내 구매."
          }
        ],
        timeline: [
          {
            time: "07:00 ~ 09:15",
            name: "호텔 조기 출발 → 석림 풍경구 도착 · 여권 발권 · 관광차 탑승",
            status: "famous",
            statusLabel: "세계자연유산 접근",
            desc: "전용 차량(왕복 약 1.5~2시간) 또는 디디 관광버스로 석림에 도착해 여권 현장 발권 및 전동 관광차로 대석림 입구로 진입합니다.",
            visualId: "draw-stoneforest",
            location: "호텔 → 石林风景区",
            cost: "입장 130위안 + 관광차 25위안 (3인 465위안)"
          },
          {
            time: "09:15 ~ 12:15",
            name: "대석림(석림승경·검봉지·망봉정) & 소석림(아스마 바위) 핵심 3시간",
            status: "famous",
            statusLabel: "카르스트 기암괴석",
            desc: "석림호 → 석림승경(石林胜境) → 천균일발(千钧一发) → 연화봉·검봉지(剑峰池) → 망봉정(望峰亭 전망) → 소석림 아스마(阿诗玛) 바위 순서로 핵심 코스를 관람합니다.",
            visualId: "draw-stoneforest",
            location: "大石林 · 小石林 (공식 보행 A코스)",
            cost: "외곽 장시간 보행 구간 제외"
          },
          {
            time: "12:15 ~ 16:00",
            name: "간단한 점심 → 14:30~15:00 호텔 귀환 · 객실 휴식 & 애프터눈티 후보",
            status: "hidden",
            statusLabel: "오후 회복 버퍼",
            desc: "시내로 복귀해 호텔에서 15:00~16:00 휴식(또는 애프터눈티)을 취하며 조기 출발 피로를 회복합니다.",
            visualId: "draw-badaguan",
            location: "석림 → 昆明·丽柏酒店",
            cost: "객실 휴식"
          },
          {
            time: "16:30 ~ 20:30",
            name: "시내 차·커피·꽃파이 주 구매(2시간) & 저녁 식사",
            status: "famous",
            statusLabel: "주 구매 보호 블록",
            desc: "17~19시 전후 약 2시간 동안 전홍차·윈난 커피(비둔 카페)·자화 꽃파이·순청 허마 등 주요 선물 구매를 마치고 저녁 식사를 별도로 즐깁니다.",
            visualId: "draw-food-flowerpie",
            location: "昆明老街 · 顺城购物中心",
            cost: "꽃파이·차·원두 구매"
          }
        ]
      },
      {
        id: "p2-d3",
        dayNum: "Day 3",
        date: "11/14(토)",
        location: "서산 · 전지호 · 두난 야간",
        theme: "서산 용문·전지호 케이블카 & 해경대패, 휴식 후 두난 야간 꽃시장",
        intensity: "보통",
        badge: "서산 연계권 B · 두난 야간",
        rainyPlan: "☔ 강풍·우천 대안: 전지호 케이블카 운휴 시 산에서 버스로 내려와 차량으로 이동하며, 오후 추가 방문을 빼고 실내 휴식을 늘립니다.",
        routeKey: "p2-d3",
        options: [
          {
            key: "p2-d3",
            label: "🌸 D3 서산·용문·해경대패 + 호텔 휴식 후 두난 야간 꽃시장(20:30~21:30)",
            routeNodes: ["km_station", "xishan_longmen", "haigeng_A", "dounan_market"],
            summary: "오전 서산 용문·케이블카·해경대패 관람 후 16~18시 호텔에서 충분히 쉬고 20:30~21:30 두난 야간 화훼 도매 거래 현장을 구경합니다."
          }
        ],
        timeline: [
          {
            time: "08:30 ~ 13:00",
            name: "고요 관광객센터 → 서산 용문 관람 → 전지호 케이블카 하행",
            status: "famous",
            statusLabel: "산→호수 단방향",
            desc: "연계권 B 경로를 따라 친환경 버스·전동차로 용문 석각과 절벽 전망을 관람한 뒤 전지호 케이블카(滇池索道)로 호숫가로 내려옵니다.",
            visualId: "draw-xishangate",
            location: "高峣游客中心 → 龙门 → 滇池索道",
            cost: "연계권 B 110위안/인 참고"
          },
          {
            time: "13:00 ~ 15:15",
            name: "호숫가 점심 식사 & 해경대패(海埂大坝) 수변 산책",
            status: "famous",
            statusLabel: "전지호 수변",
            desc: "호숫가 상업구역에서 점심 식사 후 해경대패에서 전지호와 서산 능선을 바라보며 산책합니다.",
            visualId: "draw-erhailake",
            location: "海埂大坝 (Haigeng Daba)",
            cost: "무료 산책"
          },
          {
            time: "16:00 ~ 23:00",
            name: "호텔 휴식(16~18시) → 저녁 식사 → 두난 야간 꽃시장(20:30~21:30)",
            status: "famous",
            statusLabel: "아시아 최대 화훼시장",
            desc: "호텔에서 충분히 휴식한 뒤 저녁을 먹고, 20:30~21:30 두난 꽃시장(斗南花市) 야간 도매 거래 현장을 구경하고 22:30~23시경 호텔로 복귀합니다.",
            visualId: "draw-food-flowerpie",
            location: "斗南花市 (4호선 金桂街역 B출구 / 디디)",
            cost: "무료 구경 / 꽃다발 소액"
          }
        ]
      },
      {
        id: "p2-d4",
        dayNum: "Day 4",
        date: "11/15(일)",
        location: "근거리 마트 보완 · 출국",
        theme: "느긋한 아침 또는 근거리 허마 보완 후 그룹별 공항 출발",
        intensity: "낮음",
        badge: "근거리 보완 · 그룹별 공항",
        rainyPlan: "☔ 전날 야간 귀환이 늦었다면 오전 마트/시장 외출을 생략하고 조식·짐 정리 후 바로 11시 이른 점심으로 연결합니다.",
        routeKey: "p2-d4",
        options: [
          {
            key: "p2-d4",
            label: "✈️ D4 근거리 허마 대열성점(하오웨톈디) 보완 & 그룹별 공항 이동",
            routeNodes: ["km_station", "kmg_airport"],
            summary: "주요 쇼핑이 끝났으면 호텔 휴식 후 11시 점심 → 12시 짐 회수 → 13:00(국제선) / 16:15(국내선 환승) 공항으로 출발합니다."
          }
        ],
        timeline: [
          {
            time: "09:30 ~ 11:00",
            name: "조식 · 짐 정리 & 미완료 시 근거리 허마 대열성점(好悦天地) 40분 보완",
            status: "hidden",
            statusLabel: "근거리 마트 보완",
            desc: "D2에 마트 구매를 다 마쳤다면 여유롭게 쉬고, 보완이 필요할 때만 호텔에서 도보 16분(차량 9분) 거리인 하오웨톈디 허마셴성(大悦城店)만 짧게 다녀옵니다.",
            visualId: "draw-badaguan",
            location: "好悦天地 盒马鲜生 (环城南路618号)",
            cost: "필요 품목 실비"
          },
          {
            time: "11:00 ~ 16:15",
            name: "이른 공동 점심 → 12:00 호텔 짐 회수 → 그룹별 공항 출발",
            status: "famous",
            statusLabel: "귀국 공항 이동",
            desc: "17:45 국제선 직항 그룹은 13:00 전후 호텔 출발, 20:15 국내선 환승 그룹은 16:15 전후 호텔을 출발해 창수이공항으로 이동합니다.",
            visualId: "draw-gzairport",
            location: "昆明·丽柏酒店 → 昆明长水国际机场",
            cost: "차량 60~90분 배정"
          }
        ]
      }
    ]
  }
};

/**
 * Shared Food, Drink, 11월 Wild Mushroom & Souvenir Dataset (from Food Deck v3)
 */
const yunnanFoodsData = [
  {
    name: "산라위 (酸辣鱼) & 박하 갈비튀김 (薄荷炸排骨)",
    badge: "다리 백족 대표 정식",
    memo: "얼하이 생선을 산목과(파파야)·절임고추·두부와 함께 시큼칼칼하게 끓인 백족 대표 생선탕(소분 38~58元, 微辣 주문 권장)과 바삭향긋한 박하 갈비튀김. D1 저녁 진화샤오아메이·D2 점심 추이루예 추천.",
    visualId: "draw-food-mixian"
  },
  {
    name: "치궈지 (汽锅鸡 · 옹기 증기 찜닭)",
    badge: "쿤밍 11월 최우선 정식",
    memo: "가운데 증기 노즐이 솟은 젠수이 옹기(汽锅)에 물 한 방울 넣지 않고 수증기만으로 쪄내 국물이 맑고 깊은 윈난 대표 보양식(일인 80元대). D3 저녁 이커인(마오루점)·푸자오러우(성리탕점) 1순위.",
    visualId: "draw-food-qiguoji"
  },
  {
    name: "궈차오미셴 (过桥米线) & 샤오궈미셴 (小锅米线)",
    badge: "윈난 영혼의 쌀국수",
    memo: "펄펄 끓는 닭 육수에 생고기·메추리알·면을 순서대로 넣어 익혀 먹는 과교미선(젠신위안 약 32元)과 작은 구리 냄비에 칼칼하게 끓여내는 일상 아침 국수 샤오궈미셴(돤스샤오궈 15~18元, 免辣/微辣).",
    visualId: "draw-food-mixian"
  },
  {
    name: "카오루산 (烤乳扇) & 시저우바바 (喜洲粑粑)",
    badge: "다리 고성 필수 길거리 간식",
    memo: "얇은 우유 치즈 시트를 숯불에 구워 향긋한 장미 소스를 바른 카오루산(5~15元)과 겹겹이 구워낸 단맛·짠맛 화덕 납작빵 시저우바바(10~15元), 완두콩 죽 시더우펀(稀豆粉 4~6元).",
    visualId: "draw-food-flowerpie"
  },
  {
    name: "갓 구운 장미 셴화빙 (鲜花饼) & 샤오얼콰이 (烧饵块)",
    badge: "쿤밍 노가 간식 & 기념품 1순위",
    memo: "식용 장미 꽃잎 소를 가득 채워 갓 구워낸 꽃파이(자화 셴화빙 노가점 낱개 5~6元, 선물 상자 50~60元)와 숯불에 구운 쌀떡에 달짠 장과 유탸오를 말아주는 아침 간식 샤오얼콰이(甜咸·微辣).",
    visualId: "draw-food-flowerpie"
  },
  {
    name: "11월 제철 헤이쑹루 (黑松露) & 유지충 (油鸡枞)",
    badge: "11월 야생버섯 현명한 선택",
    memo: "11월 중순은 여름 버섯 끝물이나 흑송로(黑松露)는 오히려 제철 시작! 생 사시미보다 향이 살아나는 헤이쑹루 계란볶음(89元)·헤이쑹루 치궈지(169元), 고추기름에 절인 유지충·신선 확인한 지충/칭터우쥔 단품을 추천합니다.",
    visualId: "draw-food-qiguoji"
  },
  {
    name: "백족 삼도차·카오차 (白族三道茶·烤茶) & 관관나이 (罐罐奶)",
    badge: "다리·쿤밍 전통 차 & 온음료",
    memo: "질그릇(砂罐)에 찻잎을 구워 우려내는 백족 카오차와 '일고·이첨·삼회미(쓴맛→단맛→여운)' 삼도차, 토기 항아리에 우유·차·장미를 따뜻하게 조린 겨울 음료 관관나이.",
    visualId: "draw-food-sandaocha"
  },
  {
    name: "뎬홍 (滇红 윈난 홍차) · 바오산 커피 · 산자오 & 대리 맥주",
    badge: "순청 허마 쇼핑 & 음료",
    memo: "황금빛 싹이 많아 꿀·코코아 단맛이 나는 윈난 홍차 뎬홍(보이차와 구별!), 바오산 아라비카 드립백·원두(비둔 카페/허마), 새콤달콤한 타마린드 산자오 주스·산자오가오(酸角糕), 순한 대리 펑화쉐위에 맥주(风花雪月) & 바왕차지(霸王茶姬).",
    visualId: "draw-food-sandaocha"
  },
  {
    name: "얼바오 매실 · 양비 호두 · 양린페이주 (大理·昆明 특산)",
    badge: "근방 특산 · 주류",
    memo: "얼위안 명물 꿀매실(洱宝雕梅/话梅)과 양비 호두사탕·호두장 쥐안펀, 숭밍 초록 약재 소곡백주 '양린페이주(杨林肥酒)', 허칭 보리 백주 '허칭첸주(鹤庆乾酒)', 마트 인기 캔음료(왕라오지·류거허타오·예수 코코넛)를 고성과 허마에서 즐겨보세요.",
    visualId: "draw-food-wine"
  },
  {
    name: "윈난 공예 감상 (白族扎染 · 乌铜走银 · 瓦猫 · 锔瓷)",
    badge: "비구매 문화 감상",
    memo: "사 오지 않더라도 백족 쪽빛 홀치기염색(扎染), 관도고진의 검은 구리·은 상감 '우동주은(乌铜走银)', 지붕 수호수 도자기 '와마오(瓦猫)', 도자기 수리 공예 '쥐츠(锔瓷)', 밤 8시 반 두난 꽃시장 도매 현장은 눈으로 꼭 감상할 포인트입니다.",
    visualId: "draw-hotpot"
  }
];

/**
 * Key Experiences & Highlights
 */
const yunnanExperiencesData = [
  {
    title: "숭성사 삼탑 핵심 관람 & 얼하이 용감고도 호안 산책",
    city: "다리 D2 (08:30~14:15)",
    rating: "5.0 / 5.0",
    visualId: "icon-star"
  },
  {
    title: "서산 용문 절벽 석각 → 전지호 횡단 케이블카(滇池索道) 단방향",
    city: "쿤밍 D3 (10:00~14:30)",
    rating: "4.9 / 5.0",
    visualId: "icon-compass"
  },
  {
    title: "곤명노가 옛거리 산책 & 순청 B1 허마셴성 선물 쇼핑 120분",
    city: "쿤밍 D3 저녁 (17:15~21:00)",
    rating: "4.9 / 5.0",
    visualId: "icon-tag"
  },
  {
    title: "취호 수변 아침 산책 & 황공동가/문림가 카페 골목",
    city: "쿤밍 D4 오전 (09:30~11:20)",
    rating: "4.8 / 5.0",
    visualId: "icon-location"
  }
];

/**
 * Restaurant Schedule Mapping & 11월 Mushroom / Quarantine Caution Deck (from Food PPT v3 Slides 8~16)
 */
const yunnanReferenceDecks = [
  {
    title: "🍽️ 일차별 검증 식당 매칭 (다리 고성 · 쿤밍 노가 · 취호)",
    badge: "Food PPT Slide 12~15",
    items: [
      {
        name: "D1 저녁 · 진화샤오아메이 백족요리 (金花小阿妹 白族菜)",
        zh: "人民路 福安巷56号 (얼하이문 근처)",
        sub: "D1 저녁 1순위: 산라위(酸辣鱼)·박하 갈비튀김(薄荷炸排骨)·라오나이양위(老奶洋芋)·바오장더우푸(包浆豆腐). 야생버섯 훠궈 원할 시 고성 남문 뎬쥔야오(滇菌肴, 文献路86号) 대체."
      },
      {
        name: "D2 아침/점심 · 북문 시장 (北门菜市场) & 추이루예 (翠麓野)",
        zh: "고성 북문 / 西门村 红龙井 맞은편",
        sub: "아침 후보: 시더우펀(稀豆粉)+유탸오·시저우바바. 삼탑 관람 뒤 점심: 추이루예 백족 가정식(산라위·구파카오러우) 또는 런민루 얼쓰·량지미셴."
      },
      {
        name: "D3 저녁 · 이커인 마오루점 (一颗印) / 푸자오러우 성리탕점 (福照楼)",
        zh: "吉祥巷18~19号 / 云瑞西路36号",
        sub: "전통 가옥 정취+치궈지·와폔카오러우 1순위 이커인, 대기 시 푸자오러우(치궈지·이량 오리구이), 국수 선호 시 젠신위안(宝善街195号 궈차오미셴) 또는 윈핑펑웨이위안(더우화미셴)."
      },
      {
        name: "D3 노가 간식·커피 & 순청 B1 허마셴성 (盒马鲜生)",
        zh: "正义路64号 · 文明街34号 · 东风西路11号 B1",
        sub: "자화 셴화빙(嘉华鲜花饼 노가점 갓 구운 장미 파이) · 비둔 카페(比顿咖啡 보산 원두) → 저녁 식사 후 순청 B1 허마에서 뎬홍·윈난 커피·포장 간식 일괄 구매."
      },
      {
        name: "D4 아침/이른 점심 · 황궈수 포수바오 & 돤스샤오궈 (端仕小锅)",
        zh: "仓园巷(취호 서문) / 文林街74号",
        sub: "공항 출발 전 빠르게 나오는 한 끼: 문림가 선택 시 돤스샤오궈(샤오궈미셴·루얼쓰) 1순위, 여유 있을 때만 시러우(熙楼 翠湖北路100号)."
      }
    ]
  },
  {
    title: "🍄 11월 야생버섯 대처법 & 🛃 한국 반입 검역 주의사항",
    badge: "Food PPT Slide 6~9 · 16",
    items: [
      {
        name: "11월 야생버섯 훠궈의 실제 구성과 현명한 주문법",
        zh: "哪些是今天的鲜货，哪些是冻的？",
        sub: "11월 중순은 성수기(7~8월)가 지난 끝물(落潮)로 모둠 훠궈(일인 90~130元)에는 냉동·건조·재배 버섯이 섞입니다. 훠궈는 경험으로만 보고, 맛 중심이면 11월 제철 시작인 흑송로(黑松露 계란볶음·치궈지), 유지충(油鸡枞), 또는 오늘 들어온 신선한 지충·칭터우쥔 단품을 확인 후 주문하세요."
      },
      {
        name: "야생버섯 조리 안전 수칙 (타이머 20분 · 금주 · 가격 단위)",
        zh: "见手青 20분 이상 가열 · 음주 금지",
        sub: "젠서우칭(见手青·뉴간쥔) 등 버섯은 덜 익으면 중독 위험이 있어 식당 타이머(15~20분) 종료 전에는 국물도 먹지 않습니다. 버섯 요리와 술은 함께 마시지 않으며, 주문 전 가격 단위(인분 vs 접시 vs 两=50g)를 꼭 확인하세요."
      },
      {
        name: "다리 생피 (生皮) 비추천 & 매운맛·뜨거움·찬 음식 조절",
        zh: "生皮不要 · 微辣 / 免辣",
        sub: "덜 익힌 돼지고기 요리인 생피(生皮)는 기생충 위험이 있으므로 주문하지 않습니다. 산라위·샤오궈미셴은 기본이 매우므로 '微辣/免辣, 고추 따로(辣椒另外放)'로 요청하고, 량샤·빙시판 등 냉디저트는 11월엔 햇볕 있는 한낮에만 드세요."
      },
      {
        name: "한국 입국 검역 반입 불가 vs 상온 선물 가능 품목 구분",
        zh: "육류·유제품·생과일 반입 금지",
        sub: "❌ 현지에서만 먹을 것(반입 불가): 햄(선위화퇴·노든햄), 육포, 소시지, 유제품(카오루산·루빙 치즈), 생과일(진공포장이어도 검역 면제 아님). ✅ 추천 상온 선물: 개별 포장 셴화빙 상자, 뎬홍 잎차/티백, 윈난 커피 원두/드립백, 산자오가오(타마린드 젤리), 고기 성분 없는 밀봉 지쭝유(鸡枞油)."
      }
    ]
  }
];

/**
 * Practical Chinese Ordering & Travel Phrasebook (from Food PPT Slide 17 & Rail/Shopping Docs)
 */
const yunnanPhrasesData = [
  {
    tag: "맵기 조절 (식당 공통)",
    zh: "微辣 / 不辣，辣椒另外放。",
    py: "wei la / bu la, la jiao ling wai fang",
    ko: "조금만 맵게 / 안 맵게 해 주시고, 고추는 따로 주세요."
  },
  {
    tag: "야생버섯 신선도 확인",
    zh: "哪些是今天的鲜货，哪些是冻的？",
    py: "na xie shi jin tian de xian huo, na xie shi dong de?",
    ko: "어느 것이 오늘 들어온 신선한 버섯이고, 어느 것이 냉동인가요?"
  },
  {
    tag: "다리 카오루산 & 시저우바바",
    zh: "烤乳扇一个，要玫瑰酱。喜洲粑粑甜咸各一个，要热的。",
    py: "kao ru shan yi ge, yao mei gui jiang. xi zhou ba ba tian xian ge yi ge",
    ko: "카오루산 하나 장미 소스로, 시저우바바 단맛·짠맛 하나씩 뜨거운 걸로 주세요."
  },
  {
    tag: "쿤밍 샤오궈미셴 & 샤오얼콰이",
    zh: "小锅米线一碗，免辣，微酸。烧饵块一个，甜咸的，微辣。",
    py: "xiao guo mi xian yi wan, mian la, wei suan. shao er kuai yi ge, tian xian de",
    ko: "샤오궈미셴 한 그릇 안 맵고 살짝 새콤하게, 샤오얼콰이 하나 달고 짜게 덜 맵게 주세요."
  },
  {
    tag: "자화 셴화빙 (꽃파이)",
    zh: "鲜花饼要现烤玫瑰味，再要独立包装的礼盒。",
    py: "xian hua bing yao xian kao mei gui wei, zai yao du li bao zhuang de li he",
    ko: "지금 갓 구운 장미맛 꽃파이와, 개별 포장된 선물 상자도 주세요."
  },
  {
    tag: "뎬홍 (윈난 홍차) 구매",
    zh: "我想买云南红茶，滇红，不是普洱茶。有小包装吗？",
    py: "wo xiang mai yun nan hong cha, dian hong, bu shi pu er cha. you xiao bao zhuang ma?",
    ko: "보이차가 아니라 윈난 홍차인 '뎬홍'을 사고 싶어요. 소포장이 있나요?"
  },
  {
    tag: "윈난 커피 원두 · 드립백 구매",
    zh: "有云南咖啡豆或挂耳咖啡卖吗？烘焙日期是什么时候？",
    py: "you yun nan ka fei dou huo gua er ka fei mai ma? hong bei ri qi shi shen me shi hou?",
    ko: "윈난 커피 원두나 드립백 판매하나요? 로스팅 날짜가 언제인가요?"
  },
  {
    tag: "D1 공항 → 쿤밍역 북광장 택시",
    zh: "我们去昆明站北广场进站口，坐去大理的动车。三个人三件行李放得下吗？",
    py: "wo men qu kun ming zhan bei guang chang jin zhan kou... san jian xing li fang de xia ma?",
    ko: "다리행 열차 타러 쿤밍역 북광장 입구로 갑니다. 3명에 짐 1개씩인데 트렁크에 들어갈까요?"
  }
];

/**
 * Bilingual Place Name Directory (from 여행지_이름목록_20261031.md & PPT Slides 19~22)
 */
const yunnanPlaceDictionary = [
  { cat: "dali", step: "D1·D2 기본", ko: "다리 고성", zh: "大理古城", py: "Dali Gucheng" },
  { cat: "dali", step: "고성 세부 후보", ko: "다리 고성 남문", zh: "大理古城南门", py: "Dali Gucheng Nanmen" },
  { cat: "dali", step: "고성 세부 후보", ko: "복흥로", zh: "复兴路", py: "Fuxing Lu" },
  { cat: "dali", step: "고성 세부 후보", ko: "오화루", zh: "五华楼", py: "Wuhua Lou" },
  { cat: "dali", step: "D2 기본 (2.5h)", ko: "숭성사 삼탑", zh: "崇圣寺三塔", py: "Chongsheng Si Santa" },
  { cat: "dali", step: "D2 기본 (1h)", ko: "얼하이 호수", zh: "洱海", py: "Erhai" },
  { cat: "dali", step: "D2 호안 우선 후보", ko: "용감 고도 · 선착장", zh: "龙龛古渡 / 龙龛码头", py: "Longkan Gudu / Longkan Matou" },
  { cat: "dali", step: "D2 호안 대체 후보", ko: "재촌", zh: "才村", py: "Caicun" },
  { cat: "dali", step: "D2 검토 후보", ko: "백족 카오차 · 삼도차", zh: "白族烤茶 / 白族三道茶", py: "Baizu Kaocha / Baizu Sandaocha" },
  { cat: "xishan", step: "D3 기본", ko: "서산 · 용문", zh: "西山 / 龙门", py: "Xishan / Longmen" },
  { cat: "xishan", step: "D3 산 입구", ko: "고요 관광객센터", zh: "高峣游客中心", py: "Gaoyao Youke Zhongxin" },
  { cat: "xishan", step: "D3 환승 광장", ko: "섭이묘광장", zh: "聂耳墓广场", py: "Nie Er Mu Guangchang" },
  { cat: "xishan", step: "D3 기본 연결", ko: "전지호 · 전지호 케이블카", zh: "滇池 / 滇池索道", py: "Dianchi / Dianchi Suodao" },
  { cat: "xishan", step: "D3 구별 주의", ko: "용문 삭도 (산 내부 별개 시설)", zh: "龙门索道", py: "Longmen Suodao" },
  { cat: "xishan", step: "D3 A안 기준 후보", ko: "해경공원 · 해경대패", zh: "海埂公园 / 海埂大坝", py: "Haigeng Gongyuan / Haigeng Daba" },
  { cat: "xishan", step: "D3 C안 대안 후보", ko: "해경 동쪽 선착장 · 해홍습지", zh: "海埂东码头 / 海洪湿地", py: "Haigeng Dong Matou / Haihong Shidi" },
  { cat: "kunming", step: "D3 기본 (45분)", ko: "곤명노가 · 쿤밍 옛거리", zh: "昆明老街", py: "Kunming Laojie" },
  { cat: "kunming", step: "노가 세부 골목", ko: "문명가 · 전왕가 · 광화가", zh: "文明街 / 钱王街 / 光华街", py: "Wenming Jie / Qianwang Jie / Guanghua Jie" },
  { cat: "kunming", step: "D3 기본 쇼핑 (2h)", ko: "순청 쇼핑센터", zh: "顺城购物中心", py: "Shuncheng Gouwu Zhongxin" },
  { cat: "kunming", step: "D3 기본 마트", ko: "허마셴성 순청점 (B1)", zh: "盒马鲜生（顺城店）", py: "Hema Xiansheng (Shuncheng Dian)" },
  { cat: "kunming", step: "D3 야간 선택 블록", ko: "두난 꽃시장", zh: "斗南花市", py: "Dounan Huashi" },
  { cat: "kunming", step: "D4 기본 (45분)", ko: "취호 공원", zh: "翠湖", py: "Cuihu" },
  { cat: "kunming", step: "D4 골목 후보 1", ko: "황공동가", zh: "黄公东街", py: "Huanggong Dong Jie" },
  { cat: "kunming", step: "D4 골목 후보 2", ko: "문림가 · 문화항", zh: "文林街 / 文化巷", py: "Wenlin Jie / Wenhua Xiang" },
  { cat: "transport", step: "공항 출발·도착", ko: "쿤밍 창수이국제공항", zh: "昆明长水国际机场", py: "Kunming Changshui Guoji Jichang" },
  { cat: "transport", step: "철도역 (구별 필수)", ko: "쿤밍역 / 쿤밍남역 / 다리역", zh: "昆明站 / 昆明南站 / 大理站", py: "Kunming Zhan / Kunming Nan Zhan / Dali Zhan" },
  { cat: "transport", step: "다리 1박 · 쿤밍 2박 숙소", ko: "다리 서위 객잔(남문) / 쿤밍 리바이 호텔", zh: "大理舍予隐秘花园客栈(南门新村66号) / 昆明丽柏(永安路49号)", py: "Dali Sheyu Kezhan / Kunming Libai" }
];

/**
 * Interactive Yunnan Map Nodes (ViewBox 840 x 440)
 * Left cluster: Dali (Cangshan, Three Pagodas, Dali Old Town/Wolan, Erhai Longkan/Caicun, Dali Station)
 * Right cluster: Kunming (Kunming Station/Libai, Cuihu/Alleys, Old Street/Shuncheng, Xishan/Longmen, Haigeng, Haihong, Dounan, Airport, Shilin)
 */
const YUNNAN_MAP_NODES = {
  three_pagodas: {
    id: "three_pagodas",
    x: 115,
    y: 115,
    label: "숭성사 삼탑",
    sub: "崇圣寺三塔 · D2 오전 핵심 2.5h",
    isHub: false
  },
  dali_oldtown: {
    id: "dali_oldtown",
    x: 135,
    y: 195,
    label: "다리 고성·서위",
    sub: "大理舍予隐秘花园客栈(南门新村66号) · D1 숙박",
    isHub: true
  },
  erhai_longkan: {
    id: "erhai_longkan",
    x: 225,
    y: 190,
    label: "얼하이 용감/재촌",
    sub: "洱海 龙龛古渡/才村 · D2 호안 1h",
    isHub: false
  },
  dali_station: {
    id: "dali_station",
    x: 195,
    y: 300,
    label: "다리역 (大理站)",
    sub: "D1 17:54 도착 · D2 19:30 출발",
    isHub: true
  },
  km_station: {
    id: "km_station",
    x: 545,
    y: 235,
    label: "쿤밍역·리바이 호텔",
    sub: "昆明站·丽柏酒店(永安路49号) · 2박 거점",
    isHub: true
  },
  cuihu_alley: {
    id: "cuihu_alley",
    x: 510,
    y: 115,
    label: "취호·황공동가·문림가",
    sub: "翠湖 + 황공동가/문림가 · D4 오전",
    isHub: false
  },
  km_oldstreet: {
    id: "km_oldstreet",
    x: 565,
    y: 165,
    label: "곤명노가·순청 허마",
    sub: "昆明老街·顺城盒马 · D3 저녁·쇼핑 2h",
    isHub: false
  },
  xishan_longmen: {
    id: "xishan_longmen",
    x: 430,
    y: 285,
    label: "서산 용문·케이블카",
    sub: "西山龙门·滇池索道 · D3 오전 90분",
    isHub: false
  },
  haigeng_A: {
    id: "haigeng_A",
    x: 495,
    y: 335,
    label: "A 해경공원·해경대패",
    sub: "海埂公园/大坝 · D3 가까운 호안 40분",
    isHub: false
  },
  haihong_C: {
    id: "haihong_C",
    x: 565,
    y: 365,
    label: "C 동쪽해변·해홍습지",
    sub: "海埂东码头/海洪湿地 · D3 대안 60~90분",
    isHub: false
  },
  dounan_market: {
    id: "dounan_market",
    x: 655,
    y: 335,
    label: "두난 꽃시장 (야간)",
    sub: "斗南花市 · D3 별도 야간 선택 후보",
    isHub: false
  },
  kmg_airport: {
    id: "kmg_airport",
    x: 720,
    y: 120,
    label: "쿤밍 창수이공항",
    sub: "昆明长水国际机场 · D1 도착 / D4 그룹별 출발",
    isHub: true
  },
  shilin_karst: {
    id: "shilin_karst",
    x: 765,
    y: 255,
    label: "석림 (2안 보존본)",
    sub: "石林风景区 · 2안 D2 대석림·소석림 3h",
    isHub: false
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const esc = window.TravelRecipeCore
    ? window.TravelRecipeCore.escapeHtml
    : (v) => String(v ?? "");

  let activePlanKey = "plan1b";
  let activeDayIndex = 0;
  let activeOptionKey = "d1-base";
  let activeDictFilter = "all";

  const yunnanPack = window.DESTINATION_PACKS ? window.DESTINATION_PACKS.dali_kunming : null;
  if (yunnanPack) {
    if (Array.isArray(yunnanPack.extraDecks)) {
      yunnanReferenceDecks.push(...yunnanPack.extraDecks);
    }
    if (Array.isArray(yunnanPack.extraShopDict)) {
      yunnanPlaceDictionary.push(...yunnanPack.extraShopDict);
    }
  }

  const yunnanRealMapCtrl = (window.TravelMapEngine && yunnanPack)
    ? window.TravelMapEngine.mountInteractiveMap({
        mountEl: document.getElementById("yunnanRealMapMount"),
        schematicEl: document.getElementById("yunnanSchematicContainer"),
        omitHeader: true,
        uid: "yn",
        pack: yunnanPack
      })
    : null;

  /**
   * 1. Render Interactive Yunnan SVG + Real Leaflet Map
   */
  function renderYunnanMap(routeNodeIds = [], summaryText = "") {
    if (yunnanRealMapCtrl) {
      yunnanRealMapCtrl.setRoute(routeNodeIds, summaryText);
    }
    const svg = document.getElementById("yunnanMapSvg");
    const tooltip = document.getElementById("mapNodeTooltip");
    if (!svg) return;

    const coords = routeNodeIds
      .map((id) => YUNNAN_MAP_NODES[id])
      .filter(Boolean);

    const activePathD = coords.length > 1
      ? coords.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`).join(" ")
      : "";

    // Background reference connections
    const bgLines = [
      ["kmg_airport", "km_station"],
      ["km_station", "dali_station"],
      ["dali_station", "dali_oldtown"],
      ["dali_oldtown", "three_pagodas"],
      ["dali_oldtown", "erhai_longkan"],
      ["km_station", "xishan_longmen"],
      ["xishan_longmen", "haigeng_A"],
      ["haigeng_A", "haihong_C"],
      ["km_station", "km_oldstreet"],
      ["km_oldstreet", "cuihu_alley"],
      ["km_station", "dounan_market"],
      ["km_station", "shilin_karst"]
    ];

    const bgPathsMarkup = bgLines
      .map(([a, b]) => {
        const na = YUNNAN_MAP_NODES[a];
        const nb = YUNNAN_MAP_NODES[b];
        return `<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" class="map-route-bg" />`;
      })
      .join("");

    const nodesMarkup = Object.values(YUNNAN_MAP_NODES)
      .map((node) => {
        const isInRoute = routeNodeIds.includes(node.id);
        const stateClass = isInRoute ? "route-node-active" : "route-node-dimmed";
        const circleClass = node.isHub ? "map-node-circle start-node" : "map-node-circle";
        const pulseMarkup = isInRoute
          ? `<circle cx="${node.x}" cy="${node.y}" r="10" class="map-node-pulse" />`
          : "";
        const stepOrder = routeNodeIds.indexOf(node.id);
        const orderBadge = stepOrder >= 0 ? `[${stepOrder + 1}] ` : "";

        return `
          <g class="map-node-group ${stateClass}"
             data-node-id="${esc(node.id)}"
             tabindex="0"
             role="button"
             aria-label="${esc(node.label)} - ${esc(node.sub)}">
            ${pulseMarkup}
            <circle cx="${node.x}" cy="${node.y}" r="${node.isHub ? 9 : 7}" class="${circleClass}" />
            <text x="${node.x}" y="${node.y - 14}" class="map-node-text">${esc(orderBadge + node.label)}</text>
          </g>
        `;
      })
      .join("");

    svg.innerHTML = `
      <!-- Region Zone Backdrops -->
      <rect x="35" y="45" width="255" height="335" rx="18" fill="hsla(172, 82%, 44%, 0.05)" stroke="hsla(172, 82%, 44%, 0.2)" stroke-dasharray="4 4" />
      <text x="162" y="72" class="map-node-text">🏔️ 다리 권역 (大理 · 창산 & 얼하이)</text>

      <rect x="390" y="45" width="415" height="360" rx="18" fill="hsla(28, 90%, 56%, 0.05)" stroke="hsla(28, 90%, 56%, 0.2)" stroke-dasharray="4 4" />
      <text x="595" y="72" class="map-node-text">🌸 쿤밍 권역 (昆明 · 서산·전지호 & 도심)</text>

      <!-- Erhai Lake & Dianchi Water Shapes -->
      <ellipse cx="215" cy="195" rx="28" ry="62" fill="hsla(190, 80%, 50%, 0.14)" stroke="hsla(190, 80%, 50%, 0.35)" />
      <ellipse cx="495" cy="345" rx="58" ry="34" fill="hsla(190, 80%, 50%, 0.14)" stroke="hsla(190, 80%, 50%, 0.35)" />

      <!-- High-Speed Rail Label -->
      <text x="342" y="255" class="map-node-text">🚄 도시간 고속열차 (약 2시간)</text>

      ${bgPathsMarkup}
      ${activePathD ? `<path d="${activePathD}" class="map-route-active" />` : ""}
      ${nodesMarkup}
    `;

    // Bind Node Hover / Focus / Click / Keyboard Events
    svg.querySelectorAll(".map-node-group").forEach((grp) => {
      const nodeId = grp.getAttribute("data-node-id");
      const info = YUNNAN_MAP_NODES[nodeId];
      if (!info || !tooltip) return;

      const showTip = () => {
        tooltip.textContent = `📍 ${info.label}: ${info.sub}`;
        tooltip.classList.add("visible");
      };
      const hideTip = () => {
        tooltip.classList.remove("visible");
      };

      grp.addEventListener("mouseenter", showTip);
      grp.addEventListener("mouseleave", hideTip);
      grp.addEventListener("focus", showTip);
      grp.addEventListener("blur", hideTip);
      grp.addEventListener("click", showTip);
      grp.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          showTip();
        }
      });
    });
  }

  /**
   * 2. Render Option Switcher Tabs for Current Day
   */
  function renderDayOptionSwitcher(dayData) {
    const wrapper = document.getElementById("optionSwitcherContainer");
    const tabGroup = document.getElementById("optionTabGroup");
    const labelEl = document.getElementById("optionSwitcherLabel");
    const tooltip = document.getElementById("mapNodeTooltip");
    if (!wrapper || !tabGroup || !dayData) return;

    const options = dayData.options || [];
    if (options.length === 0) {
      wrapper.hidden = true;
      return;
    }

    wrapper.hidden = false;
    labelEl.textContent = `${dayData.dayNum} (${dayData.date}) 동선 & 선택지 시뮬레이터:`;
    tabGroup.innerHTML = "";

    const activeOpt = options.find((o) => o.key === activeOptionKey) || options[0];
    activeOptionKey = activeOpt.key;

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `weather-btn ${opt.key === activeOptionKey ? "active" : ""}`;
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        activeOptionKey = opt.key;
        tabGroup.querySelectorAll(".weather-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderYunnanMap(opt.routeNodes, opt.summary);
        highlightFatigueRow(activeDayIndex, activeOptionKey);
        if (tooltip && opt.summary) {
          tooltip.textContent = `💡 ${opt.summary}`;
          tooltip.classList.add("visible");
        }
      });
      tabGroup.appendChild(btn);
    });

    renderYunnanMap(activeOpt.routeNodes, activeOpt.summary);
    if (tooltip && activeOpt.summary) {
      tooltip.textContent = `💡 ${activeOpt.summary}`;
      tooltip.classList.add("visible");
    }
  }

  /**
   * 3. Render & Sync Movement Fatigue / Buffer Matrix Table
   */
  function highlightFatigueRow(dayIdx, optKey) {
    const tbody = document.getElementById("fatigueTableBody");
    if (!tbody) return;
    tbody.querySelectorAll("tr").forEach((tr) => {
      const rDay = Number(tr.getAttribute("data-day-index"));
      const rOpt = tr.getAttribute("data-opt-key");
      const isMatch = rDay === dayIdx && (rOpt === optKey || rDay !== 2);
      tr.classList.toggle("active-row", isMatch);
    });
  }

  function renderFatigueTable(planData) {
    const tbody = document.getElementById("fatigueTableBody");
    const badgeEl = document.getElementById("fatiguePlanBadge");
    if (!tbody || !planData) return;

    if (badgeEl && planData.fatigueBadge) {
      badgeEl.textContent = planData.fatigueBadge;
    }

    tbody.innerHTML = "";
    (planData.fatigueRows || []).forEach((row) => {
      const tr = document.createElement("tr");
      tr.setAttribute("data-day-index", String(row.dayIndex));
      tr.setAttribute("data-opt-key", row.optionKey);
      tr.setAttribute("tabindex", "0");
      tr.setAttribute("role", "button");
      tr.setAttribute("aria-label", `${row.dayLabel} ${row.route} ${row.evalText}`);

      tr.innerHTML = `
        <td class="fatigue-td-day">${esc(row.dayLabel)}</td>
        <td class="fatigue-td-route">${esc(row.route)}</td>
        <td><span class="eval-badge ${esc(row.evalClass)}">${esc(row.evalText)}</span></td>
        <td class="fatigue-td-note">${esc(row.note)}</td>
      `;

      const activateRow = () => {
        activeDayIndex = row.dayIndex;
        activeOptionKey = row.optionKey;
        const dayCards = document.querySelectorAll("#dayCardsContainer .day-card");
        dayCards.forEach((c, idx) => c.classList.toggle("active", idx === activeDayIndex));
        const targetDay = planData.days[activeDayIndex];
        if (targetDay && window.TravelRecipeCore) {
          window.TravelRecipeCore.renderActiveDayTimeline(targetDay);
          renderDayOptionSwitcher(targetDay);
        }
        highlightFatigueRow(activeDayIndex, activeOptionKey);
      };

      tr.addEventListener("click", activateRow);
      tr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateRow();
        }
      });

      tbody.appendChild(tr);
    });

    highlightFatigueRow(activeDayIndex, activeOptionKey);
  }

  /**
   * 4. Render Restaurant Schedule & Wild Mushroom / Quarantine Caution Decks
   */
  function renderReferenceDecks() {
    const container = document.getElementById("restaurantAndCautionContainer");
    if (!container) return;
    container.innerHTML = "";

    yunnanReferenceDecks.forEach((deck) => {
      const card = document.createElement("article");
      card.className = "yunnan-info-card";

      const listHtml = deck.items
        .map(
          (item) => `
          <li class="yunnan-list-item">
            <div class="yunnan-item-top">
              <span class="yunnan-item-name">${esc(item.name)}</span>
              <span class="yunnan-item-zh">${esc(item.zh)}</span>
            </div>
            <p class="yunnan-item-sub">${esc(item.sub)}</p>
          </li>
        `
        )
        .join("");

      card.innerHTML = `
        <div class="yunnan-info-header">
          <h3 class="yunnan-info-title">${esc(deck.title)}</h3>
          <span class="stats-badge stats-badge-accent">${esc(deck.badge)}</span>
        </div>
        <ul class="yunnan-list">
          ${listHtml}
        </ul>
      `;
      container.appendChild(card);
    });
  }

  /**
   * 5. Render Ordering Phrasebook & Filterable Place Name Dictionary
   */
  function renderPhrasebook() {
    const container = document.getElementById("phrasebookContainer");
    if (!container) return;
    container.innerHTML = "";

    yunnanPhrasesData.forEach((p) => {
      const card = document.createElement("article");
      card.className = "phrase-card";
      card.innerHTML = `
        <span class="phrase-tag">${esc(p.tag)}</span>
        <div class="phrase-zh">${esc(p.zh)}</div>
        <div class="phrase-py">${esc(p.py)}</div>
        <div class="phrase-ko">${esc(p.ko)}</div>
      `;
      container.appendChild(card);
    });
  }

  function renderPlaceDictionary(filterKey = "all") {
    const tbody = document.getElementById("placeDictTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";

    const filtered = filterKey === "all"
      ? yunnanPlaceDictionary
      : yunnanPlaceDictionary.filter((item) => item.cat === filterKey);

    filtered.forEach((row) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="fatigue-td-note">${esc(row.step)}</td>
        <td class="fatigue-td-day">${esc(row.ko)}</td>
        <td class="fatigue-td-route">${esc(row.zh)}</td>
        <td class="fatigue-td-note">${esc(row.py)}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  /**
   * 6. Switch Active Plan (1B vs Plan 2)
   */
  function activatePlan(planKey) {
    const planData = yunnanPlansData[planKey];
    if (!planData || !window.TravelRecipeCore) return;

    activePlanKey = planKey;
    activeDayIndex = 0;
    activeOptionKey = planData.days[0]?.routeKey || "";

    // Update Hero & Stats
    const heroSubtitle = document.getElementById("heroSubtitle");
    const heroTitle = document.getElementById("heroTitle");
    const heroDesc = document.getElementById("heroDesc");
    const metaTagsContainer = document.getElementById("cityMetaTags");

    if (heroSubtitle) heroSubtitle.textContent = planData.subtitle;
    if (heroTitle) heroTitle.textContent = planData.title;
    if (heroDesc) heroDesc.textContent = planData.desc;

    if (metaTagsContainer && Array.isArray(planData.metaTags)) {
      metaTagsContainer.innerHTML = planData.metaTags
        .map(
          (t) => `<span class="meta-tag"><span class="icon">${esc(t.icon)}</span> ${esc(t.text)}</span>`
        )
        .join("");
    }

    const statsBadge = document.getElementById("statsBadge");
    const statsSummary = document.getElementById("statsSummary");
    const statDays = document.getElementById("statDays");
    const statStyle = document.getElementById("statStyle");

    if (statsBadge) statsBadge.textContent = planData.stats.badge;
    if (statsSummary) statsSummary.textContent = planData.stats.summary;
    if (statDays) statDays.textContent = planData.stats.duration;
    if (statStyle) statStyle.textContent = planData.stats.style;

    // Initialize Standard Planner with onDaySelect hook
    window.TravelRecipeCore.initStandardPlanner(
      {
        ...planData,
        foods: yunnanFoodsData,
        experiences: yunnanExperiencesData
      },
      {
        onDaySelect: (day, idx) => {
          activeDayIndex = idx;
          activeOptionKey = day.routeKey || (day.options && day.options[0]?.key) || "";
          renderDayOptionSwitcher(day);
          highlightFatigueRow(activeDayIndex, activeOptionKey);
        }
      }
    );

    renderFatigueTable(planData);
    renderDayOptionSwitcher(planData.days[0]);
  }

  // Bind Plan Switcher Buttons
  const btnPlan1B = document.getElementById("btnPlan1B");
  const btnPlan2 = document.getElementById("btnPlan2");
  if (btnPlan1B && btnPlan2) {
    btnPlan1B.addEventListener("click", () => {
      btnPlan1B.classList.add("active");
      btnPlan1B.setAttribute("aria-selected", "true");
      btnPlan2.classList.remove("active");
      btnPlan2.setAttribute("aria-selected", "false");
      activatePlan("plan1b");
    });

    btnPlan2.addEventListener("click", () => {
      btnPlan2.classList.add("active");
      btnPlan2.setAttribute("aria-selected", "true");
      btnPlan1B.classList.remove("active");
      btnPlan1B.setAttribute("aria-selected", "false");
      activatePlan("plan2");
    });
  }

  // Bind Place Dictionary Filter Buttons
  document.querySelectorAll("[data-dict-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDictFilter = btn.getAttribute("data-dict-filter") || "all";
      document.querySelectorAll("[data-dict-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPlaceDictionary(activeDictFilter);
    });
  });

  // Initial Boot
  renderReferenceDecks();
  renderPhrasebook();
  renderPlaceDictionary("all");
  activatePlan("plan1b");
});
