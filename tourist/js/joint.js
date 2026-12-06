/**
 * ==========================================================================
 * 5-NIGHT 6-DAY JOINT TRAVEL DATASET (Qingdao & Yantai Combined Route)
 * ==========================================================================
 */
const jointTravelData = {
  title: "칭다오·옌타이 연계 대장정",
  subtitle: "Qingdao - Yantai Railway Journey",
  desc: "칭다오에서 산·맥주·구도심·해안선을 만끽하고, 고속열차로 옌타이로 넘어가 포도주·바다·펑라이 신화로 마무리하는 5박 6일 투어.",
  stats: {
    badge: "추천 루트",
    summary: "철도를 타고 산둥 반도의 동서를 한 번에 관통하는 가장 풍요로운 일정입니다. 맥주와 와인, 기암괴석과 신비로운 해무를 모두 정복할 수 있습니다.",
    duration: "5박 6일",
    style: "고속열차 & 하이브리드"
  },
  days: [
    {
      id: "joint-d1",
      dayNum: "Day 1",
      date: "화요일 밤",
      dayOfWeek: "화",
      theme: "도착, 가벼운 야경/야식",
      intensity: "낮음",
      location: "칭다오",
      accommodation: "우쓰광장/완샹청 주변",
      badge: "도착일 가벼운 시작",
      timeline: [
        {
          time: "저녁",
          name: "칭다오 공항/역 도착 & 호텔 체크인",
          status: "famous",
          statusLabel: "체크인",
          desc: "칭다오 자오둥 국제공항 또는 칭다오 고속철도역에 편리하게 도착하여, 현대적 번화가인 우쓰광장(오사광장) 이나 완샹청(믹스씨몰) 인근의 호텔에 체크인하고 여장을 풉니다.",
          visualId: "draw-zhanqiao",
          location: "칭다오 시남구 시내",
          cost: "이동수단별 비용 상이"
        },
        {
          time: "늦은 저녁",
          name: "야식 & 우쓰광장 야경 감상",
          status: "hidden",
          statusLabel: "야간 산책",
          desc: "숙소 근처 맛집에서 산둥식 만두, 따뜻한 완탕 국수, 꼬치구이와 시원한 칭다오 맥주로 가볍게 저녁을 먹고, 현대적인 빌딩 숲이 뽐내는 은은한 밤 조명과 오사광장의 상징물인 '오월의 바람' 야경을 조용히 구경합니다.",
          visualId: "draw-food-clams",
          location: "칭다오 우쓰광장 주변",
          cost: "로컬 야식값 (약 30~50위안)"
        }
      ]
    },
    {
      id: "joint-d2",
      dayNum: "Day 2",
      date: "수요일",
      dayOfWeek: "수",
      theme: "구도심 + 맥주박물관 + 해안 산책",
      intensity: "중간",
      location: "칭다오",
      accommodation: "우쓰광장/완샹청 주변 동일",
      badge: "시내 핵심 투어",
      timeline: [
        {
          time: "오전",
          name: "잔교 & 천주교당 & 구도심 산책",
          status: "famous",
          statusLabel: "필수 코스",
          desc: "독일 조계지 시절의 근대 석조 주택들이 오롯이 남아 있는 구도심. 바다로 시원하게 뻗은 잔교를 산책하고 고풍스럽고 이국적인 천주교당 광장 일대에서 기념사진을 남기며 산책을 즐겨보세요.",
          visualId: "draw-zhanqiao",
          location: "시남구 중산로 인근",
          cost: "무료 (도보 투어)"
        },
        {
          time: "12:00",
          name: "로컬 점심 식사",
          status: "famous",
          statusLabel: "점심 추천",
          desc: "역사와 전통이 깃든 피차이위안(劈柴院) 먹거리 골목 인근이나 구도심 속 조용한 로컬 만둣집에서 속이 꽉 찬 중국식 고기만두와 신선한 요리로 기분 좋게 에너지를 충전합니다.",
          visualId: "draw-food-dumpling",
          location: "피차이위안 골목길 인근",
          cost: "1인당 약 40~60위안"
        },
        {
          time: "14:00",
          name: "칭다오 맥주박물관",
          status: "famous",
          statusLabel: "대표 랜드마크",
          desc: "역사가 기록된 구 공장 내부를 구경하며 칭다오 맥주의 제조 공정을 재미있게 감상합니다. 1공장에서 직접 내리는 차가운 원액 맥주 시음 기회가 포함되어 있어 더욱 특별합니다. 시그니처 꿀땅콩과 굿즈 구매도 잊지 마세요.",
          visualId: "draw-beermuseum",
          location: "시북구 등저우로 56호",
          cost: "입장료 50~60위안"
        },
        {
          time: "16:30",
          name: "소어산공원 또는 신호산전망대",
          status: "famous",
          statusLabel: "전망 스폿",
          desc: "빨간 지붕과 넓은 제1해수욕장이 자아내는 조화로운 감성 조망을 보려면 소어산을, 탁 트인 시내 구도심 파노라마 뷰를 더 한적하게 감상하려면 신호산 회전전망대를 골라 방문해 보세요.",
          visualId: "draw-xiaoyushan",
          location: "시남구 소어산 인근",
          cost: "소어산 무료 / 신호산 소액"
        },
        {
          time: "18:30",
          name: "타이둥 야시장 또는 해산물 저녁 식사",
          status: "hidden",
          statusLabel: "로컬 미식",
          desc: "로컬 문화를 느끼러 현지 야시장인 타이둥 야시장(台东夜市)을 구경하며 다양한 양꼬치와 과일을 맛보거나, 수산물 거리에서 갓 잡아 올린 가성비 넘치는 바지락 볶음, 조개찜 요리로 칭다오의 밤을 만끽합니다.",
          visualId: "draw-food-clams",
          location: "칭다오 시북구 타이둥",
          cost: "가성비 뛰어남"
        }
      ]
    },
    {
      id: "joint-d3",
      dayNum: "Day 3",
      date: "목요일",
      dayOfWeek: "목",
      theme: "라오산 태청-양커우-사자커우",
      intensity: "중상",
      location: "칭다오 (라오산)",
      accommodation: "우쓰광장/완샹청 주변 동일",
      badge: "대자연 하이라이트",
      timeline: [
        {
          time: "08:30",
          name: "라오산 풍경구로 출발",
          status: "famous",
          statusLabel: "일찍 출발",
          desc: "칭다오 동부 해안에 우뚝 솟은 도교의 영산 라오산으로 향합니다. 체력 소모와 방대한 면적을 감안해 아침 일찍 출발하는 것이 중요 팁입니다.",
          visualId: "draw-laoshan",
          location: "라오산구 해안선 방향",
          cost: "택시 또는 전철 이동"
        },
        {
          time: "10:00",
          name: "라오산 태청궁 (太淸宮)",
          status: "famous",
          statusLabel: "명산 속 절경",
          desc: "바다 바로 옆 비탈에 세워진 가장 크고 유서 깊은 도교 사원. 산과 바다가 맞닿은 신비로운 도교 사찰 내부를 걷고 향긋하고 귀한 '라오산 녹차' 한 잔을 음미하며 힐링해 봅니다.",
          visualId: "draw-laoshan",
          location: "태청 풍경구",
          cost: "라오산 패키지 티켓 포함"
        },
        {
          time: "13:00",
          name: "양커우 해안 비탈로 이동 (버스 618)",
          status: "hidden",
          statusLabel: "경관 전용 버스",
          desc: "태청궁 관람 후 굽이치는 해안 절벽길을 내달리는 618번 버스로 갈아탑니다. 창밖으로 손에 잡힐 듯 지나가는 산둥반도 최상급 해안 절벽 라인은 놓쳐선 안 될 비경입니다.",
          visualId: "draw-yangmadao",
          location: "라오산 해안 도로 일대",
          cost: "버스 요금 2위안"
        },
        {
          time: "14:30",
          name: "양커우 풍경구 케이블카 & 경관 조망",
          status: "famous",
          statusLabel: "기암괴석 해변",
          desc: "양커우 풍경구에 내려 기이하게 솟은 기암괴석 봉우리를 감상합니다. 케이블카를 이용해 쉽게 올라 탁 트인 양커우 백사장 해변을 한눈에 담고 내려올 수 있습니다.",
          visualId: "draw-penglaige",
          location: "양커우 풍경구",
          cost: "케이블카 편도 약 40위안"
        },
        {
          time: "18:00",
          name: "사자커우 (沙子口) 해산물 저녁 식사",
          status: "hidden",
          statusLabel: "수산물 특화",
          desc: "라오산 등반 일정이 끝나면 싱싱한 로컬 해산물이 몰리는 사자커우 항구 인근으로 향합니다. 알싸하고 시원한 맥주 한 잔과 함께 피로를 말끔히 씻어주는 해산물 찜 요리를 든든히 먹고 시내 호텔로 귀가합니다.",
          visualId: "draw-food-clams",
          location: "사자커우 항구 인근 식당",
          cost: "해산물 시가 적용"
        }
      ]
    },
    {
      id: "joint-d4",
      dayNum: "Day 4",
      date: "금요일",
      dayOfWeek: "금",
      theme: "칭다오 신시가지/쇼핑 후 저녁 이동",
      intensity: "낮음~중간",
      location: "옌타이 (이동일)",
      accommodation: "옌타이 시내 호텔",
      badge: "기차 타고 옌타이로",
      timeline: [
        {
          time: "오전",
          name: "우쓰광장 산책 & 완샹청 쇼핑",
          status: "famous",
          statusLabel: "쇼핑 & 휴식",
          desc: "칭다오의 세련된 현대식 상업 시설인 완샹청(MixC Mall) 쇼핑몰을 여유롭게 둘러보며 기념품을 쇼핑하거나 아기자기한 브런치 카페에서 도심의 여유를 부립니다.",
          visualId: "draw-yangmadao",
          location: "시남구 완샹청 일대",
          cost: "무료 입장 (쇼핑비 별도)"
        },
        {
          time: "13:00",
          name: "완탕 / 칭다오 교자 점심",
          status: "famous",
          statusLabel: "칭다오 고별 식사",
          desc: "칭다오에서 먹는 마지막 정갈한 로컬 점심. 칭다오 특미로 꼽히는 얇은 피의 뜨끈한 완탕 수프나 싱싱한 삼치살 만두를 즐기며 식도락을 완성합니다.",
          visualId: "draw-food-dumpling",
          location: "시내 유명 교자 전문점",
          cost: "합리적인 가격"
        },
        {
          time: "15:00",
          name: "기념품 구매 및 짐 회수",
          status: "hidden",
          statusLabel: "기념품 챙기기",
          desc: "전날 봐두었던 라오산 녹차 티백, 맥주박물관 공식 굿즈 맥주병 초콜릿, 현지 해산물 건포도 과자 등을 챙겨서 캐리어를 가볍게 정돈해 둡니다.",
          visualId: "draw-beermuseum",
          location: "호텔 인근 / 상점가",
          cost: "기념품 구입비"
        },
        {
          time: "18:00",
          name: "고속열차 탑승 (칭다오 → 옌타이)",
          status: "famous",
          statusLabel: "쾌속 철도 이동",
          desc: "칭다오역이나 북역으로 이동하여 옌타이행 고속철에 몸을 싣습니다. 단 1시간이면 산둥 반도 동부의 수려한 휴양 도시 옌타이에 쾌속으로 닿습니다.",
          visualId: "draw-yantaishan",
          location: "칭다오역/북역 출발",
          cost: "기차 티켓 약 60~90위안"
        },
        {
          time: "20:00",
          name: "옌타이 도착, 호텔 체크인 & 산책",
          status: "hidden",
          statusLabel: "옌타이 도착",
          desc: "옌타이역에 하차하여 옌타이 시내 호텔에 편안하게 체크인을 마칩니다. 칭다오와는 확연히 다른, 훨씬 더 고요하고 낭만적인 밤공기를 호흡하며 근처 해변을 산책합니다.",
          visualId: "draw-zhanqiao",
          location: "옌타이 시내 중심가",
          cost: "무료 (가벼운 바닷바람)"
        }
      ]
    },
    {
      id: "joint-d5",
      dayNum: "Day 5",
      date: "토요일",
      dayOfWeek: "토",
      theme: "펑라이각 중심 (추천) 또는 옌타이 시내",
      intensity: "중간~중상",
      location: "옌타이 (펑라이)",
      accommodation: "옌타이 시내 호텔 동일",
      badge: "옌타이 신화의 날",
      timeline: [
        {
          time: "09:00",
          name: "옌타이 시내 → 펑라이 (蓬萊) 이동",
          status: "famous",
          statusLabel: "근교 이동",
          desc: "옌타이 서부 해안에 위치한 신비로운 역사의 고을 펑라이(봉래)로 버스나 택시를 타고 이동합니다. 약 1시간 정도가 소요되는 코스입니다.",
          visualId: "draw-yangmadao",
          location: "펑라이구 방향 이동",
          cost: "교통비 별도"
        },
        {
          time: "10:30",
          name: "펑라이각 (蓬萊閣) 관광",
          status: "famous",
          statusLabel: "최고의 비경",
          desc: "중국 4대 누각 중 하나로 꼽히는 절경의 전각. 절벽 위에 신선이 살 듯 지어진 옛 성벽과 누각을 거닐어 봅니다. 바다 안개가 그윽하게 밀려오면 신기루 현상을 감상할 수 있는 신비로운 유적입니다. (도보 3시간 소요)",
          visualId: "draw-penglaige",
          location: "펑라이구 단애산 절벽 위",
          cost: "입장료 약 100위안"
        },
        {
          time: "14:30",
          name: "팔선과해 풍경구 또는 해안 카페 산책",
          status: "hidden",
          statusLabel: "여유로운 힐링",
          desc: "시간이 충분하다면 바다 위에 독특한 볏짚 모양 궁전처럼 조성된 팔선과해 풍경구를 걷거나, 수평선이 잔잔히 내다보이는 한적한 해변가 카페 테라스에 앉아 평화롭게 시그니처 음료를 즐깁니다.",
          visualId: "draw-zhanqiao",
          location: "펑라이 해안 산책로",
          cost: "무료 산책"
        },
        {
          time: "17:30",
          name: "옌타이 시내 복귀 & 해산물 푸드 파티",
          status: "famous",
          statusLabel: "마지막 밤 만찬",
          desc: "옌타이 시내로 복귀하여 산둥반도 연계 대장정의 마지막 밤을 기념합니다. 옌타이 자존심인 통통하고 쫄깃한 삼치만두(빠위수이자오)와 정갈하게 지져낸 옌타이 전통 묵 간식 먼즈, 싱싱한 조개 구이로 황홀한 식사를 가집니다.",
          visualId: "draw-food-clams",
          location: "옌타이 시내 로컬 맛집",
          cost: "최상급 미식 파티"
        }
      ]
    },
    {
      id: "joint-d6",
      dayNum: "Day 6",
      date: "일요일 오전",
      dayOfWeek: "일",
      theme: "출국",
      intensity: "낮음",
      location: "옌타이",
      accommodation: "귀국",
      badge: "대장정의 마무리",
      timeline: [
        {
          time: "출발 3시간 전",
          name: "호텔 체크아웃 & 공항 출발",
          status: "famous",
          statusLabel: "체크아웃",
          desc: "체크아웃을 신속히 마치고 기념품 상자를 든든히 챙긴 뒤, 비행기 출발 3시간 전에 여유를 가지고 옌타이 펑라이 국제공항으로 이동합니다.",
          visualId: "draw-yantaishan",
          location: "옌타이 시내 → 공항",
          cost: "택시 또는 공항 리무진 버스"
        },
        {
          time: "공항 도착",
          name: "귀국 국제선 수속",
          status: "famous",
          statusLabel: "탑승 수속",
          desc: "국제선 규정에 맞게 여유롭게 수하물을 위탁하고 탑승 수속 및 출국 심사를 꼼꼼히 진행합니다.",
          visualId: "draw-zhanqiao",
          location: "옌타이 공항 출발 대합실",
          cost: "무료 (탑승권 소지)"
        },
        {
          time: "대기 시간",
          name: "공항 카페 / 가벼운 아침 식사",
          status: "hidden",
          statusLabel: "마지막 시간",
          desc: "공항 내 아늑한 카페에서 따뜻한 차나 커피 한 잔을 마시거나 소박하게 남은 위안화로 간단한 아침 요기를 때우며 5박 6일의 찬란했던 산둥 연계 대장정을 아름답게 되새겨 봅니다.",
          visualId: "draw-food-dumpling",
          location: "옌타이 공항 게이트 주변",
          cost: "소액 소요"
        }
      ]
    }
  ],
  foods: [
    {
      name: "칭다오 맥주 (Tsingtao Beer)",
      badge: "칭다오 명물",
      memo: "백 년 넘는 오랜 역사와 맑은 물로 유명한 칭다오 대표 브랜드. 맥주박물관에서 마시는 원액(원장) 맥주는 특유의 짙은 풍미와 홉 향이 최고입니다.",
      visualId: "draw-food-bagbeer"
    },
    {
      name: "신선 모둠 해산물 (Fresh Seafood)",
      badge: "산둥성 공통",
      memo: "바지락 볶음, 키조개 찜, 가리비 구이, 통통한 오징어. 청정 해변인 사자커우나 옌타이 로컬 해변 식당에서 아주 신선하고 합리적으로 즐겨보세요.",
      visualId: "draw-food-clams"
    },
    {
      name: "라오산 특산 녹차 (崂山綠茶)",
      badge: "칭다오 명물",
      memo: "산과 바다의 수려한 자연을 품고 기른 명품 녹차. 은은하고 깊은 찻잎 향과 달콤 쌉싸름한 맛이 기막혀 소포장으로 기념 선물용으로 최고입니다.",
      visualId: "draw-food-dumpling"  // Reusing dumpling style
    },
    {
      name: "장위 명품 브랜디 (Changyu)",
      badge: "옌타이 명물",
      memo: "1892년부터 옌타이 포도주 가문이 이끌어온 중국 1위 와이너리. 미니어처 브랜디나 지하 오크통 와인은 여행 선물 및 수집품으로 강력 추천합니다.",
      visualId: "draw-food-wine"
    },
    {
      name: "중국 정통 만두 (Dumplings)",
      badge: "산둥성 공통",
      memo: "속이 비칠 듯 얇고 부드러운 완탕 만두와 가벼운 부추 삼치만두. 산둥반도 칭다오와 옌타이 어느 골목길에서나 기분 좋게 맛볼 수 있는 최고의 식사입니다.",
      visualId: "draw-food-dumpling"
    },
    {
      name: "로컬 스낵 & 건어물 (Specialties)",
      badge: "산둥성 공통",
      memo: "산둥 지방 고유의 전통 과자와 영양가 높은 견과류, 바삭하게 건조한 해산물 말린 스낵. 온 가족 선물 세트로 제격입니다.",
      visualId: "draw-food-menzi"
    },
    {
      name: "하이창라오판 · 펑라이 샤오몐 (海肠捞饭 · 蓬莱小面)",
      badge: "산둥 해안 식문화",
      memo: "개불의 쫄깃한 식감과 진한 간장 소스를 밥에 비벼 먹는 하이창라오판과, 새벽에 멸치·도미 육수로 가늘게 뽑아내는 펑라이 전통 국수입니다.",
      visualId: "draw-hotpot"
    },
    {
      name: "쒀청리 종이공예(剪纸) & 옌타이 생과일 주의",
      badge: "비구매 · 검역 안내",
      memo: "옌타이 종이오리기(剪纸)와 독일 조계지 건축은 눈으로 감상하고, 달콤한 옌타이 생사과·대앵두 체리와 육포는 검역 반입이 불가하니 현지에서만 즐기세요.",
      visualId: "draw-food-bagbeer"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const pack = window.DESTINATION_PACKS ? window.DESTINATION_PACKS.joint : null;
  let mapCtrl = null;
  if (window.TravelMapEngine && pack) {
    mapCtrl = window.TravelMapEngine.mountInteractiveMap({
      mountEl: document.getElementById("realMapMount"),
      uid: "jt",
      pack
    });
    window.TravelMapEngine.renderExtrasBundle(
      document.getElementById("cultureShoppingMount"),
      pack
    );
  }

  if (window.TravelRecipeCore) {
    window.TravelRecipeCore.initStandardPlanner(jointTravelData, {
      onDaySelect: (day, idx) => {
        const isYantaiDay = day.location && day.location.includes("옌타이");
        document.body.classList.toggle("city-yantai", Boolean(isYantaiDay));
        if (mapCtrl && pack) {
          const route = (pack.dayRoutes && pack.dayRoutes[idx]) || pack.defaultRoute;
          const summary = (pack.daySummaries && pack.daySummaries[idx]) || day.title;
          mapCtrl.setRoute(route, summary);
        }
      }
    });
  }
});
