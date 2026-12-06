/**
 * ==========================================================================
 * SHARED INTERACTIVE LEAFLET MAP, CULTURE/SHOPPING DECK & DICTIONARY ENGINE
 * Keyless OSM/Esri Leaflet map + Wikimedia photo popups + Korean guides
 * ==========================================================================
 */
(function (global) {
  "use strict";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildPoiPopupHtml(node, stepPrefix = "", isExtraPoi = false) {
    const zhKeyword = node.zh || node.label || "";
    const amapUrl = `https://uri.amap.com/search?keyword=${encodeURIComponent(zhKeyword)}`;
    const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${node.lat},${node.lng}`)}`;
    const safeImg = node.img ? esc(node.img) : "";
    const photoHtml = safeImg
      ? `<div class="fujian-popup-photo-wrap"><img class="fujian-popup-photo" src="${safeImg}" alt="${esc(node.label)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.style.display='none'"></div>`
      : "";
    const badgeText = node.badge || (isExtraPoi ? "주변 추천 명소" : "핵심 동선");
    const badgeClass = isExtraPoi ? "fujian-popup-badge poi" : "fujian-popup-badge";
    const zhLine = node.py && node.zh ? `${node.zh} · ${node.py}` : (node.zh || node.py || "");
    const descText = node.koDesc || node.sub || "";
    const metaHtml = node.meta ? `<div class="fujian-popup-meta">${esc(node.meta)}</div>` : "";

    return `
      <div class="fujian-popup-body">
        ${photoHtml}
        <div class="fujian-popup-top">
          <div class="fujian-popup-title">${esc(stepPrefix + node.label)}</div>
          <span class="${badgeClass}">${esc(badgeText)}</span>
        </div>
        ${zhLine ? `<div class="fujian-popup-zh">${esc(zhLine)}</div>` : ""}
        <p class="fujian-popup-desc">${esc(descText)}</p>
        ${metaHtml}
        <div class="fujian-popup-links">
          <a class="fujian-popup-link" href="${amapUrl}" target="_blank" rel="noopener noreferrer">🧭 고덕지도(Amap)</a>
          <a class="fujian-popup-link" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">🗺️ Google Maps</a>
        </div>
      </div>
    `;
  }

  function mountInteractiveMap(config) {
    const noop = {
      setRoute() {},
      setDataset() {},
      setFocus() {},
      invalidate() {}
    };
    if (!config || !config.mountEl || !config.pack) return noop;

    const mountEl = config.mountEl;
    const schematicEl = config.schematicEl || null;
    const uid = config.uid || "trm";
    let currentPack = config.pack;
    let currentRouteNodes = currentPack.defaultRoute || [];
    let currentSummary = currentPack.defaultSummary || "";
    let currentFocus = "route";
    let currentStyle = "osm";
    let showExtraPois = true;
    let useEsriFallback = false;

    const extraCount = (currentPack.extraPois || []).length;
    const toolbarHtml = `
      <div class="map-toolbar">
        ${schematicEl ? `
          <div class="map-toolbar-group">
            <button type="button" class="map-tool-btn active" id="${uid}BtnReal" aria-pressed="true">🗺️ 실제 지도 (클릭·확대)</button>
            <button type="button" class="map-tool-btn" id="${uid}BtnSchematic" aria-pressed="false">📐 도식 모식도</button>
          </div>
        ` : ""}
        <div class="map-toolbar-group" id="${uid}FocusGroup"></div>
        <div class="map-toolbar-group" id="${uid}StyleGroup">
          <button type="button" class="map-tool-btn active" data-trm-style="osm">☀️ 기본 지도</button>
          <button type="button" class="map-tool-btn" data-trm-style="dark">🌙 다크</button>
          <button type="button" class="map-tool-btn" data-trm-style="satellite">🛰️ 위성</button>
        </div>
        <div class="map-toolbar-group" id="${uid}PoiGroup">
          <button type="button" class="map-tool-btn active" id="${uid}BtnExtra" aria-pressed="true">★ 주변 명소·쇼핑 (${extraCount}곳)</button>
        </div>
      </div>
    `;

    const canvasHtml = `
      <div id="${uid}RealMap" class="real-map-canvas" style="height: ${Number(currentPack.mapHeight || 460)}px;" role="region" aria-label="${esc(currentPack.mapTitle || "실시간 동선 지도")}"></div>
      <div id="${uid}Summary" class="map-route-summary">💡 핀을 클릭하면 사진·한글 설명·고덕지도/구글맵 바로가기 링크를 볼 수 있습니다.</div>
    `;

    if (config.omitHeader) {
      mountEl.innerHTML = `${toolbarHtml}${canvasHtml}`;
    } else {
      mountEl.innerHTML = `
        <div class="map-card">
          <div class="section-flex-between">
            <div>
              <h2 class="section-title" id="${uid}Title">${esc(currentPack.mapTitle || "실시간 인터렉티브 동선 지도")}</h2>
              <p class="section-subtitle" id="${uid}Sub">${esc(currentPack.mapSubtitle || "Interactive Live Map · Click pins for photos & Korean notes")}</p>
            </div>
            <div class="map-helper-note">
              * 일차 카드나 지도 핀(★·🍲·🛍️·번호)을 클릭하면 사진, 한글 설명, 길찾기 링크가 열립니다.
            </div>
          </div>
          ${toolbarHtml}
          ${canvasHtml}
          <div class="map-legend">
            <div class="map-legend-item">
              <span class="legend-dot donggang"></span>
              <span><strong>초록 핀 / 번호 핀</strong>: 공항·역·거점 및 활성 일차 순서</span>
            </div>
            <div class="map-legend-item">
              <span class="legend-dot route"></span>
              <span><strong>실선</strong>: 시내·차량 이동 / <strong>파란 점선</strong>: 고속철·페리 구간</span>
            </div>
            <div class="map-legend-item">
              <span class="legend-dot-poi"></span>
              <span><strong>★ 보라(명소) · 🍲 골드(미식) · 🛍️ 핑크(쇼핑)</strong>: 주변 추천 스팟</span>
            </div>
          </div>
        </div>
      `;
    }

    const realMapEl = document.getElementById(`${uid}RealMap`);
    const summaryEl = document.getElementById(`${uid}Summary`);
    const focusGroup = document.getElementById(`${uid}FocusGroup`);
    const styleGroup = document.getElementById(`${uid}StyleGroup`);
    const poiGroup = document.getElementById(`${uid}PoiGroup`);
    const btnExtra = document.getElementById(`${uid}BtnExtra`);
    const btnReal = document.getElementById(`${uid}BtnReal`);
    const btnSchematic = document.getElementById(`${uid}BtnSchematic`);

    if (!realMapEl || typeof global.L === "undefined") {
      if (schematicEl) {
        if (realMapEl) realMapEl.hidden = true;
        schematicEl.hidden = false;
      } else if (realMapEl) {
        realMapEl.innerHTML = `<div style="padding:1.5rem;color:var(--color-text-secondary);">지도를 불러오지 못했습니다. 아래 동선 및 장소 사전을 참고해 주세요.</div>`;
      }
      return noop;
    }

    const L = global.L;
    const realMap = L.map(realMapEl, {
      center: currentPack.defaultCenter || [31.23, 121.47],
      zoom: currentPack.defaultZoom || 12,
      scrollWheelZoom: true
    });

    const osmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors",
      maxZoom: 19
    });
    const esriStreetLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Tiles &copy; Esri",
      maxZoom: 19
    });
    const satelliteLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Tiles &copy; Esri",
      maxZoom: 19
    });

    let osmErrorCount = 0;
    osmLayer.on("tileerror", () => {
      osmErrorCount += 1;
      if (osmErrorCount >= 3 && !useEsriFallback) {
        useEsriFallback = true;
        if (currentStyle !== "satellite") applyStyle(currentStyle);
      }
    });

    let activeTileLayer = osmLayer;
    activeTileLayer.addTo(realMap);
    const routeLayerGroup = L.layerGroup().addTo(realMap);
    const markerLayerGroup = L.layerGroup().addTo(realMap);
    const extraPoiLayerGroup = L.layerGroup().addTo(realMap);

    function applyStyle(styleKey) {
      currentStyle = styleKey;
      const targetLayer = styleKey === "satellite"
        ? satelliteLayer
        : (useEsriFallback ? esriStreetLayer : osmLayer);
      if (activeTileLayer && activeTileLayer !== targetLayer && realMap.hasLayer(activeTileLayer)) {
        realMap.removeLayer(activeTileLayer);
      }
      if (targetLayer && !realMap.hasLayer(targetLayer)) {
        targetLayer.addTo(realMap);
      }
      activeTileLayer = targetLayer;
      realMapEl.classList.toggle("map-dark-tiles", styleKey === "dark");
    }

    function renderFocusButtons() {
      if (!focusGroup) return;
      const presets = currentPack.focusPresets || [
        { key: "route", label: "📍 현재 동선" },
        { key: "all", label: "🗺️ 전체 보기" }
      ];
      focusGroup.innerHTML = "";
      presets.forEach((p) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `map-tool-btn ${p.key === currentFocus ? "active" : ""}`;
        b.setAttribute("data-trm-focus", p.key);
        b.textContent = p.label;
        b.addEventListener("click", () => {
          currentFocus = p.key;
          focusGroup.querySelectorAll(".map-tool-btn").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          focusMap(currentFocus, currentRouteNodes);
        });
        focusGroup.appendChild(b);
      });
    }

    function focusMap(focusKey, routeNodeIds) {
      const nodesMap = currentPack.nodes || {};
      const presets = currentPack.focusPresets || [];
      const preset = presets.find((p) => p.key === focusKey);

      let targetIds = [];
      if (focusKey === "all") {
        targetIds = Object.keys(nodesMap);
      } else if (preset && Array.isArray(preset.nodeIds) && preset.nodeIds.length > 0) {
        targetIds = preset.nodeIds;
      } else if (typeof currentPack.filterRouteFocus === "function") {
        targetIds = currentPack.filterRouteFocus(routeNodeIds);
      } else {
        targetIds = routeNodeIds && routeNodeIds.length > 0 ? routeNodeIds : Object.keys(nodesMap);
      }

      const latLngs = targetIds
        .map((id) => nodesMap[id])
        .filter((n) => n && typeof n.lat === "number" && typeof n.lng === "number")
        .map((n) => [n.lat, n.lng]);

      if (latLngs.length >= 2) {
        realMap.fitBounds(L.latLngBounds(latLngs), { padding: [46, 46], maxZoom: 14 });
      } else if (latLngs.length === 1) {
        realMap.setView(latLngs[0], 13);
      } else if (currentPack.defaultCenter) {
        realMap.setView(currentPack.defaultCenter, currentPack.defaultZoom || 12);
      }
    }

    function renderExtraPois() {
      extraPoiLayerGroup.clearLayers();
      if (!showExtraPois) return;

      const list = currentPack.extraPois || [];
      list.forEach((poi) => {
        if (typeof poi.lat !== "number" || typeof poi.lng !== "number") return;
        const iconClass = poi.kind === "food"
          ? "fujian-pin poi-food"
          : (poi.kind === "transit"
            ? "fujian-pin poi-transit"
            : (poi.kind === "shop" ? "fujian-pin poi-shop" : "fujian-pin poi"));
        const iconText = poi.kind === "food"
          ? "🍲"
          : (poi.kind === "transit" ? "🚄" : (poi.kind === "shop" ? "🛍️" : "★"));
        const prefix = poi.kind === "shop" ? "🛍️ " : (poi.kind === "food" ? "🍲 " : (poi.kind === "transit" ? "🚄 " : "★ "));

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
        marker.bindPopup(buildPoiPopupHtml(poi, prefix, true), {
          className: "fujian-map-popup",
          maxWidth: 300,
          autoPanPaddingTopLeft: [16, 48],
          autoPanPaddingBottomRight: [16, 20]
        });
        marker.bindTooltip(`${prefix}${poi.label}${poi.zh ? ` (${poi.zh})` : ""}`, {
          direction: "top",
          offset: [0, -12],
          className: "fujian-pin-poi-label"
        });
        marker.addTo(extraPoiLayerGroup);
      });
    }

    function drawRoute(routeNodeIds, summaryText) {
      currentRouteNodes = Array.isArray(routeNodeIds) ? routeNodeIds : [];
      if (summaryText !== undefined) currentSummary = summaryText;

      const nodesMap = currentPack.nodes || {};
      routeLayerGroup.clearLayers();
      markerLayerGroup.clearLayers();

      for (let i = 0; i < currentRouteNodes.length - 1; i++) {
        const a = nodesMap[currentRouteNodes[i]];
        const b = nodesMap[currentRouteNodes[i + 1]];
        if (!a || !b || typeof a.lat !== "number" || typeof b.lat !== "number") continue;
        const dashed = typeof currentPack.isDashedSegment === "function"
          ? Boolean(currentPack.isDashedSegment(a.id || currentRouteNodes[i], b.id || currentRouteNodes[i + 1]))
          : false;
        L.polyline([[a.lat, a.lng], [b.lat, b.lng]], {
          color: dashed ? "#38bdf8" : "#f26a36",
          weight: dashed ? 3.5 : 4.5,
          opacity: 0.9,
          dashArray: dashed ? "8, 8" : null
        }).addTo(routeLayerGroup);
      }

      Object.keys(nodesMap).forEach((id) => {
        const node = nodesMap[id];
        if (!node || typeof node.lat !== "number" || typeof node.lng !== "number") return;
        const stepOrder = currentRouteNodes.indexOf(id);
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
          maxWidth: 300,
          autoPanPaddingTopLeft: [16, 48],
          autoPanPaddingBottomRight: [16, 20]
        });

        if (isInRoute) {
          marker.bindTooltip(`${stepOrder + 1}. ${node.label}`, {
            permanent: true,
            direction: "top",
            offset: [0, -14],
            className: "fujian-pin-label"
          });
        } else {
          marker.bindTooltip(`${node.label}${node.zh ? ` (${node.zh})` : ""}`, {
            direction: "top",
            offset: [0, -8],
            className: "fujian-pin-label"
          });
        }
        marker.addTo(markerLayerGroup);
      });

      renderExtraPois();
      focusMap(currentFocus, currentRouteNodes);
      if (summaryEl && currentSummary) {
        summaryEl.textContent = `💡 ${currentSummary}`;
      }
    }

    if (btnReal && btnSchematic && schematicEl) {
      btnReal.addEventListener("click", () => {
        btnReal.classList.add("active");
        btnReal.setAttribute("aria-pressed", "true");
        btnSchematic.classList.remove("active");
        btnSchematic.setAttribute("aria-pressed", "false");
        realMapEl.hidden = false;
        schematicEl.hidden = true;
        if (focusGroup) focusGroup.hidden = false;
        if (styleGroup) styleGroup.hidden = false;
        if (poiGroup) poiGroup.hidden = false;
        setTimeout(() => {
          realMap.invalidateSize();
          focusMap(currentFocus, currentRouteNodes);
        }, 50);
      });

      btnSchematic.addEventListener("click", () => {
        btnSchematic.classList.add("active");
        btnSchematic.setAttribute("aria-pressed", "true");
        btnReal.classList.remove("active");
        btnReal.setAttribute("aria-pressed", "false");
        realMapEl.hidden = true;
        schematicEl.hidden = false;
        if (focusGroup) focusGroup.hidden = true;
        if (styleGroup) styleGroup.hidden = true;
        if (poiGroup) poiGroup.hidden = true;
      });
    }

    if (btnExtra) {
      btnExtra.addEventListener("click", () => {
        showExtraPois = !showExtraPois;
        btnExtra.classList.toggle("active", showExtraPois);
        btnExtra.setAttribute("aria-pressed", String(showExtraPois));
        renderExtraPois();
      });
    }

    if (styleGroup) {
      styleGroup.querySelectorAll("[data-trm-style]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const styleKey = btn.getAttribute("data-trm-style") || "osm";
          styleGroup.querySelectorAll("[data-trm-style]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          applyStyle(styleKey);
        });
      });
    }

    renderFocusButtons();
    drawRoute(currentRouteNodes, currentSummary);

    return {
      setRoute(routeNodeIds, summaryText) {
        currentFocus = "route";
        renderFocusButtons();
        drawRoute(routeNodeIds, summaryText);
      },
      setFocus(focusKey) {
        currentFocus = focusKey || "route";
        renderFocusButtons();
        focusMap(currentFocus, currentRouteNodes);
      },
      setDataset(nextPack) {
        if (!nextPack) return;
        currentPack = nextPack;
        currentFocus = "route";
        const titleEl = document.getElementById(`${uid}Title`);
        const subEl = document.getElementById(`${uid}Sub`);
        if (titleEl && nextPack.mapTitle) titleEl.textContent = nextPack.mapTitle;
        if (subEl && nextPack.mapSubtitle) subEl.textContent = nextPack.mapSubtitle;
        if (realMapEl && nextPack.mapTitle) {
          realMapEl.setAttribute("aria-label", nextPack.mapTitle);
        }
        if (btnExtra) {
          btnExtra.textContent = `★ 주변 명소·쇼핑 (${(nextPack.extraPois || []).length}곳)`;
        }
        renderFocusButtons();
        drawRoute(nextPack.defaultRoute || [], nextPack.defaultSummary || "");
        setTimeout(() => realMap.invalidateSize(), 60);
      },
      invalidate() {
        setTimeout(() => {
          realMap.invalidateSize();
          focusMap(currentFocus, currentRouteNodes);
        }, 60);
      }
    };
  }

  function renderExtrasBundle(mountEl, pack) {
    if (!mountEl || !pack) return;
    mountEl.innerHTML = "";

    if (Array.isArray(pack.extraFoods) && pack.extraFoods.length > 0) {
      const foodSection = document.createElement("section");
      foodSection.className = "food-specialties-section";
      foodSection.innerHTML = `
        <div class="section-header">
          <h2 class="section-title">${esc(pack.extraFoodsTitle || "현지 미식 & 특산품 도감")}</h2>
          <p class="section-subtitle">${esc(pack.extraFoodsSub || "Local Culinary & Specialties Guide")}</p>
        </div>
        <div class="food-grid">
          ${pack.extraFoods.map((f) => `
            <article class="food-card">
              <div class="food-visual-box">
                <svg viewBox="0 0 100 100"><use href="#${esc(f.visualId)}"/></svg>
              </div>
              <div class="food-info">
                <div class="food-header">
                  <span class="food-name">${esc(f.name)}</span>
                  <span class="food-badge">${esc(f.badge)}</span>
                </div>
                <p class="food-memo">${esc(f.memo)}</p>
              </div>
            </article>
          `).join("")}
        </div>
      `;
      mountEl.appendChild(foodSection);
    }

    if (Array.isArray(pack.decks) && pack.decks.length > 0) {
      const deckSection = document.createElement("section");
      deckSection.className = "fatigue-matrix-section";
      deckSection.innerHTML = `
        <div class="yunnan-grid-2">
          ${pack.decks.map((deck) => `
            <article class="yunnan-info-card">
              <div class="yunnan-info-header">
                <h3 class="yunnan-info-title">${esc(deck.title)}</h3>
                <span class="stats-badge stats-badge-accent">${esc(deck.badge)}</span>
              </div>
              <ul class="yunnan-list">
                ${(deck.items || []).map((item) => `
                  <li class="yunnan-list-item">
                    <div class="yunnan-item-top">
                      <span class="yunnan-item-name">${esc(item.name)}</span>
                      <span class="yunnan-item-zh">${esc(item.zh)}</span>
                    </div>
                    <p class="yunnan-item-sub">${esc(item.sub)}</p>
                  </li>
                `).join("")}
              </ul>
            </article>
          `).join("")}
        </div>
      `;
      mountEl.appendChild(deckSection);
    }

    if (Array.isArray(pack.dictionary) && pack.dictionary.length > 0) {
      const dictSection = document.createElement("section");
      dictSection.className = "fatigue-matrix-section";
      const filters = pack.dictFilters || [
        { key: "all", label: `전체 보기 (${pack.dictionary.length})` },
        { key: "sight", label: "주요 명소" },
        { key: "food", label: "미식·골목" },
        { key: "shop", label: "쇼핑·기념품" },
        { key: "transport", label: "공항·역·숙소" }
      ];

      dictSection.innerHTML = `
        <div class="fatigue-matrix-card">
          <div class="section-flex-between">
            <div>
              <h2 class="section-title">${esc(pack.dictTitle || "고덕지도·디디 복사용 장소·쇼핑 사전")}</h2>
              <p class="section-subtitle">${esc(pack.dictSubtitle || "Bilingual Place, Food & Shopping Dictionary")}</p>
            </div>
            <div class="dict-filter-bar" role="group" aria-label="장소 사전 필터">
              ${filters.map((f, idx) => `
                <button type="button" class="weather-btn ${idx === 0 ? "active" : ""}" data-trm-dict="${esc(f.key)}">${esc(f.label)}</button>
              `).join("")}
            </div>
          </div>
          <div class="fatigue-table-wrapper" style="margin-top: 1rem;">
            <table class="fatigue-table">
              <thead>
                <tr>
                  <th>구분</th>
                  <th>한글 명칭</th>
                  <th>중국어 (복사용)</th>
                  <th>병음</th>
                </tr>
              </thead>
              <tbody data-trm-dict-body></tbody>
            </table>
          </div>
        </div>
      `;

      const tbody = dictSection.querySelector("[data-trm-dict-body]");
      const renderRows = (filterKey) => {
        if (!tbody) return;
        const rows = filterKey === "all"
          ? pack.dictionary
          : pack.dictionary.filter((item) => item.cat === filterKey);
        tbody.innerHTML = rows.map((row) => `
          <tr>
            <td class="fatigue-td-note">${esc(row.step)}</td>
            <td class="fatigue-td-day">${esc(row.ko)}</td>
            <td class="fatigue-td-route">${esc(row.zh)}</td>
            <td class="fatigue-td-note">${esc(row.py)}</td>
          </tr>
        `).join("");
      };

      dictSection.querySelectorAll("[data-trm-dict]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const fk = btn.getAttribute("data-trm-dict") || "all";
          dictSection.querySelectorAll("[data-trm-dict]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          renderRows(fk);
        });
      });

      renderRows("all");
      mountEl.appendChild(dictSection);
    }
  }

  global.TravelMapEngine = {
    buildPoiPopupHtml,
    mountInteractiveMap,
    renderExtrasBundle
  };
})(window);
