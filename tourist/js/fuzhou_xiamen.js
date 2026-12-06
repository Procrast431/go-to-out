/**
 * ==========================================================================
 * FUZHOU · XIAMEN 3-NIGHT INTEGRATED TRAVEL RECIPE (js/fuzhou_xiamen.js)
 * Locked-in Structure:
 * - Flights: ICN -> FOC T2 (22:25) / FOC T2 (15:00) -> ICN
 * - Accommodation: 3 consecutive nights in 1 Fuzhou hotel (Zero repacking!)
 *   - Base Switcher: RongTang Hotel (Downtown Nanmendou) vs Lucky Hotel (Fuzhou Stn)
 * - Day 0: Late T2 Arrival -> Didi -> Check-in (~00:15)
 * - Day 1: Fuzhou Full Day (Sanfang Qixiang -> Min Lunch -> Fudao/Tea -> Yantaishan -> Shangxiahang)
 * - Day 2: Xiamen 11h Luggage-Free HSR Raid (07:45 -> 21:30, Train Naps + 18:00 Lundu Shortcut)
 * - Day 3: Slow Recovery Morning in Fuzhou -> Binhai Express Line F1 -> FOC T2 (15:00)
 * ==========================================================================
 */

const fujianPlansData = {
  rongtang: {
    id: "fujian-rongtang",
    subtitle: "FUZHOU · XIAMEN / 福州 · 厦门 (ICN ↔ FOC T2 직항 · 룽탕 호텔 3연박)",
    title: "푸저우·샤먼 3박 4일 통합 트래블 레시피 (룽탕 호텔 베이스)",
    desc: "푸저우 구도심 구러우구(난먼더우역 도보 5~8분, 삼방칠항 도보권)에 위치한 룽탕 호텔에서 짐 이동 없이 3연박하는 플랜입니다. 특히 느긋한 Day 1·Day 3 아침에 문을 나서자마자 전통 조식 골목과 삼방칠항을 걸어서 즐길 수 있어 여행 감성이 가장 좋습니다.",
    metaTags: [
      { icon: "🏨", text: "룽탕 호텔 3연박 (난먼더우·삼방칠항)" },
      { icon: "✈️", text: "ICN↔FOC T2 (22:25 도착 / 15:00 출발)" },
      { icon: "🚄", text: "Day 2 샤먼 07:45~21:30 무짐 고속철" },
      { icon: "🚇", text: "Day 3 둥먼역→빈하이 쾌선 F1 (38~45m)" }
    ],
    stats: {
      badge: "룽탕 호텔 3연박 · 도심 감성",
      summary: "룽탕 호텔(花园路17号)은 삼방칠항과 전통 조식 거리를 도보로 누비기 최적입니다. Day 2 아침은 지하철 1호선(12분), 밤 23:10 복귀는 디디(약 18위안)로 편하게 연결하며, Day 3은 느긋하게 조식·산책 후 둥먼역에서 F1 쾌선으로 공항에 갑니다.",
      duration: "3박 (실속 2.5일)",
      style: "도심 워킹 + 무짐 고속철"
    },
    fatigueBadge: "룽탕 베이스 · 도보 산책 최상 + D3 느긋한 회복",
    fatigueRows: [
      {
        dayIndex: 0,
        optionKey: "d0-arrive",
        dayLabel: "Day 0 · 야간입국",
        route: "FOC T2 착륙(22:25) → 입국·수하물(~23:10) → 디디(50분) → 룽탕 호텔(~00:15)",
        evalText: "🟢 직행 택시 · 무리 없음",
        evalClass: "green",
        note: "빈하이 쾌선 F1은 22:30 막차이므로 입국 후 바로 디디/공식 택시 이용 (야간할증 포함 120~180위안)"
      },
      {
        dayIndex: 1,
        optionKey: "d1-active",
        dayLabel: "Day 1 · 푸저우",
        route: "도보 조식·삼방칠항 → 민차이 점심 → 푸다오·서호(또는 차관) → 연태산 → 해방교 → 상하항",
        evalText: "🟢 늦은 기상 · 남하 동선",
        evalClass: "green",
        note: "09:00 여유롭게 시작해 북→남으로 겹침 없이 이동. 피곤하면 오후 푸다오 대신 재스민 티하우스 휴식 선택"
      },
      {
        dayIndex: 2,
        optionKey: "d2-gulangyu-sunset",
        dayLabel: "Day 2 · 샤먼(A/B)",
        route: "07:45 HSR(낮잠) → 팔시 → 사포웨이·해변 → 구랑위(14~18시) → 18시 룬두 페리 → 중산로 → 21:30 HSR",
        evalText: "🟡 16시간 집중 · 열차 낮잠",
        evalClass: "yellow",
        note: "짐 없이 고속열차 왕복(편도 1h40m 취침 가능). 18:00(동계) 이후 페리는 중산로 앞 룬두 부두에 직결"
      },
      {
        dayIndex: 3,
        optionKey: "d3-slow",
        dayLabel: "Day 3 · 귀국오전",
        route: "08:45 느긋한 기상·조식·기념품 → 11:15 체크아웃 → 둥먼역 디디 → F1 공항선(11:35~12:20) → FOC T2",
        evalText: "🟢 2h 35m 여유 · 스트레스 0",
        evalClass: "green",
        note: "전날 샤먼 일정 피로를 푸는 느린 오전. 12:25 공항 T2 도착으로 15:00 인천행 수속 여유 충분"
      }
    ],
    days: buildDaysForBase("rongtang")
  },
  lucky: {
    id: "fujian-lucky",
    subtitle: "FUZHOU · XIAMEN / 福州 · 厦门 (ICN ↔ FOC T2 직항 · 럭키 호텔 3연박)",
    title: "푸저우·샤먼 3박 4일 통합 트래블 레시피 (럭키 호텔 베이스)",
    desc: "푸저우 기차역·지하철 1호선·공항 쾌선 F1 시종착역에서 도보 5분 거리에 있는 럭키 호텔(화린루373호)에서 3연박하는 효율 극대화 플랜입니다. Day 2 새벽 출발·23:10 심야 귀환과 Day 3 공항 이동 시 택시나 환승 없이 걸어서 5분 만에 컷할 수 있습니다.",
    metaTags: [
      { icon: "🏨", text: "럭키 호텔 3연박 (푸저우역 도보 5분)" },
      { icon: "✈️", text: "ICN↔FOC T2 (22:25 도착 / 15:00 출발)" },
      { icon: "🚄", text: "Day 2 기차역 도보 5분 왕복 (심야 택시 0)" },
      { icon: "🚇", text: "Day 3 F1 시종착역 직결 (38~45m)" }
    ],
    stats: {
      badge: "럭키 호텔 3연박 · 철도·공항 허브",
      summary: "럭키 호텔(华林路373号, 2024년 리뉴얼)은 역 K출구 도보 1~5분으로 Day 2 샤먼 07:45/23:10 고속철과 Day 3 빈하이 쾌선 F1 탑승이 압도적으로 편합니다. 시내 이동은 1호선 4정거장(10분)이면 바로 삼방칠항입니다.",
      duration: "3박 (실속 2.5일)",
      style: "환승 제로 + 초고효율 허브"
    },
    fatigueBadge: "럭키 베이스 · 역/공항 5분 도보 · 환승 제로",
    fatigueRows: [
      {
        dayIndex: 0,
        optionKey: "d0-arrive",
        dayLabel: "Day 0 · 야간입국",
        route: "FOC T2 착륙(22:25) → 입국·수하물(~23:10) → 디디(45~50분) → 럭키 호텔(~00:10)",
        evalText: "🟢 직행 택시 · 무료 야식/고층 요청",
        evalClass: "green",
        note: "역세권 도로변 소음 대비 고층·안쪽 객실 사전 요청 권장 (호텔 내 귀마개 비치, 무료 야간 죽 서비스)"
      },
      {
        dayIndex: 1,
        optionKey: "d1-active",
        dayLabel: "Day 1 · 푸저우",
        route: "1호선(4정거장) 삼방칠항 → 조식·민차이 → 푸다오·서호 → 연태산 → 해방교 → 상하항 → 1호선 복귀",
        evalText: "🟢 지하철 1호선 일직선",
        evalClass: "green",
        note: "푸저우역↔둥제커우(삼방칠항)↔다다오(상하항)이 모두 지하철 1호선 단일 노선으로 연결되어 이동이 직관적"
      },
      {
        dayIndex: 2,
        optionKey: "d2-gulangyu-sunset",
        dayLabel: "Day 2 · 샤먼(A/B)",
        route: "도보 5분→07:45 HSR(낮잠) → 팔시·사포웨이 → 구랑위 → 18시 룬두 페리 → 중산로 → 21:30 HSR → 도보 5분 취침",
        evalText: "🟡 16시간 집중 · 심야 도보 5분 컷",
        evalClass: "yellow",
        note: "23:10 푸저우역 도착 후 택시 잡을 필요 없이 걸어서 5분 만에 바로 취침 가능한 것이 최대 장점"
      },
      {
        dayIndex: 3,
        optionKey: "d3-slow",
        dayLabel: "Day 3 · 귀국오전",
        route: "08:45 기상 · 무료 조식/1호선 산책 → 11:20 체크아웃 → 도보 5분 F1 시종착(11:35~12:15) → FOC T2",
        evalText: "🟢 2h 40m 여유 · 시종착 좌석 확보",
        evalClass: "green",
        note: "캐리어 끌고 환승할 필요 없이 도보 5분 후 F1 시종착역에서 대역 쾌차(38분) 타고 T2 B출구로 직행"
      }
    ],
    days: buildDaysForBase("lucky")
  }
};

function buildDaysForBase(baseKey) {
  const isLucky = baseKey === "lucky";
  const hotelName = isLucky ? "럭키 호텔 (福州好运酒店)" : "룽탕 호텔 (福州榕棠酒店)";
  const hotelShort = isLucky ? "럭키 호텔" : "룽탕 호텔";

  return [
    {
      id: `${baseKey}-d0`,
      dayNum: "Day 0",
      date: "입국 밤 (1박)",
      location: "FOC T2 → 푸저우 숙소",
      theme: "22:25 국제선 T2 도착 · 디디 직행 후 1숙소 3연박 시작",
      intensity: "낮음 (심야 이동)",
      badge: "22:25 도착 · 3연박 체크인",
      rainyPlan: "☔ 연착·심야 대비: 항공편이 23:30 이후로 지연되더라도 24시간 프런트가 운영됩니다. 반드시 예약 직후 Trip.com 메시지로 '외국인 여권 심야(~00:30) 체크인'을 확정해 두세요.",
      routeKey: "d0-arrive",
      options: [
        {
          key: "d0-arrive",
          label: "🚕 22:25 FOC T2 착륙 → 심야 디디 직행",
          routeNodes: ["foc_t2", "fz_hotel"],
          summary: "빈하이 쾌선 F1 막차(22:30) 이후 출국하므로, 입국 심사 후 디디(Didi) 또는 공식 택시 승강장에서 바로 호텔로 직행합니다 (45~55분, 약 120~180위안)."
        }
      ],
      timeline: [
        {
          time: "22:25 ~ 23:10",
          name: "푸저우 창러국제공항 제2터미널(T2) 도착 & 입국 수속",
          status: "famous",
          statusLabel: "2026 신규 T2",
          desc: "2026년 9월 개항한 T2 국제선 구역으로 입국합니다. 입국 심사, 지문 등록, 수하물 수취까지 약 40~50분 소요되며, 유심/이심 및 알리페이(Alipay) 데이터 연결을 확인합니다.",
          visualId: "draw-gzairport",
          location: "福州长乐国际机场 T2",
          cost: "직항 입국"
        },
        {
          time: "23:15 ~ 00:10",
          name: `디디(Didi) 또는 공식 택시로 ${hotelShort} 직행`,
          status: "famous",
          statusLabel: "심야 이동",
          desc: "공항 공항철도(F1선)는 22:30에 운행이 종료됩니다. 호객꾼(사설 흑차)은 피하고 알리페이 내 Didi 미니앱 호출 또는 터미널 공식 택시 승강장을 이용하세요. 야간 도로가 한산해 45~55분이면 도착합니다.",
          visualId: "draw-skyline",
          location: isLucky ? "FOC T2 → 华林路373号 (푸저우역)" : "FOC T2 → 花园路17号 (난먼더우)",
          cost: "약 120~180위안 (23시 이후 야간할증 20% + 통행료 포함)"
        },
        {
          time: "00:10 ~ 00:30",
          name: `${hotelName} 체크인 & 3연박 세팅`,
          status: "famous",
          statusLabel: "짐 분리 0회",
          desc: "3일 내내 짐을 다시 싸거나 옮길 필요 없이 캐리어를 편하게 펼쳐두고 바로 취침합니다. 다음 날(Day 1) 알람 없이 08:30 전후로 느긋하게 일어납니다.",
          visualId: "draw-badaguan",
          location: isLucky ? "푸저우역 도보 5분" : "난먼더우역 도보 5~8분",
          cost: "3연박 통합 숙박"
        }
      ]
    },
    {
      id: `${baseKey}-d1`,
      dayNum: "Day 1",
      date: "푸저우 풀데이 (2박)",
      location: "삼방칠항 · 연태산 · 상하항",
      theme: "푸저우 북→남 원패스 시티워크 & 민차이(闽菜) 미식 정복",
      intensity: "중간 (부드러운 템포)",
      badge: "푸저우 핵심 + 민강 야경",
      rainyPlan: "☔ 우천 시 대안: 오후 푸다오 숲길 대신 삼방칠항 내 실내 찻집(재스민 차 시음)이나 임칙서기념관(林则徐纪念馆)을 관람하고, 저녁에는 상하항 대형 실내 식당(신루자/쥐춘위안) 중심으로 동선을 조정합니다.",
      routeKey: "d1-active",
      options: [
        {
          key: "d1-active",
          label: "🌲 액티브 추천 (오후 푸다오 3호문 숲길 + 서호공원 포함)",
          routeNodes: ["fz_hotel", "sanfang", "fudao", "yantaishan", "shangxiahang", "fz_hotel"],
          summary: "삼방칠항 오전 산책 & 민차이 점심 후, 공중 철제 숲길 '푸다오(福道)'와 서호공원을 걷고 남쪽 연태산·해방교·상하항 야경으로 이어지는 알찬 북→남 루트입니다."
        },
        {
          key: "d1-chill",
          label: "🍵 여유 버전 (오후 푸저우 재스민 차관 휴식 선택)",
          routeNodes: ["fz_hotel", "sanfang", "yantaishan", "shangxiahang", "fz_hotel"],
          summary: "전날 야간 비행 피로가 남았을 때 추천! 푸다오를 생략하고 삼방칠항 인근 전통 다관에서 푸저우 명물 재스민차(茉莉花茶)로 체력을 비축한 뒤 연태산 노을로 넘어갑니다."
        }
      ],
      timeline: [
        {
          time: "09:00 ~ 09:50",
          name: "푸저우 전통 아침 식사 (柴火锅边糊 · 同利肉燕 · 永和鱼丸)",
          status: "famous",
          statusLabel: "로컬 조식",
          desc: isLucky
            ? "지하철 1호선으로 4정거장(10분, 둥제커우역 하차) 이동해 삼방칠항·다밍루(大明路) 인근 노포에서 조식을 시작합니다. 조개 육수 솥테두리 쌀국수 '궈볜후'와 바삭한 굴튀김 '하이리빙', 퉁리 러우옌·융허 위완을 맛봅니다."
            : "숙소에서 걸어서 삼방칠항·다밍루(大明路) 인근 로컬 골목으로 나섭니다. 뜨거운 솥 가장자리에 반죽을 둘러 긁어 내린 해산물 국수 '궈볜후(锅边糊)'와 굴튀김(海蛎饼), 퉁리 러우옌, 융허 어묵볼을 맛봅니다.",
          visualId: "draw-food-yuwan",
          location: "三坊七巷 · 大明路 일대",
          cost: "1인 약 15~30위안"
        },
        {
          time: "09:50 ~ 12:15",
          name: "삼방칠항 (三坊七巷) 명·청 고가옥 골목 투어",
          status: "famous",
          statusLabel: "푸저우 랜드마크",
          desc: "둥제커우 북쪽 입구로 들어가 하트 모양 반얀나무(爱心树) 포토존을 지나, 메인 난허우제(南后街)에서 한 골목 안쪽인 이진팡(衣锦坊 · 수상 무대 고택)과 원루팡(文儒坊)의 고즈넉한 흰 벽·마두장(马头墙) 건축을 여유롭게 거닙니다.",
          visualId: "draw-sanfangqixiang",
          location: "三坊七巷 (衣锦坊 · 文儒坊)",
          cost: "거리 무료 (내부 고택 입장 시 소액)"
        },
        {
          time: "12:20 ~ 13:45",
          name: "정통 민차이(闽菜) 점심 만찬 — 聚春园(쥐춘위안) 또는 欣如家",
          status: "famous",
          statusLabel: "민차이 본고장",
          desc: "중국 8대 요리인 푸젠(민) 요리의 본산에서 겉바속촉 새콤달콤한 '리치포크(荔枝肉)', 향긋한 '취갈비(醉排骨)', 부드러운 따뜻한 '토란 페이스트(芋泥)'를 즐깁니다. 원조 '불도장(佛跳墙)'을 맛보려면 1865년 개업한 쥐춘위안 1인용 단지를 추천합니다.",
          visualId: "draw-food-dumpling",
          location: "둥제커우 聚春园 / 欣如家",
          cost: "일반 민차이 60~100위안/인 (불도장 별도)"
        },
        {
          time: "14:00 ~ 15:30",
          name: "선택지: 푸다오 3호문 숲길 & 서호공원 OR 재스민 티하우스",
          status: "hidden",
          statusLabel: "액티브 / 휴식 선택",
          desc: "[액티브] 디디로 10분 거리인 '푸다오 3호문(福道3号口)'에서 숲 위를 걷는 공중 강철 산책로를 약 45분 거닌 뒤 푸저우 서호공원(西湖公园)으로 내려옵니다. [휴식] 체력을 아끼고 싶다면 삼방칠항 주변 재스민 티하우스에서 향긋한 차 한 잔으로 쉬어갑니다.",
          visualId: "draw-fudao",
          location: "福道 3号口 → 西湖公园",
          cost: "무료 (티하우스 이용 시 40~60위안)"
        },
        {
          time: "16:00 ~ 17:45",
          name: "연태산 (烟台山) 근대 조계지 골목 & 민강 노을",
          status: "famous",
          statusLabel: "노을 · 카페",
          desc: "지하철 1호선 상텅역(上藤站 B출구) 또는 디디로 민강 남쪽 연태산 언덕에 오릅니다. 옛 영사관 붉은 벽돌 건축물이 이어진 리신루(立新路)·러췬루(乐群路)와 '가장 아름다운 모퉁이' 완춘샹(万春巷)을 산책하며 스페셜티 커피로 일몰을 감상합니다.",
          visualId: "draw-yantaishan",
          location: "仓山区 烟台山 (万春巷 · 乐群路)",
          cost: "무료 산책 (커피 약 30~45위안)"
        },
        {
          time: "17:45 ~ 18:15",
          name: "해방교 (解放桥) 도보 횡단 & 중저우다오(中洲岛) 야경",
          status: "hidden",
          statusLabel: "매직아워 뷰",
          desc: "연태산 북쪽 출구에서 해방교를 걸어 민강을 건넙니다. 강 한가운데 유럽식 성채처럼 불빛이 들어오는 중저우다오의 환상적인 황혼 뷰를 감상하며 자연스럽게 북쪽 상하항 권역으로 걸어 들어갑니다.",
          visualId: "draw-pearlriver",
          location: "解放桥 → 台江区",
          cost: "무료"
        },
        {
          time: "18:15 ~ 20:45",
          name: "상하항 (上下杭) 운하 야경 & 해산물·원소(元宵) 저녁",
          status: "famous",
          statusLabel: "운하 야경 · 저녁",
          desc: "옛 푸저우 상인들의 번영이 서린 상하항의 붉은 등불 운하와 삼통교(三通桥) 야경을 즐깁니다. 현지인 맛집 '왕좡 아미 해산물 포장마차(王庄阿咪大排档)'의 맛조개·소라 볶음으로 저녁을 먹고, 노포 '얼롱보 위안샤오(耳聋伯元宵)'의 쫄깃한 고기/땅콩 경단으로 마무리합니다.",
          visualId: "draw-food-clams",
          location: "上下杭 (三通桥) → 达道站",
          cost: "저녁 약 80~120위안/인"
        },
        {
          time: "20:50 ~ 21:30",
          name: `다다오역(达道站) 1호선 탑승 → ${hotelShort} 조기 취침`,
          status: "famous",
          statusLabel: "Day 2 대비 휴식",
          desc: "상하항 북쪽 다다오역에서 지하철 1호선을 타면 숙소(난먼더우 또는 푸저우역)까지 한 번에 연결됩니다. 내일 샤먼 고속철을 위해 22:00 전후로 일찍 취침합니다.",
          visualId: "draw-chinesepagoda",
          location: "地铁1号线 达道站",
          cost: "지하철 2~4위안"
        }
      ]
    },
    {
      id: `${baseKey}-d2`,
      dayNum: "Day 2",
      date: "샤먼 11시간 레이드 (3박)",
      location: "팔시 · 사포웨이 · 구랑위 · 중산로",
      theme: "07:45~21:30 짐 없는 샤먼 고속철 데이트립 (열차 낮잠 + 룬두 직결)",
      intensity: "높음 (16h 집중 · 열차 휴식)",
      badge: "핵심 하이라이트 · 무짐 왕복",
      rainyPlan: "☔ 우천 시 대안: 비가 많이 오면 해변(바이청)을 줄이고 팔시(아케이드 시장)·중산로 기둥 회랑(骑楼)·사포웨이 실내 카페·구랑위 피아노 박물관 실내 관람 비중을 높여 쾌적하게 소화합니다.",
      routeKey: "d2-gulangyu-sunset",
      options: [
        {
          key: "d2-gulangyu-sunset",
          label: "⛴️ 추천 플로우 B (오전 사포웨이·해변 → 14시 구랑위 일몰 → 18시 룬두 직결)",
          routeNodes: ["fz_station", "xm_station", "xm_bashi", "shapowei", "xiagu_pier", "gulangyu", "lundu_zhongshan", "xm_station"],
          summary: "강력 추천 동선! 18:00(동계)/19:00(하계) 이후 구랑위 복귀 페리가 중산로 바로 앞 '룬두 부두'로 직행하는 규칙을 활용해 둥두 부두→중산로 이동 택시와 시간을 통째로 아낍니다."
        },
        {
          key: "d2-beach-sunset",
          label: "🌅 대안 플로우 A (12시 구랑위 낮 관람 → 16시 반 바이청 해변 일몰)",
          routeNodes: ["fz_station", "xm_station", "xm_bashi", "xiagu_pier", "gulangyu", "shapowei", "lundu_zhongshan", "xm_station"],
          summary: "구랑위 이후 바다 위 붉은 일몰('오렌지 바다')을 바이청 해변 나무 데크에서 보고 싶을 때 선택하는 순서입니다. (16시경 둥두 부두로 복귀 후 디디로 사포웨이·해변 이동)",
          timeline: [
            {
              time: "07:00 ~ 07:45",
              name: `${hotelShort} 출발 → 푸저우역(福州站) 탑승 수속`,
              status: "famous",
              statusLabel: "가벼운 백팩만",
              desc: isLucky
                ? "캐리어는 객실에 그대로 두고 가벼운 하루용 가방과 여권만 챙겨 07:15에 나와 걸어서 5분 만에 푸저우역에 진입합니다."
                : "캐리어는 객실에 그대로 두고 하루용 가방과 여권만 챙겨 07:00에 난먼더우역 1호선(12분) 또는 디디(15분)로 푸저우역에 도착합니다.",
              visualId: "draw-skyline",
              location: "福州站 (Fuzhou Railway Station)",
              cost: isLucky ? "도보 5분" : "지하철 2~3위안 / 디디 약 20위안"
            },
            {
              time: "07:45 ~ 09:25",
              name: "고속열차 푸저우역 → 샤먼역 (약 1시간 40분 · 오전 취침 타임)",
              status: "famous",
              statusLabel: "HSR 낮잠 #1",
              desc: "샤먼북역이 아닌 도심 직결 '샤먼역(厦门站)'행 G/C 고속열차를 탑승해 열차 안에서 부족한 잠을 보충합니다.",
              visualId: "draw-laoshan",
              location: "福州站 → 厦门站 (G/C 열차)",
              cost: "약 80~110위안 (사전 예매)"
            },
            {
              time: "09:40 ~ 10:55",
              name: "샤먼 제8시장 팔시 (厦门第八市场 / 八市) 먹방 브런치 투어",
              status: "famous",
              statusLabel: "샤먼 미식 성지",
              desc: "샤먼역에서 디디 15분 거리 팔시에서 아제 우샹(阿杰五香), 주지 서우쓰지(朱记手撕鸡), 굴전, 땅콩수프, 위에화 사차몐(月华沙茶面)을 브런치로 즐깁니다.",
              visualId: "draw-food-shacha",
              location: "思明区 第八市场 (八市)",
              cost: "메뉴당 10~35위안"
            },
            {
              time: "11:05 ~ 11:55",
              name: "샤구 크루즈 센터 부두(厦鼓码头) 이동 & 12:00 페리 승선",
              status: "famous",
              statusLabel: "출항 45분 전",
              desc: "디디로 약 12분 이동해 둥두(샤구) 크루즈 부두에서 여권 보안검색 후 12:00 산추톈(三丘田)행 주간 페리를 탑승합니다.",
              visualId: "draw-pearlriver",
              location: "厦鼓码头 (东渡码头) → 三丘田码头",
              cost: "왕복 페리 35위안"
            },
            {
              time: "12:00 ~ 16:00",
              name: "구랑위 섬 (鼓浪屿) 4시간 도보 루프 → 둥두 부두 복귀",
              status: "famous",
              statusLabel: "유네스코 섬",
              desc: "산추톈 부두 → 가장 아름다운 모퉁이(最美转角) → 일광암(日光岩) → 숙장화원(菽庄花园) & 피아노 박물관 → 룽터우루(龙头路) 몐젠궈 간식 후 ~16:00 페리로 둥두 부두에 복귀합니다.",
              visualId: "draw-gulangyu",
              location: "三丘田 → 日光岩 → 菽庄花园 → 东渡码头",
              cost: "일광암·숙장화원 통합권 별도"
            },
            {
              time: "16:20 ~ 18:15",
              name: "사포웨이 예술서구 (沙坡尾) & 바이청 해변 '오렌지 바다' 일몰",
              status: "hidden",
              statusLabel: "해변 일몰 플랜",
              desc: "둥두 부두에서 디디(15분)로 사포웨이로 이동해 트윈타워 포구 카페를 둘러본 뒤, 바이청 해변(白城沙滩) 및 연무대교 데크에서 붉은 바다 일몰을 감상합니다.",
              visualId: "draw-badaguan",
              location: "沙坡尾 → 演武大桥 → 白城沙滩",
              cost: "산책 무료 (디디 ~20위안)"
            },
            {
              time: "18:30 ~ 20:35",
              name: "중산로 (中山路) 아케이드 야경 & 장무야(姜母鸭) 저녁 만찬",
              status: "famous",
              statusLabel: "민난 만찬 · 야경",
              desc: "중산로 남양식 야경을 걸으며 생강 오리찜 장무야(好德来 또는 莲欢)와 해산물 요리를 즐기고 쓰궈탕(四果汤)으로 마무리합니다.",
              visualId: "draw-food-gingerduck",
              location: "中山路步行街 · 局口街",
              cost: "저녁 약 70~120위안/인"
            },
            {
              time: "20:45 ~ 23:30",
              name: `샤먼역 → 푸저우역 21:30 HSR 복귀 (낮잠 #2) & ${hotelShort} 귀환`,
              status: "famous",
              statusLabel: "HSR 낮잠 #2 · 귀환",
              desc: isLucky
                ? "20:45 디디로 샤먼역 이동 → 21:30 고속열차(백업 ~22:11)에서 휴식 후 23:10 푸저우역 도착 → 걸어서 5분 만에 바로 침대로 직행합니다!"
                : "20:45 디디로 샤먼역 이동 → 21:30 고속열차(백업 ~22:11)에서 휴식 후 23:10 푸저우역 도착 → 심야 디디(약 18위안)로 호텔에 귀환합니다.",
              visualId: "draw-skyline",
              location: "厦门站 → 福州站 → 숙소",
              cost: isLucky ? "열차 80~110위안 (도보 귀환)" : "열차 80~110위안 + 심야 디디 ~18위안"
            }
          ]
        }
      ],
      timeline: [
        {
          time: "07:00 ~ 07:45",
          name: `${hotelShort} 출발 → 푸저우역(福州站) 탑승 수속`,
          status: "famous",
          statusLabel: "가벼운 백팩만",
          desc: isLucky
            ? "캐리어는 객실에 그대로 두고 가벼운 하루용 가방과 여권만 챙겨 07:15에 나와 걸어서 5분 만에 푸저우역에 진입합니다."
            : "캐리어는 객실에 그대로 두고 하루용 가방과 여권만 챙겨 07:00에 난먼더우역 1호선(12분) 또는 디디(15분)로 푸저우역에 도착합니다.",
          visualId: "draw-skyline",
          location: "福州站 (Fuzhou Railway Station)",
          cost: isLucky ? "도보 5분" : "지하철 2~3위안 / 디디 약 20위안"
        },
        {
          time: "07:45 ~ 09:25",
          name: "고속열차 푸저우역 → 샤먼역 (약 1시간 40분 · 오전 취침 타임)",
          status: "famous",
          statusLabel: "HSR 낮잠 #1",
          desc: "샤먼북역이 아닌 도심 직결 '샤먼역(厦门站)'행 G/C 고속열차를 탑승합니다. 역 내 여권 자동개찰 또는 유인 통로를 통과하며, 열차 안에서 부족한 잠을 보충해 샤먼 도착 즉시 풀 컨디션으로 움직입니다.",
          visualId: "draw-laoshan",
          location: "福州站 → 厦门站 (G/C 열차)",
          cost: "약 80~110위안 (Trip.com / 12306 사전 예매)"
        },
        {
          time: "09:40 ~ 10:50",
          name: "샤먼 제8시장 팔시 (厦门第八市场 / 八市) 먹방 브런치 투어",
          status: "famous",
          statusLabel: "샤먼 미식 성지",
          desc: "샤먼역에서 디디로 15분 만에 도착하는 100년 전통 해산물·길거리 음식 시장입니다. 아제 우샹(阿杰五香 튀김롤), 주지 서우쓰지(朱记手撕鸡 찢은 닭), 굴전(海蛎煎), 땅콩수프(花生汤), 그리고 인근 명가 '위에화(月华)'의 진한 사차몐(沙茶面)까지 한 번에 격파합니다.",
          visualId: "draw-food-shacha",
          location: "思明区 第八市场 (八市)",
          cost: "메뉴당 10~35위안 (1인 약 60위안 배부름)"
        },
        {
          time: "11:00 ~ 13:05",
          name: "사포웨이 예술서구 (沙坡尾) & 연무대교·바이청 해변 산책",
          status: "famous",
          statusLabel: "항구 감성 · 바다",
          desc: "옛 어선 피난항이 힙한 카페·독립 편집숍 거리로 변신한 사포웨이에서 샤먼 트윈타워를 배경으로 커피를 마시고, 도보 또는 짧은 차량으로 연무대교 바다 위 전망대(演武大桥观景平台)와 바이청 해변(白城沙滩) 데크를 걷습니다.",
          visualId: "draw-badaguan",
          location: "沙坡尾 → 演武大桥 → 白城沙滩",
          cost: "산책 무료 (커피 약 30~45위안)"
        },
        {
          time: "13:15 ~ 13:55",
          name: "샤구 크루즈 센터 부두(厦鼓码头) 이동 & 여권 승선 수속",
          status: "famous",
          statusLabel: "출항 45분 전",
          desc: "디디로 약 15분 이동해 관광객 전용 '샤구(둥두) 부두'에 도착합니다. 구 부두(룬두)가 아닌 점에 유의하세요! 실물 여권으로 보안검색 후 ~14:00 산추톈(三丘田)행 페리에 탑승합니다.",
          visualId: "draw-pearlriver",
          location: "厦鼓码头 (东渡码头) → 三丘田码头",
          cost: "왕복 페리 35위안 (3~7일 전 예매 필수)"
        },
        {
          time: "14:20 ~ 18:00",
          name: "구랑위 섬 (鼓浪屿 · UNESCO) 3.5~4시간 핵심 도보 루프",
          status: "famous",
          statusLabel: "유네스코 섬",
          desc: "차량 없는 붉은 지붕의 섬! ① 산추톈 부두에서 '가장 아름다운 모퉁이(最美转角)' 포토존(20분) → ② 정원 골목을 지나 섬 최고봉 '일광암(日光岩)' 360° 파노라마(55분) → ③ 해안 정원 '숙장화원(菽庄花园) & 피아노 박물관'(60분) → ④ 룽터우루(龙头路)에서 흑설탕 땅콩 팬케이크 '몐젠궈(面煎粿)'를 먹으며 부두로 돌아옵니다.",
          visualId: "draw-gulangyu",
          location: "三丘田 → 最美转角 → 日光岩 → 菽庄花园",
          cost: "일광암·숙장화원 통합권 사전 예매 권장"
        },
        {
          time: "18:00 ~ 18:25",
          name: "야간 룬두 부두 (轮渡码头) 직결 귀환 페리 숏컷",
          status: "hidden",
          statusLabel: "동선 마법 포인트",
          desc: "산추톈 부두에서 동계(10~5월) 18:00 이후 / 하계(6~9월) 19:00 이후 출발하는 페리는 출발지인 둥두 부두가 아닌 시내 중심 '룬두 부두'로 들어옵니다! 20분 배를 타고 내리면 길을 건너자마자 바로 중산로입니다.",
          visualId: "draw-pearlriver",
          location: "三丘田码头 → 厦门轮渡码头",
          cost: "왕복권에 포함 (추가 요금 없음)"
        },
        {
          time: "18:25 ~ 20:35",
          name: "중산로 (中山路) 아케이드 야경 & 장무야(姜母鸭) 저녁 만찬",
          status: "famous",
          statusLabel: "민난 만찬 · 야경",
          desc: "조명이 켜진 분홍빛 남양식 기둥 회랑 거리를 거닐며 샤먼 소울 푸드 '장무야(생강 참기름 오리찜 · 好德来 또는 莲欢)'와 해산물 요리를 즐깁니다. 후식으로 시원한 샤먼식 빙수 '쓰궈탕(四果汤)'으로 입가심하세요. (모던 민난 요리를 원하면 临家·宴遇 추천)",
          visualId: "draw-food-gingerduck",
          location: "中山路步行街 · 局口街",
          cost: "저녁 약 70~120위안/인"
        },
        {
          time: "20:45 ~ 23:30",
          name: `샤먼역 → 푸저우역 21:30 HSR 복귀 (낮잠 #2) & ${hotelShort} 귀환`,
          status: "famous",
          statusLabel: "HSR 낮잠 #2 · 귀환",
          desc: isLucky
            ? "20:45에 디디(15분)로 샤먼역 이동 → 21:30 고속열차(백업 ~22:11) 안에서 1시간 40분 푹 쉬며 23:10 푸저우역 도착 → 걸어서 5분 만에 바로 침대로 직행합니다!"
            : "20:45에 디디(15분)로 샤먼역 이동 → 21:30 고속열차(백업 ~22:11) 안에서 1시간 40분 푹 자고 23:10 푸저우역 도착 → 지하철 막차 종료 후이므로 디디(12~15분, 약 18위안)를 타고 편안히 호텔로 귀환합니다.",
          visualId: "draw-skyline",
          location: "厦门站 → 福州站 → 숙소",
          cost: isLucky ? "열차 80~110위안 (도보 귀환)" : "열차 80~110위안 + 심야 디디 ~18위안"
        }
      ]
    },
    {
      id: `${baseKey}-d3`,
      dayNum: "Day 3",
      date: "여유 귀국 오전 (체크아웃)",
      location: "푸저우 오전 회복 → FOC T2",
      theme: "전날 피로 회복 슬로우 모닝 & 빈하이 쾌선 F1 → FOC T2 (15:00 출국)",
      intensity: "낮음 (느긋한 회복 + 안전 버퍼)",
      badge: "느린 오전 · 12:25 공항 도착",
      rainyPlan: "☔ 우천 시 대안: 비가 오면 야외 공원 대신 동백(东百) 쇼핑몰이나 삼방칠항 회랑 상점에서 재스민 차·기념품을 구매한 뒤, 바로 지하철/디디로 빈하이 쾌선 F1 역사에 진입해 비 맞지 않고 T2로 이동합니다.",
      routeKey: "d3-slow",
      options: [
        {
          key: "d3-slow",
          label: "☕ 느긋한 회복 + 빈하이 쾌선 F1 공항 직행 (권장)",
          routeNodes: isLucky ? ["fz_hotel", "sanfang", "fz_station", "foc_t2"] : ["fz_hotel", "sanfang", "dongmen_f1", "foc_t2"],
          summary: isLucky
            ? "08:45 느긋한 기상 후 호텔 조식 또는 1호선 가벼운 산책·차 쇼핑 → 11:20 체크아웃 후 도보 5분 거리 푸저우역 F1 시종착역에서 대역 쾌차(38분)를 타고 T2로 직행합니다."
            : "08:45 느긋한 기상 후 호텔 주변 조식(반몐+볜러우) & 삼방칠항 재스민 차 쇼핑 → 11:15 체크아웃 후 디디로 둥먼역(10분) 이동, 빈하이 쾌선 F1으로 35~40분 만에 T2에 도착합니다."
        }
      ],
      timeline: [
        {
          time: "08:45 ~ 09:45",
          name: "늦잠 회복 & 푸저우식 마지막 브런치 (拌面 + 扁肉)",
          status: "famous",
          statusLabel: "슬로우 모닝",
          desc: "전날 샤먼 16시간 강행군의 피로를 충분히 풀고 일어납니다. 고소한 땅콩 소스 비빔국수 '반몐(拌面)'과 맑은 육수의 작은 완탕 '볜러우(扁肉)', 혹은 못 다 먹은 궈볜후로 속을 따뜻하게 채웁니다.",
          visualId: "draw-food-yuwan",
          location: isLucky ? "호텔 조식 / 역세권 로컬점" : "삼방칠항·난먼더우 인근 골목",
          cost: "1인 약 15~25위안"
        },
        {
          time: "09:45 ~ 11:10",
          name: "재스민 차·기념품 쇼핑 & 가벼운 모닝 커피",
          status: "hidden",
          statusLabel: "기념품 쇼핑",
          desc: "아침 햇살이 비추는 한적한 시간대에 푸저우 특산품인 재스민차(茉莉花茶) 틴 케이스나 전통 파이 리빙(礼饼)을 구입하고, 숙소에 돌아와 3일치 짐을 단 한 번만 깔끔하게 챙깁니다.",
          visualId: "draw-food-sandaocha",
          location: "东街口 · 三坊七巷",
          cost: "기념품 실비"
        },
        {
          time: "11:15 ~ 12:25",
          name: "체크아웃 → 빈하이 쾌선 (F1선) 탑승 → FOC T2 도착",
          status: "famous",
          statusLabel: "신규 공항쾌선",
          desc: isLucky
            ? "11:20 체크아웃 후 도보 5분 거리인 푸저우역 F1 승강장에서 빈하이 쾌선을 탑승합니다. 매시 정각대 대역 쾌차(大站快车)는 38분, 일반 열차는 7.5분 간격 약 45분 소요(요금 17위안). 공항역(机场站) B출구로 나와 T2로 이동합니다."
            : "11:15 체크아웃 후 디디로 10분 거리인 '둥먼역(东门站)'(또는 1호선→산차제역)에서 빈하이 쾌선 F1에 탑승합니다. 정체가 없는 철도망으로 약 35~45분 만에 공항역(机场站) B출구로 나와 T2로 연결됩니다.",
          visualId: "draw-skyline",
          location: isLucky ? "福州站(F1) → 机场站 B口(T2)" : "东门站(F1) → 机场站 B口(T2)",
          cost: "F1선 17위안 (알리페이 지하철 QR)"
        },
        {
          time: "12:25 ~ 15:00",
          name: "FOC Terminal 2 국제선 출국 수속 & 인천(ICN) 귀국",
          status: "famous",
          statusLabel: "2h 35m 여유",
          desc: "국제선 출발 2시간 35분 전에 T2에 도착하여 면세점·식사·출국 심사를 여유롭게 마치고 15:00 인천행 비행기에 탑승합니다. (국내 환승이 없는 직항이므로 3C 보조배터리 규정도 기내 반입 기준으로만 깔끔히 챙기면 됩니다.)",
          visualId: "draw-gzairport",
          location: "福州长乐国际机场 T2 → ICN",
          cost: "여정 종료"
        }
      ]
    }
  ];
}

/**
 * Interactive Vector Map Coordinates (ViewBox 840 x 440)
 * Left Zone: Fuzhou (FOC T2, Hubs, Urban Core)
 * Right Zone: Xiamen (HSR Station, Bashi, Coast, Gulangyu)
 */
const FUJIAN_MAP_NODES = {
  foc_t2: {
    id: "foc_t2",
    x: 295,
    y: 375,
    lat: 25.9350,
    lng: 119.6633,
    zh: "福州长乐国际机场 T2",
    label: "푸저우 공항 T2",
    sub: "FOC Terminal 2 (국제선 22:25 도착 / 15:00 출발 · F1 机场站 B출구)",
    isHub: true
  },
  dongmen_f1: {
    id: "dongmen_f1",
    x: 245,
    y: 280,
    lat: 26.0865,
    lng: 119.3140,
    zh: "福州东门地铁站",
    label: "둥먼역 (F1 쾌선)",
    sub: "滨海快线 东门站 · 룽탕에서 디디 10분 · 공항 직결 환승 거점",
    isHub: true
  },
  fz_station: {
    id: "fz_station",
    x: 170,
    y: 112,
    lat: 26.1095,
    lng: 119.3202,
    zh: "福州站",
    label: "푸저우역 (福州站)",
    sub: "샤먼 고속열차(07:45/23:10) & 빈하이 쾌선 F1 시종착 · 럭키 호텔 도보 5분",
    isHub: true
  },
  fz_hotel: {
    id: "fz_hotel",
    x: 145,
    y: 215,
    lat: 26.1068,
    lng: 119.3208,
    zh: "福州好运酒店 华林路373号",
    label: "럭키 호텔 (확정 3연박)",
    sub: "福州好运酒店 (华林路373号) · 푸저우역/F1 도보 5분 · 짐 이동 0회 베이스",
    isHub: true
  },
  sanfang: {
    id: "sanfang",
    x: 78,
    y: 195,
    lat: 26.0852,
    lng: 119.2965,
    zh: "三坊七巷",
    label: "삼방칠항",
    sub: "三坊七巷 · 명청 고가옥·이진팡·하트나무 & 쥐춘위안/궈볜후 조식",
    isHub: false
  },
  fudao: {
    id: "fudao",
    x: 75,
    y: 120,
    lat: 26.0942,
    lng: 119.2868,
    zh: "福道3号口 西湖公园",
    label: "푸다오 · 서호",
    sub: "福道3号口 & 西湖公园 · 공중 철제 숲길 산책 코스",
    isHub: false
  },
  shangxiahang: {
    id: "shangxiahang",
    x: 110,
    y: 290,
    lat: 26.0500,
    lng: 119.3000,
    zh: "上下杭 解放桥",
    label: "상하항 · 해방교",
    sub: "上下杭 & 解放桥 · 운하 홍등 야경, 왕좡 아미 해산물, 얼롱보 원소",
    isHub: false
  },
  yantaishan: {
    id: "yantaishan",
    x: 135,
    y: 365,
    lat: 26.0420,
    lng: 119.3140,
    zh: "烟台山 万春巷",
    label: "연태산 (烟台山)",
    sub: "万春巷 · 乐群路 근대 붉은 벽돌 거리, 스페셜티 카페 & 민강 노을",
    isHub: false
  },
  xm_station: {
    id: "xm_station",
    x: 745,
    y: 120,
    lat: 24.4703,
    lng: 118.1111,
    zh: "厦门站",
    label: "샤먼역 (厦门站)",
    sub: "도심 중심 고속철역 (09:25 도착 / 21:30 푸저우행 출발)",
    isHub: true
  },
  xiagu_pier: {
    id: "xiagu_pier",
    x: 545,
    y: 130,
    lat: 24.4930,
    lng: 118.0705,
    zh: "厦鼓码头 东渡码头",
    label: "샤구 부두 (둥두)",
    sub: "厦鼓码头(东渡) · 주간 구랑위행 관광객 페리 승선 (여권 지참)",
    isHub: true
  },
  xm_bashi: {
    id: "xm_bashi",
    x: 615,
    y: 205,
    lat: 24.4582,
    lng: 118.0752,
    zh: "厦门第八市场 八市",
    label: "팔시 (第八市场)",
    sub: "八市 · 아제 우샹, 주지 서우쓰지, 위에화 사차몐, 굴전, 땅콩탕",
    isHub: false
  },
  gulangyu: {
    id: "gulangyu",
    x: 470,
    y: 255,
    lat: 24.4452,
    lng: 118.0673,
    zh: "鼓浪屿 日光岩 菽庄花园",
    label: "구랑위 (鼓浪屿)",
    sub: "三丘田 → 最美转角 → 日光岩 → 菽庄花园 → 龙头路 3.5~4h 도보 루프",
    isHub: false
  },
  lundu_zhongshan: {
    id: "lundu_zhongshan",
    x: 585,
    y: 295,
    lat: 24.4515,
    lng: 118.0785,
    zh: "轮渡码头 中山路步行街",
    label: "룬두 부두 · 중산로",
    sub: "轮渡码头 & 中山路 · 18시 이후 구랑위 직결 하선 → 장무야·쓰궈탕 야경",
    isHub: false
  },
  shapowei: {
    id: "shapowei",
    x: 710,
    y: 350,
    lat: 24.4402,
    lng: 118.0825,
    zh: "沙坡尾 白城沙滩",
    label: "사포웨이 · 바이청 해변",
    sub: "沙坡尾 & 白城沙滩 · 트윈타워 포구 카페, 연무대교 해변 일몰",
    isHub: false
  }
};

/**
 * Culinary Encyclopedia (Fuzhou Min + Xiamen Minnan)
 */
const fujianFoodsData = [
  {
    name: "궈볜후 & 굴튀김 (锅边糊 · 海蛎饼)",
    badge: "푸저우 대표 조식",
    memo: "뜨거운 대형 가마솥 테두리에 쌀 반죽을 빙 둘러 얇게 익힌 뒤 바지락·새우 육수 속으로 긁어 내리는 푸저우 소울 브런치. 바삭한 굴튀김(하이리빙)을 곁들이면 완벽합니다.",
    visualId: "draw-food-yuwan"
  },
  {
    name: "퉁리 러우옌 & 융허 위완 (肉燕 · 鱼丸)",
    badge: "백년 완탕·어묵",
    memo: "돼지 살코기를 나무 망치로 천 번 두드려 만든 얇고 쫄깃한 만두피 '러우옌(고기 제비)'과 상어/장어 살 속에 육즙 가득한 고기를 채운 푸저우식 어묵볼 '위완'.",
    visualId: "draw-food-dumpling"
  },
  {
    name: "불도장 & 리치포크 (佛跳墙 · 荔枝肉)",
    badge: "민차이 정통 요리",
    memo: "전복·해삼·소흥주를 며칠간 고아낸 궁극의 보양식 불도장(쥐춘위안 본점)과 리치 열매처럼 튀겨 새콤달콤 소스에 볶은 리치포크, 따뜻한 디저트 타로 페이스트(芋泥).",
    visualId: "draw-food-clams"
  },
  {
    name: "사차몐 (沙茶面 · 月华/四里)",
    badge: "샤먼 1순위 국수",
    memo: "볶은 땅콩과 건새우, 향신료를 갈아 만든 진하고 고소한 사테 육수에 새우·오징어·두부피·소시지 등 원하는 토핑을 직접 골라 넣어 먹는 샤먼의 절대 대표 면 요리.",
    visualId: "draw-food-shacha"
  },
  {
    name: "팔시 스트리트 스낵 (五香卷 · 海蛎煎 · 土笋冻)",
    badge: "제8시장 먹방",
    memo: "두부피에 다진 돼지고기와 마름을 말아 튀긴 바삭한 '아제 우샹', 탱글한 굴과 고구마 전분의 '굴전', 용기가 있다면 마늘·식초 소스를 얹은 차가운 갯벌 지렁이 젤리 '투순둥'까지!",
    visualId: "draw-food-menzi"
  },
  {
    name: "장무야 (姜母鸭 · 好德来/莲欢)",
    badge: "샤먼 생강 오리찜",
    memo: "무거운 뚝배기에 노생강을 얇게 깔고 오리고기와 흑참기름, 황주를 넣고 물 없이 천천히 졸여낸 보양식. 잡내 없이 짭조름하고 진한 생강 풍미가 일품입니다.",
    visualId: "draw-food-gingerduck"
  },
  {
    name: "땅콩수프 & 몐젠궈·쓰궈탕 (花生汤 · 四果汤)",
    badge: "민난 디저트",
    memo: "껍질 벗긴 땅콩이 입안에서 사르르 녹을 때까지 푹 끓인 달콤한 '화성탕(황쩌허)', 흑설탕 땅콩을 넣은 구랑위 팬케이크 '몐젠궈', 밤 산책에 딱인 시원한 빙수 '쓰궈탕'.",
    visualId: "draw-food-flowerpie"
  },
  {
    name: "푸저우 재스민 차 (福州茉莉花茶)",
    badge: "기념품 · 다도",
    memo: "녹차 찻잎과 신선한 밤 재스민 꽃봉오리를 여러 차례 겹쳐 향을 입힌 푸저우 대표 특산품. Day 1 오후 휴식이나 Day 3 오전 기념품 쇼핑 리스트 1순위입니다.",
    visualId: "draw-food-sandaocha"
  }
];

/**
 * Signature Experiences
 */
const fujianExperiencesData = [
  {
    title: "구랑위(鼓浪屿) 무자동차 4시간 루프 & 18시 룬두 직결 페리",
    city: "샤먼 Day 2 오후",
    rating: "★★★★★ (5.0)",
    visualId: "draw-gulangyu"
  },
  {
    title: "삼방칠항(三坊七巷) 명·청 고가옥 & 하트 반얀나무 아침 산책",
    city: "푸저우 Day 1 오전",
    rating: "★★★★★ (4.9)",
    visualId: "draw-sanfangqixiang"
  },
  {
    title: "연태산 노을 → 해방교 도보 → 상하항 홍등 운하 나이트워크",
    city: "푸저우 Day 1 저녁",
    rating: "★★★★★ (4.9)",
    visualId: "draw-yantaishan"
  },
  {
    title: "샤먼 제8시장(팔시) 100년 전통 해산물·스낵 브런치 레이드",
    city: "샤먼 Day 2 오전",
    rating: "★★★★☆ (4.8)",
    visualId: "draw-food-shacha"
  },
  {
    title: "푸다오(福道) 공중 강철 숲길 & 서호공원 산림욕",
    city: "푸저우 Day 1 오후 (선택)",
    rating: "★★★★☆ (4.7)",
    visualId: "draw-fudao"
  }
];

/**
 * Reference Decks: RongTang vs Lucky Comparison + 2026 Operational Rules
 */
const fujianReferenceDecks = [
  {
    title: "확정 숙소(럭키 호텔) 체크포인트 & 비교 참고",
    badge: "럭키 호텔 3연박 확정",
    items: [
      {
        name: "[확정] 럭키 호텔 (福州好运酒店 · 4.8~4.9/5)",
        zh: "晋安区华林路373号 · 푸저우역 K출구",
        sub: "2024년 리뉴얼, 역 K출구 1분·기차역/F1 시종착역 도보 5분. Day 2 새벽 출발·23:10 취침과 Day 3 공항 직결 동선이 최강이며 무료 야간 죽·조식을 제공합니다. (역세권 상업가 소음 대비 고층/안쪽 객실 요청 권장, 입구 간판 위치 지도 확인)"
      },
      {
        name: "[비교 대안] 룽탕 호텔 (福州榕棠酒店 · 4.9/5)",
        zh: "鼓楼区花园路17号 · 난먼더우역",
        sub: "삼방칠항·조식 골목 도보권, 넓은 객실·방음·셀프 세탁실 보유. 도심 산책 감성은 좋으나 Day 2 밤 23:10 디디(~18위안) 및 Day 3 둥먼역 디디(10분) 이동이 추가됩니다."
      },
      {
        name: "참고: '푸저우 스프링 호텔' 주의사항",
        zh: "이름 혼동 주의",
        sub: "과거 5성급이던 옛 '푸저우 온천대반점(福州温泉大饭店)'은 재개발로 영구 폐업·철거되었으며, 우이중루 '스프링 호텔(89호)'은 노후(평점 6.4)해 비추천합니다. 온천이 필요하면 슈산역 '허즈저우(和之洲)' 또는 시내 '푸징 호텔(璞璟)'을 선택하세요."
      }
    ]
  },
  {
    title: "2026 최신 공항 T2 · 빈하이 쾌선 F1 · 페리 운영 수칙",
    badge: "필수 교통·예약 가이드",
    items: [
      {
        name: "푸저우 창러공항 T2 & 빈하이 쾌선 F1",
        zh: "T2 국제선 · 滨海快线 05:55~22:30",
        sub: "2026.09 개항한 T2에서 모든 국제선(ICN↔FOC)을 처리합니다. 22:25 도착 후에는 F1 막차(22:30) 종료로 디디/택시 이용, Day 3 15:00 출국 시에는 F1(17위안, 대역 쾌차 38분/일반 45분)로 机场站 B출구 하차."
      },
      {
        name: "푸저우역 ↔ 샤먼역 고속열차 필터",
        zh: "福州站 ↔ 厦门站 (G/C 열차 1h 40m)",
        sub: "소요시간 3~4시간인 구형 D열차를 피하고 반드시 1시간 40분대 G/C 직통을 고르세요. 샤먼역(도심)을 써야 팔시·중산로 이동이 15분 내외로 짧아집니다. 저녁 복귀 막차는 ~22:11까지 운행합니다."
      },
      {
        name: "구랑위 페리 & 18:00 룬두 직결 규칙",
        zh: "厦鼓码头→三丘田 / 야간→轮渡码头",
        sub: "출발 3~7일 전 Trip.com 또는 위챗 '屿见厦门'에서 여권으로 왕복권(35위안) 예매 필수. 동계(10~5월) 18:00 이후·하계(6~9월) 19:00 이후 복귀선은 중산로 앞 '룬두 부두'로 들어옵니다."
      }
    ]
  }
];

/**
 * Practical Ordering & Transit Chinese Phrasebook
 */
const fujianPhrasesData = [
  {
    tag: "심야 체크인 · 여권",
    zh: "我有预订，今天坐国际航班晚上十二点半左右到，请保留房间。",
    py: "Wǒ yǒu yùdìng, jīntiān zuò guójì hángbān wǎnshang shí'èrdiǎn bàn zuǒyòu dào, qǐng bǎoliú fángjiān.",
    ko: "예약했습니다. 오늘 국제선으로 밤 12시 반쯤 도착하니 객실을 유지해 주세요. (조용한 고층 방 요청: 请安排安静的高楼层房间)"
  },
  {
    tag: "입국 디디 · 공항 T2",
    zh: "请送我去福州好运酒店（华林路373号），走机场高速。",
    py: "Qǐng sòng wǒ qù Fúzhōu Hǎoyùn Jiǔdiàn (Huálínlù sānbǎi qīshísān hào), zǒu jīchǎng gāosù.",
    ko: "푸저우 럭키 호텔(화린루 373호)로 가주세요. 공항 고속도로로 가주세요. (목적지는 앱 핀으로 설정)"
  },
  {
    tag: "Day 3 공항쾌선 T2",
    zh: "请问去机场T2航站楼，从机场站哪个出口走？",
    py: "Qǐngwèn qù jīchǎng T2 hángzhànlóu, cóng Jīchǎng zhàn nǎge chūkǒu zǒu?",
    ko: "공항 제2터미널(T2)에 가려면 공항역(机场站) 어느 출구로 나가나요? (→ B출구 / B口)"
  },
  {
    tag: "푸저우 조식 주문",
    zh: "来一碗锅边糊，加一个海蛎饼，再来一份鱼丸肉燕。",
    py: "Lái yī wǎn guōbiānhú, jiā yī gè hǎilìbǐng, zài lái yī fèn yúwán ròuyàn.",
    ko: "궈볜후 한 그릇에 굴튀김(하이리빙) 하나 추가해 주시고, 어묵볼(위완)·러우옌도 하나 주세요."
  },
  {
    tag: "샤먼 사차몐 주문",
    zh: "我要一碗沙茶面，加虾仁、鱿鱼、豆腐泡，微辣。",
    py: "Wǒ yào yī wǎn shāchámiàn, jiā xiārén, yóuyú, dòufupào, wēilà.",
    ko: "사차몐 한 그릇 주세요. 새우, 오징어, 유부 추가하고, 살짝 맵게 해주세요."
  },
  {
    tag: "고수 빼기 · 덜 짜게",
    zh: "不要香菜，少盐清淡一点，谢谢。",
    py: "Bùyào xiāngcài, shǎo yán qīngdàn yīdiǎn, xièxie.",
    ko: "고수는 빼주시고, 덜 짜고 담백하게 해주세요. 감사합니다."
  },
  {
    tag: "구랑위 페리 확인",
    zh: "请问晚上回轮渡码头的船几点开？这是我的护照。",
    py: "Qǐngwèn wǎnshang huí Lúndù Mǎtóu de chuán jǐdiǎn kāi? Zhè shì wǒ de hùzhào.",
    ko: "저녁에 룬두 부두로 돌아가는 배는 몇 시에 출발하나요? 여기 제 여권입니다."
  },
  {
    tag: "장무야 · 식당 계산",
    zh: "一份小份姜母鸭，再来一份时蔬，买单用支付宝。",
    py: "Yī fèn xiǎofèn jiāngmǔyā, zài lái yī fèn shíshū, mǎidān yòng Zhīfùbǎo.",
    ko: "장무야 소(小)자 하나랑 제철 야채볶음 하나 주세요. 계산은 알리페이로 할게요."
  }
];

/**
 * Bilingual Place Directory (28 Entries matching filter total)
 */
const fujianPlaceDictionary = [
  // Fuzhou Sights (8)
  { cat: "fuzhou", step: "D1 오전", ko: "삼방칠항", zh: "三坊七巷", py: "Sānfāng Qīxiàng" },
  { cat: "fuzhou", step: "D1 오전", ko: "어진방 (수상무대)", zh: "衣锦坊", py: "Yījǐnfāng" },
  { cat: "fuzhou", step: "D1 오전", ko: "문유방", zh: "文儒坊", py: "Wénrúfāng" },
  { cat: "fuzhou", step: "D1 오후", ko: "푸다오 3호문", zh: "福道3号口", py: "Fúdào Sānhàokǒu" },
  { cat: "fuzhou", step: "D1 오후", ko: "푸저우 서호공원", zh: "福州西湖公园", py: "Fúzhōu Xīhú Gōngyuán" },
  { cat: "fuzhou", step: "D1 노을", ko: "연태산 · 완춘샹", zh: "烟台山 · 万春巷", py: "Yāntáishān · Wànchūnxiàng" },
  { cat: "fuzhou", step: "D1 황혼", ko: "해방교 · 중저우다오", zh: "解放桥 · 中洲岛", py: "Jiěfàngqiáo · Zhōngzhōudǎo" },
  { cat: "fuzhou", step: "D1 야경", ko: "상하항 · 삼통교", zh: "上下杭 · 三通桥", py: "Shàngxiàháng · Sāntōngqiáo" },

  // Xiamen Sights (7)
  { cat: "xiamen", step: "D2 브런치", ko: "샤먼 제8시장 (팔시)", zh: "厦门第八市场 (八市)", py: "Xiàmén Dìbā Shìchǎng (Bāshì)" },
  { cat: "xiamen", step: "D2 오전", ko: "사포웨이 예술서구", zh: "沙坡尾艺术西区", py: "Shāpōwěi Yìshù Xīqū" },
  { cat: "xiamen", step: "D2 오전", ko: "연무대교 전망대 · 바이청 해변", zh: "演武大桥观景平台 · 白城沙滩", py: "Yǎnwǔ Dàqiáo · Báichéng Shātān" },
  { cat: "xiamen", step: "D2 페리", ko: "샤구 크루즈 부두 (둥두)", zh: "厦鼓码头 (东渡码头)", py: "Xiàgǔ Mǎtóu (Dōngdù)" },
  { cat: "xiamen", step: "D2 구랑위", ko: "산추톈 부두 · 가장 아름다운 모퉁이", zh: "三丘田码头 · 最美转角", py: "Sānqiūtián Mǎtóu · Zuìměi Zhuǎnjiǎo" },
  { cat: "xiamen", step: "D2 구랑위", ko: "일광암 · 숙장화원 · 용두로", zh: "日光岩 · 菽庄花园 · 龙头路", py: "Rìguāngyán · Shūzhuāng Huāyuán · Lóngtóulù" },
  { cat: "xiamen", step: "D2 야경", ko: "룬두 부두 · 중산로 보행가", zh: "轮渡码头 · 中山路步行街", py: "Lúndù Mǎtóu · Zhōngshānlù" },

  // Food & Restaurants (7)
  { cat: "food", step: "푸저우 조식", ko: "장작 궈볜후 · 굴튀김", zh: "柴火锅边糊 · 海蛎饼", py: "Cháihuǒ Guōbiānhú · Hǎilìbǐng" },
  { cat: "food", step: "푸저우 간식", ko: "퉁리 러우옌 · 융허 위완", zh: "同利肉燕 · 永和鱼丸", py: "Tónglì Ròuyàn · Yǒnghé Yúwán" },
  { cat: "food", step: "푸저우 점심", ko: "쥐춘위안 불도장 · 신루자", zh: "聚春园 佛跳墙 · 欣如家", py: "Jùchūnyuán Fótiàoqiáng · Xīnrújiā" },
  { cat: "food", step: "푸저우 저녁", ko: "왕좡 아미 해산물 · 얼롱보 원소", zh: "王庄阿咪大排档 · 耳聋伯元宵", py: "Wángzhuāng Āmī · Ěrlóngbó Yuánxiāo" },
  { cat: "food", step: "샤먼 팔시", ko: "아제 우샹 · 주지 서우쓰지", zh: "阿杰五香 · 朱记手撕鸡", py: "Ājié Wǔxiāng · Zhūjì Shǒusījī" },
  { cat: "food", step: "샤먼 간식", ko: "위에화 사차몐 · 황쩌허 땅콩탕", zh: "月华沙茶面 · 黄则和花生汤", py: "Yuèhuá Shāchámiàn · Huángzéhé Huāshēngtāng" },
  { cat: "food", step: "샤먼 저녁", ko: "하오더라이·롄환 장무야", zh: "好德来 / 莲欢 姜母鸭", py: "Hǎodélái / Liánhuān Jiāngmǔyā" },

  // Transport & Hotels (6)
  { cat: "transport", step: "입출국", ko: "푸저우 창러국제공항 T2", zh: "福州长乐国际机场 T2", py: "Fúzhōu Chánglè Jīchǎng T2" },
  { cat: "transport", step: "D3 공항철", ko: "빈하이 쾌선 F1 공항역 B출구", zh: "滨海快线 机场站 B口", py: "Bīnhǎi Kuàixiàn Jīchǎng Zhàn" },
  { cat: "transport", step: "D2/D3 철도", ko: "푸저우역 · 둥먼역 (F1)", zh: "福州站 · 东门站", py: "Fúzhōu Zhàn · Dōngmén Zhàn" },
  { cat: "transport", step: "D2 도착역", ko: "샤먼 기차역 (도심)", zh: "厦门站", py: "Xiàmén Zhàn" },
  { cat: "transport", step: "확정 숙소", ko: "럭키 호텔 · 푸저우역 화린루", zh: "福州好运酒店 (华林路373号)", py: "Fúzhōu Hǎoyùn Jiǔdiàn · Huálínlù" },
  { cat: "transport", step: "비교 대안", ko: "룽탕 호텔 · 난먼더우역", zh: "福州榕棠酒店 (花园路17号)", py: "Fúzhōu Róngtáng Jiǔdiàn · Nánméndōu" }
];

document.addEventListener("DOMContentLoaded", () => {
  const esc = (v) => (window.TravelRecipeCore ? window.TravelRecipeCore.escapeHtml(v) : String(v ?? ""));

  let activeBaseKey = "lucky";
  let activeDayIndex = 0;
  let activeOptionKey = "d0-arrive";
  let activeDictFilter = "all";
  let currentRouteNodes = [];
  let currentMapMode = "real";
  let currentMapFocus = "route";
  let currentMapStyle = "osm";
  let useEsriStreetFallback = false;

  let realMap = null;
  let osmTileLayer = null;
  let esriStreetLayer = null;
  let satelliteTileLayer = null;
  let activeTileLayer = null;
  let routeLayerGroup = null;
  let markerLayerGroup = null;

  function syncHotelNodeForBase(baseKey) {
    if (baseKey === "rongtang") {
      FUJIAN_MAP_NODES.fz_hotel.lat = 26.0778;
      FUJIAN_MAP_NODES.fz_hotel.lng = 119.3022;
      FUJIAN_MAP_NODES.fz_hotel.zh = "福州榕棠酒店 花园路17号";
      FUJIAN_MAP_NODES.fz_hotel.label = "룽탕 호텔 (3연박 비교)";
      FUJIAN_MAP_NODES.fz_hotel.sub = "福州榕棠酒店 (花园路17号) · 난먼더우역 5분 · 삼방칠항 도보권";
    } else {
      FUJIAN_MAP_NODES.fz_hotel.lat = 26.1068;
      FUJIAN_MAP_NODES.fz_hotel.lng = 119.3208;
      FUJIAN_MAP_NODES.fz_hotel.zh = "福州好运酒店 华林路373号";
      FUJIAN_MAP_NODES.fz_hotel.label = "럭키 호텔 (확정 3연박)";
      FUJIAN_MAP_NODES.fz_hotel.sub = "福州好运酒店 (华林路373号) · 푸저우역/F1 도보 5분 · 짐 이동 0회 베이스";
    }
  }

  function initRealMap() {
    const mapContainer = document.getElementById("fujianRealMap");
    if (!mapContainer) return false;
    if (typeof L === "undefined") {
      mapContainer.hidden = true;
      const schematic = document.getElementById("fujianSchematicContainer");
      if (schematic) schematic.hidden = false;
      currentMapMode = "schematic";
      return false;
    }
    if (realMap) return true;

    realMap = L.map(mapContainer, {
      center: [26.085, 119.305],
      zoom: 12,
      scrollWheelZoom: true
    });

    osmTileLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors",
      maxZoom: 19
    });

    esriStreetLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Tiles &copy; Esri",
      maxZoom: 19
    });

    satelliteTileLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Tiles &copy; Esri",
      maxZoom: 19
    });

    let osmErrorCount = 0;
    osmTileLayer.on("tileerror", () => {
      osmErrorCount += 1;
      if (osmErrorCount >= 3 && !useEsriStreetFallback) {
        useEsriStreetFallback = true;
        if (currentMapStyle !== "satellite") {
          applyMapStyle(currentMapStyle);
        }
      }
    });

    activeTileLayer = osmTileLayer;
    activeTileLayer.addTo(realMap);
    routeLayerGroup = L.layerGroup().addTo(realMap);
    markerLayerGroup = L.layerGroup().addTo(realMap);
    return true;
  }

  function applyMapStyle(styleKey) {
    currentMapStyle = styleKey;
    const mapContainer = document.getElementById("fujianRealMap");
    if (!realMap || !mapContainer) return;

    const targetLayer = styleKey === "satellite"
      ? satelliteTileLayer
      : (useEsriStreetFallback ? esriStreetLayer : osmTileLayer);

    if (activeTileLayer && activeTileLayer !== targetLayer && realMap.hasLayer(activeTileLayer)) {
      realMap.removeLayer(activeTileLayer);
    }
    if (targetLayer && !realMap.hasLayer(targetLayer)) {
      targetLayer.addTo(realMap);
    }
    activeTileLayer = targetLayer;
    mapContainer.classList.toggle("map-dark-tiles", styleKey === "dark");
  }

  function isDashedSegment(idA, idB) {
    const railPair = (idA === "fz_station" && idB === "xm_station") || (idA === "xm_station" && idB === "fz_station");
    const ferryNodes = ["xiagu_pier", "gulangyu", "lundu_zhongshan"];
    const ferryPair = ferryNodes.includes(idA) && ferryNodes.includes(idB) && idA !== idB;
    return railPair || ferryPair;
  }

  function focusRealMap(focusKey, routeNodeIds = currentRouteNodes) {
    if (!realMap || typeof L === "undefined") return;

    let targetIds = [];
    if (focusKey === "fuzhou") {
      targetIds = ["fz_station", "fz_hotel", "sanfang", "fudao", "dongmen_f1", "shangxiahang", "yantaishan", "foc_t2"];
    } else if (focusKey === "xiamen") {
      targetIds = ["xm_station", "xiagu_pier", "xm_bashi", "gulangyu", "lundu_zhongshan", "shapowei"];
    } else if (focusKey === "all") {
      targetIds = Object.keys(FUJIAN_MAP_NODES);
    } else {
      const hasXiamen = routeNodeIds.some((id) => ["xm_station", "xm_bashi", "xiagu_pier", "gulangyu", "lundu_zhongshan", "shapowei"].includes(id));
      targetIds = hasXiamen
        ? routeNodeIds.filter((id) => id !== "fz_station" && id !== "fz_hotel")
        : routeNodeIds;
      if (targetIds.length === 0) targetIds = routeNodeIds;
    }

    const latLngs = targetIds
      .map((id) => FUJIAN_MAP_NODES[id])
      .filter(Boolean)
      .map((n) => [n.lat, n.lng]);

    if (latLngs.length >= 2) {
      realMap.fitBounds(L.latLngBounds(latLngs), { padding: [46, 46], maxZoom: 14 });
    } else if (latLngs.length === 1) {
      realMap.setView(latLngs[0], 13);
    }
  }

  function renderRealMap(routeNodeIds = []) {
    if (!initRealMap()) return;

    routeLayerGroup.clearLayers();
    markerLayerGroup.clearLayers();

    for (let i = 0; i < routeNodeIds.length - 1; i++) {
      const a = FUJIAN_MAP_NODES[routeNodeIds[i]];
      const b = FUJIAN_MAP_NODES[routeNodeIds[i + 1]];
      if (!a || !b) continue;
      const dashed = isDashedSegment(a.id, b.id);
      L.polyline([[a.lat, a.lng], [b.lat, b.lng]], {
        color: dashed ? "#38bdf8" : "#f26a36",
        weight: dashed ? 3.5 : 4.5,
        opacity: 0.9,
        dashArray: dashed ? "8, 8" : null
      }).addTo(routeLayerGroup);
    }

    Object.values(FUJIAN_MAP_NODES).forEach((node) => {
      const stepOrder = routeNodeIds.indexOf(node.id);
      const isInRoute = stepOrder >= 0;
      const pinClass = isInRoute
        ? `fujian-pin ${node.isHub ? "hub" : "active"}`
        : "fujian-pin dimmed";
      const pinText = isInRoute ? String(stepOrder + 1) : "";

      const icon = L.divIcon({
        className: "fujian-pin-wrap",
        html: `<div class="${pinClass}">${esc(pinText)}</div>`,
        iconSize: isInRoute ? [28, 28] : [14, 14],
        iconAnchor: isInRoute ? [14, 14] : [7, 7]
      });

      const amapUrl = `https://uri.amap.com/search?keyword=${encodeURIComponent(node.zh)}`;
      const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${node.lat},${node.lng}`)}`;

      const popupHtml = `
        <div class="fujian-popup-body">
          <div class="fujian-popup-title">${isInRoute ? `[${stepOrder + 1}] ` : ""}${esc(node.label)}</div>
          <div class="fujian-popup-zh">${esc(node.zh)}</div>
          <p class="fujian-popup-desc">${esc(node.sub)}</p>
          <div class="fujian-popup-links">
            <a class="fujian-popup-link" href="${amapUrl}" target="_blank" rel="noopener noreferrer">🧭 고덕지도(Amap)</a>
            <a class="fujian-popup-link" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">🗺️ Google Maps</a>
          </div>
        </div>
      `;

      const marker = L.marker([node.lat, node.lng], {
        icon,
        zIndexOffset: isInRoute ? 500 + stepOrder : 0
      });

      marker.bindPopup(popupHtml, { className: "fujian-map-popup", maxWidth: 270 });
      if (isInRoute) {
        marker.bindTooltip(`${stepOrder + 1}. ${node.label}`, {
          permanent: true,
          direction: "top",
          offset: [0, -14],
          className: "fujian-pin-label"
        });
      }
      marker.addTo(markerLayerGroup);
    });

    focusRealMap(currentMapFocus, routeNodeIds);
  }

  /**
   * 1. Render Interactive Fujian (Fuzhou-Xiamen) Maps (Real Leaflet + SVG Schematic)
   */
  function renderFujianMap(routeNodeIds = []) {
    currentRouteNodes = routeNodeIds;
    renderRealMap(routeNodeIds);

    const svg = document.getElementById("fujianMapSvg");
    const tooltip = document.getElementById("mapNodeTooltip");
    if (!svg) return;

    const points = routeNodeIds
      .map((id) => FUJIAN_MAP_NODES[id])
      .filter(Boolean);

    let activePathD = "";
    if (points.length >= 2) {
      activePathD = points
        .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
        .join(" ");
    }

    const bgLines = [
      ["fz_station", "fz_hotel"],
      ["fz_hotel", "sanfang"],
      ["sanfang", "fudao"],
      ["fz_hotel", "shangxiahang"],
      ["shangxiahang", "yantaishan"],
      ["fz_station", "dongmen_f1"],
      ["dongmen_f1", "foc_t2"],
      ["fz_station", "xm_station"],
      ["xm_station", "xm_bashi"],
      ["xm_bashi", "shapowei"],
      ["xm_bashi", "xiagu_pier"],
      ["xiagu_pier", "gulangyu"],
      ["gulangyu", "lundu_zhongshan"],
      ["lundu_zhongshan", "xm_station"]
    ];

    const bgPathsMarkup = bgLines
      .map(([a, b]) => {
        const na = FUJIAN_MAP_NODES[a];
        const nb = FUJIAN_MAP_NODES[b];
        return `<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" class="map-route-bg" />`;
      })
      .join("");

    const nodesMarkup = Object.values(FUJIAN_MAP_NODES)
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
      <rect x="28" y="42" width="320" height="365" rx="18" fill="hsla(158, 72%, 44%, 0.05)" stroke="hsla(158, 72%, 44%, 0.22)" stroke-dasharray="4 4" />
      <text x="188" y="68" class="map-node-text">🌿 푸저우 권역 (福州 · 3연박 거점 & 공항 T2)</text>

      <rect x="415" y="42" width="398" height="365" rx="18" fill="hsla(16, 88%, 58%, 0.05)" stroke="hsla(16, 88%, 58%, 0.22)" stroke-dasharray="4 4" />
      <text x="614" y="68" class="map-node-text">🌊 샤먼 권역 (厦门 · 07:45~21:30 무짐 레이드)</text>

      <!-- Min River & Xiamen Bay Water Shapes -->
      <path d="M 35 322 Q 150 308, 340 330" fill="none" stroke="hsla(190, 80%, 50%, 0.28)" stroke-width="10" stroke-linecap="round" />
      <ellipse cx="505" cy="215" rx="52" ry="86" fill="hsla(190, 80%, 50%, 0.12)" stroke="hsla(190, 80%, 50%, 0.3)" />

      <!-- High-Speed Rail Label -->
      <text x="382" y="96" class="map-node-text">🚄 고속철 (1h 40m)</text>

      ${bgPathsMarkup}
      ${activePathD ? `<path d="${activePathD}" class="map-route-active" />` : ""}
      ${nodesMarkup}
    `;

    svg.querySelectorAll(".map-node-group").forEach((grp) => {
      const nodeId = grp.getAttribute("data-node-id");
      const info = FUJIAN_MAP_NODES[nodeId];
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
    const summaryBar = document.getElementById("mapRouteSummary");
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

    const updateRouteFeedback = (summaryText) => {
      if (tooltip && summaryText) {
        tooltip.textContent = `💡 ${summaryText}`;
        tooltip.classList.add("visible");
      }
      if (summaryBar && summaryText) {
        summaryBar.textContent = `💡 ${summaryText}`;
      }
    };

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `weather-btn ${opt.key === activeOptionKey ? "active" : ""}`;
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        activeOptionKey = opt.key;
        currentMapFocus = "route";
        document.querySelectorAll("[data-map-focus]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-map-focus") === "route");
        });
        tabGroup.querySelectorAll(".weather-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (window.TravelRecipeCore) {
          window.TravelRecipeCore.renderActiveDayTimeline({
            ...dayData,
            timeline: opt.timeline || dayData.timeline
          });
        }
        renderFujianMap(opt.routeNodes);
        highlightFatigueRow(activeDayIndex, activeOptionKey);
        updateRouteFeedback(opt.summary);
      });
      tabGroup.appendChild(btn);
    });

    if (window.TravelRecipeCore) {
      window.TravelRecipeCore.renderActiveDayTimeline({
        ...dayData,
        timeline: activeOpt.timeline || dayData.timeline
      });
    }
    renderFujianMap(activeOpt.routeNodes);
    updateRouteFeedback(activeOpt.summary);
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
      const isMatch = rDay === dayIdx && (rOpt === optKey || rDay === 0 || rDay === 3);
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
        currentMapFocus = "route";
        document.querySelectorAll("[data-map-focus]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-map-focus") === "route");
        });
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
   * 4. Render Reference Decks (Hotel Comparison & 2026 Operational Rules)
   */
  function renderReferenceDecks() {
    const container = document.getElementById("restaurantAndCautionContainer");
    if (!container) return;
    container.innerHTML = "";

    fujianReferenceDecks.forEach((deck) => {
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
   * 5. Render Ordering Phrasebook & Filterable Bilingual Place Dictionary
   */
  function renderPhrasebook() {
    const container = document.getElementById("phrasebookContainer");
    if (!container) return;
    container.innerHTML = "";

    fujianPhrasesData.forEach((p) => {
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
      ? fujianPlaceDictionary
      : fujianPlaceDictionary.filter((item) => item.cat === filterKey);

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
   * 6. Switch Active Hotel Base (RongTang vs Lucky)
   */
  function activateBase(baseKey) {
    const planData = fujianPlansData[baseKey];
    if (!planData || !window.TravelRecipeCore) return;

    activeBaseKey = baseKey;
    activeDayIndex = 0;
    activeOptionKey = planData.days[0]?.routeKey || "";
    currentMapFocus = "route";
    document.querySelectorAll("[data-map-focus]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-map-focus") === "route");
    });
    syncHotelNodeForBase(baseKey);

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

    window.TravelRecipeCore.initStandardPlanner(
      {
        ...planData,
        foods: fujianFoodsData,
        experiences: fujianExperiencesData
      },
      {
        onDaySelect: (day, idx) => {
          activeDayIndex = idx;
          activeOptionKey = day.routeKey || (day.options && day.options[0]?.key) || "";
          currentMapFocus = "route";
          document.querySelectorAll("[data-map-focus]").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-map-focus") === "route");
          });
          renderDayOptionSwitcher(day);
          highlightFatigueRow(activeDayIndex, activeOptionKey);
        }
      }
    );

    renderFatigueTable(planData);
    renderDayOptionSwitcher(planData.days[0]);
  }

  // Bind Hotel Base Switcher Buttons
  const btnBaseRongtang = document.getElementById("btnBaseRongtang");
  const btnBaseLucky = document.getElementById("btnBaseLucky");
  if (btnBaseRongtang && btnBaseLucky) {
    btnBaseRongtang.addEventListener("click", () => {
      btnBaseRongtang.classList.add("active");
      btnBaseRongtang.setAttribute("aria-selected", "true");
      btnBaseLucky.classList.remove("active");
      btnBaseLucky.setAttribute("aria-selected", "false");
      activateBase("rongtang");
    });

    btnBaseLucky.addEventListener("click", () => {
      btnBaseLucky.classList.add("active");
      btnBaseLucky.setAttribute("aria-selected", "true");
      btnBaseRongtang.classList.remove("active");
      btnBaseRongtang.setAttribute("aria-selected", "false");
      activateBase("lucky");
    });
  }

  // Bind Map Toolbar Controls (Real Map vs Schematic, Focus, Keyless Map Style)
  const btnMapReal = document.getElementById("btnMapReal");
  const btnMapSchematic = document.getElementById("btnMapSchematic");
  const realMapEl = document.getElementById("fujianRealMap");
  const schematicEl = document.getElementById("fujianSchematicContainer");
  const focusGroup = document.getElementById("mapFocusGroup");
  const styleGroup = document.getElementById("mapStyleGroup");

  if (btnMapReal && btnMapSchematic && realMapEl && schematicEl) {
    btnMapReal.addEventListener("click", () => {
      currentMapMode = "real";
      btnMapReal.classList.add("active");
      btnMapReal.setAttribute("aria-pressed", "true");
      btnMapSchematic.classList.remove("active");
      btnMapSchematic.setAttribute("aria-pressed", "false");
      realMapEl.hidden = false;
      schematicEl.hidden = true;
      if (focusGroup) focusGroup.hidden = false;
      if (styleGroup) styleGroup.hidden = false;
      if (realMap) {
        setTimeout(() => {
          realMap.invalidateSize();
          focusRealMap(currentMapFocus, currentRouteNodes);
        }, 40);
      }
    });

    btnMapSchematic.addEventListener("click", () => {
      currentMapMode = "schematic";
      btnMapSchematic.classList.add("active");
      btnMapSchematic.setAttribute("aria-pressed", "true");
      btnMapReal.classList.remove("active");
      btnMapReal.setAttribute("aria-pressed", "false");
      realMapEl.hidden = true;
      schematicEl.hidden = false;
      if (focusGroup) focusGroup.hidden = true;
      if (styleGroup) styleGroup.hidden = true;
    });
  }

  document.querySelectorAll("[data-map-focus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMapFocus = btn.getAttribute("data-map-focus") || "route";
      document.querySelectorAll("[data-map-focus]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      focusRealMap(currentMapFocus, currentRouteNodes);
    });
  });

  document.querySelectorAll("[data-map-style]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const styleKey = btn.getAttribute("data-map-style") || "osm";
      document.querySelectorAll("[data-map-style]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyMapStyle(styleKey);
    });
  });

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
  activateBase("lucky");
});
