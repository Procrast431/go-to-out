/**
 * ==========================================================================
 * GUANGZHOU 3-NIGHT 4-DAY TRAVEL DATASET (Culture, Nature & Modernity)
 * ==========================================================================
 */
const guangzhouTravelData = {
  title: "광저우, 꽃피는 현대의 역사 도시",
  subtitle: "Guangzhou Flower City Guide",
  desc: "2000년 광둥 역사가 숨쉬는 구도심 사찰부터, 수려한 포산의 서초산 명산 절경, 그리고 높이 솟은 광저우타워와 주강의 최첨단 현대식 스카이라인이 빚어내는 조화.",
  stats: {
    badge: "미식 & 역사 투어",
    summary: "광둥 요리의 꽃인 딤섬 식도락을 기본으로, 정신적 유적지(진가사, 광효사)에서 현대화된 주강신성 CBD 야경까지 완벽한 지리적·시간축 서사를 따라 여행합니다.",
    duration: "3박 4일",
    style: "식도락 & 인문 하이라이트"
  },
  days: [
    {
      id: "gz-d1",
      dayNum: "Day 1",
      date: "목요일",
      dayOfWeek: "목",
      theme: "구도심 도입 · 몸 풀기 DAY",
      intensity: "낮음",
      location: "광저우 구도심",
      accommodation: "구도심(越秀區 월수구) 또는 천하(天河區) 인근",
      badge: "도착 피로 고려 / 산책 중심",
      rainyPlan: "☔ 우천 시 대안: 사면도 산책 ❌ → 베이징루 백화점 실내 상점가 및 지하 상권 투어로 대체하여 '완전 적응 DAY'로 안전하게 축소 진행합니다.",
      timeline: [
        {
          time: "12:00 ~ 14:00",
          name: "광저우 바이윈 국제공항 도착 & 숙소 체크인",
          status: "famous",
          statusLabel: "체크인",
          desc: "서울에서 단 3시간 비행 후 광저우 바이윈 국제공항에 도착합니다. 공항 내 환전소에서 소액 위안화 환전을 마친 뒤 구도심이나 천하구 인근 호텔에 체크인해 이동 피로를 정리합니다.",
          visualId: "draw-gzairport",
          location: "광저우 바이윈 공항 → 호텔",
          cost: "지하철 약 7위안 / 택시 요금 상이"
        },
        {
          time: "14:30 ~ 16:00",
          name: "사면도 (沙面島) 유럽식 조계지 산책",
          status: "famous",
          statusLabel: "필수 명소",
          desc: "주강 위의 작은 섬이자 19세기 영국과 프랑스가 조계지로 조성한 이국적인 유럽 양식 건축지구입니다. 가로수가 그늘을 드리운 한가로운 벽돌길을 걸으며 이국적인 청동 조각상과 옛 영사관 건물들 사이로 사진 촬영을 즐깁니다.",
          visualId: "draw-badaguan",
          location: "리완구 사몐북가",
          cost: "무료 (카페 음료값 별도)"
        },
        {
          time: "16:30 ~ 17:30",
          name: "주강변 공원 산책 & 강변 카페 휴식",
          status: "hidden",
          statusLabel: "숨은 힐링",
          desc: "이동 리듬을 완만하고 편안하게 유지하기 위한 코스. 주강 강바람이 불어오는 넓은 수변 공원 데크를 걸으며 전통 광둥식 차 카페에 들러 따뜻한 전통 차를 한 잔 들이켜며 첫날의 긴장을 풀어냅니다.",
          visualId: "draw-pearlriver",
          location: "해주광장 주변 주강 산책로",
          cost: "차 체험비 약 20~30위안"
        },
        {
          time: "18:00 ~ 19:30",
          name: "베이징루 (北京路) 보행자 거리 맛집 투어",
          status: "famous",
          statusLabel: "필수 명소",
          desc: "광저우 구도심의 심장이자 천 년 역사가 보존된 최고 번화가. 바닥 투명 유리를 통해 고대 도로 층 유적을 감상하고, 맛있는 광둥 요리 레스토랑들이 가득한 골목길 야시장에서 맛있는 요리로 첫 식사를 즐깁니다.",
          visualId: "draw-food-dumpling",
          location: "월수구 베이징로",
          cost: "풍성한 미식 투어"
        },
        {
          time: "저녁 이후",
          name: "숙소 귀가 & 체력 세이브",
          status: "hidden",
          statusLabel: "휴식",
          desc: "내일의 깊이 있는 포산 대자연 여행 일정을 소화하기 위해 첫날은 가벼운 산책으로 마무리하고 호텔로 귀가하여 기분 좋은 깊은 잠에 듭니다.",
          visualId: "draw-gzairport",
          location: "호텔 침실",
          cost: "무료"
        }
      ]
    },
    {
      id: "gz-d2",
      dayNum: "Day 2",
      date: "금요일",
      dayOfWeek: "금",
      theme: "포산 자연·전통 문화",
      intensity: "중상",
      location: "포산 (佛山)",
      accommodation: "광저우 시내 복귀",
      badge: "자연의 아름다움과 전통",
      rainyPlan: "☔ 우천 시 대안: 산림 등산인 서초산(西樵山) 코스를 과감하게 생략하고, 포산 조묘(祖廟) 박물관의 대형 처마 밑 및 실내 민간 공예품 관람 시간을 넉넉하게 늘려 실내 위주로 대체합니다.",
      timeline: [
        {
          time: "오전",
          name: "포산 서초산 (西樵山) 등산",
          status: "famous",
          statusLabel: "대자연 명산",
          desc: "광둥 4대 명산 중 하나로 꼽히는 기이한 자연의 보고. 시원하고 한적한 숲속 등산로를 따라 걸으며 거대한 남해관음보살상을 경건히 친견하고, 산자락의 기이한 석조 웅덩이와 시원한 동굴 운문동(雲門洞) 계곡 절경을 둘러봅니다. (소요 3~4시간)",
          visualId: "draw-laoshan",
          location: "포산시 남해구 서초산",
          cost: "입장료 약 55위안"
        },
        {
          time: "오후",
          name: "포산 조묘 (佛山祖廟)",
          status: "famous",
          statusLabel: "국가 1급 역사",
          desc: "포산 시내 중심에 자리한 대단위 전통 사찰 사당. 명나라 시절 축조된 정교한 기와 조각 지붕들이 장관을 이룹니다. 국가 1급 박물관답게 광둥 지방의 섬세한 전통 목각, 부조 공예품들이 소장되어 있으며 무술 영웅 황비홍 및 엽문 기념관에서 도교 전통 예술을 감상합니다.",
          visualId: "draw-chinesepagoda",
          location: "포산시 선청구 조묘로",
          cost: "입장료 약 20위안"
        }
      ]
    },
    {
      id: "gz-d3",
      dayNum: "Day 3",
      date: "토요일",
      dayOfWeek: "토",
      theme: "광저우의 시간축 역사",
      intensity: "중상",
      location: "광저우 시내",
      accommodation: "광저우 시내 동일",
      badge: "기원 → 도심 형성 → 현대",
      rainyPlan: "☔ 우천 시 대안: 야외 월수산 산책을 제외하고 시내 최첨단 대형 복합 쇼핑몰(K11 아트몰 등) 내부 예술 전시장 및 실내 식당가 중심 웰니스 코스로 전환합니다. 야간 주강 크루즈는 기상 조건에 맞춰 선택하세요.",
      timeline: [
        {
          time: "09:30 ~ 10:30",
          name: "진가사 (陳家祠) 관람",
          status: "famous",
          statusLabel: "청대 걸작",
          desc: "청나라 시절 진씨 가문 조상을 모시기 위해 지은 대규모 가문 사당. 광둥 목조, 석조, 도자기 장식 기법의 극치를 자랑하는 화려한 용마루 기와 부조들이 탄성을 자아냅니다. 전통 서사와 민간 공예 문물의 명소입니다.",
          visualId: "draw-chinesepagoda",
          location: "리완구 중산칠로",
          cost: "입장료 10위안"
        },
        {
          time: "10:40 ~ 11:30",
          name: "광효사 (光孝寺) 탐방",
          status: "famous",
          statusLabel: "천년 고찰",
          desc: "광저우에서 가장 오래되고 불교 종파 선종(禪宗)의 전래 발상지로 유서 깊은 사찰. 고즈넉한 대웅전 마당의 백여 년 된 고목 아래를 거닐며 사상적 깊이와 인문학적 아늑함을 물씬 체감할 수 있습니다.",
          visualId: "draw-chinesepagoda",
          location: "월수구 광효로",
          cost: "입장료 약 5위안"
        },
        {
          time: "11:40 ~ 12:20",
          name: "육용사 (六榕寺) 육용탑 조망",
          status: "famous",
          statusLabel: "도시의 탑",
          desc: "소동파가 여섯 그루의 용나무를 기려 이름을 지었다는 시적인 고찰. 절 내부 중앙에 우뚝 솟아 있는 아름다운 색상의 꽃탑 육용탑(55m)은 광저우 불교 역사를 지탱하는 대표적 랜드마크 탑입니다.",
          visualId: "draw-chinesepagoda",
          location: "월수구 육용로 87호",
          cost: "입장료 약 5위안"
        },
        {
          time: "12:30 ~ 13:30",
          name: "점심 (베이징루 / 하이주광장 딤섬)",
          status: "famous",
          statusLabel: "구→신 전환기",
          desc: "구도심 조계 역사의 매력에서 신도심 마천루로 넘어가는 중간 웰니스 식사 시간. 해주광장 역 근처 쇼핑몰에 입점한 하가우(새우딤섬)와 고소한 차를 즐깁니다.",
          visualId: "draw-food-dumpling",
          location: "해주광장 역 쇼핑몰 식당가",
          cost: "합리적 예산"
        },
        {
          time: "14:30 ~ 16:30",
          name: "월수산 (越秀山) & 오양석상 조망",
          status: "hidden",
          statusLabel: "도시의 기원",
          desc: "광저우 도시 성장의 뿌리가 되는 울창한 지리적 명산 공원. 다섯 마리 신비로운 양의 석상(오양동상)을 감상하고, 높은 돌계단을 오르며 명나라 때 세워진 웅장한 진해루 조망까지 유서 깊은 산길을 만끽합니다.",
          visualId: "draw-laoshan",
          location: "월수구 해주중로",
          cost: "무료 (산책 코스)"
        },
        {
          time: "17:30 ~ 18:30",
          name: "저녁 식사 (주강신성 마천루)",
          status: "famous",
          statusLabel: "현대 광저우 맛집",
          desc: "주강신성 현대식 금융 중심지 빌딩가로 들어섭니다. 겉은 바삭하고 속은 부드러운 광둥식 전통 구이요리 '로스트 구스(거위구이)'나 삼삼한 맛이 깔끔한 완탕면 요리로 든든한 저녁을 채웁니다.",
          visualId: "draw-food-clams",
          location: "주강신성 번화가",
          cost: "메뉴별 비용 상이"
        },
        {
          time: "19:00 ~ 20:30",
          name: "주강신성 (珠江新城) CBD 야경 산책",
          status: "famous",
          statusLabel: "현대적 마천루",
          desc: "하늘을 찌를 듯 솟아 있는 초고층 빌딩 숲과 현대식으로 설계된 광저우 오페라하우스, 광저우 도서관이 빚어내는 신형 마천루의 불빛들을 감상하며 21세기 광저우의 웅장한 도시 스케일을 온몸으로 체감합니다.",
          visualId: "draw-cantontower",
          location: "화청광장 (花城廣場)",
          cost: "무료"
        },
        {
          time: "20:30 ~",
          name: "광저우타워 또는 주강 크루즈 야경 투어",
          status: "famous",
          statusLabel: "대미 장식 야경",
          desc: "무지갯빛 찬란한 스카이라인을 자랑하는 날씬한 600m 높이의 광저우타워(Canton Tower) 전망대에 올라 도시 밤 경관을 조망하거나, 강변 유람선을 탑승하여 물살을 헤쳐 나가며 양옆 화려한 불빛 레이저를 시원하게 즐겨 봅니다.",
          visualId: "draw-cantontower",
          location: "주강 유람선 선착장 / 광저우타워",
          cost: "크루즈 티켓 약 80~150위안"
        }
      ]
    },
    {
      id: "gz-d4",
      dayNum: "Day 4",
      date: "일요일",
      dayOfWeek: "일",
      theme: "정리 · 귀국",
      intensity: "낮음",
      location: "광저우 → 서울",
      accommodation: "귀국",
      badge: "마무리 · 기념품 쇼핑",
      rainyPlan: "☔ 우천 시 대안: 야외 골목 전통 시장 대신, 공항 가기 편리한 전철역 인근 현대식 실내 아케이드 몰이나 완샹청 내부에서 포장 과자 및 차 세트를 쾌적하게 쇼핑합니다.",
      timeline: [
        {
          time: "오전",
          name: "청평시장 (淸平市場) 기념품 쇼핑",
          status: "famous",
          statusLabel: "로컬 쇼핑",
          desc: "광저우 시내 한복판의 오랜 도매 시장. 부모님이나 지인들께 선물하기 좋은 정성스러운 중국 백차, 철관음 홍차 찻잎 세트와 고소하고 달달한 전통 로컬 스낵 과자 박스들을 가성비 있게 넉넉히 구매합니다.",
          visualId: "draw-food-menzi",
          location: "리완구 청평로 1호",
          cost: "쇼핑 예산 맞춤"
        },
        {
          time: "오후",
          name: "호텔 체크아웃 & 공항 이동",
          status: "famous",
          statusLabel: "공항행",
          desc: "호텔 체크아웃을 신속히 마치고 캐리어를 가다듬은 후 바이윈 국제공항으로 이동합니다. 국제선 규정에 맞춰 출발 2~3시간 전 도착 수속을 밟고 소소하게 공항 브런치를 먹으며 3박 4일 광저우 대장정을 안전하게 매듭짓습니다.",
          visualId: "draw-gzairport",
          location: "시내 → 바이윈 국제공항",
          cost: "교통 여건 맞춤"
        }
      ]
    }
  ],
  foods: [
    {
      name: "딤섬 대잔치 (點心)",
      badge: "광둥 미식의 정수",
      memo: "하가우(탱글탱글한 통새우 딤섬), 홍미창펀(바삭한 속 재료를 촉촉한 붉은 쌀피로 감싼 창펀), 육즙이 넘치는 돼지고기 샤오마이. 광저우의 다도와 조화롭게 어우러지는 영원한 미식 1순위.",
      visualId: "draw-food-dumpling"
    },
    {
      name: "로스트 구스 (燒鵝 거위구이)",
      badge: "정통 고기 요리",
      memo: "대나무 숯불에 구워내어 종이처럼 얇고 바삭해진 갈색 껍질과 그 밑에 가득 차 있는 쥬시하고 담백한 육즙의 거위살 요리. 상큼한 매실소스에 찍어 밥과 곁들이면 천하일품입니다.",
      visualId: "draw-food-clams"  // Reusing clams plate
    },
    {
      name: "새우 완탕면 (雲吞麵)",
      badge: "소박한 식사",
      memo: "계란을 넣어 가닥가닥 뽑아내어 극도로 꼬들꼬들하고 쫄깃한 면발과 말린 새우로 깊고 시원하게 내는 황금빛 육수, 얇은 만두피 속 새우살 완탕 한 그릇의 든든한 행복입니다.",
      visualId: "draw-food-dumpling"
    },
    {
      name: "전통 쌀죽 훠궈 (粥火鍋)",
      badge: "웰빙 샤브샤브",
      memo: "미음을 가늘게 쑨 부드럽고 맑은 백죽 국물을 끓여, 거기에 살아있는 싱싱한 생선살, 신선한 소고기, 조개를 살짝 데쳐 먹습니다. 쌀의 단맛이 해산물에 배어 기막힌 건강식 훠궈가 완성됩니다.",
      visualId: "draw-food-menzi"
    },
    {
      name: "솽피나이 · 량차 & 광둥 탕 문화 (双皮奶 · 凉茶)",
      badge: "광둥 디저트·식문화",
      memo: "물소 우유 막을 두 번 굳혀 부드러운 상하구 '솽피나이(남신)', 약재를 몇 시간 달여 마시는 보양 국물 '라오훠량탕'과 한방차 '량차'가 식재광저우 문화를 완성합니다.",
      visualId: "draw-food-sandaocha"
    },
    {
      name: "펑황단충 · 진피 보이차 & 광차이 공예 (凤凰单丛 · 广彩)",
      badge: "기념품 · 비구매 공예",
      memo: "진가사·영경방에서 금칠 도자기(广彩)·광저우 자수(广绣)·사자춤·월극은 눈으로 감상하고, 찻잎(펑황단충/진피보이)과 비육류 아몬드쿠키만 고르세요. (광둥 소시지 腊肠은 반입 불가)",
      visualId: "draw-hotpot"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const pack = window.DESTINATION_PACKS ? window.DESTINATION_PACKS.guangzhou : null;
  let mapCtrl = null;
  if (window.TravelMapEngine && pack) {
    mapCtrl = window.TravelMapEngine.mountInteractiveMap({
      mountEl: document.getElementById("realMapMount"),
      uid: "gz",
      pack
    });
    window.TravelMapEngine.renderExtrasBundle(
      document.getElementById("cultureShoppingMount"),
      pack
    );
  }

  if (window.TravelRecipeCore) {
    window.TravelRecipeCore.initStandardPlanner(guangzhouTravelData, {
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
