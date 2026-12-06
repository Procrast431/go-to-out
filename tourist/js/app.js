/**
 * ==========================================================================
 * RICH TRAVEL DATASET (Qingdao & Yantai)
 * ==========================================================================
 */
const travelData = {
  qingdao: {
    title: "칭다오, 낭만적인 해안 도시",
    subtitle: "Classic & Hidden Gems",
    desc: "붉은 지붕과 푸른 바다, 서양식 근대 건축물이 어우러진 칭다오의 정취. 유명 랜드마크와 현지인들만 아는 호젓한 감성 스폿을 최적의 흐름으로 엮어냅니다.",
    metaTags: [
      { emoji: "🍻", label: "맥주와 도시 산책" },
      { emoji: "🌊", label: "유럽풍 해안선" },
      { emoji: "⛰️", label: "산과 바다의 조화" }
    ],
    stats: {
      badge: "가성비 최고",
      summary: "도시가 콤팩트하고 대중교통 및 시티워크 환경이 잘 마련되어 있어 2일 코스로 알차게 둘러볼 수 있습니다. 여유가 있다면 라오산(하루 소요)을 추가해 보세요.",
      duration: "2 ~ 3 Days",
      style: "도시산책 & 식도락"
    },
    days: [
      {
        id: "qd-d1",
        dayNum: "Day 1",
        title: "감성 해안 & 구도심",
        desc: "시티워크 & 칭다오 감성 투어",
        badge: "기본 필수 코스",
        timeline: [
          {
            time: "09:00",
            name: "잔교·천주교당·중산로",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "첫 방문이면 거쳐가야 할 기본 코스. 바다 한가운데 우뚝 솟은 잔교(회란각)의 클래식한 실루엣을 조망하고, 붉은색 쌍탑이 인상적인 천주교당과 역사 깊은 중산로 거리를 천천히 산책해 보세요.",
            visualId: "draw-zhanqiao",
            location: "시남구 중산로 일대",
            cost: "무료 (도보 산책)"
          },
          {
            time: "11:30",
            name: "소어산공원 (小鱼山)",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "칭다오의 시그니처 뷰포인트. 해발 60m의 완만한 언덕 정상에 지어진 3층 전각 覽潮閣(람조각)에 오르면, 유럽풍 빨간 지붕의 구도심 가옥들과 반짝이는 제1해수욕장 해안선이 환상적인 파노라마로 펼쳐집니다.",
            visualId: "draw-xiaoyushan",
            location: "시남구 어산로 인근",
            cost: "무료 (예약 권장)"
          },
          {
            time: "14:00",
            name: "팔대관 풍경구 (八大关)",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "유럽식 고풍 건축과 울창한 가로수가 자아내는 칭다오 감성의 본체. 20여 개 국가의 양식으로 지어진 이국적인 별장지대를 거닐며 화석루, 공주루를 조망하고 해변 소나무 숲길을 따라 낭만적인 산책을 즐겨보세요.",
            visualId: "draw-badaguan",
            location: "시남구 임산로",
            cost: "풍경구 무료 (일부 별장 내부 유료)"
          },
          {
            time: "16:30",
            name: "이위농공원 & 서릉협一路",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "아날로그 감성이 흐르는 로컬 바닷길 포인트. '바다로 내려가는 길'이라는 영화 같은 풍경을 자랑하는 서릉협로의 내리막길에서 바다 배경의 한 컷을 남기고, 잔교가 호젓하게 건너다보이는 작은 이위농공원에서 노을을 맞이하세요.",
            visualId: "draw-yangmadao",
            location: "시남구 서릉협로 일대",
            cost: "무료 (덜 붐비는 포토존)"
          },
          {
            time: "18:30",
            name: "금모만 (金茂湾) 석양",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "밀도 낮은 황홀한 석양 포인트. 관광객으로 가득 찬 요트경기장 대신, 교주만대교와 수평선 너머로 저무는 불타는 노을을 고즈넉하게 만끽할 수 있는 해안 산책로입니다. 쇼핑몰이 바로 인접해 있어 편의성도 매우 좋습니다.",
            visualId: "draw-yantaishan",
            location: "시남구 사천로 23호",
            cost: "무료 (현지인 노을 명소)"
          }
        ]
      },
      {
        id: "qd-d2",
        dayNum: "Day 2",
        title: "맥주 & 모던 시티",
        desc: "맥주의 역사와 트렌디 칭다오",
        badge: "테마 체험 코스",
        timeline: [
          {
            time: "10:00",
            name: "칭다오 맥주박물관",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "칭다오 여행의 꽃. 1903년 독일인들이 세운 최초의 맥주 공장 건물을 활용한 박물관입니다. 칭다오 맥주의 생산 공정을 구경하고, 입장권에 포함된 갓 생산한 원액 맥주(原浆)와 신선한 순생 맥주를 시음하며 유명한 꿀땅콩 기념품을 맛보세요.",
            visualId: "draw-beermuseum",
            location: "시북구 등저우로 56호",
            cost: "입장료 50 ~ 60위안"
          },
          {
            time: "13:00",
            name: "국제크루즈모항·TEU 컨테이너 거리",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "최신 신식 항만과 다채로운 컨테이너 박스로 꾸며진 이색 상권. 세련된 공업 도시 감성을 연출하며 인스타그램 사진 촬영 및 다양한 팝업 푸드 트럭과 젊은 로컬 에너지를 가볍게 즐기기 좋은 복합 문화 거리입니다.",
            visualId: "draw-badaguan",
            location: "시북구 항만로 인근",
            cost: "무료 (뉴트로 감성)"
          },
          {
            time: "15:30",
            name: "소맥도공원 (小麦岛)",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "초록빛 언덕과 투명한 바다가 어우러진 피크닉 핫플레이스. 다리로 연결된 작은 섬 전체가 공원으로 가꾸어져 있습니다. 푸른 잔디밭에 앉아 버스킹 음악을 들으며 '바다 멍때리기' 가장 좋은 힐링 스폿입니다.",
            visualId: "draw-yangmadao",
            location: "라오산구 해구로",
            cost: "무료 (피크닉 매트 권장)"
          },
          {
            time: "18:30",
            name: "오사광장 (五四广场)",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "현대 칭다오의 위용을 보여주는 붉은 횃불 조각상 '오월의 바람'이 우뚝 솟은 랜드마크 광장. 일몰 후 주변의 마천루 빌딩 숲이 바다를 무대로 펼치는 화려하고 웅장한 LED 레이저 쇼 및 미디어 파사드를 감상하세요.",
            visualId: "draw-zhanqiao",
            location: "시남구 동해서로",
            cost: "무료 (야경 레이저 쇼)"
          }
        ]
      },
      {
        id: "qd-d3",
        dayNum: "Day 3+",
        title: "라오산 & 교외 근교",
        desc: "수려한 자연 풍경과 전통 습지",
        badge: "선택 추가 코스 (여유 일정)",
        timeline: [
          {
            time: "09:00",
            name: "라오산 풍경구 (崂山)",
            status: "famous",
            statusLabel: "필수 근교",
            desc: "칭다오에서 차량으로 1시간 거리인 명산. '바다 위를 우뚝 지키는 천하제일의 해안산'이라는 수식어답게, 산 위에서 굽어보는 에메랄드빛 해안선 절경이 장엄합니다. 도교의 유서 깊은 태청궁 사원과 신비로운 계곡 코스를 체험하세요.",
            visualId: "draw-laoshan",
            location: "라오산구 사자구",
            cost: "입장료+셔틀버스 약 130위안"
          },
          {
            time: "15:30",
            name: "소해풍경구 (少海风景区)",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "교주만에 위치한 평화로운 호수 습지 공원. 웅장한 중국 정통식 목조 건축물과 끝없이 뻗은 갈대숲, 드넓은 습지를 따라 자전거를 타며 여유롭게 힐링하기에 최적입니다. 복잡한 도심에서 완전히 벗어난 느낌을 줍니다.",
            visualId: "draw-penglaige",
            location: "교주시 소해남로",
            cost: "무료 (한적한 웰니스 명소)"
          }
        ]
      }
    ],
    foods: [
      {
        name: "매운 바지락 볶음 (辣炒蛤蜊)",
        badge: "대표 미식",
        memo: "칭다오 맥주를 마실 때 결코 빠질 수 없는 소울 푸드. 칭다오 앞바다의 알이 통통한 해산물 바지락을 사천 고추와 마늘로 강하게 볶아내어, 칼칼하면서도 감칠맛이 일품입니다.",
        visualId: "draw-food-clams"
      },
      {
        name: "모둠 해산물 찜 (海鲜大咖)",
        badge: "제철 별미",
        memo: "다양한 종류의 신선한 조개, 새우, 게, 꽃게 등을 한데 쪄서 내오는 해산물 대잔치. 로컬 야시장이나 수산식당에서 드실 땐 항상 무게당 가격을 꼼꼼히 확인하고 드세요!",
        visualId: "draw-food-clams"
      },
      {
        name: "봉지 맥주 (袋装啤酒)",
        badge: "이색 체험",
        memo: "칭다오 골목길 슈퍼마켓 수도꼭지에서 바로 짜주는 비닐봉지 맥주! 맛 자체보다는 시원한 비닐팩을 손에 들고 빨대로 빨아먹는 칭다오만의 위트 있고 재미있는 길거리 체험값입니다.",
        visualId: "draw-food-bagbeer"
      },
      {
        name: "산둥식 만두 (山東水餃)",
        badge: "든든한 식사",
        memo: "칭다오식 만두는 속 재료가 이색적입니다. 통통한 삼치살을 으깨어 넣은 삼치만두나 싱싱한 부추와 새우가 꽉 들어찬 만두피가 깃털처럼 가볍고 쫄깃한 로컬 정통 만두입니다.",
        visualId: "draw-food-dumpling"
      },
      {
        name: "해창라오판 & 라오산 녹차 (海肠捞饭 · 崂山绿茶)",
        badge: "루차이 · 기념품 1위",
        memo: "오독한 개불 볶음소스를 흰 쌀밥에 비빈 산둥 해안 별미 '해창라오판'과, 서리 맞기 전 두꺼운 찻잎으로 구수한 맛이 일품인 '라오산 녹차(소포장 한국 반입 OK)'를 추천합니다.",
        visualId: "draw-food-sandaocha"
      },
      {
        name: "황페이훙 땅콩 & 독일 조계지 건축 감상 (黄飞红花生)",
        badge: "선물 · 비구매 건축",
        memo: "매콤 알싸한 '황페이훙 마라 땅콩'은 가벼운 상온 선물로 최고이고, 소어산에서 내려다보는 붉은 기와·초록 나무(红瓦绿树) 조계지 풍경은 현지에서 눈으로 감상하세요.",
        visualId: "draw-food-bagbeer"
      }
    ],
    experiences: [
      {
        title: "맥주박물관 + 등저우루 맥주거리 시음",
        city: "칭다오",
        rating: "4.9",
        visualId: "icon-beer"
      },
      {
        title: "팔대관·소어산·신호산 명소 시티워크",
        city: "칭다오",
        rating: "4.8",
        visualId: "icon-compass"
      },
      {
        title: "서릉협 해안 도로 아래로 '바다길' 사진 산책",
        city: "칭다오 서릉협",
        rating: "4.7",
        visualId: "icon-location"
      },
      {
        title: "해산물 시장에서 직접 골라 요리해 먹기",
        city: "칭다오 / 옌타이 공통",
        rating: "4.5",
        visualId: "icon-tag"
      }
    ]
  },
  
  yantai: {
    title: "옌타이, 푸른 매력의 해안 휴양지",
    subtitle: "Wine, Islands & Fortress",
    desc: "100년 넘는 서양 조계지 영사관 거리와 끝없는 백사장 해변, 아시아 최초의 와이너리가 빚어내는 이국적인 매력. 옌타이의 한적하고 정갈한 로컬 풍경 속으로 초대합니다.",
    metaTags: [
      { emoji: "🍷", label: "장위 와인 & 브랜디" },
      { emoji: "🏝️", label: "양마도 해안 드라이브" },
      { emoji: "🏰", label: "고대 펑라이각의 해무" }
    ],
    stats: {
      badge: "여유로운 힐링",
      summary: "칭다오에 비해 한적하고 조용하며 에메랄드빛 투명한 바다가 자랑입니다. 섬 여행(양마도, 창다오)과 100년 와인 문화 박물관이 특색 있는 매력 포인트입니다.",
      duration: "2 ~ 4 Days",
      style: "해안 휴양 & 와이너리"
    },
    days: [
      {
        id: "yt-d1",
        dayNum: "Day 1",
        title: "근대 조계지와 바다",
        desc: "옌타이 개항지 역사와 시내 해변",
        badge: "기본 필수 코스",
        timeline: [
          {
            time: "09:00",
            name: "옌타이산 풍경구 (烟台山)",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "옌타이 이름의 기원이 된 랜드마크. 울창한 숲속에 19세기 말 영국, 미국 등 서구 열강들의 영사관 가옥과 석조 건축물이 보존되어 있습니다. 우뚝 솟은 현대식 등대 전망대에 오르면 옌타이항과 시원한 바다 조망이 한눈에 보입니다.",
            visualId: "draw-yantaishan",
            location: "즈푸구 영해로 7호",
            cost: "무료 (등대 엘리베이터 유료 약 10위안)"
          },
          {
            time: "11:30",
            name: "장위 와인문화박물관",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "아시아 최고의 와이너리 역사. 1892년 세워진 중국 최초의 와인 제조사인 '장위 와인'의 방대한 역사와 제조법을 전시합니다. 거대한 수천 리터 크기의 지하 오크통 저장고를 탐방하고 고급 브랜디와 와인 3종을 직접 시음해 보세요.",
            visualId: "draw-beermuseum",
            location: "즈푸구 대마로 56호",
            cost: "입장료+시음 패키지 약 50위안"
          },
          {
            time: "14:30",
            name: "동포대 풍경구 (东炮台)",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "바다 절벽을 품은 해안 군사 포대 유적. 청나라 말기 독일 기술로 축조한 해안 방어 요새로, 정갈하게 꾸며진 해안 보도를 따라 시원한 파도와 기암괴석 절경을 호젓하게 감상할 수 있는 숨겨진 해안가 도보 코스입니다.",
            visualId: "draw-badaguan",
            location: "래山区 빈해대로",
            cost: "무료 (가벼운 산책 코스)"
          },
          {
            time: "16:30",
            name: "위런마터우 (漁人码头)",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "유럽 동화 속 항구 마을로 들어온 듯한 빈티지한 유럽풍 목조 건축 지구. 한쪽에는 어선들이 정박해 있고, 다른 쪽에는 예쁜 카페들이 줄지어 있습니다. 밤바다의 정취와 부드러운 불빛 조명이 환상적으로 연출됩니다.",
            visualId: "draw-zhanqiao",
            location: "래山区 빈해중로 45호",
            cost: "무료 (야간 커플 데이트 명소)"
          },
          {
            time: "19:00",
            name: "빈하이광장 & 해안산책로",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "옌타이 시민들의 사랑방. 시원하게 조성된 광장과 긴 해안 목도 테크를 걸으며 조용하게 야경을 보거나 해 질 녘 버스킹 공연을 보며 하루를 편안하게 정리하기 좋습니다.",
            visualId: "draw-yangmadao",
            location: "즈푸구 빈해대로",
            cost: "무료 (부담 없는 저녁 산책)"
          }
        ]
      },
      {
        id: "yt-d2",
        dayNum: "Day 2",
        title: "바람과 환상의 섬",
        desc: "에메랄드빛 해안 양마도 완주",
        badge: "아일랜드 투어 코스",
        timeline: [
          {
            time: "09:30",
            name: "양마도 (养马岛) 후해 & 장도",
            status: "famous",
            statusLabel: "필수 명소",
            desc: "진시황이 말을 키웠다는 옌타이 최고의 천혜의 섬. 에메랄드처럼 맑고 투명한 바다색을 자랑하며, 웅장하고 거친 기암절벽 해안인 장도(獐岛) 인근을 자전거 또는 귀여운 소형 전동 스쿠터를 대여하여 시원한 바닷바람과 함께 일주해 보세요.",
            visualId: "draw-yangmadao",
            location: "모평구 양마도 풍경구",
            cost: "섬 입장 무료 (전동차 대여비 별도)"
          },
          {
            time: "14:30",
            name: "즈푸섬 (芝罘岛) 거친 자연",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "완전히 로컬다운 날것 그대로의 거친 섬. 관광지로 거의 개발되지 않아 날렵하고 가파른 절벽과 깊고 푸른 파도를 오롯이 마주할 수 있습니다. 낚시꾼들과 가벼운 하이킹 트래킹을 선호하는 매니아층에 강력 추천합니다.",
            visualId: "draw-laoshan",
            location: "즈푸구 즈푸섬로",
            cost: "무료 (자연보호구역)"
          }
        ]
      },
      {
        id: "yt-d3",
        dayNum: "Day 3+",
        title: "신선들의 누각 펑라이",
        desc: "봉래각과 바다 신비의 나라",
        badge: "선택 추가 코스 (역사/경관)",
        timeline: [
          {
            time: "09:00",
            name: "펑라이각 풍경구 (蓬莱阁)",
            status: "famous",
            statusLabel: "필수 근교",
            desc: "중국 4대 누각 중 하나로 신선 설화의 성지. 바다 한가운데 절벽 위에 우뚝 서 있는 웅장하고 장엄한 고대 전각입니다. 운이 좋으면 바다안개가 자욱하게 피어올라 궁궐이 공중에 붕 뜬 듯한 '신기루 해무' 현상을 마주할 수 있습니다.",
            visualId: "draw-penglaige",
            location: "펑라이구 영해로 정산",
            cost: "입장료 약 100위안"
          }
        ]
      },
      {
        id: "yt-d4",
        dayNum: "Day 4+",
        title: "창다오 섬 모험 (长岛)",
        desc: "거대한 절벽 비경과 청정 섬 1박",
        badge: "선택 추가 코스 (대자연)",
        timeline: [
          {
            time: "09:00",
            name: "창다오 대자연 (长岛 - 구장애)",
            status: "famous",
            statusLabel: "필수 섬",
            desc: "옌타이에서 배를 타고 들어가는 천혜의 청정 낙도. 깎아지른 듯한 초거대 주상절리 기암절벽 해안인 구장애(九丈崖)와 하얀 조약돌이 파도에 구르며 예쁜 소리를 내는 월아만(月牙湾) 등 환상적인 대자연 절경을 만끽하는 하이라이트 코스입니다.",
            visualId: "draw-laoshan",
            location: "펑라이항에서 창다오행 페리 탑승 필요",
            cost: "페리 약 45위안 + 섬 입장료 패키지"
          },
          {
            time: "14:30",
            name: "다헤이산도 (大黑山岛)",
            status: "hidden",
            statusLabel: "숨은 보석",
            desc: "창다오 옆에 붙어 있는 더 로컬하고 때 묻지 않은 신비의 섬. 까만 현무암 화산 바위 지형과 매끄러운 몽돌 해안, 해식 동굴이 잘 발달되어 있어 신비롭고 한적한 무인도 같은 탐험의 맛을 선물합니다.",
            visualId: "draw-yangmadao",
            location: "창다오 서부 해역",
            cost: "로컬 페리 탑승 필요"
          }
        ]
      }
    ],
    foods: [
      {
        name: "삼치 만두 (鲅鱼水饺)",
        badge: "대표 미식",
        memo: "옌타이를 포함한 자오둥반도의 자존심. 싱싱한 삼치 살을 부드럽게 으깨어 풍부한 돼지비계, 부추즙과 함께 속을 채웠습니다. 만두를 한 입 물면 크림처럼 부드러운 흰살 생선살과 터져 나오는 촉촉한 육즙이 압권입니다.",
        visualId: "draw-food-dumpling"
      },
      {
        name: "옌타이 먼즈 (焖子)",
        badge: "로컬 간식",
        memo: "옌타이 전통 길거리 소울푸드. 고구마 전분으로 쑨 묵을 솥바닥에 누룽지처럼 바삭하게 지져내어 구운 다음, 알싸한 마늘즙과 고소한 참깨 소스(깨장)를 듬뿍 뿌려 섞어 먹는 겉바속촉 쫄깃한 별미입니다.",
        visualId: "draw-food-menzi"
      },
      {
        name: "펑라이 샤오미엔 (蓬莱小面)",
        badge: "정통 식사",
        memo: "펑라이 지역의 소박한 전통 면 요리. 깊고 시원하게 우려낸 해산물 베이스(주로 복어 뼈나 말린 생선) 국물에 얇고 부드러운 손국수를 말아내며, 해삼이나 전복 고명을 얹어 고급스러운 로컬 아침 식사로 안성맞춤입니다.",
        visualId: "draw-food-dumpling"
      },
      {
        name: "장위 와인 / 브랜디 (張裕)",
        badge: "명품 Souvenir",
        memo: "옌타이 최고의 특산품. 세계 유수의 주류 품평회에서 수상한 장위 와이너리의 화이트 와인이나 오크통 향이 아주 깊고 그윽한 장위 브랜디는 현지 마트나 박물관에서 훌륭한 가격대로 구매할 수 있는 필수 소장 기념품입니다.",
        visualId: "draw-food-wine"
      },
      {
        name: "자오둥 대만두·사과 & 옌타이 젠즈 공예 (烟台剪纸)",
        badge: "식문화 · 비구매 공예",
        memo: "꽃과 복숭아 모양으로 정교하게 쪄내는 전통 '자오둥 다보보(胶东大饽饽)', 쒀청리 고성 골목에서 감상하는 붉은 종이공예 '옌타이 젠즈(烟台剪纸)'는 사 오지 않아도 꼭 볼 문화입니다.",
        visualId: "draw-hotpot"
      },
      {
        name: "옌타이 사과·대앵두 체리 (烟台苹果 · 大樱桃)",
        badge: "현지 소비 전용 (반입 금지)",
        memo: "바닷바람을 맞고 자라 당도가 극강인 옌타이 사과와 초여름 대앵두 체리는 식물검역상 한국 반입이 금지되어 있으므로 현지 시장·다웨청 마트에서 신선할 때 드세요.",
        visualId: "draw-food-flowerpie"
      }
    ],
    experiences: [
      {
        title: "장위 지하 100년 대형 오크통 셀러 브랜디 시음",
        city: "옌타이 장위",
        rating: "4.9",
        visualId: "icon-beer"
      },
      {
        title: "펑라이각 도교 사원 산책 및 신비한 해무 구경",
        city: "옌타이 펑라이",
        rating: "4.8",
        visualId: "icon-compass"
      },
      {
        title: "양마도 해안도로 자전거/전동 스쿠터 라이딩",
        city: "옌타이 양마도",
        rating: "4.7",
        visualId: "icon-location"
      },
      {
        title: "신비롭고 거대한 절경 창다오 1박 섬 캠핑 여행",
        city: "옌타이 근교",
        rating: "4.9",
        visualId: "icon-tag"
      }
    ]
  }
};

/**
 * ==========================================================================
 * STATE MANAGEMENT & CONSTANTS
 * ==========================================================================
 */
let currentCity = "qingdao";
let currentDayIndex = 0;
let sandongMapCtrl = null;

/**
 * ==========================================================================
 * DOM INTERACTIVE RENDERERS
 * ==========================================================================
 */

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  updateUI();
});

// Setup Click Handlers
function setupEventListeners() {
  const btnQingdao = document.getElementById("btnQingdao");
  const btnYantai = document.getElementById("btnYantai");

  btnQingdao.addEventListener("click", () => switchCity("qingdao"));
  btnYantai.addEventListener("click", () => switchCity("yantai"));
}

// Switch between Cities
function switchCity(city) {
  if (currentCity === city) return;
  currentCity = city;
  currentDayIndex = 0; // Reset active day

  // Update Body Class for CSS Styling changes
  if (city === "yantai") {
    document.body.classList.add("city-yantai");
    document.getElementById("btnQingdao").classList.remove("active");
    document.getElementById("btnYantai").classList.add("active");
  } else {
    document.body.classList.remove("city-yantai");
    document.getElementById("btnYantai").classList.remove("active");
    document.getElementById("btnQingdao").classList.add("active");
  }

  // Smooth Fade out effect before loading new data
  const main = document.querySelector("main");
  main.style.opacity = 0;
  main.style.transform = "translateY(10px)";
  main.style.transition = "opacity 0.25s ease, transform 0.25s ease";

  setTimeout(() => {
    updateUI();
    main.style.opacity = 1;
    main.style.transform = "translateY(0)";
  }, 250);
}

// Global UI Redraw
function updateUI() {
  const cityData = travelData[currentCity];
  
  // 1. Update Hero Details
  document.getElementById("heroSubtitle").innerText = cityData.subtitle;
  document.getElementById("heroTitle").innerText = cityData.title;
  document.getElementById("heroDesc").innerText = cityData.desc;

  // 1.1 Render Meta Tags in Hero
  const tagsContainer = document.getElementById("cityMetaTags");
  tagsContainer.innerHTML = cityData.metaTags.map(tag => `
    <span class="meta-tag"><span class="icon">${tag.emoji}</span> ${tag.label}</span>
  `).join('');

  // 2. Update Stats Card
  document.getElementById("statsBadge").innerText = cityData.stats.badge;
  document.getElementById("statsSummary").innerText = cityData.stats.summary;
  document.getElementById("statDays").innerText = cityData.stats.duration;
  document.getElementById("statStyle").innerText = cityData.stats.style;

  // 3. Render Day Cards, Active Timeline, Foods, Experiences & Live Map via shared engine
  const pack = window.DESTINATION_PACKS
    ? window.DESTINATION_PACKS[currentCity === "yantai" ? "sandong_yantai" : "sandong_qingdao"]
    : null;

  if (window.TravelMapEngine && pack) {
    const mapMount = document.getElementById("realMapMount");
    if (!sandongMapCtrl && mapMount) {
      sandongMapCtrl = window.TravelMapEngine.mountInteractiveMap({
        mountEl: mapMount,
        uid: "sd",
        pack
      });
    } else if (sandongMapCtrl) {
      sandongMapCtrl.setDataset(pack);
    }
    window.TravelMapEngine.renderExtrasBundle(
      document.getElementById("cultureShoppingMount"),
      pack
    );
  }

  if (window.TravelRecipeCore) {
    window.TravelRecipeCore.initStandardPlanner(cityData, {
      onDaySelect: (day, idx) => {
        currentDayIndex = idx;
        if (sandongMapCtrl && pack) {
          const route = (pack.dayRoutes && pack.dayRoutes[idx]) || pack.defaultRoute;
          const summary = (pack.daySummaries && pack.daySummaries[idx]) || day.title;
          sandongMapCtrl.setRoute(route, summary);
        }
      }
    });
  }

  if (sandongMapCtrl && pack) {
    sandongMapCtrl.invalidate();
  }
}
