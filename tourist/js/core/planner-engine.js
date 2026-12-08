/**
 * ==========================================================================
 * EXTENSIBLE TRAVEL PLANNER ENGINE & DEBUG INSPECTOR (js/core/planner-engine.js)
 * Provides:
 * 1. XSS-Safe HTML Escaping (escapeHtml)
 * 2. Unified Destination Schema Validator
 * 3. Shared Renderers (Day Cards, Timeline, Foods, Experiences) eliminating duplication
 * 4. Opt-in In-Browser Debug Inspector (activated ONLY when ?debug=1 is present)
 * ==========================================================================
 */
(function () {
  const REGISTERED_DESTINATIONS = {};

  /**
   * 1. XSS-Safe String Escaper
   */
  function escapeHtml(val) {
    if (val === null || val === undefined) return "";
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Sample Expansion Presets (Ready-to-use templates for future destinations)
  const EXPANSION_PRESETS = {
    shanghai: {
      id: "shanghai",
      title: "상하이 모던·야경 3박 4일 레시피",
      subtitle: "Shanghai Bund & Modern Skyline",
      desc: "황푸강을 사이에 두고 마주한 중세 유럽풍 와이탄 건축군과 루자쭈이 초고층 마천루의 화려한 교향곡. 프랑스 조계지 플라타너스 산책과 디즈니랜드까지 아우르는 확장 데모 코스입니다.",
      theme: {
        accent: "hsl(330, 85%, 60%)",
        accentHover: "hsl(330, 90%, 68%)",
        accentTrans: "hsla(330, 85%, 60%, 0.16)",
        borderActive: "hsla(330, 85%, 60%, 0.45)",
        badgeText: "3박 4일 상하이 확장 데모"
      },
      stats: {
        badge: "글로벌 메트로폴리스",
        summary: "와이탄 야경과 동방명주, 우캉루 조계지 카페 투어, 주가각 수향마을까지 상하이의 과거와 미래를 관통합니다.",
        duration: "3박 4일",
        style: "야경 스카이라인 & 모던 시티워크"
      },
      days: [
        {
          id: "sh-d1",
          dayNum: "Day 1",
          date: "금요일",
          location: "난징동루 & 와이탄",
          theme: "황푸강 황금빛 야경과 백년 보행가",
          intensity: "보통",
          badge: "상하이 핵심 랜드마크",
          rainyPlan: "☔ 우천 시 대안: 난징동루 실내 대형 백화점(신세계 대마루) 및 루자쭈이 IFC몰 실내 아케이드 코스로 전환합니다.",
          timeline: [
            {
              time: "13:30 ~ 15:00",
              name: "푸동/홍차오 공항 도착 & 인민광장 체크인",
              status: "famous",
              statusLabel: "체크인",
              desc: "공항에서 마그레브(자기부상열차) 또는 지하철 2호선을 타고 상하이 중심부인 인민광장/난징동루 숙소에 체크인합니다.",
              visualId: "draw-gzairport",
              location: "푸동/홍차오 → 난징동루",
              cost: "마그레브 50위안 / 지하철 7위안"
            },
            {
              time: "16:00 ~ 18:00",
              name: "난징동루 보행가 (南京东路) 시티워크",
              status: "famous",
              statusLabel: "번화가 산책",
              desc: "네온사인과 역사적인 백화점이 늘어선 상하이 대표 보행자 거리. 미니 트램을 타거나 M&M 월드, 레고 플래그십 스토어를 구경합니다.",
              visualId: "draw-badaguan",
              location: "황푸구 난징동루",
              cost: "무료"
            },
            {
              time: "19:00 ~ 21:30",
              name: "와이탄 (外滩) & 동방명주 스카이라인 야경",
              status: "famous",
              statusLabel: "필수 야경",
              desc: "19시 정각 점등되는 와이탄 52개 고전 건축물과 강 건너 루자쭈이 동방명주·상하이타워의 압도적인 마천루 야경을 감상합니다.",
              visualId: "draw-skyline",
              location: "황푸구 중산동일로",
              cost: "무료 (황푸강 페리 탑승 시 2위안)"
            }
          ]
        },
        {
          id: "sh-d2",
          dayNum: "Day 2",
          date: "토요일",
          location: "우캉루 & 예원",
          theme: "프랑스 조계지 감성과 명대 강남 정원",
          intensity: "보통",
          badge: "조계지 카페 & 전통 야경",
          rainyPlan: "☔ 우천 시 대안: 신천지 스타일 몰 및 상하이 박물관 실내 전시 관람으로 대체합니다.",
          timeline: [
            {
              time: "10:00 ~ 13:00",
              name: "우캉맨션 (武康大楼) & 안푸루 카페 투어",
              status: "famous",
              statusLabel: "감성 포토존",
              desc: "다리미 모양의 100년 건축물 우캉맨션에서 인생샷을 남기고, 플라타너스 가로수길을 따라 이어지는 로스터리 카페와 편집숍을 탐방합니다.",
              visualId: "draw-badaguan",
              location: "쉬후이구 우캉루",
              cost: "커피 약 35~45위안"
            },
            {
              time: "14:30 ~ 17:00",
              name: "신천지 (新天地) & 대한민국 임시정부 청사",
              status: "famous",
              statusLabel: "역사 & 트렌드",
              desc: "상하이 전통 가옥 양식인 스쿠먼(石库门)을 현대적으로 개조한 신천지 거리와 역사 깊은 대한민국 임시정부 유적지를 방문합니다.",
              visualId: "draw-chinesepagoda",
              location: "황푸구 마당로 306롱",
              cost: "임시정부 입장료 20위안"
            },
            {
              time: "18:00 ~ 20:30",
              name: "예원 (豫园) 상성 홍등 야경 & 남상만두",
              status: "famous",
              statusLabel: "전통 야경",
              desc: "명나라 시대 정원인 예원 일대 전통 상성 거리에 붉은 등불이 켜지는 환상적인 밤 풍경을 거닐며 육즙 가득한 샤오롱바오를 맛봅니다.",
              visualId: "draw-chinesepagoda",
              location: "황푸구 예원 옛거리",
              cost: "상성 구역 무료 (정원 내부 40위안)"
            }
          ]
        }
      ],
      foods: [
        {
          name: "샤오롱바오 & 성지엔바오 (小笼包/生煎包)",
          badge: "상하이 대표 미식",
          memo: "얇은 만두피 속에 뜨거운 육즙이 가득 찬 샤오롱바오와 바닥을 바삭하게 구워낸 성지엔바오는 상하이 식도락의 핵심입니다.",
          visualId: "draw-food-dumpling"
        },
        {
          name: "상하이 카오위 & 마라 훠궈",
          badge: "야경 만찬",
          memo: "와이탄이나 인민광장 인근 대형 레스토랑에서 즐기는 바삭하고 매콤한 마라 생선구이(카오위)와 특제 훠궈.",
          visualId: "draw-hotpot"
        }
      ]
    },
    chengdu: {
      id: "chengdu",
      title: "청두 판다·미식 3박 4일 레시피",
      subtitle: "Chengdu Panda & Sichuan Gastronomy",
      desc: "여유로운 차 문화와 귀여운 자이언트 판다의 고향, 그리고 유네스코 미식 도시 사천요리의 정수를 만끽하는 확장 데모 코스입니다.",
      theme: {
        accent: "hsl(152, 75%, 45%)",
        accentHover: "hsl(152, 80%, 55%)",
        accentTrans: "hsla(152, 75%, 45%, 0.16)",
        borderActive: "hsla(152, 75%, 45%, 0.45)",
        badgeText: "3박 4일 청두 확장 데모"
      },
      stats: {
        badge: "유네스코 미식 & 힐링",
        summary: "오전 판다 기지 오픈런부터 관착항자 전통 찻집, 금리 고거리 홍등 야경과 정통 사천 마라 훠궈까지 여유롭게 즐깁니다.",
        duration: "3박 4일",
        style: "판다 생태 & 사천 식도락"
      },
      days: [
        {
          id: "cd-d1",
          dayNum: "Day 1",
          date: "금요일",
          location: "춘시루 & 관착항자",
          theme: "청두 트렌드 중심과 천년 골목 다도 체험",
          intensity: "낮음",
          badge: "도심 산책 / 다도 힐링",
          rainyPlan: "☔ 우천 시 대안: IFS 국제금융센터 실내 몰 및 태고리 지하 아케이드 투어 후 실내 변검 공연 관람으로 대체합니다.",
          timeline: [
            {
              time: "14:00 ~ 16:00",
              name: "춘시루 (春熙路) & IFS 클라이밍 판다 포토존",
              status: "famous",
              statusLabel: "랜드마크",
              desc: "IFS 빌딩 외벽을 기어오르는 대형 판다 조형물과 7층 옥상 정원에서 인증샷을 남기고 태고리(太古里) 명품 한옥 거리를 산책합니다.",
              visualId: "draw-skyline",
              location: "진장구 춘시루",
              cost: "무료"
            },
            {
              time: "16:30 ~ 19:00",
              name: "관착항자 (宽窄巷子) 전통 골목 & 귀이청 다관",
              status: "famous",
              statusLabel: "전통 거리",
              desc: "넓은 골목(관항자), 좁은 골목(착항자)이 보존된 청나라 시기 거리에서 대나무 의자에 앉아 개완차(뚜껑 찻잔)를 마시며 여유를 즐깁니다.",
              visualId: "draw-chinesepagoda",
              location: "청양구 관착항자",
              cost: "전통 차 약 30~50위안"
            }
          ]
        },
        {
          id: "cd-d2",
          dayNum: "Day 2",
          date: "토요일",
          location: "판다기지 & 금리",
          theme: "자이언트 판다 모닝 투어와 삼국지 성지",
          intensity: "보통",
          badge: "오전 판다 활발 시간대 공략",
          rainyPlan: "☔ 우천 시 대안: 실내 판다 박물관 및 두보초당 박물관 관람 후 저녁 사천 천극 변검 실내 극장으로 이동합니다.",
          timeline: [
            {
              time: "08:00 ~ 11:30",
              name: "청두 자이언트 판다 번식연구기지",
              status: "famous",
              statusLabel: "필수 명소",
              desc: "판다들이 가장 활발하게 대나무를 먹고 나무를 타는 아침 시간대에 방문하여 자이언트 판다와 레서판다를 가까이서 만납니다.",
              visualId: "draw-laoshan",
              location: "성화구 판다기지",
              cost: "입장료 55위안 / 전동차 30위안"
            },
            {
              time: "17:30 ~ 20:30",
              name: "무후사 (武侯祠) & 금리 고거리 (锦里) 야경",
              status: "famous",
              statusLabel: "삼국지 성지",
              desc: "제갈량과 유비를 모신 무후사의 붉은 담장길(홍장죽영)을 걷고, 밤이 되면 수천 개의 홍등이 켜지는 금리 고거리에서 길거리 간식을 맛봅니다.",
              visualId: "draw-chinesepagoda",
              location: "무후구 무후사대가",
              cost: "무후사 50위안 / 금리 무료"
            }
          ]
        }
      ],
      foods: [
        {
          name: "사천 구궁격 마라 훠궈 (九宫格火锅)",
          badge: "청두 영혼의 맛",
          memo: "아홉 칸으로 나뉜 진한 우유(소기름) 마라 육수에 천엽, 오리창자, 소고기를 살짝 데쳐 참기름 마늘 소스에 찍어 먹는 정통 사천 훠궈.",
          visualId: "draw-hotpot"
        },
        {
          name: "종수교 (钟水饺) & 단단면 (担担面)",
          badge: "사천 명물 소흘",
          memo: "달콤 매콤한 특제 고추기름과 마늘 소스를 듬뿍 얹어 먹는 사천식 물만두(종수교)와 고소한 땅콩 소스의 단단면.",
          visualId: "draw-food-dumpling"
        }
      ]
    }
  };

  /**
   * 2. Validate a Destination Dataset Schema
   */
  function validateDataset(data, sourceName = "CustomDataset") {
    const errors = [];
    const warnings = [];

    if (!data || typeof data !== "object") {
      return { valid: false, errors: [`[${sourceName}] Dataset is null or not an object.`], warnings };
    }

    if (!data.title) warnings.push(`[${sourceName}] Missing 'title' property.`);
    if (!Array.isArray(data.days) || data.days.length === 0) {
      errors.push(`[${sourceName}] 'days' array is missing or empty.`);
    } else {
      data.days.forEach((day, dIdx) => {
        if (!day.dayNum) warnings.push(`[${sourceName}] Day ${dIdx + 1} missing 'dayNum'.`);
        if (!Array.isArray(day.timeline) || day.timeline.length === 0) {
          errors.push(`[${sourceName}] ${day.dayNum || dIdx} has no timeline items.`);
        } else {
          day.timeline.forEach((pt, pIdx) => {
            if (!pt.name || !pt.time) {
              errors.push(`[${sourceName}] ${day.dayNum} point #${pIdx + 1} missing 'name' or 'time'.`);
            }
            if (pt.visualId && window.TravelSpriteRegistry && !window.TravelSpriteRegistry.hasSymbol(pt.visualId)) {
              errors.push(`[${sourceName}] ${day.dayNum} point '${pt.name}' uses unregistered SVG symbol '#${pt.visualId}'.`);
            }
          });
        }
      });
    }

    if (Array.isArray(data.foods)) {
      data.foods.forEach((food, fIdx) => {
        if (food.visualId && window.TravelSpriteRegistry && !window.TravelSpriteRegistry.hasSymbol(food.visualId)) {
          errors.push(`[${sourceName}] Food #${fIdx + 1} ('${food.name}') uses unregistered SVG symbol '#${food.visualId}'.`);
        }
      });
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * 3. Dynamically Apply City Theme Tokens (HSL / CSS Variables)
   */
  function applyTheme(themeConfig) {
    if (!themeConfig) return;
    const root = document.body;
    if (themeConfig.accent) root.style.setProperty("--color-accent", themeConfig.accent);
    if (themeConfig.accentHover) root.style.setProperty("--color-accent-hover", themeConfig.accentHover);
    if (themeConfig.accentTrans) root.style.setProperty("--color-accent-trans", themeConfig.accentTrans);
    if (themeConfig.borderActive) root.style.setProperty("--color-glass-border-active", themeConfig.borderActive);

    const headerBadge = document.querySelector(".header-title-badge .badge-title");
    if (headerBadge && themeConfig.badgeText) {
      headerBadge.textContent = themeConfig.badgeText;
    }
  }

  /**
   * 4. Shared XSS-Safe UI Renderers (Used across all city JS modules)
   */
  function attachPhotoFallback(containerEl, visualId, viewBox = "0 0 100 100") {
    if (!containerEl || !visualId) return;
    const imgEl = containerEl.querySelector("img.card-real-photo");
    if (!imgEl) return;
    imgEl.addEventListener("error", () => {
      containerEl.classList.remove("has-photo");
      containerEl.setAttribute("aria-hidden", "true");
      containerEl.innerHTML = `<svg viewBox="${escapeHtml(viewBox)}"><use href="#${escapeHtml(visualId)}"></use></svg>`;
    });
  }

  function renderActiveDayTimeline(dayData) {
    if (!dayData) return;
    const titleLabel = dayData.theme || dayData.title || "";
    const subLabel = dayData.intensity
      ? `${dayData.location} | 강도: ${dayData.intensity}`
      : (dayData.desc || dayData.location || "");

    const tTitle = document.getElementById("timelineTitle");
    const tSub = document.getElementById("timelineSubtitle");
    const tBadge = document.getElementById("dayBadge");
    if (tTitle) tTitle.textContent = `${dayData.dayNum}. ${titleLabel}`;
    if (tSub) tSub.textContent = subLabel;
    if (tBadge) tBadge.textContent = dayData.badge || "";

    const container = document.getElementById("timelineContainer");
    if (!container) return;
    container.innerHTML = "";

    (dayData.timeline || []).forEach((point, index) => {
      const pointEl = document.createElement("article");
      pointEl.className = "timeline-point";
      const badgeClass = point.status === "famous" ? "badge-famous" : "badge-hidden";
      const safeVisualId = escapeHtml(point.visualId);
      const visualMarkup = point.img
        ? `<div class="timeline-visual has-photo"><img class="card-real-photo" src="${escapeHtml(point.img)}" alt="${escapeHtml(point.imgAlt || point.name)}" loading="lazy" referrerpolicy="no-referrer" /></div>`
        : `<div class="timeline-visual" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <use href="#${safeVisualId}"></use>
          </svg>
        </div>`;

      pointEl.innerHTML = `
        <div class="timeline-bullet">${index + 1}</div>
        <time class="timeline-time">${escapeHtml(point.time)}</time>
        <div class="timeline-info">
          <div class="timeline-title-row">
            <h3 class="timeline-point-name">${escapeHtml(point.name)}</h3>
            <span class="point-badge ${badgeClass}">${escapeHtml(point.statusLabel)}</span>
          </div>
          <p class="timeline-desc">${escapeHtml(point.desc)}</p>
          <div class="timeline-meta-notes">
            <span>
              <svg viewBox="0 0 24 24"><use href="#icon-location"></use></svg>
              ${escapeHtml(point.location)}
            </span>
            <span>
              <svg viewBox="0 0 24 24"><use href="#icon-tag"></use></svg>
              ${escapeHtml(point.cost)}
            </span>
          </div>
        </div>
        ${visualMarkup}
      `;
      if (point.img) {
        attachPhotoFallback(pointEl.querySelector(".timeline-visual"), point.visualId, "0 0 100 100");
      }
      container.appendChild(pointEl);
    });

    if (dayData.rainyPlan) {
      const rainyCard = document.createElement("div");
      rainyCard.className = "rainy-plan-banner";
      rainyCard.innerHTML = `
        <div class="rainy-badge">☔ 우천 대안</div>
        <p class="rainy-text">${escapeHtml(dayData.rainyPlan)}</p>
      `;
      container.appendChild(rainyCard);
    }
  }

  function renderDayCards(days, initialIndex = 0, options = {}) {
    const container = document.getElementById("dayCardsContainer");
    if (!container || !Array.isArray(days)) return;
    container.innerHTML = "";

    let currentDayIndex = initialIndex;

    days.forEach((day, index) => {
      const card = document.createElement("button");
      card.className = `day-card ${index === currentDayIndex ? "active" : ""}`;
      const labelTitle = day.theme || day.title || "";
      card.setAttribute("aria-label", `${day.dayNum} 일정: ${labelTitle}`);

      const headerNum = day.date ? `${day.dayNum} · ${day.date}` : day.dayNum;
      const mainTitle = day.location || day.title || "";
      const subDesc = day.theme || day.desc || "";

      card.innerHTML = `
        <div class="day-card-number">${escapeHtml(headerNum)}</div>
        <div class="day-card-title">${escapeHtml(mainTitle)}</div>
        <div class="day-card-desc">${escapeHtml(subDesc)}</div>
      `;

      card.addEventListener("click", () => {
        if (currentDayIndex === index) return;
        currentDayIndex = index;

        container.querySelectorAll(".day-card").forEach(c => c.classList.remove("active"));
        card.classList.add("active");

        if (typeof options.onDaySelect === "function") {
          options.onDaySelect(day, index);
        }

        const timelineSection = document.querySelector(".timeline-section");
        if (timelineSection) {
          timelineSection.style.opacity = 0;
          timelineSection.style.transform = "translateY(8px)";
          timelineSection.style.transition = "opacity 0.2s ease, transform 0.2s ease";

          setTimeout(() => {
            renderActiveDayTimeline(days[currentDayIndex]);
            timelineSection.style.opacity = 1;
            timelineSection.style.transform = "translateY(0)";
          }, 200);
        } else {
          renderActiveDayTimeline(days[currentDayIndex]);
        }
      });

      container.appendChild(card);
    });
  }

  function renderFoods(foods) {
    const container = document.getElementById("foodGridContainer");
    if (!container || !Array.isArray(foods)) return;
    container.innerHTML = "";

    foods.forEach(food => {
      const card = document.createElement("article");
      card.className = "food-card";
      const safeVisualId = escapeHtml(food.visualId);
      const foodVisualMarkup = food.img
        ? `<div class="food-visual-wrapper has-photo"><img class="card-real-photo" src="${escapeHtml(food.img)}" alt="${escapeHtml(food.imgAlt || food.name)}" loading="lazy" referrerpolicy="no-referrer" /></div>`
        : `<div class="food-visual-wrapper" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <use href="#${safeVisualId}"></use>
          </svg>
        </div>`;

      card.innerHTML = `
        ${foodVisualMarkup}
        <div class="food-info">
          <div class="food-header">
            <h3 class="food-name">${escapeHtml(food.name)}</h3>
            <span class="food-badge">${escapeHtml(food.badge)}</span>
          </div>
          <p class="food-memo">${escapeHtml(food.memo)}</p>
        </div>
      `;
      if (food.img) {
        attachPhotoFallback(card.querySelector(".food-visual-wrapper"), food.visualId, "0 0 100 100");
      }
      container.appendChild(card);
    });
  }

  function renderExperiences(exps) {
    const container = document.getElementById("experienceContainer");
    if (!container || !Array.isArray(exps)) return;
    container.innerHTML = "";

    exps.forEach(exp => {
      const card = document.createElement("article");
      card.className = "experience-card";
      const safeVisualId = escapeHtml(exp.visualId);
      const expVisualMarkup = exp.img
        ? `<div class="exp-icon-container has-photo"><img class="card-real-photo" src="${escapeHtml(exp.img)}" alt="${escapeHtml(exp.imgAlt || exp.title)}" loading="lazy" referrerpolicy="no-referrer" /></div>`
        : `<div class="exp-icon-container" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <use href="#${safeVisualId}"></use>
          </svg>
        </div>`;

      card.innerHTML = `
        ${expVisualMarkup}
        <div class="exp-details">
          <h3 class="exp-title">${escapeHtml(exp.title)}</h3>
          <span class="exp-city">${escapeHtml(exp.city)}</span>
          <div class="exp-rating">
            <div class="stars" aria-hidden="true">
              <svg><use href="#icon-star"></use></svg>
              <svg><use href="#icon-star"></use></svg>
              <svg><use href="#icon-star"></use></svg>
              <svg><use href="#icon-star"></use></svg>
              <svg><use href="#icon-star"></use></svg>
            </div>
            <span class="rating-text">추천도 ${escapeHtml(exp.rating)}</span>
          </div>
        </div>
      `;
      if (exp.img) {
        attachPhotoFallback(card.querySelector(".exp-icon-container"), exp.visualId, "0 0 24 24");
      }
      container.appendChild(card);
    });
  }

  function initStandardPlanner(data, options = {}) {
    if (!data) return;
    renderDayCards(data.days, 0, options);
    if (Array.isArray(data.days) && data.days.length > 0) {
      renderActiveDayTimeline(data.days[0]);
    }
    if (Array.isArray(data.foods)) {
      renderFoods(data.foods);
    }
    if (Array.isArray(data.experiences)) {
      renderExperiences(data.experiences);
    }
  }

  /**
   * 5. Dynamically Render any Standard Destination Dataset onto the current page
   */
  function renderDestinationLive(data, options = {}) {
    const validation = validateDataset(data, data?.id || "LiveDestination");
    if (!validation.valid) {
      console.error("Destination Schema Validation Failed:", validation.errors);
      return validation;
    }

    if (data.theme) {
      applyTheme(data.theme);
    }

    const heroSubtitle = document.querySelector(".hero-subtitle");
    const heroTitle = document.querySelector(".hero-title");
    const heroDesc = document.querySelector(".hero-desc");
    if (heroSubtitle && data.subtitle) heroSubtitle.textContent = data.subtitle;
    if (heroTitle && data.title) heroTitle.textContent = data.title;
    if (heroDesc && data.desc) heroDesc.textContent = data.desc;

    if (data.stats) {
      const statsBadge = document.querySelector(".stats-card .stats-badge");
      const statsSummary = document.querySelector(".stats-card .stats-summary");
      const statValues = document.querySelectorAll(".stats-card .stat-value");
      if (statsBadge && data.stats.badge) statsBadge.textContent = data.stats.badge;
      if (statsSummary && data.stats.summary) statsSummary.textContent = data.stats.summary;
      if (statValues.length >= 2) {
        statValues[0].textContent = data.stats.duration || "3박 4일";
        statValues[1].textContent = data.stats.style || "맞춤형 코스";
      }
    }

    initStandardPlanner(data, options);
    return validation;
  }

  /**
   * 6. Live Page Diagnostic & Debugging Audit
   */
  function runPageDiagnostics() {
    const results = {
      timestamp: new Date().toLocaleTimeString(),
      page: window.location.pathname.split("/").pop() || "index.html",
      svgChecks: { totalUseTags: 0, missingIds: [], spriteStats: window.__SVG_SPRITE_STATS__ || null },
      domChecks: [],
      routeChecks: []
    };

    const useTags = document.querySelectorAll("use");
    results.svgChecks.totalUseTags = useTags.length;
    useTags.forEach(u => {
      const href = u.getAttribute("href") || u.getAttribute("xlink:href") || "";
      if (href.startsWith("#")) {
        const symId = href.slice(1);
        if (!document.getElementById(symId)) {
          results.svgChecks.missingIds.push(symId);
        }
      }
    });

    const isPortal = document.body.classList.contains("portal-page");
    const expectedIds = isPortal
      ? ["ambientGlow"]
      : ["ambientGlow", "dayCardsContainer", "timelineTitle", "timelineSubtitle", "dayBadge", "timelineContainer"];

    expectedIds.forEach(id => {
      const el = document.getElementById(id);
      results.domChecks.push({
        id,
        ok: Boolean(el),
        childCount: el ? el.children.length : 0
      });
    });

    const mapSvg = document.getElementById("dalianMapSvg") || document.getElementById("yunnanMapSvg") || document.getElementById("fujianMapSvg");
    if (mapSvg) {
      const activePath = mapSvg.querySelector(".map-route-active");
      const nodes = mapSvg.querySelectorAll(".map-node-group");
      const computedFill = activePath ? window.getComputedStyle(activePath).fill : "none";
      results.routeChecks.push({
        label: "SVG Map Nodes Rendered",
        ok: nodes.length >= 6,
        detail: `${nodes.length} nodes active`
      });
      results.routeChecks.push({
        label: "Active Route Path Fill=None",
        ok: computedFill === "none" || computedFill === "rgba(0, 0, 0, 0)",
        detail: `fill: ${computedFill}`
      });
    }

    return results;
  }

  /**
   * 7. Inject Floating Debug & Expansion Inspector UI (ONLY when ?debug=1 is present)
   */
  function initDebugInspectorUI() {
    if (document.getElementById("agDebugInspectorRoot")) return;

    const root = document.createElement("div");
    root.id = "agDebugInspectorRoot";
    root.innerHTML = `
      <button id="agDebugToggleBtn" class="ag-debug-pill" title="디버깅 & 여행지 확장 도구" aria-label="디버깅 및 확장 도구 열기">
        <span>🛠️</span>
        <span>확장 & 디버그</span>
      </button>
      <div id="agDebugModal" class="ag-debug-drawer" aria-hidden="true">
        <div class="ag-debug-header">
          <div>
            <strong>⚡ 트래블 레시피 확장 & 디버깅 콘솔</strong>
            <span id="agDebugPageLabel" class="ag-debug-page-label"></span>
          </div>
          <button id="agDebugCloseBtn" class="ag-debug-close" aria-label="닫기">&times;</button>
        </div>
        <div class="ag-debug-body">
          <div class="ag-debug-section">
            <h4>1. 실시간 무결성 진단 (Runtime Diagnostics)</h4>
            <div id="agDebugReportBox" class="ag-debug-report">진단 중...</div>
            <button id="agRerunDiagBtn" class="ag-debug-action-btn">🔄 무결성 재검사 실행</button>
          </div>
          <div class="ag-debug-section">
            <h4>2. 신규 여행지 확장 시뮬레이터 (Live Expansion Demo)</h4>
            <p class="ag-debug-hint">
              표준 플래너 페이지(난징, 대련, 광저우, 연계)에서 데이터 스키마 주입만으로 신규 도시가 렌더링되는 구조를 테스트합니다.
            </p>
            <div class="ag-debug-btn-row">
              <button class="ag-debug-preset-btn" data-preset="shanghai">🌆 상하이(Shanghai) 주입</button>
              <button class="ag-debug-preset-btn" data-preset="chengdu">🐼 청두(Chengdu) 주입</button>
              <button id="agCopySchemaBtn" class="ag-debug-preset-btn">📋 확장 템플릿 JSON 복사</button>
            </div>
            <div id="agExpansionStatus" class="ag-debug-status"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    const toggleBtn = document.getElementById("agDebugToggleBtn");
    const closeBtn = document.getElementById("agDebugCloseBtn");
    const drawer = document.getElementById("agDebugModal");
    const rerunBtn = document.getElementById("agRerunDiagBtn");
    const statusEl = document.getElementById("agExpansionStatus");

    function updateDiagView() {
      const diag = runPageDiagnostics();
      document.getElementById("agDebugPageLabel").textContent = `Page: ${diag.page} (${diag.timestamp})`;
      const missingCount = diag.svgChecks.missingIds.length;
      const domAllOk = diag.domChecks.every(d => d.ok);
      const spriteStats = diag.svgChecks.spriteStats || { totalRegistered: 24, injectedCount: 0 };

      let html = `
        <div class="ag-diag-item ${missingCount === 0 ? "pass" : "fail"}">
          <span>SVG 심볼 매칭 (${diag.svgChecks.totalUseTags}개 사용 중)</span>
          <strong>${missingCount === 0 ? "✅ PASS (누락 0)" : "❌ FAIL: " + escapeHtml(diag.svgChecks.missingIds.join(", "))}</strong>
        </div>
        <div class="ag-diag-item pass">
          <span>통합 스프라이트 엔진 (${spriteStats.totalRegistered}종 등록)</span>
          <strong>활성 심볼 ${spriteStats.injectedCount}종 주입 완료</strong>
        </div>
        <div class="ag-diag-item ${domAllOk ? "pass" : "fail"}">
          <span>필수 DOM 컨테이너 바인딩 (${diag.domChecks.length}개)</span>
          <strong>${domAllOk ? "✅ PASS" : "❌ 누락 발생"}</strong>
        </div>
      `;

      diag.routeChecks.forEach(rc => {
        html += `
          <div class="ag-diag-item ${rc.ok ? "pass" : "fail"}">
            <span>${escapeHtml(rc.label)}</span>
            <strong>${rc.ok ? "✅ " : "❌ "}${escapeHtml(rc.detail)}</strong>
          </div>
        `;
      });

      document.getElementById("agDebugReportBox").innerHTML = html;
    }

    function toggleDrawer(forceOpen) {
      const isOpen = typeof forceOpen === "boolean" ? forceOpen : !drawer.classList.contains("open");
      if (isOpen) {
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        updateDiagView();
      } else {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
      }
    }

    toggleBtn.addEventListener("click", () => toggleDrawer());
    closeBtn.addEventListener("click", () => toggleDrawer(false));
    rerunBtn.addEventListener("click", updateDiagView);

    root.querySelectorAll(".ag-debug-preset-btn[data-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-preset");
        const preset = EXPANSION_PRESETS[key];
        if (!preset) return;

        if (document.body.classList.contains("portal-page") || document.getElementById("dalianMapSvg") || document.getElementById("yunnanMapSvg") || document.getElementById("fujianMapSvg") || !document.getElementById("timelineContainer")) {
          statusEl.textContent = "💡 표준 플래너 페이지(nanjing.html, dalian.html, guangzhou.html)에서 실행해 주세요.";
          return;
        }

        const res = renderDestinationLive(preset);
        updateDiagView();
        statusEl.textContent = res.valid
          ? `✅ '${preset.title}' 데이터셋 및 테마가 실시간 렌더링되었습니다!`
          : `❌ 스키마 오류: ${res.errors.join(", ")}`;
      });
    });

    const copyBtn = document.getElementById("agCopySchemaBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const templateStr = JSON.stringify(EXPANSION_PRESETS.shanghai, null, 2);
        if (navigator.clipboard) {
          navigator.clipboard.writeText(templateStr).then(() => {
            statusEl.textContent = "📋 상하이 확장 스키마 JSON 템플릿이 클립보드에 복사되었습니다!";
          });
        } else {
          console.log(templateStr);
          statusEl.textContent = "📋 콘솔(Console)에 확장 스키마 템플릿이 출력되었습니다.";
        }
      });
    }

    setTimeout(() => toggleDrawer(true), 150);
  }

  window.TravelRecipeCore = {
    escapeHtml,
    registerDestination: (id, data) => {
      const check = validateDataset(data, id);
      REGISTERED_DESTINATIONS[id] = data;
      return check;
    },
    validateDataset,
    applyTheme,
    renderDayCards,
    renderActiveDayTimeline,
    renderFoods,
    renderExperiences,
    initStandardPlanner,
    renderDestinationLive,
    runPageDiagnostics,
    getExpansionPresets: () => EXPANSION_PRESETS
  };

  // ONLY initialize Debug UI when ?debug=1 is explicitly in URL
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("debug") === "1") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initDebugInspectorUI);
    } else {
      initDebugInspectorUI();
    }
  }
})();
