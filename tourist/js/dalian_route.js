/**
 * ==========================================================================
 * DALIAN SMART ROUTE & INTERACTIVE MAP DATASET (Donggang Base Stay)
 * ==========================================================================
 */

// Fatigue Evaluation Matrix Data
const dalianFatigueData = [
  {
    dayNum: "1일차",
    routeStr: "공항 → 동항 → 도심 → 싱하이 → 동항",
    evalBadge: "🟢 충분히 가능",
    badgeType: "green",
    note: "공항 도착 후 숙소(동항) 체크인. 저녁 도심 및 성해광장 야경까지의 무난하고 쾌적한 반일 동선입니다.",
    dayKey: 0
  },
  {
    dayNum: "2일차 (맑음 ☀️)",
    routeStr: "동항 → 연화산 → 남부해안 → 동항",
    evalBadge: "🟢 매우 좋음",
    badgeType: "green",
    note: "탁 트인 쾌청한 날씨 속 연화산 전망대 조망 후 빈해로 남부 해안 산책 데크길 정복. 청량감이 극대화됩니다.",
    dayKey: 1,
    weather: "sunny"
  },
  {
    dayNum: "2일차 (폭염 🔥)",
    routeStr: "동항 → 연화산 → 헤이스자오 → 동항",
    evalBadge: "🟢 매우 좋음",
    badgeType: "green",
    note: "오전 연화산 정상 서늘한 바람 조망 후, 폭염을 피해 시원한 헤이스자오 해양 실내 아쿠아리움/카페로 이동하여 체력 보호.",
    dayKey: 1,
    weather: "heatwave"
  },
  {
    dayNum: "2일차 (비 ☔)",
    routeStr: "동항 → 헤이스자오 / 시안루 → 동항",
    evalBadge: "🟢 편함",
    badgeType: "green",
    note: "야외 야산 산책을 생략하고 쾌적한 헤이스자오 실내 아쿠아리움 및 시안루 대형 몰(파빌리온 몰) 위주로 안전하게 관람.",
    dayKey: 1,
    weather: "rainy"
  },
  {
    dayNum: "3일차",
    routeStr: "동항 → 시안루 → 동항 → 공항",
    evalBadge: "🟡 왕복 있지만 문제 없음",
    badgeType: "yellow",
    note: "체크아웃 후 시안루 쇼핑몰 중심 미식 탐방. 동항 숙소 짐 수거 후 공항으로 이동하는 수월한 마무리 동선입니다.",
    dayKey: 2
  }
];

// Interactive Map Nodes Coordinates (SVG 800x450 Canvas)
const mapNodes = {
  airport: { id: "airport", name: "공항 (周水子)", x: 140, y: 100, type: "transit" },
  xianlu: { id: "xianlu", name: "시안루 (西安路)", x: 260, y: 190, type: "spot" },
  city: { id: "city", name: "도심 (中山广场)", x: 450, y: 170, type: "spot" },
  donggang: { id: "donggang", name: "동항 (東港·베이스)", x: 620, y: 150, type: "base" },
  lianhuashan: { id: "lianhuashan", name: "연화산 (莲花山)", x: 340, y: 280, type: "spot" },
  xinghai: { id: "xinghai", name: "싱하이 (星海广场)", x: 240, y: 310, type: "spot" },
  heishijiao: { id: "heishijiao", name: "헤이스자오 (黑石礁)", x: 150, y: 360, type: "spot" },
  southcoast: { id: "southcoast", name: "남부해안 (滨海路)", x: 470, y: 340, type: "spot" }
};

// Route Sequences per Day & Weather Mode
const routePaths = {
  // Day 1: 공항 → 동항 → 도심 → 싱하이 → 동항
  day1: {
    sequence: ["airport", "donggang", "city", "xinghai", "donggang"],
    pathD: "M 140 100 Q 380 90 620 150 L 450 170 L 240 310 Q 430 260 620 150",
    badge: "🟢 충분히 가능",
    badgeType: "green",
    desc: "1일차 동선: 대련 공항 도착 후 동항 숙소에 체크인. 저녁 도심 야경과 성해광장 해변 야경을 감상 후 동항으로 원점 복귀하는 알찬 코스."
  },

  // Day 2 (Sunny): 동항 → 연화산 → 남부해안 → 동항
  day2_sunny: {
    sequence: ["donggang", "lianhuashan", "southcoast", "donggang"],
    pathD: "M 620 150 L 340 280 L 470 340 Q 600 280 620 150",
    badge: "🟢 매우 좋음 (맑음 ☀️)",
    badgeType: "green",
    desc: "2일차 (맑음): 동항에서 시작하여 연화산 전망대에 올라 대련 전경을 굽어보고, 시원한 빈해로 남부해안 산책길을 걸은 뒤 동항으로 돌아옵니다."
  },

  // Day 2 (Heatwave): 동항 → 연화산 → 헤이스자오 → 동항
  day2_heatwave: {
    sequence: ["donggang", "lianhuashan", "heishijiao", "donggang"],
    pathD: "M 620 150 L 340 280 L 150 360 Q 380 220 620 150",
    badge: "🟢 매우 좋음 (폭염 🔥)",
    badgeType: "green",
    desc: "2일차 (폭염): 연화산 정상의 서늘한 바람을 맞은 뒤, 햇빛을 피할 수 있는 헤이스자오 실내 해양 아쿠아리움 및 호수 카페로 이동하여 더위를 식힙니다."
  },

  // Day 2 (Rainy): 동항 → 헤이스자오 / 시안루 → 동항
  day2_rainy: {
    sequence: ["donggang", "heishijiao", "xianlu", "donggang"],
    pathD: "M 620 150 L 150 360 L 260 190 Q 440 160 620 150",
    badge: "🟢 편함 (우천 ☔)",
    badgeType: "green",
    desc: "2일차 (비): 야외 하이킹을 유연하게 스킵하고 헤이스자오 실내 아쿠아리움과 시안루 대형 쾌적 쇼핑몰(파빌리온)에서 안전하게 관람합니다."
  },

  // Day 3: 동항 → 시안루 → 동항 → 공항
  day3: {
    sequence: ["donggang", "xianlu", "donggang", "airport"],
    pathD: "M 620 150 Q 440 160 260 190 Q 440 215 620 150 Q 380 110 140 100",
    badge: "🟡 왕복 있지만 문제 없음",
    badgeType: "yellow",
    desc: "3일차 동선: 동항 체크아웃 후 시안루로 이동해 쇼핑 및 남은 특산물 구매. 다시 동항으로 귀환해 캐리어를 찾아 수월하게 공항으로 이동합니다."
  }
};

// Full Timeline Points per Configuration
const timelineConfigs = {
  day1: [
    {
      time: "13:30 ~ 15:00",
      name: "공항 도착 → 동항 숙소 체크인",
      status: "famous",
      statusLabel: "체크인",
      desc: "대련 저우수이쯔 공항 도착 후 지하철 2호선(환승 없음)을 이용해 동항(東港) 베이스 캠프 숙소로 편안히 이동합니다.",
      visualId: "draw-gzairport",
      location: "대련 공항 → 동항 숙소",
      cost: "지하철 약 4위안"
    },
    {
      time: "15:30 ~ 17:30",
      name: "도심 (중산광장 & 100년 노면전차)",
      status: "famous",
      statusLabel: "근대 정취",
      desc: "동항에서 지하철 1정거장 거리의 중산광장으로 이동. 르네상스 양식의 고풍스러운 석조 건물들과 100년 역사의 복고 노면전차를 탑승합니다.",
      visualId: "draw-zhanqiao",
      location: "중산구 중산광장",
      cost: "전차 요금 약 2위안"
    },
    {
      time: "18:00 ~ 20:30",
      name: "성해광장 (星海广场) 야경 정복",
      status: "famous",
      statusLabel: "필수 명소",
      desc: "아시아 최대 해변 광장에 도착하여 성해만대교(Starry Sea Span)의 웅장한 환상적인 레이저 불빛을 조망하고 낭만적인 밤바다를 걷습니다.",
      visualId: "draw-zhanqiao",
      location: "사하구 성해광장",
      cost: "무료"
    },
    {
      time: "21:00 ~",
      name: "동항 복귀 & 주강 베니스 운하 야경 휴식",
      status: "hidden",
      statusLabel: "베이스 귀가",
      desc: "지하철 2호선으로 베이스 숙소가 있는 동항으로 복귀. 조명이 빛나는 동방수성 운하 주변을 거닐며 첫날을 여유롭게 마무리합니다.",
      visualId: "draw-pearlriver",
      location: "동항 베니스 운하",
      cost: "무료"
    }
  ],

  day2_sunny: [
    {
      time: "09:30 ~ 12:00",
      name: "연화산 관경대 (莲花山观景台) 360도 전경",
      status: "famous",
      statusLabel: "최고의 조망",
      desc: "맑고 파란 하늘 아래 연화산 정상에 올라 대련의 서쪽 성해광장부터 남쪽 푸른 황해 해안선까지 막힘없이 한눈에 담습니다.",
      visualId: "draw-laoshan",
      location: "서강구 연화산 관경대",
      cost: "케이블카 80~100위안"
    },
    {
      time: "12:30 ~ 16:30",
      name: "빈해로 남부 해안 산책 데크길",
      status: "famous",
      statusLabel: "해안 비경",
      desc: "청량한 바닷바람을 맞으며 빈해로 남부 해안 데크길을 걷습니다. 깎아지른 절벽과 부서지는 파도가 만들어내는 극상의 힐링 코스.",
      visualId: "draw-laoshan",
      location: "빈해로 남부 구간",
      cost: "무료"
    },
    {
      time: "17:30 ~ 20:00",
      name: "어인부두 (渔인码头) 저녁 미식 & 동항 복귀",
      status: "hidden",
      statusLabel: "항구 감성",
      desc: "유럽풍 목조 건물들이 이국적인 어인부두로 이동해 신선한 해산물 저녁 식사를 즐긴 뒤 숙소(동항)로 기분 좋게 귀가합니다.",
      visualId: "draw-yangmadao",
      location: "어인부두 → 동항 숙소",
      cost: "메뉴별 실비"
    }
  ],

  day2_heatwave: [
    {
      time: "09:30 ~ 11:30",
      name: "오전 연화산 산책 (바람 언덕 조망)",
      status: "famous",
      statusLabel: "서늘한 고지대",
      desc: "더위가 본격화되기 전 서늘한 산바람이 부는 연화산 정상에서 시원하게 아침 조망을 마치고 하산합니다.",
      visualId: "draw-laoshan",
      location: "연화산 관경대",
      cost: "케이블카 실비"
    },
    {
      time: "12:00 ~ 16:30",
      name: "헤이스자오 (黑石礁) 실내 해양 수족관 & 실내 피서",
      status: "famous",
      statusLabel: "실내 피서",
      desc: "야외 폭염을 피해 헤이스자오 실내 대형 아쿠아리움(성야 해양세계)으로 이동. 에어컨이 시원하게 가동되는 실내에서 해양 생물 쇼를 즐깁니다.",
      visualId: "draw-pearlriver",
      location: "헤이스자오 실내 아쿠아리움",
      cost: "수족관 입장료 120위안"
    },
    {
      time: "17:30 ~",
      name: "헤이스자오 바위 해변 노을 & 동항 귀환",
      status: "hidden",
      statusLabel: "노을 휴식",
      desc: "해 질 녘 기온이 내려가면 헤이스자오 검은 고생대 바위 해변으로 나와 선선한 노을을 감상 후 동항으로 편안하게 복귀합니다.",
      visualId: "draw-zhanqiao",
      location: "헤이스자오 → 동항",
      cost: "무료"
    }
  ],

  day2_rainy: [
    {
      time: "10:30 ~ 14:00",
      name: "헤이스자오 실내 아쿠아리움 (성야 해양세계)",
      status: "famous",
      statusLabel: "우천 안심",
      desc: "비 걱정 없는 완전 실내형 해양 테마파크. 대형 해저 터널과 돌고래 공연을 관람하며 비 오는 날의 낭만을 즐깁니다.",
      visualId: "draw-pearlriver",
      location: "성야 해양세계 실내",
      cost: "입장료 약 120위안"
    },
    {
      time: "14:30 ~ 18:00",
      name: "시안루 (西安路) 대형 복합 몰 실내 투어",
      status: "famous",
      statusLabel: "실내 쇼핑/미식",
      desc: "대련 최대 실내 아케이드 몰인 파빌리온(Pavilion) 및 인근 백화점으로 이동. 실내 식당가에서 삼치 만두와 멘지 미식을 쾌적하게 맛봅니다.",
      visualId: "draw-food-dumpling",
      location: "시안루 파빌리온 몰",
      cost: "자유 소비"
    },
    {
      time: "18:30 ~",
      name: "동항 숙소 복귀 & 글래스모피즘 운하 야경 조망",
      status: "hidden",
      statusLabel: "안전 귀가",
      desc: "지하철로 빗길 걱정 없이 동항 숙소로 복귀하여 운치 있게 비 내리는 운하 야경을 창가에서 감상합니다.",
      visualId: "draw-pearlriver",
      location: "동항 베이스",
      cost: "무료"
    }
  ],

  day3: [
    {
      time: "10:00 ~ 11:30",
      name: "동항 체크아웃 & 캐리어 보관",
      status: "famous",
      statusLabel: "체크아웃",
      desc: "동항 숙소 체크아웃 후 짐을 프런트에 맡기거나 지하철역 락커에 보관하고 가벼운 몸으로 마지막 날 일정을 출발합니다.",
      visualId: "draw-gzairport",
      location: "동항 숙소",
      cost: "무료"
    },
    {
      time: "12:00 ~ 14:30",
      name: "시안루 (西安路) 특산품 쇼핑 & 미식",
      status: "famous",
      statusLabel: "마지막 쇼핑",
      desc: "시안루 번화가 몰에서 부모님과 지인을 위한 대련 말린 어묵, 김, 해산물 스낵 박스 및 차 세트를 가성비 있게 구매합니다.",
      visualId: "draw-food-menzi",
      location: "시안루 쇼핑몰",
      cost: "쇼핑 예산 실비"
    },
    {
      time: "15:00 ~ 17:00",
      name: "동항 짐 수거 → 공항 이동 & 귀국",
      status: "famous",
      statusLabel: "공항 이동",
      desc: "동항으로 돌아와 맡겨둔 짐을 챙긴 뒤, 지하철 2호선으로 직행하여 저우수이쯔 공항에 여유 있게 도착, 수속을 밟고 귀국합니다.",
      visualId: "draw-gzairport",
      location: "동항 → 대련 공항",
      cost: "지하철 약 4위안"
    }
  ]
};

// Global App State
let activeDayIndex = 0; // 0 = Day 1, 1 = Day 2, 2 = Day 3
let activeWeatherMode = "sunny"; // 'sunny' | 'heatwave' | 'rainy'
let dalianRealMapCtrl = null;

document.addEventListener("DOMContentLoaded", () => {
  initSmartRouteApp();
});

function initSmartRouteApp() {
  const dlPack = window.DESTINATION_PACKS ? window.DESTINATION_PACKS.dalian_route : null;
  if (window.TravelMapEngine && dlPack) {
    dalianRealMapCtrl = window.TravelMapEngine.mountInteractiveMap({
      mountEl: document.getElementById("dalianRouteRealMapMount"),
      schematicEl: document.getElementById("dalianSchematicContainer"),
      omitHeader: true,
      uid: "dlr",
      pack: dlPack
    });
    window.TravelMapEngine.renderExtrasBundle(
      document.getElementById("cultureShoppingMount"),
      dlPack
    );
  }

  // 1. Render Fatigue Table
  renderFatigueTable();

  // 2. Render SVG Map Canvas
  renderSVGMap();

  // 3. Event Listeners for Day Navigation Cards
  setupDayNavigation();

  // 4. Event Listeners for Weather Switcher Tabs
  setupWeatherTabs();

  // 5. Initial Full UI Refresh
  updateSmartRouteUI();
}

// HTML Escaping Helper
function esc(val) {
  if (window.TravelRecipeCore && typeof window.TravelRecipeCore.escapeHtml === "function") {
    return window.TravelRecipeCore.escapeHtml(val);
  }
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Render Fatigue Matrix Table
function renderFatigueTable() {
  const tbody = document.getElementById("fatigueTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";
  dalianFatigueData.forEach((row, idx) => {
    const tr = document.createElement("tr");
    tr.id = `fatigue-row-${idx}`;
    tr.tabIndex = 0;
    tr.setAttribute("role", "button");
    tr.setAttribute("aria-label", `${row.dayNum} 동선 선택: ${row.routeStr}`);
    if (idx === 0) tr.classList.add("active-row");

    const badgeType = row.badgeType === "yellow" ? "yellow" : "green";
    tr.innerHTML = `
      <td class="fatigue-td-day">${esc(row.dayNum)}</td>
      <td class="fatigue-td-route">${esc(row.routeStr)}</td>
      <td><span class="eval-badge ${badgeType}">${esc(row.evalBadge)}</span></td>
      <td class="fatigue-td-note">${esc(row.note)}</td>
    `;

    const activateRow = () => {
      activeDayIndex = row.dayKey;
      if (row.weather) activeWeatherMode = row.weather;
      updateSmartRouteUI();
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
}

// Setup Event Listeners for Day Selecting Cards
function setupDayNavigation() {
  const dayBtns = document.querySelectorAll(".day-card");
  dayBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activeDayIndex = idx;
      updateSmartRouteUI();
    });
  });
}

// Setup Event Listeners for Weather Switcher Buttons
function setupWeatherTabs() {
  const weatherBtns = document.querySelectorAll(".weather-btn");
  weatherBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-weather");
      if (mode) {
        activeWeatherMode = mode;
        activeDayIndex = 1; // Force to Day 2 when weather tab clicked
        updateSmartRouteUI();
      }
    });
  });
}

// Main UI Synchronizer
function updateSmartRouteUI() {
  // A. Determine active route key
  let routeKey = "day1";
  if (activeDayIndex === 1) {
    routeKey = `day2_${activeWeatherMode}`;
  } else if (activeDayIndex === 2) {
    routeKey = "day3";
  }

  const currentRouteObj = routePaths[routeKey];
  const currentTimelinePoints = timelineConfigs[routeKey];

  // B. Update Day Cards UI Active State
  document.querySelectorAll(".day-card").forEach((card, idx) => {
    const isActive = idx === activeDayIndex;
    card.classList.toggle("active", isActive);
    card.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  // Dynamic Day 2 Card text update matching weather
  const day2Card = document.querySelectorAll(".day-card")[1];
  if (day2Card) {
    const titleEl = day2Card.querySelector(".day-card-title");
    const descEl = day2Card.querySelector(".day-card-desc");
    const numEl = day2Card.querySelector(".day-card-number");
    if (activeWeatherMode === "sunny") {
      if (numEl) numEl.textContent = "Day 2 · 맑음 ☀️";
      if (titleEl) titleEl.textContent = "동항 → 연화산 → 남부해안";
      if (descEl) descEl.textContent = "🟢 피로도: 매우 좋음 (맑음)";
    } else if (activeWeatherMode === "heatwave") {
      if (numEl) numEl.textContent = "Day 2 · 폭염 🔥";
      if (titleEl) titleEl.textContent = "동항 → 연화산 → 헤이스자오";
      if (descEl) descEl.textContent = "🟢 피로도: 매우 좋음 (폭염)";
    } else if (activeWeatherMode === "rainy") {
      if (numEl) numEl.textContent = "Day 2 · 우천 ☔";
      if (titleEl) titleEl.textContent = "동항 → 헤이스자오/시안루";
      if (descEl) descEl.textContent = "🟢 피로도: 편함 (비)";
    }
  }

  // C. Update Weather Switcher Visibility & Active Buttons
  const weatherContainer = document.getElementById("weatherSwitcherContainer");
  if (weatherContainer) {
    if (activeDayIndex === 1) {
      weatherContainer.hidden = false;
      document.querySelectorAll(".weather-btn").forEach(btn => {
        const isCurrent = btn.getAttribute("data-weather") === activeWeatherMode;
        btn.classList.toggle("active", isCurrent);
        btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });
    } else {
      weatherContainer.hidden = true;
    }
  }

  // D. Update Fatigue Matrix Active Row
  document.querySelectorAll(".fatigue-table tr").forEach(tr => tr.classList.remove("active-row"));
  if (activeDayIndex === 0) {
    document.getElementById("fatigue-row-0")?.classList.add("active-row");
  } else if (activeDayIndex === 1) {
    if (activeWeatherMode === "sunny") document.getElementById("fatigue-row-1")?.classList.add("active-row");
    if (activeWeatherMode === "heatwave") document.getElementById("fatigue-row-2")?.classList.add("active-row");
    if (activeWeatherMode === "rainy") document.getElementById("fatigue-row-3")?.classList.add("active-row");
  } else if (activeDayIndex === 2) {
    document.getElementById("fatigue-row-4")?.classList.add("active-row");
  }

  // E. Redraw SVG Map Lines & Active Nodes
  drawSVGRoute(currentRouteObj);

  // F. Update Timeline Text & Render Points
  renderTimelineView(activeDayIndex, currentRouteObj, currentTimelinePoints);
}

// Node detail metadata for interactive tooltips and actions
const nodeDetails = {
  airport: { desc: "대련 저우수이쯔 국제공항 (Day 1 입국 / Day 3 귀국 출국)", day: 0 },
  donggang: { desc: "동항 베니스 운하 (3일 전일정 베이스 캠프 숙소)", day: null },
  city: { desc: "중산광장 도심 (Day 1 100년 노면전차 & 근대 건축)", day: 0 },
  xinghai: { desc: "성해광장 & 성해만대교 (Day 1 저녁 해변 랜드마크 야경)", day: 0 },
  lianhuashan: { desc: "연화산 관경대 (Day 2 360도 대련 전경 파노라마)", day: 1 },
  southcoast: { desc: "빈해로 남부해안 데크길 (Day 2 맑음 ☀️ 해안 절경 산책)", day: 1, weather: "sunny" },
  heishijiao: { desc: "헤이스자오 성야 해양세계 (Day 2 폭염 🔥 / 비 ☔ 실내 피서)", day: 1, weather: "heatwave" },
  xianlu: { desc: "시안루 파빌리온 몰 (Day 3 특산품 쇼핑 & 미식)", day: 2 }
};

// Render Interactive SVG Map Base Canvas
function renderSVGMap() {
  const mapSvg = document.getElementById("dalianMapSvg");
  if (!mapSvg) return;

  // ViewBox: 0 0 800 450
  mapSvg.innerHTML = `
    <defs>
      <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--color-accent)" />
        <stop offset="100%" stop-color="hsl(190, 90%, 45%)" />
      </linearGradient>
    </defs>

    <!-- Background Coastline Overlay (Decorative) -->
    <path d="M 50 120 C 180 80, 420 100, 680 110 C 760 180, 720 320, 520 380 C 350 420, 100 390, 50 250 Z" 
          fill="hsla(215, 40%, 15%, 0.3)" stroke="hsla(210, 15%, 85%, 0.08)" stroke-width="1.5" />
    
    <!-- Background Static Connecting Grid -->
    <path class="map-route-bg" d="M 140 100 L 260 190 L 450 170 L 620 150 L 470 340 L 340 280 L 240 310 L 150 360" />

    <!-- Active Animated Route Line Group -->
    <g id="activeRouteLineGroup"></g>

    <!-- Nodes Group -->
    <g id="mapNodesGroup">
      ${Object.values(mapNodes).map(node => `
        <g class="map-node-group" id="node-group-${esc(node.id)}" transform="translate(${Number(node.x)}, ${Number(node.y)})" tabindex="0" role="button" aria-label="${esc(node.name)} 거점">
          ${node.type === "base" ? `<circle class="map-node-pulse" r="16" />` : ""}
          <circle class="map-node-circle ${node.type === "base" ? 'start-node' : ''}" r="${node.type === "base" ? '9' : '6'}" />
          <text class="map-node-text" y="${node.y > 250 ? 22 : -12}">${esc(node.name)}</text>
        </g>
      `).join("")}
    </g>
  `;

  // Attach Interactive Node Hover, Focus, Click & Keydown Listeners
  const tooltip = document.getElementById("mapNodeTooltip");

  Object.values(mapNodes).forEach(node => {
    const nodeEl = document.getElementById(`node-group-${node.id}`);
    if (!nodeEl) return;

    const detail = nodeDetails[node.id] || { desc: node.name };

    const showTooltip = () => {
      if (tooltip) {
        tooltip.innerHTML = `<strong>📍 ${esc(node.name)}</strong> · ${esc(detail.desc)}`;
        tooltip.classList.add("visible");
      }
    };

    const hideTooltip = () => {
      if (tooltip) {
        tooltip.classList.remove("visible");
      }
    };

    nodeEl.addEventListener("mouseenter", showTooltip);
    nodeEl.addEventListener("mouseleave", hideTooltip);
    nodeEl.addEventListener("focus", showTooltip);
    nodeEl.addEventListener("blur", hideTooltip);

    const activateNode = () => {
      if (node.id === "airport") {
        // Toggle between Day 1 arrival and Day 3 departure
        activeDayIndex = activeDayIndex === 0 ? 2 : 0;
      } else if (node.id === "donggang") {
        // Base stay
        if (tooltip) {
          tooltip.innerHTML = `<strong>📍 동항 베이스 캠프</strong> · 모든 일정의 편안한 시작과 귀환 거점`;
          tooltip.classList.add("visible");
        }
        return;
      } else if (detail.day !== null && detail.day !== undefined) {
        activeDayIndex = detail.day;
        if (detail.weather) {
          activeWeatherMode = detail.weather;
        }
      }

      updateSmartRouteUI();

      if (tooltip) {
        tooltip.innerHTML = `<strong>📍 ${esc(node.name)}</strong> · 관련 일정으로 전환되었습니다!`;
        tooltip.classList.add("visible");
        setTimeout(() => tooltip?.classList.remove("visible"), 2500);
      }

      // Smooth scroll to timeline section
      const timelineSection = document.querySelector(".timeline-section");
      if (timelineSection) {
        timelineSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    };

    nodeEl.addEventListener("click", activateNode);
    nodeEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateNode();
      }
    });
  });
}

// Draw Active Animated Route Lines on SVG + Real Map Canvas
function drawSVGRoute(routeObj) {
  if (dalianRealMapCtrl && routeObj) {
    dalianRealMapCtrl.setRoute(routeObj.sequence, routeObj.desc);
  }
  const lineGroup = document.getElementById("activeRouteLineGroup");
  if (!lineGroup) return;

  // Draw active SVG path with smooth dashed stroke animation
  lineGroup.innerHTML = `
    <path class="map-route-active" d="${esc(routeObj.pathD)}" />
  `;

  // Highlight Active Nodes via CSS classes
  Object.keys(mapNodes).forEach(nodeId => {
    const nodeEl = document.getElementById(`node-group-${nodeId}`);
    if (!nodeEl) return;

    const isActiveNode = routeObj.sequence.includes(nodeId);
    nodeEl.classList.toggle("route-node-active", isActiveNode);
    nodeEl.classList.toggle("route-node-dimmed", !isActiveNode);
  });
}

// Render Timeline Points View
function renderTimelineView(dayIdx, routeObj, points) {
  const dayNames = ["Day 1. 동항 베이스 입성 & 랜드마크 야경", "Day 2. 맞춤형 해안 하이킹 & 실내 피서", "Day 3. 시안루 미식 쇼핑 & 수월한 귀국"];
  const daySubtitles = [
    "동항 ↔ 싱하이/도심 (🟢 충분히 가능)",
    `동항 ↔ 연화산/해안/실내 (${routeObj.badge})`,
    "동항 ↔ 시안루 ↔ 공항 (🟡 왕복 있지만 문제 없음)"
  ];

  const titleEl = document.getElementById("timelineTitle");
  const subtitleEl = document.getElementById("timelineSubtitle");
  const badgeEl = document.getElementById("dayBadge");
  if (titleEl) titleEl.textContent = dayNames[dayIdx];
  if (subtitleEl) subtitleEl.textContent = daySubtitles[dayIdx];
  if (badgeEl) badgeEl.textContent = routeObj.badge;

  const container = document.getElementById("timelineContainer");
  if (!container) return;

  container.innerHTML = "";

  points.forEach((point, index) => {
    const pointEl = document.createElement("article");
    pointEl.className = "timeline-point";

    const badgeClass = point.status === "famous" ? "badge-famous" : "badge-hidden";
    const visualId = String(point.visualId || "draw-zhanqiao").replace(/[^a-zA-Z0-9_-]/g, "");

    pointEl.innerHTML = `
      <div class="timeline-bullet">${index + 1}</div>
      <time class="timeline-time">${esc(point.time)}</time>
      <div class="timeline-info">
        <div class="timeline-title-row">
          <h3 class="timeline-point-name">${esc(point.name)}</h3>
          <span class="point-badge ${badgeClass}">${esc(point.statusLabel)}</span>
        </div>
        <p class="timeline-desc">${esc(point.desc)}</p>
        <div class="timeline-meta-notes">
          <span>
            <svg viewBox="0 0 24 24"><use href="#icon-location"></use></svg>
            ${esc(point.location)}
          </span>
          <span>
            <svg viewBox="0 0 24 24"><use href="#icon-tag"></use></svg>
            ${esc(point.cost)}
          </span>
        </div>
      </div>
      <div class="timeline-visual" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <use href="#${visualId}"></use>
        </svg>
      </div>
    `;

    container.appendChild(pointEl);
  });

  // Append Route Description Note Card at bottom
  const noteCard = document.createElement("div");
  noteCard.className = "rainy-plan-banner";
  noteCard.innerHTML = `
    <div class="rainy-badge">💡 스마트 동선 피로도 포인트</div>
    <p class="rainy-text">${esc(routeObj.desc)}</p>
  `;
  container.appendChild(noteCard);
}
