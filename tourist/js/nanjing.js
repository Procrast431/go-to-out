/**
 * ==========================================================================
 * NANJING 3-NIGHT 4-DAY TRAVEL DATASET (History & Culture Capital)
 * ==========================================================================
 */
const nanjingTravelData = {
  title: "난징, 유서 깊은 황실의 역사 고도",
  subtitle: "Nanjing Historic Capital Guide",
  desc: "6개 왕조의 숨결이 깃든 명·청 황실 성벽부터, 웅장한 쑨원의 중산릉, 그리고 붉은 등이 일렁이는 아름다운 진회하 야경과 로컬 오리 미식이 가득한 시간 여행.",
  stats: {
    badge: "역사 인문 & 식도락",
    summary: "강남 역사 문화의 진수인 부자묘와 진회하, 세계문화유산 명효릉, 중국 3대 박물관 중 하나인 난징박물원을 거쳐 근현대 총통부까지 유유히 흐르는 역사의 시간축을 짚어갑니다.",
    duration: "3박 4일",
    style: "역사 탐방 & 강남 미식"
  },
  days: [
    {
      id: "nj-d1",
      dayNum: "Day 1",
      date: "목요일",
      dayOfWeek: "목",
      theme: "역사와 낭만의 밤 · 도착 피로 고려",
      intensity: "낮음",
      location: "난징 구도심 & 부자묘",
      accommodation: "신지에코우(新街口) 또는 부자묘(夫子庙) 인근",
      badge: "도착 피로 고려 / 산책 중심",
      rainyPlan: "☔ 우천 시 대안: 야외 라오먼동 골목 산책 대신 신지에코우 대형 지하 상권 및 복합 실내 쇼핑몰 투어로 대체하고, 저녁 부자묘 유람선은 처마가 있는 선실 유람선으로 진행합니다.",
      timeline: [
        {
          time: "13:00 ~ 14:30",
          name: "난징 도착 & 숙소 체크인",
          status: "famous",
          statusLabel: "체크인",
          desc: "난징 루커우 국제공항 또는 난징 남역(고속철도)에 도착하여 숙소에 체크인합니다. 교통의 허브이자 아시아 최대 지하 상권이 있는 신지에코우(新街口) 인근에 여장을 풀고 편안한 여행을 시작합니다.",
          visualId: "draw-gzairport",
          location: "난징 공항 / 난징남역 → 호텔",
          cost: "지하철 약 4~6위안 / 택시 요금 상이"
        },
        {
          time: "15:00 ~ 17:00",
          name: "라오먼동 (老门东) 역사문화지구",
          status: "famous",
          statusLabel: "전통 거리",
          desc: "전통 명·청나라 풍의 청벽돌 고택과 고성벽 아래 조성된 유서 깊은 골목길을 걷습니다. 골목골목 숨겨진 감성적인 카페와 책방을 구경하고, 난징의 전통 오리 간식을 시식합니다.",
          visualId: "draw-chinesepagoda",
          location: "진회구 라오먼동 역사지구",
          cost: "무료 (간식비 별도)"
        },
        {
          time: "18:00 ~ 20:30",
          name: "부자묘 (夫子庙) & 진회하 (秦淮河) 야경 유람선",
          status: "famous",
          statusLabel: "필수 명소",
          desc: "난징 야경의 백미! 붉은 등불로 장식된 진회하 강변을 유람선을 타고 둘러보며 고대 문인들이 풍류를 노래했던 낭만의 운치를 감상합니다. 공자 사당인 부자묘 광장 주변도 함께 도보로 둘러봅니다.",
          visualId: "draw-pearlriver",
          location: "진회구 부자묘 보행가",
          cost: "유람선 약 80~100위안"
        }
      ]
    },
    {
      id: "nj-d2",
      dayNum: "Day 2",
      date: "금요일",
      dayOfWeek: "금",
      theme: "난징의 위대한 역사 유산 정복",
      intensity: "높음",
      location: "종산풍경구 & 박물원",
      accommodation: "난징 시내 동일",
      badge: "핵심 역사 정복 / 도보 많음",
      rainyPlan: "☔ 우천 시 대안: 산림 등산 구간인 중산릉/명효릉 도보 일정을 우천 가이드에 맞추어 단축하고, 실내 명소인 난징박물원 관람 시간을 대폭 늘려 실내 위주로 대체합니다.",
      timeline: [
        {
          time: "09:00 ~ 11:30",
          name: "쑨원 중산릉 (中山陵) 관람",
          status: "famous",
          statusLabel: "역사 성지",
          desc: "중국의 국부 쑨원의 묘소로, 웅장한 자유를 상징하는 푸른 기와 지붕이 울창한 숲과 어우러집니다. 392개의 대리석 돌계단을 오르며 난징 전체의 탁 트인 풍경을 조망합니다.",
          visualId: "draw-laoshan",
          location: "현무구 종산풍경구 내",
          cost: "무료 (관광 전동차 편도 10위안)"
        },
        {
          time: "11:45 ~ 13:30",
          name: "명효릉 (明孝陵) 세계문화유산 산책",
          status: "famous",
          statusLabel: "세계유산",
          desc: "명나라 태조 주원장의 능묘입니다. 특히 사자, 낙타, 코끼리 등의 거대 석상들이 길을 지키는 '석상로(石象路)'는 사계절 아름답고 아늑한 최고의 산책 코스입니다.",
          visualId: "draw-laoshan",
          location: "종산풍경구 내 명효릉",
          cost: "입장료 약 70위안"
        },
        {
          time: "14:00 ~ 17:00",
          name: "난징박물원 (南京博物院) 중국 3대 박물관",
          status: "famous",
          statusLabel: "국가 1급 박물관",
          desc: "중국 3대 박물관 중 하나로 꼽히는 대형 박물관. 정교한 청자, 당삼채, 한나라 옥의 등 화려한 유물과 1930년대 민국 시대 상점가를 그대로 완벽 재현한 민국관(民國館) 거리가 최대 볼거리입니다.",
          visualId: "draw-chinesepagoda",
          location: "현무구 중산동로 321호",
          cost: "무료 (위챗 미니 프로그램 예약 필수)"
        },
        {
          time: "18:00 ~ 20:00",
          name: "1912 거리 (1912 街区) 저녁 식사 및 휴식",
          status: "hidden",
          statusLabel: "로컬 핫플",
          desc: "민국 시대 회색 벽돌 양식 건축물들이 고스란히 보존된 번화가. 고급 중식당, 펍, 분위기 좋은 카페가 밀집해 있습니다. 난징의 유명 레스토랑에서 즐거운 식사를 나눕니다.",
          visualId: "draw-food-dumpling",
          location: "현무구 1912 바 거리",
          cost: "메뉴별 실비"
        }
      ]
    },
    {
      id: "nj-d3",
      dayNum: "Day 3",
      date: "토요일",
      dayOfWeek: "토",
      theme: "시간을 거스르는 인문 기행",
      intensity: "중간",
      location: "난징 시내",
      accommodation: "난징 시내 동일",
      badge: "황실 정원 & 전망 산책",
      rainyPlan: "☔ 우천 시 대안: 계명사 대웅전 실내를 꼼꼼히 둘러본 뒤, 현무호 야외 도보 대신 호수가 내려다보이는 호수 뷰 실내 카페에서 운치 있는 물그림자를 감상하는 코스로 전환합니다.",
      timeline: [
        {
          time: "09:30 ~ 11:30",
          name: "난징 총통부 (总统府)",
          status: "famous",
          statusLabel: "근현대 역사",
          desc: "태평천국 시기 천왕부에서 신해혁명 직후 중화민국 임시총통부까지 근대 중국의 역사가 깃든 공간. 붉은 벽돌의 서양식 집무실 빌딩과 정교한 강남 황실 정원인 서원(煦园)을 함께 관람합니다.",
          visualId: "draw-badaguan",
          location: "현무구 장강로 292호",
          cost: "입장료 약 40위안"
        },
        {
          time: "12:00 ~ 13:30",
          name: "계명사 (鸡鸣寺) 황실 고찰 & 점심 식사",
          status: "famous",
          statusLabel: "천년 고찰",
          desc: "남조 시대 창건되어 '남조 480 사찰의 으뜸'으로 통했던 비구니 종단 고찰. 봄철 벚꽃 터널로 매우 유명하며, 노란 사찰 외벽이 아늑함을 줍니다. 사찰 입구 근처에서 유명한 채식 국수(소면)로 점심을 즐깁니다.",
          visualId: "draw-chinesepagoda",
          location: "현무구 계명사로 1호",
          cost: "입장료 약 10위안"
        },
        {
          time: "14:00 ~ 17:00",
          name: "현무호 공원 (玄武湖公园) 호수 산책",
          status: "famous",
          statusLabel: "황실 호수",
          desc: "난징 성벽 바로 옆에 자리 잡은 대단위 호수 공원. 호수 위 여러 섬들이 아치교로 이어져 있어 한가로운 정취를 자아냅니다. 고성벽과 저 멀리 우뚝 솟은 자이펑 빌딩 등 스카이라인이 한눈에 펼쳐집니다.",
          visualId: "draw-laoshan",
          location: "현무구 현무항로 1호",
          cost: "무료 (전동 보트 대여료 별도)"
        },
        {
          time: "18:00 ~ 20:00",
          name: "저녁 식사 (전통 요리 코스)",
          status: "famous",
          statusLabel: "난징 전통 미식",
          desc: "전통 주막 테마 브랜드 '난징 대패당(南京大牌档)'에 방문합니다. 청사초롱 조명 아래에서 악사들의 전통 가락 연주를 들으며 탕포 만두, 오리선지탕, 미나리 볶음 등 전통 요리들을 맛봅니다.",
          visualId: "draw-food-dumpling",
          location: "신지에코우 쇼핑몰 내부 식당가",
          cost: "1인당 약 70~90위안"
        }
      ]
    },
    {
      id: "nj-d4",
      dayNum: "Day 4",
      date: "일요일",
      dayOfWeek: "일",
      theme: "기억의 역사 · 귀국",
      intensity: "낮음",
      location: "난징 → 서울",
      accommodation: "귀국",
      badge: "역사 성찰 & 귀국 쇼핑",
      rainyPlan: "☔ 우천 시 대안: 실내 동선이 주가 되므로 큰 변동 없이 진행하되, 공항 가기 전 신지에코우 역 지하 아케이드 몰에서 선물용 차와 구운 과자 세트를 구입합니다.",
      timeline: [
        {
          time: "09:30 ~ 11:30",
          name: "난징대학살 희생동포 기념관",
          status: "famous",
          statusLabel: "역사의 아픔",
          desc: "인류 비극 사건의 희생자들을 엄숙하게 추모하는 기념 공간입니다. 고요하게 흐르는 물과 거대한 회색빛 석조 건축, 그리고 평화의 어머니 조각상이 숙연한 슬픔과 교훈을 전합니다.",
          visualId: "draw-chinesepagoda",
          location: "건엽구 수서문대가 418호",
          cost: "무료 (공식 위챗 7일 전 사전 예약 필수)"
        },
        {
          time: "12:00 ~ 14:00",
          name: "체크아웃 & 기념품 쇼핑 & 공항 이동",
          status: "famous",
          statusLabel: "공항 이동",
          desc: "호텔 체크아웃을 하고 공항으로 향합니다. 난징 특산물인 형형색색의 강돌인 우화석(雨花石), 난징 구운 오리 진공팩, 그리고 전통 다기 세트 등을 구입하며 3박 4일 일정을 완수합니다.",
          visualId: "draw-gzairport",
          location: "시내 → 루커우 국제공항",
          cost: "지하철 약 7위안 / 택시 요금 실비"
        }
      ]
    }
  ],
  foods: [
    {
      name: "난징 염수압 (盐水鸭)",
      badge: "난징 최고의 특산 요리",
      memo: "소금에 절여 삶아낸 차가운 오리 요리. 비린 맛 없이 껍질은 쫄깃하고 속살은 육즙이 배어 있어 깔끔하고 짭조름한 전통의 맛입니다.",
      visualId: "draw-food-clams"
    },
    {
      name: "오리선지 당면 (鸭血粉丝汤)",
      badge: "대표 로컬 소박 요리",
      memo: "깊은 오리 육수에 고소하고 탱탱한 오리 선지와 내장, 쫄깃한 고구마 당면을 듬뿍 넣고 미나리를 얹어 먹는 난징의 대표적인 서민 보양 해장 국물 요리.",
      visualId: "draw-food-menzi"
    },
    {
      name: "난징식 탕포 (南京汤包)",
      badge: "육즙 듬뿍 소롱포",
      memo: "달콤하고 짭짤한 고기 육즙이 얇은 만두피 속에 한가득 갇혀 있습니다. 한쪽 피를 살짝 터뜨려 육즙을 마신 뒤, 흑초에 적신 생강채를 올려 먹습니다.",
      visualId: "draw-food-dumpling"
    },
    {
      name: "우육 군만두 (牛肉锅贴)",
      badge: "길거리 만두의 대표",
      memo: "카레가 들어간 노란 만두피에 달콤하고 고소한 소고기 속을 듬뿍 채운 뒤, 커다란 철판에 납작하고 바삭하게 구워내어 고소함이 일품인 대표 간식.",
      visualId: "draw-food-dumpling"
    },
    {
      name: "회양식 조차 · 미령죽 · 진회팔절 (烫干丝 · 桂花糖芋苗)",
      badge: "난징 아침·디저트 노트",
      memo: "광저우 딤섬과 다른 회양식 조차(두부채 '탕간쓰'·삼정보자·비취소매)와 오리기름 사오빙, 두유·마 죽 '미령죽', 계화향 달콤한 토란탕 '계화당우묘'·'매화고'가 난징 미식의 정수입니다.",
      visualId: "draw-food-flowerpie"
    },
    {
      name: "우화차 · 양허 바이주 & 운금 공예 (雨花茶 · 南京云锦)",
      badge: "기념품 · 비구매 공예",
      memo: "소나무 잎 모양 난징 녹차 '우화차(50~100g)', 장쑤 '양허 텐즈란/멍즈란', 셴펑서점 굿즈가 선물 1순위! 황실 금사 비단 '운금(云锦)'은 감상용, 진공 염수압은 검역 반입 금지입니다.",
      visualId: "draw-food-sandaocha"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const pack = window.DESTINATION_PACKS ? window.DESTINATION_PACKS.nanjing : null;
  let mapCtrl = null;
  if (window.TravelMapEngine && pack) {
    mapCtrl = window.TravelMapEngine.mountInteractiveMap({
      mountEl: document.getElementById("realMapMount"),
      uid: "nj",
      pack
    });
    window.TravelMapEngine.renderExtrasBundle(
      document.getElementById("cultureShoppingMount"),
      pack
    );
  }

  if (window.TravelRecipeCore) {
    window.TravelRecipeCore.initStandardPlanner(nanjingTravelData, {
      onDaySelect: (day, idx) => {
        if (mapCtrl && pack) {
          const route = (pack.dayRoutes && pack.dayRoutes[idx]) || pack.defaultRoute;
          const summary = (pack.daySummaries && pack.daySummaries[idx]) || day.title;
          mapCtrl.setRoute(route, summary);
        }
      }
    });
  }
});
