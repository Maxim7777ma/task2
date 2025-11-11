function initLeafletMap(){
  const el = document.getElementById("leaflet-map");
  if (!el) { console.warn("[map] #leaflet-map not found"); return; }
  if (typeof L === "undefined") { console.error("[map] Leaflet is not loaded"); return; }

  // Карта
  const map = L.map(el, { zoomControl:false }).setView([39.1582, -75.5244], 14);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; OSM & CARTO', maxZoom: 20
  }).addTo(map);

  // Адрес и лейбл Go из data-атрибутов (чистим переносы)
  const rawAddr = (el.dataset.address || "").trim();
  const address = rawAddr.replace(/\s+/g, " ") || "1111B S Governors Ave STE 48240 Dover, DE 19904";
  const goLabel = (el.dataset.goLabel || "Go").trim();

  // ------- Левый верх: +  -  [адрес] -------
  const ZoomAddr = L.Control.extend({
    options: { position: "topleft" },
    onAdd: function(){
      const d = L.DomUtil.create("div", "leaflet-control custom-ctrl zoom-control");
      d.innerHTML = `
        <button type="button" class="zoom-btn" data-zoom="in" aria-label="Zoom in">+</button>
        <button type="button" class="zoom-btn" data-zoom="out" aria-label="Zoom out">−</button>
        <span class="addr-badge" title="${address}">${address}</span>
      `;
      L.DomEvent.on(d, "click", (e) => {
        const t = e.target;
        if (t.matches('[data-zoom="in"]')) map.zoomIn();
        if (t.matches('[data-zoom="out"]')) map.zoomOut();
        L.DomEvent.stopPropagation(e);
      });
      L.DomEvent.disableClickPropagation(d);
      return d;
    }
  });
  map.addControl(new ZoomAddr());

  // ------- Правый верх: кнопка Go (всегда на активном языке) -------
  const GoCtrl = L.Control.extend({
    options: { position: "topright" },
    onAdd: function(){
      const d = L.DomUtil.create("div", "leaflet-control custom-ctrl go-control");
      const gmaps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);
      d.innerHTML = `<a class="go-btn" href="${gmaps}" target="_blank" rel="noopener">${goLabel}</a>`;
      L.DomEvent.disableClickPropagation(d);
      return d;
    }
  });
  map.addControl(new GoCtrl());

  // ------- Красивый маркер как в Google Maps -------
  function placePin(lat, lon){
    // берём цвета из :root, если их меняли в теме
    const rs = getComputedStyle(document.documentElement);
    const blue = (rs.getPropertyValue("--accent-blue").trim() || "#1d4ed8");
    const brown = (rs.getPropertyValue("--accent-brown").trim() || "#8B5E3C");

    const icon = L.divIcon({
      className: "gm-marker",
      iconSize: [40, 40],
      iconAnchor: [20, 40], // якорим остриё вниз по центру
      html: `
        <svg class="gm-pin" width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <!-- форма "капля" -->
          <path d="M12 2c-3.87 0-7 3.13-7 7 0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                fill="#ffffff" stroke="${blue}" stroke-width="1.5"/>
          <!-- внутренняя точка -->
          <circle cx="12" cy="9" r="2.5" fill="${brown}"/>
        </svg>`
    });

    L.marker([lat, lon], { icon }).addTo(map).bindPopup(address);
    map.setView([lat, lon], 17, { animate:true });
  }

  // Геокод (без ключа) + фолбэк
  const url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=" + encodeURIComponent(address);
  fetch(url, { headers: { "Accept": "application/json" }})
    .then(r => r.ok ? r.json() : Promise.reject(r))
    .then(data => {
      if (Array.isArray(data) && data[0]) {
        placePin(parseFloat(data[0].lat), parseFloat(data[0].lon));
      } else {
        placePin(39.1582, -75.5244); // центр Дувра
      }
    })
    .catch(() => placePin(39.1582, -75.5244));
}

document.addEventListener("DOMContentLoaded", initLeafletMap);
