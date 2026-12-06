/**
 * ==========================================================================
 * DALIAN 3-NIGHT 4-DAY TRAVEL DATASET (Romantic Seaside Pearl)
 * ==========================================================================
 */
const dalianTravelData = {
  title: "대련, 이국적이고 청량한 북방의 명주",
  subtitle: "Dalian Romantic Seaside Guide",
  desc: "시원한 북방 바닷바람을 가르는 빈해도로 해안데크와 아시아 최대 규모 성해광장의 웅장한 야경, 그리고 100년 역사의 전차와 이국적인 동방수성이 어우러진 해변 힐링 도시.",
  stats: {
    badge: "바다 힐링 & 근대 앤티크",
    summary: "북방의 로맨틱 휴양지답게 탁 트인 성해만대교 뷰, 이국적인 동방수성 뱃놀이와 해안 하이킹, 100년 목조 전차 탑승 및 신선한 해산물 만두 식도락을 결합하여 오감을 자극하는 코스입니다.",
    duration: "3박 4일",
    style: "해안 드라이브 & 복고 감성"
  },
  days: [
    {
      id: "dl-d1",
      dayNum: "Day 1",
      date: "목요일",
      dayOfWeek: "목",
      theme: "도시 랜드마크 & 이국적인 낭만 야경",
      intensity: "낮음",
      location: "대련 시내 & 성해광장",
      accommodation: "중산광장(中山广场) 또는 청니와차오 인근",
      badge: "도도한 해변 야경 / 낭만",
      rainyPlan: "☔ 우천 시 대안: 야외 동방수성 뱃놀이 대신 대형 쇼핑몰(파빌리온 몰) 내 실내 아쿠아리움 및 카페 거리에서 비 내리는 바다 경치를 감상하는 여유를 가집니다.",
      timeline: [
        {
          time: "14:00 ~ 15:30",
          name: "대련 도착 & 숙소 체크인",
          status: "famous",
          statusLabel: "체크인",
          desc: "대련 저우수이쯔 국제공항 또는 대련 북역(고속철도)에 도착하여 숙소에 체크인합니다. 교통이 편리하고 유서 깊은 중산광장 근처에 짐을 풀고 기분 좋은 여정을 시작합니다.",
          visualId: "draw-gzairport",
          location: "대련 공항/기차역 → 호텔",
          cost: "지하철 약 3~5위안 / 택시 요금 실비"
        },
        {
          time: "16:00 ~ 18:00",
          name: "성해광장 (星海广场) 노을 감상",
          status: "famous",
          statusLabel: "대표 광장",
          desc: "아시아 최대 규모의 도시 원형 광장. 탁 트인 바다와 바다 한가운데 우뚝 선 성해만대교(Starry Sea Span)의 직선 미학을 노을 질 무렵 감상하며 시원한 강바람을 맞습니다.",
          visualId: "draw-zhanqiao",
          location: "사하구 성해광장",
          cost: "무료 (자전거 대여 유료)"
        },
        {
          time: "18:30 ~ 21:00",
          name: "동방수성 (东方水城) 이국적 운하 야경",
          status: "famous",
          statusLabel: "낭만 야경",
          desc: "이탈리아 베니스를 모델로 조성된 운하 마을. 아름다운 클래식 네온사인 아래 곤돌라 배를 타고 유럽풍의 밤 풍경을 감상하며 대련에서의 첫 밤을 낭만적으로 맞이합니다.",
          visualId: "draw-pearlriver",
          location: "중산구 동방수성 운하",
          cost: "운하 곤돌라 약 30~50위안"
        }
      ]
    },
    {
      id: "dl-d2",
      dayNum: "Day 2",
      date: "금요일",
      dayOfWeek: "금",
      theme: "해안 절경 하이킹 & 빈티지 전차 여행",
      intensity: "중상",
      location: "해안도로 & 러시아 거리",
      accommodation: "대련 시내 동일",
      badge: "청량한 자연 바다 & 근대 역사",
      rainyPlan: "☔ 우천 시 대안: 빈해로 바닷길 걷기 및 유람선 탑승을 생략하고, 201번 복고 전차를 타고 실내 근현대 미술 전시장 및 전통 러시아 카페로 선회합니다.",
      timeline: [
        {
          time: "09:30 ~ 12:00",
          name: "빈해로 (滨海路) 해안 산책 데크길",
          status: "famous",
          statusLabel: "해안 비경",
          desc: "한쪽은 깎아지른 산, 한쪽은 푸른 황해가 펼쳐지는 꼬불꼬불한 해안도로 옆 목재 데크로드를 걷습니다. 바다 내음 가득한 백사장과 멀리 펼쳐진 섬들을 조망하며 힐링합니다.",
          visualId: "draw-laoshan",
          location: "서강구 빈해로 해안로",
          cost: "무료 (해상 케이블카 별도)"
        },
        {
          time: "12:30 ~ 14:00",
          name: "어인부두 (渔人码头) 항구 카페 휴식",
          status: "hidden",
          statusLabel: "숨은 감성",
          desc: "알록달록 유럽풍 건물들과 작은 목조 고깃배들이 한가로이 정박해 있는 이국적 항구. 아기자기한 동화 같은 감성의 서점 겸 카페에서 차를 마시며 여유를 즐깁니다.",
          visualId: "draw-yangmadao",
          location: "중산구 해양공원 동로",
          cost: "음료 값 실비"
        },
        {
          time: "14:30 ~ 16:30",
          name: "100년 복고 유궤전차 (有轨电车) 탑승",
          status: "famous",
          statusLabel: "문화 유산",
          desc: "1909년부터 대련 구도심 거리를 흔들리며 달려온 클래식 목조 전차(201로)에 오릅니다. 노면을 덜컹거리며 울리는 기계음과 감성적인 차창 밖 뷰를 감상합니다.",
          visualId: "draw-zhanqiao",
          location: "대련 시내 전차 노선",
          cost: "편도 약 1~2위안"
        },
        {
          time: "16:40 ~ 18:30",
          name: "러시아 풍정가 (俄罗斯风情街)",
          status: "famous",
          statusLabel: "앤티크 거리",
          desc: "과거 러시아 식민 지배기 지어진 화려한 바로크, 고딕풍의 오리지널 빨간 벽돌 석조 건물이 보존된 거리입니다. 아기자기한 목조 마트료시카 인형과 전통 초콜릿 등을 쇼핑합니다.",
          visualId: "draw-badaguan",
          location: "중산구 연남로",
          cost: "무료"
        }
      ]
    },
    {
      id: "dl-d3",
      dayNum: "Day 3",
      date: "토요일",
      dayOfWeek: "토",
      theme: "금석탄 지질공원과 해안 절벽 비경",
      intensity: "높음",
      location: "금석탄 국가특구",
      accommodation: "대련 시내 동일",
      badge: "대자연의 조각 / 하루 소요",
      rainyPlan: "☔ 우천 시 대안: 금석탄 국립 지질공원의 야외 절벽 코스를 제외하고, 역사 유적이 있는 여순구(旅顺口)의 여순감옥 박물관 및 여순관 동양 역사 실내 박물관으로 변경합니다.",
      timeline: [
        {
          time: "09:00 ~ 12:00",
          name: "금석탄 국가기질공원 (金石滩国家地质公园)",
          status: "famous",
          statusLabel: "대자연 기석",
          desc: "파도의 거친 침식 작용이 만들어낸 억만년 세월의 정교한 붉은 바위 해안 절벽. '공룡이 물 마시는 듯한 형상(恐龙探海)' 등 경이롭고 거대한 대자연의 조각 미술을 마주합니다.",
          visualId: "draw-laoshan",
          location: "금주구 금석탄 풍경구",
          cost: "지질공원 입장료 약 60위안"
        },
        {
          time: "12:30 ~ 14:30",
          name: "골든 페블 비치 (黄金海岸) 해변 식사",
          status: "famous",
          statusLabel: "고운 백사장",
          desc: "대련에서 가장 곱고 긴 백사장을 자랑하는 평화로운 해안가. 파도 소리를 들으며 해변가 레스토랑에서 삼치로 빚은 삼선 물만두와 조개 해산물 구이로 풍성한 점심을 즐깁니다.",
          visualId: "draw-food-clams",
          location: "금석탄 해수욕장 식당가",
          cost: "합리적 예산"
        },
        {
          time: "15:30 ~ 17:30",
          name: "금석탄 유럽풍 성당 조망 & 복귀",
          status: "hidden",
          statusLabel: "숨은 비경",
          desc: "풍경구 주변에 자리한 평화로운 고딕식 유럽풍 성당 건물을 산책한 뒤, 지상철(3호선)을 타고 드넓은 평야를 구경하며 시내 중심지로 편안하게 귀환합니다.",
          visualId: "draw-penglaige",
          location: "금석탄 지상철 3호선 역",
          cost: "지상철 약 8위안"
        }
      ]
    },
    {
      id: "dl-d4",
      dayNum: "Day 4",
      date: "일요일",
      dayOfWeek: "일",
      theme: "연화산 정상 전망 & 중산광장 도보",
      intensity: "낮음",
      location: "대련 → 서울",
      accommodation: "귀국",
      badge: "종합 전망 · 마지막 쇼핑",
      rainyPlan: "☔ 우천 시 대안: 연화산 야외 전망대를 생략하고, 시내 아케이드 또는 고속철도 역사 주변 지하 대형 몰에서 대련 특산 김, 어묵, 그리고 체리 세트를 쇼핑합니다.",
      timeline: [
        {
          time: "09:30 ~ 11:30",
          name: "연화산 관경대 (莲花山观景台)",
          status: "famous",
          statusLabel: "대련 최고조",
          desc: "해발 259m 꼭대기에 있는 성 모양 전망대. 성해광장, 웅장한 크로스베이 성해교와 푸른 산림, 바다가 360도로 한눈에 안겨오는 대련 최고의 오버뷰 포인트입니다.",
          visualId: "draw-laoshan",
          location: "서강구 련화산 관경대",
          cost: "케이블카 약 80~100위안"
        },
        {
          time: "12:00 ~ 14:00",
          name: "중산광장 (中山广场) 역사 Citywalk & 귀국",
          status: "famous",
          statusLabel: "근대 건축",
          desc: "원형 광장을 주위로 10여 개의 근대 르네상스, 절충주의풍 석조 역사 빌딩이 호화롭게 늘어선 대련의 금융 기원지. 사진 촬영 후 공항으로 향해 귀국 비행기에 탑승합니다.",
          visualId: "draw-gzairport",
          location: "중산광장 → 저우수이쯔 국제공항",
          cost: "지하철 약 3위안 / 택시 요금 실비"
        }
      ]
    }
  ],
  foods: [
    {
      name: "삼선 삼치 만두 (鲅鱼水饺)",
      badge: "대련 대표 바다 물만두",
      memo: "신선한 삼치(Mackerel) 살을 곱게 갈아 돼지고기, 향긋한 부추와 섞어 채운 대련식 대형 생선 만두. 담백하고 촉촉한 어즙이 폭발합니다.",
      visualId: "draw-food-dumpling"
    },
    {
      name: "대련 멘지 (大连焖子)",
      badge: "전통 전분 묵 구이",
      memo: "고구마 전분 묵을 썰어 철판에 노릇하고 바삭하게 지져낸 대련 향토 미식. 짭짤한 마늘 소스와 꼬소한 참깨 소스를 얹어 비벼 먹는 중독적인 맛.",
      visualId: "draw-food-menzi"
    },
    {
      name: "철판 오징어구이 (铁板烤鱿鱼)",
      badge: "해안 도시 길거리 푸드",
      memo: "갓 잡은 통오징어를 달궈진 철판에 누름쇠로 꾹꾹 눌러가며 쯔란 양념을 발라 바삭하게 구워낸, 불 맛과 바다향이 결합된 최고의 야식 요리.",
      visualId: "draw-food-clams"
    },
    {
      name: "성게알 달걀찜 (海胆蒸蛋)",
      badge: "고급 해산물 미식",
      memo: "달콤하고 녹진한 대련 특산 성게알(Sea Urchin)을 부드러운 푸딩 질감의 계란찜 위에 얹어 쪄낸 영양 만점의 고품격 미식.",
      visualId: "draw-food-menzi"
    },
    {
      name: "하이창라오판 & 대련 건미역/조미 오징어 (海肠捞饭)",
      badge: "식문화 · 반입 가능",
      memo: "오독한 개불 볶음소스를 얹은 밥 요리 '하이창라오판'은 현지 필수 메뉴! 완전 밀봉 조미 오징어채와 건미역·러시아 초콜릿은 귀국 선물로 좋습니다.",
      visualId: "draw-hotpot"
    },
    {
      name: "201번 백년 목재 전차 & 다롄 조개공예 (贝雕)",
      badge: "비구매 문화 체험",
      memo: "사 오지 않더라도 1909년부터 운행 중인 녹색 201번 전차, 중산광장 10대 근대 건축, 얇은 조개 껍질을 깎아 만든 조개공예(大连贝雕)를 꼭 감상하세요.",
      visualId: "draw-food-bagbeer"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const pack = window.DESTINATION_PACKS ? window.DESTINATION_PACKS.dalian : null;
  let mapCtrl = null;
  if (window.TravelMapEngine && pack) {
    mapCtrl = window.TravelMapEngine.mountInteractiveMap({
      mountEl: document.getElementById("realMapMount"),
      uid: "dl",
      pack
    });
    window.TravelMapEngine.renderExtrasBundle(
      document.getElementById("cultureShoppingMount"),
      pack
    );
  }

  if (window.TravelRecipeCore) {
    window.TravelRecipeCore.initStandardPlanner(dalianTravelData, {
      onDaySelect: (day, idx) => {
        if (mapCtrl && pack) {
          const route = (pack.dayRoutes && pack.dayRoutes[idx]) || pack.defaultRoute;
          mapCtrl.setRoute(route, `${day.dayNum}: ${day.title}`);
        }
      }
    });
  }
});
