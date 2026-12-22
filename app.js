// ===== إعدادات المتجر (عدّلها من هنا) =====
const STORE = { name: "Walid Brand", price: 3800, rip: "00799999004484142396", wa: "213782396185", phone: "0782396185" };
// [الولاية، سعر التوصيل بالدينار] — أسعار تقديرية: ضع أسعار شركة التوصيل الخاصة بك
const WILAYAS = [
["أدرار",1100],["الشلف",650],["الأغواط",800],["أم البواقي",700],["باتنة",700],["بجاية",650],["بسكرة",800],["بشار",1100],["البليدة",500],["البويرة",600],
["تمنراست",1400],["تبسة",800],["تلمسان",700],["تيارت",700],["تيزي وزو",600],["الجزائر",400],["الجلفة",800],["جيجل",700],["سطيف",650],["سعيدة",750],
["سكيكدة",700],["سيدي بلعباس",700],["عنابة",700],["قالمة",700],["قسنطينة",650],["المدية",600],["مستغانم",650],["المسيلة",700],["معسكر",700],["ورقلة",900],
["وهران",600],["البيض",900],["إليزي",1500],["برج بوعريريج",650],["بومرداس",500],["الطارف",750],["تندوف",1500],["تيسمسيلت",700],["الوادي",900],["خنشلة",750],
["سوق أهراس",750],["تيبازة",500],["ميلة",700],["عين الدفلى",600],["النعامة",900],["عين تموشنت",700],["غرداية",900],["غليزان",650],["تيميمون",1200],["برج باجي مختار",1600],
["أولاد جلال",850],["بني عباس",1200],["عين صالح",1400],["عين قزام",1600],["تقرت",900],["جانت",1600],["المغير",900],["المنيعة",1000]];
const COLORS = { "أسود":"#1b1b1e", "أبيض":"#eeeeea", "رمادي":"#8b8d92", "كحلي":"#1f2a4d", "بيج":"#cdb894" };
const SIDES = { front:"أمام", back:"خلف", inside:"داخلي" };

// ===== الحالة =====
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const pad = $("#pad"), ctx = pad.getContext("2d"), W = pad.width, H = pad.height;
let side = "front", color = "أسود", size = "L", tool = "scroll", art = null, path = null, receiptURL = null;
const blank = () => ctx.createImageData(W, H);
const layers = {}; for (const k in SIDES) layers[k] = { h:[blank()], i:0, mock:null };
const cur = () => layers[side];

// ===== رسم الهودي SVG =====
function hoodieSVG(view, fill) {
  const shape = (d, f = fill) => `<path d="${d}" fill="${f}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  const line = (d, o = .25, extra = "") => `<path d="${d}" fill="none" stroke="#000" stroke-opacity="${o}" stroke-width="3" ${extra}/>`;
  const sleeves = shape("M112 130Q70 145 55 210L25 370L72 384L120 240Z") + shape("M288 130Q330 145 345 210L375 370L328 384L280 240Z");
  const cuffs = shape("M25 370L72 384L66 415L21 402Z") + shape("M375 370L328 384L334 415L379 402Z");
  const body = shape("M112 130Q200 105 288 130L292 400H108Z") + shape("M108 400H292L288 432H112Z");
  let ribs = ""; for (let x = 120; x < 290; x += 9) ribs += `M${x} 404v24`;
  const folds = line("M120 240Q135 300 116 370M280 240Q265 300 284 370M70 260l28 18M330 260l-28 18");
  let extra;
  if (view === "front") extra = shape("M126 138C100 30 300 30 274 138Q200 190 126 138Z") + shape("M155 130C140 62 260 62 245 130Q200 170 155 130Z", "#0006")
    + shape("M142 300H258L282 385H118Z") + line("M180 155q-8 50-2 95M220 155q8 50 2 95", .7);
  else if (view === "back") extra = shape("M130 122Q200 85 270 122Q262 225 200 245Q138 225 130 122Z") + line("M200 108V243", .35);
  else {
    let dots = ""; for (let y = 150; y < 395; y += 14) for (let x = 122 + (y % 28 ? 7 : 0); x < 285; x += 14) dots += `<circle cx="${x}" cy="${y}" r="2" fill="#888" opacity=".35"/>`;
    extra = shape("M122 140C90 10 310 10 278 140Q200 185 122 140Z") + shape("M145 133C125 40 275 40 255 133Q200 165 145 133Z", "#fff3")
      + dots + line("M120 145V392H280V145M200 40V150", .6, 'stroke-dasharray="7 6"')
      + `<rect x="178" y="160" width="44" height="28" rx="3" fill="#fff"/><text x="200" y="180" font-size="15" text-anchor="middle" fill="#000">${size}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 460" width="600" height="690"><defs><linearGradient id="g"><stop offset="0" stop-opacity=".35"/><stop offset=".3" stop-opacity="0"/><stop offset=".7" stop-opacity="0"/><stop offset="1" stop-opacity=".35"/></linearGradient></defs>${sleeves}${cuffs}${body}<path d="M112 130Q200 105 288 130L292 400H108Z" fill="url(#g)"/>${line(ribs)}${folds}${extra}</svg>`;
}
function render() {
  const m = cur().mock;
  $("#hoodie").innerHTML = m ? "" : hoodieSVG(side, COLORS[color]);
  $("#mock").hidden = !m; if (m) $("#mock").src = m;
  ctx.putImageData(cur().h[cur().i], 0, 0);
}

// ===== استوديو الرسم =====
function commit() {
  const L = cur();
  L.h = L.h.slice(0, L.i + 1); L.h.push(ctx.getImageData(0, 0, W, H));
  if (L.h.length > 16) L.h.shift();
  L.i = L.h.length - 1;
}
const point = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
function stroke() {
  ctx.putImageData(cur().h[cur().i], 0, 0); ctx.save();
  const w = +$("#width").value, ink = $("#ink").value;
  ctx.strokeStyle = ink; ctx.lineCap = ctx.lineJoin = "round"; ctx.lineWidth = w;
  if (tool === "brush") { ctx.shadowColor = ink; ctx.shadowBlur = w; }
  if (tool === "marker") { ctx.globalAlpha = .4; ctx.lineWidth = w * 2; ctx.lineCap = "butt"; }
  if (tool === "eraser") ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath(); ctx.moveTo(...path[0]); path.forEach(p => ctx.lineTo(...p)); ctx.stroke(); ctx.restore();
}
pad.onpointerdown = e => {
  const [x, y] = point(e), w = +$("#width").value;
  if (tool === "text") {
    const t = $("#text").value.trim(); if (!t) return $("#text").focus();
    ctx.fillStyle = $("#ink").value; ctx.font = `700 ${14 + w * 2}px Cairo, sans-serif`; ctx.textAlign = "center"; ctx.direction = "rtl";
    ctx.fillText(t, x, y); return commit();
  }
  if (tool === "image") {
    if (!art) return $("#art").click();
    const iw = 60 + w * 6, ih = iw * art.height / art.width;
    ctx.drawImage(art, x - iw / 2, y - ih / 2, iw, ih); return commit();
  }
  pad.setPointerCapture(e.pointerId); path = [[x, y]]; stroke();
};
pad.onpointermove = e => { if (path) { path.push(point(e)); stroke(); } };
pad.onpointerup = pad.onpointercancel = () => { if (path) { path = null; commit(); } };

function setTool(t) {
  tool = t; pad.classList.toggle("scroll", t === "scroll");
  $$("[data-tool]").forEach(b => b.classList.toggle("on", b.dataset.tool === t));
}
$$("[data-tool]").forEach(b => b.onclick = () => setTool(b.dataset.tool));
$$("[data-side]").forEach(b => b.onclick = () => {
  side = b.dataset.side; $$("[data-side]").forEach(x => x.classList.toggle("on", x === b)); render();
});
const step = d => { const L = cur(); L.i = Math.max(0, Math.min(L.h.length - 1, L.i + d)); render(); };
$("#undo").onclick = () => step(-1);
$("#redo").onclick = () => step(1);
$("#clear").onclick = () => { ctx.clearRect(0, 0, W, H); commit(); };

function choices(box, list, selected, pick, style) {
  list.forEach(v => {
    const b = document.createElement("button");
    if (style) { b.className = "dot"; b.style.background = style(v); b.title = v; b.setAttribute("aria-label", v); } else b.textContent = v;
    b.classList.toggle("on", v === selected);
    b.onclick = () => { [...box.children].forEach(x => x.classList.remove("on")); b.classList.add("on"); pick(v); };
    box.append(b);
  });
}
choices($("#colors"), Object.keys(COLORS), color, v => { color = v; render(); }, v => COLORS[v]);
choices($("#sizes"), ["S","M","L","XL","XXL"], size, v => { size = v; render(); });
["#000000","#ffffff","#e5383b","#2d6cdf","#2a9d5c","#ff7ab6"].forEach(c => {
  const b = document.createElement("button"); b.className = "dot"; b.style.background = c; b.setAttribute("aria-label", c);
  b.onclick = () => $("#ink").value = c; $("#swatches").append(b);
});

const readURL = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
$("#art").onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { art = await loadImg(await readURL(f)); setTool("image"); $("#stage").scrollIntoView(); }
  catch { alert("تعذّر فتح الصورة، جرّب JPG أو PNG."); }
};
$("#mockFile").onchange = async e => { const f = e.target.files[0]; if (f) { cur().mock = await readURL(f); render(); } };
$("#noMock").onclick = () => { cur().mock = null; render(); };

// ===== صورة ملخص التصميم =====
$("#download").onclick = async () => {
  const out = document.createElement("canvas"); out.width = W * 3; out.height = H + 80;
  const o = out.getContext("2d"); o.fillStyle = "#2a2d38"; o.fillRect(0, 0, out.width, out.height);
  o.fillStyle = "#fff"; o.font = "700 32px Cairo, sans-serif"; o.textAlign = "center"; o.direction = "rtl";
  let n = 0;
  for (const k in SIDES) {
    const L = layers[k], x = n++ * W;
    const img = await loadImg(L.mock || "data:image/svg+xml;charset=utf-8," + encodeURIComponent(hoodieSVG(k, COLORS[color])));
    const s = Math.min(W / img.width, H / img.height), w = img.width * s, h = img.height * s;
    o.drawImage(img, x + (W - w) / 2, (H - h) / 2, w, h);
    const t = document.createElement("canvas"); t.width = W; t.height = H; t.getContext("2d").putImageData(L.h[L.i], 0, 0);
    o.drawImage(t, x, 0);
    o.fillText(SIDES[k], x + W / 2, H + 30);
  }
  o.fillText(`${STORE.name} | اللون: ${color} | المقاس: ${size}`, out.width / 2, H + 70);
  const a = document.createElement("a"); a.href = out.toDataURL("image/png"); a.download = "walid-design.png"; a.click();
};

// ===== السعر والطلب =====
const money = n => n.toLocaleString("en-US") + " دج";
$$(".brand").forEach(e => e.textContent = STORE.name);
$(".price").textContent = money(STORE.price);
$("#rip").textContent = STORE.rip; $("#phoneShow").textContent = STORE.phone;
$("#wilaya").add(new Option("اختر الولاية", ""));
WILAYAS.forEach(([n, p], i) => {
  $("#wilaya").add(new Option(`${i + 1} - ${n}`, i));
  $("#rates").insertRow().innerHTML = `<td>${i + 1} - ${n}</td><td>${money(p)}</td>`;
});
function total() {
  const v = $("#wilaya").value, ship = v === "" ? null : WILAYAS[v][1];
  $("#total").textContent = ship === null ? "اختر الولاية لحساب المجموع" : `${money(STORE.price)} + توصيل ${money(ship)} = ${money(STORE.price + ship)}`;
}
$("#wilaya").onchange = total; total();
$$("[data-copy]").forEach(b => b.onclick = async () => {
  const el = $("#" + b.dataset.copy);
  try { await navigator.clipboard.writeText(el.textContent); b.textContent = "تم النسخ"; }
  catch { getSelection().selectAllChildren(el); b.textContent = "انسخ المحدّد"; }
  setTimeout(() => b.textContent = "نسخ", 1500);
});
$("#receipt").onchange = e => {
  const f = e.target.files[0], box = $("#preview"); box.textContent = "";
  if (receiptURL) URL.revokeObjectURL(receiptURL);
  if (!f) return;
  receiptURL = URL.createObjectURL(f);
  const el = document.createElement(f.type.startsWith("image/") ? "img" : "a");
  if (el.tagName === "IMG") { el.src = receiptURL; el.alt = "وصل الدفع"; }
  else { el.href = receiptURL; el.target = "_blank"; el.textContent = "معاينة الملف: " + f.name; }
  box.append(el);
};
$("#send").onclick = () => {
  const val = id => $("#" + id).value.trim();
  const digits = val("phone").replace(/\s/g, "");
  const err = !val("name") ? "أدخل الاسم واللقب."
    : !/^0[567]\d{8}$/.test(digits) ? "أدخل رقم هاتف صحيح من 10 أرقام يبدأ بـ 05 أو 06 أو 07."
    : val("wilaya") === "" ? "اختر الولاية."
    : !val("address") ? "أدخل البلدية والعنوان."
    : !val("ccp") ? "أدخل مرجع حساب CCP المرسِل."
    : !$("#receipt").files[0] ? "ارفع وصل الدفع." : "";
  $("#error").textContent = err; if (err) return;
  const [wn, ship] = WILAYAS[val("wilaya")];
  const designed = Object.keys(SIDES).filter(k => layers[k].h[layers[k].i].data.some((v, i) => i % 4 === 3 && v)).map(k => SIDES[k]);
  const msg = [`طلب جديد - ${STORE.name}`, `الاسم: ${val("name")}`, `الهاتف: ${digits}`, `الولاية: ${wn}`, `العنوان: ${val("address")}`,
    `اللون: ${color} | المقاس: ${size}`, `جهات التصميم: ${designed.join("، ") || "بدون رسم"}`, `مرجع CCP المرسِل: ${val("ccp")}`,
    `القطعة: ${money(STORE.price)}`, `التوصيل: ${money(ship)}`, `المبلغ الإجمالي (100%): ${money(STORE.price + ship)}`,
    `التجهيز: 2 إلى 3 أيام عمل بعد تأكيد الدفع + مدة التوصيل.`, `سأرفق الآن صورة وصل الدفع وصورة التصميم.`].join("\n");
  location.href = `https://wa.me/${STORE.wa}?text=${encodeURIComponent(msg)}`;
};
render();
