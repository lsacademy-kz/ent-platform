(function () {
  const brand = document.getElementById("brand");
  const header = document.querySelector("header.top");
  if (!brand || !header) return;

  const textWrap = brand.parentElement;
  if (!textWrap) return;

  const svg =
        '<svg xmlns="' + "http://" + "www.w3.org/2000/svg" + '" viewBox="0 0 64 64">' +

    '<rect width="64" height="64" rx="14" fill="#0f2347"/>' +
    '<rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="#fde68a" stroke-width="2.5"/>' +
    '<path d="M32 11 L47 17 L32 23 L17 17 Z" fill="#fde68a"/>' +
    '<text x="32" y="47" text-anchor="middle" fill="#fde68a" font-family="Arial, sans-serif" font-size="25" font-weight="800" letter-spacing="1">GI</text>' +
    "</svg>";

  const iconUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

  const box = document.createElement("div");
  box.style.cssText = "display:flex;align-items:center;gap:12px";

  const img = document.createElement("img");
  img.src = iconUrl;
  img.alt = "Gumarov Issa";
  img.title = "Gumarov Issa";
  img.style.cssText = "width:46px;height:46px;border-radius:12px;flex-shrink:0;display:block";

  header.insertBefore(box, textWrap);
  box.append(img, textWrap);

  const fav = document.createElement("link");
  fav.rel = "icon";
  fav.type = "image/svg+xml";
  fav.href = iconUrl;
  document.head.appendChild(fav);
})();
