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
    py: "Fúzhōu Chánglè Guójì Jīchǎng T2",
    badge: "국제선 입출국",
    label: "푸저우 공항 T2",
    sub: "FOC T2 (22:25 도착 · 15:00 출발)",
    koDesc: "2026년 9월 개항한 제2터미널로 인천(ICN) 직항이 도착·출발합니다. 밤 22:25 도착 시에는 공항철도 막차(22:30) 종료로 디디/택시(45~50분)를 이용하고, 귀국일(15:00)에는 빈하이 쾌선 F1 공항역 B출구로 바로 연결됩니다.",
    meta: "🚇 F1선 공항역 B출구 (17위안) · 🚕 심야 디디 120~180위안",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Terminal%40ZSFZ%4020180802.jpg/330px-Terminal%40ZSFZ%4020180802.jpg",
    isHub: true
  },
  dongmen_f1: {
    id: "dongmen_f1",
    x: 245,
    y: 280,
    lat: 26.0865,
    lng: 119.3140,
    zh: "福州东门地铁站",
    py: "Dōngmén Dìtiězhàn",
    badge: "공항쾌선 환승역",
    label: "둥먼역 (F1 쾌선)",
    sub: "빈하이 쾌선 F1 · 4호선 환승 거점",
    koDesc: "푸저우 시내 동쪽의 빈하이 쾌선(F1) 및 지하철 4호선 환승 허브입니다. 룽탕 호텔이나 동제커우 인근에서 공항으로 갈 때 대역 쾌차(38분대)가 정차하는 핵심 역입니다.",
    meta: "🚇 F1 대역 쾌차 정차 · 공항까지 약 32~35분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/202508_A_Binhai_Express_Train_Passes_Shouzhan_Station.jpg/330px-202508_A_Binhai_Express_Train_Passes_Shouzhan_Station.jpg",
    isHub: true
  },
  fz_station: {
    id: "fz_station",
    x: 170,
    y: 112,
    lat: 26.1095,
    lng: 119.3202,
    zh: "福州站",
    py: "Fúzhōu Zhàn",
    badge: "고속철 · F1 시종착",
    label: "푸저우역 (福州站)",
    sub: "샤먼 고속철(07:45/23:10) & F1 시종착",
    koDesc: "Day 2 샤먼 왕복 고속열차(07:45 출발 / 23:10 복귀)와 Day 3 공항 빈하이 쾌선 F1이 모두 출발하는 중심 기차역입니다. 럭키 호텔에서 걸어서 5분 거리라 환승이나 새벽·심야 이동 부담이 전혀 없습니다.",
    meta: "🚄 샤먼역 약 1h 40m · 🚇 F1 공항 직통 38~45m",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/202102_Fuzhou_Railway_Station.jpg/330px-202102_Fuzhou_Railway_Station.jpg",
    isHub: true
  },
  fz_hotel: {
    id: "fz_hotel",
    x: 145,
    y: 215,
    lat: 26.1068,
    lng: 119.3208,
    zh: "福州好运酒店 华林路373号",
    py: "Fúzhōu Hǎoyùn Jiǔdiàn",
    badge: "확정 3연박 숙소",
    label: "럭키 호텔 (확정 3연박)",
    sub: "푸저우역 K출구 1분 · 기차역 도보 5분",
    koDesc: "3박 내내 캐리어를 한 번만 풀고 지내는 베이스 숙소입니다. 2024년 리뉴얼된 스마트 객실에 무료 야간 죽과 조식이 제공되며, 역과 공항철이 도보 5분이라 일정 피로도를 가장 크게 낮춰줍니다.",
    meta: "🏨 华林路373号 · 체크인 시 고층/안쪽 객실 요청 추천",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/202102_Fuzhou_Railway_Station.jpg/330px-202102_Fuzhou_Railway_Station.jpg",
    isHub: true
  },
  sanfang: {
    id: "sanfang",
    x: 78,
    y: 195,
    lat: 26.0852,
    lng: 119.2965,
    zh: "三坊七巷",
    py: "Sānfāng Qīxiàng",
    badge: "Day 1 · 3 필수 명소",
    label: "삼방칠항",
    sub: "명·청 고가옥 지구 · 하트 반얀나무",
    koDesc: "‘세 개의 방과 일곱 개의 골목’이라는 뜻의 천년 역사 거리입니다. 하트 모양 반얀나무(爱心树)와 흰 담장·말머리 지붕(马头墙)이 이어지며, 이진팡(衣锦坊) 수상 무대와 대명로(大明路) 쪽 노포 조식(궈볜후·위완·러우옌)이 바로 옆입니다.",
    meta: "⏱️ 추천 2~2.5시간 · 🎟️ 거리 무료 · 🚇 1호선 둥제커우역",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/%E4%B8%9C%E7%99%BE%E4%B8%AD%E5%BF%83A%E9%A6%8610%E6%A5%BC%E7%9E%AD%E6%9C%9B%E5%8F%B0%E8%A5%BF%E4%B8%89%E5%9D%8A%E4%B8%83%E5%B7%B7.jpg/330px-%E4%B8%9C%E7%99%BE%E4%B8%AD%E5%BF%83A%E9%A6%8610%E6%A5%BC%E7%9E%AD%E6%9C%9B%E5%8F%B0%E8%A5%BF%E4%B8%89%E5%9D%8A%E4%B8%83%E5%B7%B7.jpg",
    isHub: false
  },
  fudao: {
    id: "fudao",
    x: 75,
    y: 120,
    lat: 26.0942,
    lng: 119.2868,
    zh: "福道3号口",
    py: "Fúdào Sānhàokǒu",
    badge: "Day 1 오후 선택",
    label: "푸다오 3호문 (숲길)",
    sub: "공중 강철 숲 데크 스카이워크",
    koDesc: "도시 숲 위를 가로지르는 총연장 19km의 공중 강철 보행 데크입니다. 가장 인기 있는 3호문(메이펑산 구간)으로 올라가면 완만한 경사를 따라 숲과 도심 파노라마를 가볍게 걷고 서호공원으로 내려올 수 있습니다.",
    meta: "⏱️ 핵심 구간 45~60분 · 🎟️ 무료 · 🚕 삼방칠항에서 10분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/20181221%E7%A6%8F%E5%B7%9E%E7%A6%8F%E9%81%93%EF%BC%88%E6%A2%85%E5%B3%B0%E5%B1%B1%E5%9C%B0%E5%85%AC%E5%9B%AD%EF%BC%89_05.jpg/330px-20181221%E7%A6%8F%E5%B7%9E%E7%A6%8F%E9%81%93%EF%BC%88%E6%A2%85%E5%B3%B0%E5%B1%B1%E5%9C%B0%E5%85%AC%E5%9B%AD%EF%BC%89_05.jpg",
    isHub: false
  },
  shangxiahang: {
    id: "shangxiahang",
    x: 110,
    y: 290,
    lat: 26.0500,
    lng: 119.3000,
    zh: "上下杭 解放桥",
    py: "Shàngxiàháng",
    badge: "Day 1 야경 · 저녁",
    label: "상하항 · 해방교",
    sub: "붉은 홍등 운하 & 해산물 거리",
    koDesc: "옛 푸저우 상인들의 물류·금융 중심지였던 수변 거리입니다. 해 질 무렵 붉은 등불이 켜지는 삼통교(三通桥) 운하 야경이 압권이며, 왕좡 아미 해산물 포장마차와 얼롱보 위안샤오 노포가 모여 있습니다.",
    meta: "⏱️ 추천 2시간 · 🎟️ 무료 · 🚇 1호선 다다오역(达道站)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/%E4%B8%8A%E4%B8%8B%E6%9D%AD_%E5%85%A8%E6%99%AF%E5%9B%BE-2025.jpg/330px-%E4%B8%8A%E4%B8%8B%E6%9D%AD_%E5%85%A8%E6%99%AF%E5%9B%BE-2025.jpg",
    isHub: false
  },
  yantaishan: {
    id: "yantaishan",
    x: 135,
    y: 365,
    lat: 26.0420,
    lng: 119.3140,
    zh: "烟台山 万春巷",
    py: "Yāntáishān",
    badge: "Day 1 노을 · 카페",
    label: "연태산 (烟台山)",
    sub: "근대 영사관 언덕 & 스페셜티 카페",
    koDesc: "민강 남쪽 언덕에 19세기 외국 영사관과 붉은 벽돌 양옥이 보존된 감성 지구입니다. ‘가장 아름다운 모퉁이’ 완춘샹(万春巷)과 러췬루를 거닐며 커피 한 잔과 함께 민강 일몰을 보기 가장 좋습니다.",
    meta: "⏱️ 추천 1.5~2시간 · 🎟️ 무료 · 🚇 1호선 상텅역(上藤站)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/River_min_and_chongseng_hill.JPG/330px-River_min_and_chongseng_hill.JPG",
    isHub: false
  },
  xm_station: {
    id: "xm_station",
    x: 745,
    y: 120,
    lat: 24.4703,
    lng: 118.1111,
    zh: "厦门站",
    py: "Xiàmén Zhàn",
    badge: "Day 2 샤먼 관문",
    label: "샤먼역 (厦门站)",
    sub: "도심 중심 고속철역 (09:25 / 21:30)",
    koDesc: "샤먼섬 도심 한가운데 있는 고속철역입니다. 교외의 샤먼북역(厦门北站)보다 시내 관광지(팔시·중산로·사포웨이)까지 디디 15분 거리로 훨씬 가까워 11시간 당일치기 효율을 극대화해 줍니다.",
    meta: "🚄 푸저우역 약 1h 40m · 🚕 팔시/중산로 15분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/New_Xiamen_Railway_Station_South_Square.jpg/330px-New_Xiamen_Railway_Station_South_Square.jpg",
    isHub: true
  },
  xiagu_pier: {
    id: "xiagu_pier",
    x: 545,
    y: 130,
    lat: 24.4930,
    lng: 118.0705,
    zh: "厦鼓码头 东渡码头",
    py: "Xiàgǔ Mǎtóu",
    badge: "Day 2 구랑위 승선",
    label: "샤구 부두 (둥두)",
    sub: "주간 관광객 구랑위 페리 출발지",
    koDesc: "오전·오후 주간 시간대(07:00~18:00경)에 외국인·타지 관광객이 구랑위로 들어가는 공식 크루즈 터미널입니다. 출발 45분 전 도착 및 실물 여권 보안검색이 필수입니다.",
    meta: "⛴️ 왕복 35위안 (3~7일 전 예매) · 🚇 2호선 요우룬중신역",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/%E9%BC%93%E6%B5%AA%E5%B1%BF_-_panoramio.jpg/330px-%E9%BC%93%E6%B5%AA%E5%B1%BF_-_panoramio.jpg",
    isHub: true
  },
  xm_bashi: {
    id: "xm_bashi",
    x: 615,
    y: 205,
    lat: 24.4582,
    lng: 118.0752,
    zh: "厦门第八市场 八市",
    py: "Xiàmén Bāshì",
    badge: "Day 2 미식 성지",
    label: "팔시 (제8시장)",
    sub: "100년 전통 해산물·길거리 음식 시장",
    koDesc: "샤먼 현지인의 활기찬 아침을 만나는 최고 먹방 시장입니다. 아제 우샹(오향 튀김롤), 주지 서우쓰지(손찢음 닭), 통통한 굴전(海蛎煎), 땅콩수프, 인근 위에화 사차몐(沙茶面)까지 한 번에 맛볼 수 있습니다.",
    meta: "⏱️ 추천 1시간 · 🍜 메뉴당 10~35위안 · 🚕 샤먼역 15분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Shachamian.JPG/330px-Shachamian.JPG",
    isHub: false
  },
  gulangyu: {
    id: "gulangyu",
    x: 470,
    y: 255,
    lat: 24.4452,
    lng: 118.0673,
    zh: "鼓浪屿 日光岩",
    py: "Gǔlàngyǔ · Rìguāngyán",
    badge: "UNESCO 세계유산",
    label: "구랑위 · 일광암",
    sub: "차량 없는 붉은 지붕 & 피아노의 섬",
    koDesc: "자동차가 다니지 않는 유네스코 세계유산 섬입니다. 산추톈 부두에서 ‘가장 아름다운 모퉁이’를 지나 섬 최고봉 일광암(日光岩)에 오르면 붉은 기와 지붕과 샤먼 바다가 360도로 펼쳐집니다.",
    meta: "⏱️ 추천 3.5~4시간 · 🎟️ 일광암 등 통합권 별도 (도보 필수)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/%E5%8E%A6%E9%97%A8%E9%BC%93%E6%B5%AA%E5%B1%BF%E8%BD%AE%E6%B8%A1%E6%9C%9B%E9%BC%93%E6%B5%AA%E5%B1%BF%E5%9C%B0%E6%A0%87_-_%E6%97%A5%E5%85%89%E5%B2%A9_-_panoramio.jpg/330px-%E5%8E%A6%E9%97%A8%E9%BC%93%E6%B5%AA%E5%B1%BF%E8%BD%AE%E6%B8%A1%E6%9C%9B%E9%BC%93%E6%B5%AA%E5%B1%BF%E5%9C%B0%E6%A0%87_-_%E6%97%A5%E5%85%89%E5%B2%A9_-_panoramio.jpg",
    isHub: false
  },
  lundu_zhongshan: {
    id: "lundu_zhongshan",
    x: 585,
    y: 295,
    lat: 24.4515,
    lng: 118.0785,
    zh: "轮渡码头 中山路步行街",
    py: "Lúndù Mǎtóu · Zhōngshānlù",
    badge: "Day 2 야간 숏컷·저녁",
    label: "룬두 부두 · 중산로",
    sub: "18시 이후 구랑위 직결 & 남양 아케이드",
    koDesc: "동계 18:00(하계 19:00) 이후 구랑위에서 나오는 페리가 바로 도착하는 도심 부두와 그 앞 중산로 보행가입니다. 분홍빛 남양식 기둥 회랑 야경 속에서 장무야(생강 오리찜)와 쓰궈탕 빙수를 즐기세요.",
    meta: "⛴️ 야간 복귀 직결 · 🍲 장무야 70~120위안/인 · 🚕 샤먼역 15분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Zhongshan_Rd.%2C_Xiamen.jpg/330px-Zhongshan_Rd.%2C_Xiamen.jpg",
    isHub: false
  },
  shapowei: {
    id: "shapowei",
    x: 710,
    y: 350,
    lat: 24.4402,
    lng: 118.0825,
    zh: "沙坡尾 白城沙滩",
    py: "Shāpōwěi · Báichéng",
    badge: "Day 2 해안 감성",
    label: "사포웨이 · 바이청 해변",
    sub: "옛 어선 포구 카페 & 연무대교 해변",
    koDesc: "전통 어선 피난항이 감각적인 카페·편집숍 지구로 탈바꿈한 사포웨이와, 바다 위 전망대(연무대교)·모래 해변이 이어지는 바이청 해변 구간입니다. 트윈타워 뷰와 일몰 산책 명소입니다.",
    meta: "⏱️ 추천 1.5~2시간 · 🎟️ 무료 · ☕ 포구 뷰 카페 다수",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Xiamen_coast_road_bridge_PB200054a.jpg/330px-Xiamen_coast_road_bridge_PB200054a.jpg",
    isHub: false
  }
};

/**
 * Additional Notable Sightseeing & Culinary POIs (Clickable on Map, Outside Core Route)
 */
const FUJIAN_EXTRA_POIS = [
  {
    id: "westlake",
    city: "fuzhou",
    kind: "sight",
    lat: 26.0910,
    lng: 119.2930,
    label: "푸저우 서호공원",
    zh: "福州西湖公园",
    py: "Fúzhōu Xīhú Gōngyuán",
    badge: "푸저우 추천 명소",
    koDesc: "1,700년 역사를 간직한 푸저우 대표 호수 정원입니다. 수양버들과 고전 석교(유산교)가 어우러져 있으며 푸다오 3호문·푸젠성 박물관과 바로 이어져 가볍게 산책하기 좋습니다.",
    meta: "⏱️ 산책 40~60분 · 🎟️ 무료 · 삼방칠항 북서쪽 도보/차량 8분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/%E7%A6%8F%E5%B7%9E%E8%A5%BF%E6%B9%96%E5%85%AC%E5%9C%92oeotwc_-_panoramio.jpg/330px-%E7%A6%8F%E5%B7%9E%E8%A5%BF%E6%B9%96%E5%85%AC%E5%9C%92oeotwc_-_panoramio.jpg"
  },
  {
    id: "linzexu",
    city: "fuzhou",
    kind: "sight",
    lat: 26.0816,
    lng: 119.2974,
    label: "임칙서 기념관",
    zh: "林则徐纪念馆",
    py: "Lín Zéxú Jìniànguǎn",
    badge: "역사·우천 실내",
    koDesc: "아편전쟁 당시 호문 소각으로 유명한 청대 명신 임칙서를 기리는 사당과 정원입니다. 삼방칠항 남쪽 출구 바로 근처라 붉은 담장과 전통 정원을 보며 비 오는 날 실내 대안으로도 좋습니다.",
    meta: "⏱️ 관람 30~45분 · 🎟️ 무료 (신분증/여권 지참) · 삼방칠항 남측 도보 3분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/%E6%9E%97%E6%96%87%E5%BF%A0%E5%85%AC%E7%A5%A0%E5%B1%8F%E9%97%A8.jpg/330px-%E6%9E%97%E6%96%87%E5%BF%A0%E5%85%AC%E7%A5%A0%E5%B1%8F%E9%97%A8.jpg"
  },
  {
    id: "wuta",
    city: "fuzhou",
    kind: "sight",
    lat: 26.0793,
    lng: 119.2966,
    label: "오산 · 오탑 (백탑 맞은편)",
    zh: "乌山 · 乌塔",
    py: "Wūshān · Wūtǎ",
    badge: "고대 석탑 · 야경",
    koDesc: "오대십국 민나라 때 세워진 35m 높이의 검은 화강암 팔각 7층 석탑과 오산 역사 공원입니다. 길 건너 우산의 백탑(白塔)과 함께 ‘삼산양탑(三山两塔)’으로 불리는 푸저우의 상징입니다.",
    meta: "⏱️ 산책 30~45분 · 🎟️ 무료 · 난먼더우역 인근 도보 5분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/%E5%B4%87%E5%A6%99%E4%BF%9D%E5%9C%A3%E5%9D%9A%E7%89%A2%E5%A1%94_%E4%B8%9C%E4%BE%A7%E8%BF%9C.jpg/330px-%E5%B4%87%E5%A6%99%E4%BF%9D%E5%9C%A3%E5%9D%9A%E7%89%A2%E5%A1%94_%E4%B8%9C%E4%BE%A7%E8%BF%9C.jpg"
  },
  {
    id: "zhenhailou",
    city: "fuzhou",
    kind: "sight",
    lat: 26.1003,
    lng: 119.2976,
    label: "진해루 · 핑산공원",
    zh: "镇海楼 · 屏山公园",
    py: "Zhènhǎilóu · Píngshān",
    badge: "도심 전망 포인트",
    koDesc: "명나라 때 처음 세워져 푸저우 구도심 북쪽 성곽 중심축을 지키는 웅장한 누각입니다. 핑산 언덕 위에서 푸저우 시내 전경과 삼방칠항 방향을 한눈에 내려다볼 수 있습니다.",
    meta: "⏱️ 관람 40분 · 🎟️ 공원 무료 · 럭키 호텔에서 디디 8분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Zhenhai_tower_front.JPG/330px-Zhenhai_tower_front.JPG"
  },
  {
    id: "fuzhou_museum",
    city: "fuzhou",
    kind: "sight",
    lat: 26.0938,
    lng: 119.2820,
    label: "푸젠성 박물관",
    zh: "福建博物院",
    py: "Fújiàn Bówùyuàn",
    badge: "우천 실내 강력추천",
    koDesc: "서호공원 바로 옆에 자리한 성급 종합 박물관으로 해상 실크로드 무역 도자기와 민월국(闽越国) 유물을 전시합니다. 비가 많이 오는 날 오후 실내 코스로 완벽합니다.",
    meta: "⏱️ 관람 1~1.5시간 · 🎟️ 무료 (여권 지참, 월요일 휴관 주의)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/%E7%A6%8F%E5%BB%BA%E5%8D%9A%E7%89%A9%E9%99%A2_02.jpg/330px-%E7%A6%8F%E5%BB%BA%E5%8D%9A%E7%89%A9%E9%99%A2_02.jpg"
  },
  {
    id: "zhongzhou",
    city: "fuzhou",
    kind: "sight",
    lat: 26.0507,
    lng: 119.3106,
    label: "중저우다오 (유럽풍 성채섬)",
    zh: "中洲岛",
    py: "Zhōngzhōudǎo",
    badge: "민강 야경 포토스팟",
    koDesc: "연태산과 상하항을 잇는 해방교(解放桥) 한가운데 떠 있는 인공섬으로, 밤이 되면 유럽풍 돔 건축물에 조명이 켜져 ‘민강의 수상 성채’ 같은 화려한 야경을 보여줍니다.",
    meta: "⏱️ 해방교 건너며 감상 15~20분 · 🎟️ 무료 (외관 야경 포인트)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Fuzhou_zhongzhou_island.JPG/330px-Fuzhou_zhongzhou_island.JPG"
  },
  {
    id: "gushan",
    city: "fuzhou",
    kind: "sight",
    lat: 26.0568,
    lng: 119.3924,
    label: "고산 · 용천사 (케이블카)",
    zh: "鼓山 · 涌泉寺",
    py: "Gǔshān · Yǒngquánsì",
    badge: "반나절 명산 코스",
    koDesc: "푸저우 동쪽을 병풍처럼 감싼 명산과 천년 고찰 용천사입니다. 케이블카로 편하게 올라 민강과 푸저우 시내 전경을 조망할 수 있어 여유가 남거나 재방문 시 추천하는 대표 명소입니다.",
    meta: "⏱️ 반나절(2.5~3h) · 🚇 2호선 구산역(鼓山站) · 케이블카 별도",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/%E6%B6%8C%E6%B3%89%E5%AF%BA_-_Yongquan_Temple_-_2014.07_-_panoramio.jpg/330px-%E6%B6%8C%E6%B3%89%E5%AF%BA_-_Yongquan_Temple_-_2014.07_-_panoramio.jpg"
  },
  {
    id: "juchunyuan",
    city: "fuzhou",
    kind: "food",
    lat: 26.0866,
    lng: 119.3027,
    label: "쥐춘위안 (불도장 원조 본점)",
    zh: "聚春园大酒店",
    py: "Jùchūnyuán",
    badge: "핵심 미식 · 1865년",
    koDesc: "푸저우 최고급 보양식 ‘불도장(佛跳墙)’이 1865년 처음 탄생한 역사적 원조 본점입니다. Day 1 점심에 1인분 미니 항아리 불도장과 리치포크·타로 페이스트(芋泥)를 함께 맛보기 좋습니다.",
    meta: "🍲 불도장(가격대 다양)·리치포크 · 둥제커우역 도보 3분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Buddha_soup2.jpg/330px-Buddha_soup2.jpg"
  },
  {
    id: "shuzhuang",
    city: "xiamen",
    kind: "sight",
    lat: 24.4417,
    lng: 118.0645,
    label: "숙장화원 · 피아노 박물관",
    zh: "菽庄花园 · 钢琴博物馆",
    py: "Shūzhuāng Huāyuán",
    badge: "구랑위 핵심 정원",
    koDesc: "구랑위 남쪽 해안 절벽과 바다를 정원 안으로 끌어들인 ‘장해(藏海)’ 기법의 해변 명원입니다. 정원 안 팅타오쉬안(听涛轩)에는 세계 각국 희귀 고악기가 모인 피아노 박물관이 자리해 있습니다.",
    meta: "⏱️ 관람 45~60분 · 🎟️ 약 30위안 (일광암 통합권 포함 가능)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Shuzhuang_Garden%2C_2019-09-26_24.jpg/330px-Shuzhuang_Garden%2C_2019-09-26_24.jpg"
  },
  {
    id: "nanputuo",
    city: "xiamen",
    kind: "sight",
    lat: 24.4426,
    lng: 118.0942,
    label: "남보타사 (사찰 · 채식월병)",
    zh: "南普陀寺",
    py: "Nánpǔtuó Sì",
    badge: "샤먼 3대 필수 명소",
    koDesc: "당대에 창건되어 오로봉 바위산과 바다를 잇는 샤먼 최대의 유서 깊은 불교 사찰입니다. 대웅보전 뒤편 오로봉에 오르면 샤먼대와 바다 전경이 펼쳐지며, 사찰 명물 ‘남보타 채식 월병(素饼)’은 인기 선물입니다.",
    meta: "⏱️ 관람 1시간 · 🎟️ 무료 (3일 전 위챗 여권 사전예약 권장)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/South_Putuo_Temple_07353-Xiamen_%2848814202432%29.jpg/330px-South_Putuo_Temple_07353-Xiamen_%2848814202432%29.jpg"
  },
  {
    id: "xmu",
    city: "xiamen",
    kind: "sight",
    lat: 24.4375,
    lng: 118.1002,
    label: "샤먼대학교 · 푸룽 터널",
    zh: "厦门大学 · 芙蓉隧道",
    py: "Xiàmén Dàxué",
    badge: "캠퍼스 · 그래피티 터널",
    koDesc: "‘중국에서 가장 아름다운 캠퍼스’로 꼽히며 남양풍 붉은 지붕 교정과 학생들의 그래피티 벽화로 가득한 1km 길이의 푸룽 터널(芙蓉隧道)이 유명합니다. 남보타사와 바이청 해변 바로 사이에 있습니다.",
    meta: "⏱️ 방문객 사전 예약제 (시기에 따라 제한) · 외부 바이청 문에서 조망 가능",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Gulangyu_at_dusk.jpg/330px-Gulangyu_at_dusk.jpg"
  },
  {
    id: "hulishan",
    city: "xiamen",
    kind: "sight",
    lat: 24.4292,
    lng: 118.1066,
    label: "호리산 포대 (바다 요새)",
    zh: "胡里山炮台",
    py: "Húlǐshān Pàotái",
    badge: "해안 근대 유적",
    koDesc: "1894년 청나라 말기에 축조된 해안 방어 요새로, 280mm 독일 크루프 대포 원형이 그대로 보존되어 있습니다. 바이청 해변에서 해안 산책로를 따라 동쪽으로 10분만 걸으면 닿습니다.",
    meta: "⏱️ 관람 40분 · 🎟️ 약 25위안 · 바이청 해변 도보 10분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Hulishan_Fort%2C_2019-09-27_01.jpg/330px-Hulishan_Fort%2C_2019-09-27_01.jpg"
  },
  {
    id: "zengcuoan",
    city: "xiamen",
    kind: "food",
    lat: 24.4235,
    lng: 118.1225,
    label: "증조안 · 환도로 해안길",
    zh: "曾厝垵 · 环岛路",
    py: "Zēngcuò'ān · Huándǎolù",
    badge: "해안 먹자골목",
    koDesc: "옛 어촌 마을 골목에 망고·굴구이·꼬치 등 길거리 음식점과 소품샵이 밀집한 활기찬 해안 마을입니다. 바로 앞 환도로(环岛路)는 야자수 해안 드라이브·자전거 코스로 유명합니다.",
    meta: "⏱️ 산책 1시간 · 호리산 포대에서 차량 5분 (시간 여유 시 추천)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Huandao_Rd.JPG/330px-Huandao_Rd.JPG"
  },
  {
    id: "xm_north",
    city: "xiamen",
    kind: "transit",
    lat: 24.6368,
    lng: 118.0742,
    label: "샤먼북역 (참고 · 교외역)",
    zh: "厦门北站",
    py: "Xiàmén Běizhàn",
    badge: "참고: 350km/h 노선",
    koDesc: "푸저우남역↔샤먼북역 구간은 시속 350km 신형 해협 횡단 고속열차로 약 1시간이면 연결되지만, 샤먼 도심(중산로·팔시)까지 지하철 1호선으로 40분이 더 걸립니다. 이번 일정은 도심 직결 ‘샤먼역(厦门站)’을 우선 이용합니다.",
    meta: "🚄 푸저우남역 55~70분 · 🚇 시내까지 1호선 해상교량 구간 약 40분",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Xiamen_North_Railway_Station_South_Square.jpg/330px-Xiamen_North_Railway_Station_South_Square.jpg"
  },
  {
    id: "dongbai",
    city: "fuzhou",
    kind: "shop",
    lat: 26.0867,
    lng: 119.2974,
    label: "둥바이 센터 (三坊七巷 전망·백화점)",
    zh: "东百中心",
    py: "Dōngbǎi Zhōngxīn",
    badge: "🛍️ 푸저우 핵심 쇼핑",
    koDesc: "삼방칠항 난허우제 북쪽 입구(둥제커우역 1·4호선 직결) 바로 앞에 붙어 있어 동선 추가 이동 없이 들르기 좋습니다. 10층 무료 야외 전망대에서 삼방칠항의 검은 기와 지붕(马鞍墙) 파노라마를 내려다볼 수 있고, 지하 식품관과 로컬 브랜드 매장이 잘 갖춰져 있습니다.",
    meta: "🚇 둥제커우역(东街口站) 직결 · 📷 10F 무료 삼방칠항 루프탑 전망대",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/%E4%B8%9C%E7%99%BE%E4%B8%AD%E5%BF%83A%E9%A6%8610%E6%A5%BC%E7%9E%AD%E6%9C%9B%E5%8F%B0%E8%A5%BF%E4%B8%89%E5%9D%8A%E4%B8%83%E5%B7%B7.jpg/330px-%E4%B8%9C%E7%99%BE%E4%B8%AD%E5%BF%83A%E9%A6%8610%E6%A5%BC%E7%9E%AD%E6%9C%9B%E5%8F%B0%E8%A5%BF%E4%B8%89%E5%9D%8A%E4%B8%83%E5%B7%B7.jpg"
  },
  {
    id: "fz_mixc",
    city: "fuzhou",
    kind: "shop",
    lat: 26.0772,
    lng: 119.2775,
    label: "푸저우 완샹청 (푸다오 연계 쇼핑몰)",
    zh: "福州万象城",
    py: "Fúzhōu Wànxiàngchéng",
    badge: "🛍️ 푸저우 프리미엄 몰",
    koDesc: "푸다오 3·5번 출구와 서선강(西禅寺) 인근에 자리한 푸저우 최신 대형 복합쇼핑몰입니다. 푸다오 트레킹 후 시원하게 쉬며 식사하거나, 깔끔한 마트(Ole'/블리스 등)·재스민 차 브랜드·디저트 매장에서 선물용 패키지를 고르기 좋습니다.",
    meta: "🚶 푸다오·시찬쓰 택시 5~10분 · 🛒 마트·카페·차 선물샵 완비",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/201904_Fuzhou_Metro_Line_2_Train_Arriving_at_Jinshan_Station.jpg/330px-201904_Fuzhou_Metro_Line_2_Train_Arriving_at_Jinshan_Station.jpg"
  },
  {
    id: "xm_mixc",
    city: "xiamen",
    kind: "shop",
    lat: 24.4743,
    lng: 118.1116,
    label: "샤먼 완샹청 (샤먼역 옆 쇼핑몰)",
    zh: "厦门万象城",
    py: "Xiàmén Wànxiàngchéng",
    badge: "🛍️ 샤먼역 직결급 몰",
    koDesc: "샤먼역(厦门站)에서 도보·지하철 1정거장(후빈둥루역) 거리라 당일치기 열차 탑승 전후 40~60분 남는 시간에 최적입니다. 푸젠 대표 차 브랜드(바마·화샹위안 등)와 고급 수제 과자·뷰티/패션 매장을 쾌적하게 둘러볼 수 있습니다.",
    meta: "🚇 샤먼역/후빈둥루역 바로 옆 · 🚄 귀환 열차 타기 전 라스트 쇼핑",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Amoy_Skyscrapers_2018.jpg/330px-Amoy_Skyscrapers_2018.jpg"
  },
  {
    id: "zhonghua_city",
    city: "xiamen",
    kind: "shop",
    lat: 24.4552,
    lng: 118.0815,
    label: "중화청 (중산로 실내 복합몰)",
    zh: "中华城",
    py: "Zhōnghuáchéng",
    badge: "🛍️ 중산로 우천·휴식 스팟",
    koDesc: "샤먼 중산로 보행거리 남쪽 끝에 붙어 있는 대형 쇼핑몰로, 밤늦게까지 열려 있어 저녁 야경 산책이나 비 오는 날 피신처로 좋습니다. 지하 1층 기념품·티숍(茶庄)과 로컬 디저트·식당가 선택지가 풍부합니다.",
    meta: "🚶 중산로 보행거리 남단 직결 · 🌙 22:00까지 영업·우천 시 최적",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Zhongshan_Rd.%2C_Xiamen.jpg/330px-Zhongshan_Rd.%2C_Xiamen.jpg"
  },
  {
    id: "ajizai",
    city: "xiamen",
    kind: "shop",
    lat: 24.4573,
    lng: 118.0757,
    label: "아지자이 노포 (샤먼 셴빙 본점)",
    zh: "阿吉仔 (大元路店)",
    py: "Ājízǎi (Dàyuánlù Diàn)",
    badge: "🍪 샤먼 현지인 줄서는 빵집",
    koDesc: "팔시(八市)와 중산로 사이 골목 다위안루에 있는 샤먼 최고 인기 노포 제과점입니다. 관광객용 비싼 상자 대신, 고소하고 담백한 코코넛 파이(椰子饼)·마티수(马蹄酥)·타로 페이스트 파이를 현지 가격으로 소량씩 맛보고 챙기기 좋습니다.",
    meta: "🚶 팔시(八市) 도보 3분 · 🎁 코코넛파이(椰子饼) 한국 반입 OK",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Wifecake.jpg/330px-Wifecake.jpg"
  }
];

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
  },
  {
    name: "푸저우 훙자오·위니 (荔枝肉·红糟鳗·芋泥)",
    badge: "민차이 시그니처",
    memo: "붉은 홍국주 찌개미(红糟)로 잡내 없이 은은한 발효 풍미를 내는 푸저우 요리와, 돼지기름·타로를 부드럽게 갈아 올린 디저트 '타이바오위니(太保芋泥)'는 현지 식당에서만 즐길 수 있는 별미입니다.",
    visualId: "draw-hotpot"
  },
  {
    name: "푸젠 4대 명차 & 청감람 (乌龙茶·白茶·青橄榄)",
    badge: "다도 · 식후 문화",
    memo: "푸젠은 쿵푸차(工夫茶)의 본고장입니다. 우이산 대홍포(岩茶), 안시 철관음(铁观音), 푸딩 백차(白茶), 푸저우 재스민차를 시음하고, 씹을수록 단맛이 도는 푸저우 '청감람(青橄榄)'과 여름 용안·겨울 비파 같은 계절 과일도 현지에서 꼭 맛보세요.",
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
  },
  {
    id: "min_culture",
    tabLabel: "식문화 · 특산품 · 공예",
    badge: "비구매 포함",
    badgeTone: "warm",
    title: "푸저우 vs 샤먼 식문화 · 비구매 전통 공예 감상",
    desc: "기념품으로 사 오지 않더라도 현지에서 반드시 맛보고 눈으로 감상할 푸젠 고유 미식과 공예입니다.",
    items: [
      {
        name: "푸저우 민차이(闽菜) vs 샤먼 민난(闽南) 식탁 · 아침시장",
        zh: "红糟·虾油·光饼 / 小柳·先锋市场 / 沙茶·海鲜",
        sub: "푸저우는 새우젓 육수(虾油)·홍국 발효(红糟)·구멍 뚫린 군량 빵 광빙(光饼)·맑고 깊은 국물이 중심이고(아침 시장은 샤오류 소류시장 또는 잔진루 셴펑시장 08시), 샤먼은 동남아 화교 영향이 섞인 사차장(沙茶酱)·굴전(海蛎煎)·스선(土笋冻)이 핵심입니다."
      },
      {
        name: "푸저우 삼보(福州三宝) · 건축 & 어원 재미",
        zh: "脱胎漆器·寿山石·油纸伞 / 马鞍墙 vs 红砖厝 / Tea·Ketchup",
        sub: "삼방칠항의 흰 곡선 방화벽 '마안장(马鞍墙)'과 샤먼 민난의 붉은 벽돌 '홍전춰(红砖厝)' 건축을 비교해 보세요. 탈태칠기·수산석 인장·연목화·기름우산 감상은 구매 없이도 훌륭하며, 영어 'tea'(민난어 차 발음 te)와 'ketchup'(어장 kê-tsiap)의 어원도 샤먼 민난어에서 유래했습니다."
      },
      {
        name: "푸젠 쿵푸차(工夫茶) 다도 & 지역 과일·간식",
        zh: "大红袍 · 铁观音 · 白茶 · 青橄榄 · 佛手柑",
        sub: "삼방칠항·중산로 차집에 들어가면 작은 개완(盖碗)으로 우이산 암차(大红袍), 안시 철관음, 푸딩 백차, 푸저우 재스민차를 무료 시음하게 해줍니다. 입가심용 '청감람(青橄榄)'과 바닷가 생과일(용안·리치·비파·석가)도 현지 소비 추천 품목입니다."
      }
    ]
  },
  {
    id: "shopping_customs",
    tabLabel: "쇼핑 스팟 · 검역 가이드",
    badge: "한국 반입 주의",
    badgeTone: "sea",
    title: "동선 연계 쇼핑 스팟 & 한국 세관 반입 기준",
    desc: "동선을 깨지 않고 들를 쇼핑 거점과, 한국 귀국 시 검역에 걸리지 않는 기념품 선택 기준입니다.",
    items: [
      {
        name: "푸저우 거점: 둥바이 센터(三坊七巷) · 푸저우 완샹청(福道)",
        zh: "东百中心 (10F免费观景台) · 福州万象城",
        sub: "Day 1 삼방칠항에서 둥바이 센터 10층 무료 전망대(기와 지붕 뷰)와 지하 식품관·로컬 편집숍을 보고, Day 1·3 카페 타임이나 마트 장보기는 푸다오 근처 푸저우 완샹청이 가장 깔끔합니다."
      },
      {
        name: "샤먼 거점: 중화청(중산로) · 아지자이(팔시) · 샤먼 완샹청(역)",
        zh: "中华城 · 阿吉仔(椰子饼) · 厦门万象城",
        sub: "중산로 밤 산책 중 비를 피하거나 티숍을 보기 좋은 중화청, 팔시 골목에서 코코넛 파이·마티수를 낱개로 살 수 있는 아지자이, 샤먼역 기차 타기 전 들르기 좋은 샤먼 완샹청으로 쪼개 활용하세요."
      },
      {
        name: "한국 반입 가능(OK) vs 검역 금지(NO) 완벽 구분",
        zh: "⭕ 茶·素饼·漆筷 / ❌ 肉脯·姜母鸭·鱼丸·鲜果",
        sub: "⭕ 반입 가능: 건조 찻잎(재스민차·백차·암차), 고기·소시지 성분이 없는 순수 견과·코코넛·타로 파이(椰子饼/馅饼), 칠기 젓가락·도자기 다기. ❌ 반입 불가(몰수·과태료): 말린 육포(肉脯/肉松), 진공포장 생강오리(姜母鸭), 고기 들어간 옌피/어완(肉燕·鱼丸), 생과일·생청감람."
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
  { cat: "shop", step: "Day 1 쇼핑", ko: "둥바이 센터 (삼방칠항 전망대)", zh: "东百中心", py: "Dōngbǎi Zhōngxīn" },
  { cat: "shop", step: "Day 1·3 몰", ko: "푸저우 완샹청 (푸다오 인근)", zh: "福州万象城", py: "Fúzhōu Wànxiàngchéng" },
  { cat: "shop", step: "Day 2 기차역", ko: "샤먼 완샹청 (샤먼역 옆)", zh: "厦门万象城", py: "Xiàmén Wànxiàngchéng" },
  { cat: "shop", step: "Day 2 중산로", ko: "중화청 (중산로 실내몰)", zh: "中华城", py: "Zhōnghuáchéng" },
  { cat: "shop", step: "Day 2 간식", ko: "아지자이 노포 (코코넛파이)", zh: "阿吉仔 (大元路店)", py: "Ājízǎi (Dàyuánlù Diàn)" },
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
  let showExtraPois = true;

  let realMap = null;
  let osmTileLayer = null;
  let esriStreetLayer = null;
  let satelliteTileLayer = null;
  let activeTileLayer = null;
  let routeLayerGroup = null;
  let markerLayerGroup = null;
  let extraPoiLayerGroup = null;

  function syncHotelNodeForBase(baseKey) {
    if (baseKey === "rongtang") {
      FUJIAN_MAP_NODES.fz_hotel.lat = 26.0778;
      FUJIAN_MAP_NODES.fz_hotel.lng = 119.3022;
      FUJIAN_MAP_NODES.fz_hotel.zh = "福州榕棠酒店 花园路17号";
      FUJIAN_MAP_NODES.fz_hotel.py = "Fúzhōu Róngtáng Jiǔdiàn";
      FUJIAN_MAP_NODES.fz_hotel.badge = "3연박 비교 숙소";
      FUJIAN_MAP_NODES.fz_hotel.label = "룽탕 호텔 (3연박 비교)";
      FUJIAN_MAP_NODES.fz_hotel.sub = "난먼더우역 5분 · 삼방칠항 도보권";
      FUJIAN_MAP_NODES.fz_hotel.koDesc = "구러우구 도심에 있어 삼방칠항과 전통 조식 골목을 걸어서 다니기 좋은 비교 숙소입니다. 단, Day 2 심야 역 귀환(디디 ~18위안) 및 Day 3 둥먼역 이동이 추가됩니다.";
      FUJIAN_MAP_NODES.fz_hotel.meta = "🏨 花园路17号 · 난먼더우역 5분";
      FUJIAN_MAP_NODES.fz_hotel.img = FUJIAN_MAP_NODES.sanfang.img;
    } else {
      FUJIAN_MAP_NODES.fz_hotel.lat = 26.1068;
      FUJIAN_MAP_NODES.fz_hotel.lng = 119.3208;
      FUJIAN_MAP_NODES.fz_hotel.zh = "福州好运酒店 华林路373号";
      FUJIAN_MAP_NODES.fz_hotel.py = "Fúzhōu Hǎoyùn Jiǔdiàn";
      FUJIAN_MAP_NODES.fz_hotel.badge = "확정 3연박 숙소";
      FUJIAN_MAP_NODES.fz_hotel.label = "럭키 호텔 (확정 3연박)";
      FUJIAN_MAP_NODES.fz_hotel.sub = "푸저우역 K출구 1분 · 기차역 도보 5분";
      FUJIAN_MAP_NODES.fz_hotel.koDesc = "3박 내내 캐리어를 한 번만 풀고 지내는 베이스 숙소입니다. 2024년 리뉴얼된 스마트 객실에 무료 야간 죽과 조식이 제공되며, 역과 공항철이 도보 5분이라 일정 피로도를 가장 크게 낮춰줍니다.";
      FUJIAN_MAP_NODES.fz_hotel.meta = "🏨 华林路373号 · 체크인 시 고층/안쪽 객실 요청 추천";
      FUJIAN_MAP_NODES.fz_hotel.img = FUJIAN_MAP_NODES.fz_station.img;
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
    extraPoiLayerGroup = L.layerGroup().addTo(realMap);
    return true;
  }

  function buildPoiPopupHtml(node, stepPrefix = "", isExtraPoi = false) {
    const amapUrl = `https://uri.amap.com/search?keyword=${encodeURIComponent(node.zh)}`;
    const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${node.lat},${node.lng}`)}`;
    const safeImg = node.img ? esc(node.img) : "";
    const photoHtml = safeImg
      ? `<div class="fujian-popup-photo-wrap"><img class="fujian-popup-photo" src="${safeImg}" alt="${esc(node.label)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.style.display='none'"></div>`
      : "";
    const badgeText = node.badge || (isExtraPoi ? "주변 추천 명소" : "핵심 동선");
    const badgeClass = isExtraPoi ? "fujian-popup-badge poi" : "fujian-popup-badge";
    const zhLine = node.py ? `${node.zh} · ${node.py}` : node.zh;
    const descText = node.koDesc || node.sub || "";
    const metaHtml = node.meta ? `<div class="fujian-popup-meta">${esc(node.meta)}</div>` : "";

    return `
      <div class="fujian-popup-body">
        ${photoHtml}
        <div class="fujian-popup-top">
          <div class="fujian-popup-title">${esc(stepPrefix + node.label)}</div>
          <span class="${badgeClass}">${esc(badgeText)}</span>
        </div>
        <div class="fujian-popup-zh">${esc(zhLine)}</div>
        <p class="fujian-popup-desc">${esc(descText)}</p>
        ${metaHtml}
        <div class="fujian-popup-links">
          <a class="fujian-popup-link" href="${amapUrl}" target="_blank" rel="noopener noreferrer">🧭 고덕지도(Amap)</a>
          <a class="fujian-popup-link" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">🗺️ Google Maps</a>
        </div>
      </div>
    `;
  }

  function renderExtraPois() {
    if (!extraPoiLayerGroup || typeof L === "undefined") return;
    extraPoiLayerGroup.clearLayers();
    if (!showExtraPois) return;

    FUJIAN_EXTRA_POIS.forEach((poi) => {
      const iconClass = poi.kind === "food"
        ? "fujian-pin poi-food"
        : (poi.kind === "transit"
          ? "fujian-pin poi-transit"
          : (poi.kind === "shop" ? "fujian-pin poi-shop" : "fujian-pin poi"));
      const iconText = poi.kind === "food"
        ? "🍲"
        : (poi.kind === "transit" ? "🚄" : (poi.kind === "shop" ? "🛍️" : "★"));
      const tooltipPrefix = poi.kind === "shop" ? "🛍️ " : (poi.kind === "food" ? "🍲 " : "★ ");

      const icon = L.divIcon({
        className: "fujian-pin-wrap",
        html: `<div class="${iconClass}">${iconText}</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const marker = L.marker([poi.lat, poi.lng], {
        icon,
        zIndexOffset: 220
      });

      marker.bindPopup(buildPoiPopupHtml(poi, tooltipPrefix, true), {
        className: "fujian-map-popup",
        maxWidth: 300
      });
      marker.bindTooltip(`${tooltipPrefix}${poi.label} (${poi.zh})`, {
        direction: "top",
        offset: [0, -12],
        className: "fujian-pin-poi-label"
      });
      marker.addTo(extraPoiLayerGroup);
    });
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

      const marker = L.marker([node.lat, node.lng], {
        icon,
        zIndexOffset: isInRoute ? 500 + stepOrder : 0
      });

      const prefix = isInRoute ? `[${stepOrder + 1}] ` : "";
      marker.bindPopup(buildPoiPopupHtml(node, prefix, false), {
        className: "fujian-map-popup",
        maxWidth: 300
      });
      if (isInRoute) {
        marker.bindTooltip(`${stepOrder + 1}. ${node.label}`, {
          permanent: true,
          direction: "top",
          offset: [0, -14],
          className: "fujian-pin-label"
        });
      } else {
        marker.bindTooltip(`${node.label} (${node.zh})`, {
          direction: "top",
          offset: [0, -8],
          className: "fujian-pin-label"
        });
      }
      marker.addTo(markerLayerGroup);
    });

    renderExtraPois();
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
  const poiGroup = document.getElementById("mapPoiGroup");
  const btnToggleExtraPois = document.getElementById("btnToggleExtraPois");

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
      if (poiGroup) poiGroup.hidden = false;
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
      if (poiGroup) poiGroup.hidden = true;
    });
  }

  if (btnToggleExtraPois) {
    btnToggleExtraPois.addEventListener("click", () => {
      showExtraPois = !showExtraPois;
      btnToggleExtraPois.classList.toggle("active", showExtraPois);
      btnToggleExtraPois.setAttribute("aria-pressed", String(showExtraPois));
      renderExtraPois();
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
