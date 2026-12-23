const CONFIG={price:3500,customPrice:3500,currency:"دج",wa:"213782396185",
 ccp:"00799999004484142396",cle:"",fullName:"",address:""};
// back/front = مكان الطبعة داخل الصورة [x,y,عرض,ارتفاع]
const P=[
["mysterious","Mysterious","black",{back:[135,235,230,290],front:[420,430,190,110]}],
["greatest","Greatest","white",{back:[125,245,390,420]}],
["no-risk","No Risk No Story","white",{back:[150,265,355,485]}],
["born-to-ride","BORN TO RIDE","white",{back:[135,275,365,425],front:[575,690,85,55]}],
["undercover-spider","UNDERCOVER SPIDER","white",{back:[125,280,395,385]}],
["scream","Scream","gray",{back:[160,265,360,465]}],
["soul-07","Soul 07","black",{back:[440,210,275,490],front:[105,220,95,185]}],
["madness","Madness","gray",{back:[150,245,355,465]}],
["smile","Smile","black",{back:[105,255,465,485]}],
["tribal","Tribal","white",{back:[425,245,235,235],front:[180,465,240,150]}],
["spider-quote","Spider Quote","white",{back:[170,325,450,420]}],
["destiny","運命 Destiny","white",{back:[275,295,160,500]}],
["spidernet","Spidernet","black",{back:[45,215,485,545]}]];
// [hex, عربي, Français, English]
const C={white:["#f1f1ee","أبيض","Blanc","White"],black:["#1b1b1d","أسود","Noir","Black"],gray:["#8d9096","رمادي","Gris","Grey"],
olive:["#59603f","زيتي/كاكي","Kaki","Olive"],navy:["#1f2b4f","تشيني/كحلي","Bleu marine","Navy"],rose:["#d9a3a8","غوز","Rose","Rose"],beige:["#cfb997","بيج","Beige","Beige"]};
const T={
hello:["مرحبا بيك! هوديات Streetwear جاهزة ولا على ذوقك","Bienvenue ! Hoodies streetwear prêts ou personnalisés","Welcome! Ready or custom streetwear hoodies"],
enter:["ادخل للمتجر","Entrer","Enter"],shop:["الجاهزة","Boutique","Shop"],studio:["تصميمي","Mon design","My design"],how:["الطلب والتوصيل","Commande et livraison","Ordering & delivery"],
ready:["طلب سريع","Commande rapide","Quick order"],remind:["ما عجبك حتى موديل؟ تقدر تصمم الهودي تاعك.","Rien ne vous plaît ? Créez votre hoodie.","Nothing you like? Design your own."],
custom:["تصميم هودي حسب طلبك","Créer mon hoodie","Design your hoodie"],order:["اطلب","Commander","Order"],copy:["نسخ الطبعة إلى التخصيص","Copier l’imprimé au studio","Copy print to studio"],
note:["السعر النهائي يتأكد عند المراجعة","Prix final confirmé après vérification","Final price confirmed on review"],
steps:["1. ابعث طلبك في واتساب. 2. استنى تأكيد البائع. 3. خلّص في CCP وابعث صورة الوصل. 4. من بعد يتبعث الطلب.","1. Envoyez sur WhatsApp. 2. Attendez la confirmation. 3. Payez par CCP et envoyez le reçu. 4. Expédition ensuite.","1. Send on WhatsApp. 2. Wait for confirmation. 3. Pay by CCP and send the receipt. 4. Then we ship."],
delivery:["سعر ومدة التوصيل يأكدهم البائع حسب بلديتك.","Frais et délai de livraison confirmés selon votre commune.","Delivery fee and time are confirmed for your town."],
front:["أمام","Avant","Front"],back:["خلف","Arrière","Back"],turn:["تدوير الهودي","Tourner","Rotate view"],move:["نقل الطبعة","Déplacer","Move print"],brush:["فرشاة","Pinceau","Brush"],erase:["ممحاة","Gomme","Eraser"],undo:["تراجع","Annuler","Undo"],clear:["مسح","Effacer","Clear"],
width:["سمك الفرشاة","Épaisseur","Brush size"],scale:["تكبير الطبعة","Taille","Print size"],rotate:["تدوير الطبعة","Rotation","Print rotation"],remove:["إزالة خلفية القماش","Retrait du fond","Remove fabric background"],upload:["ارفع صورة","Importer une image","Upload image"],snap:["تحميل PNG","Télécharger PNG","Download PNG"],
first:["الاسم","Prénom","First name"],last:["اللقب","Nom","Last name"],phone:["رقم الهاتف","Téléphone","Phone"],town:["البلدية","Commune","Town"],addr:["العنوان","Adresse","Address"],
send:["جهّز الطلب","Préparer la commande","Prepare order"],png:["1. حمّل صورة الهودي","1. Télécharger l’image","1. Download the image"],openwa:["2. ابعث في واتساب وأرفق الصورة","2. Envoyer sur WhatsApp et joindre l’image","2. Send on WhatsApp and attach the image"],close:["إغلاق","Fermer","Close"],
payinfo:["خلّص غير بعد تأكيد البائع","Payez seulement après confirmation","Pay only after confirmation"],copied:["تم النسخ","Copié","Copied"],err:["تعذر فتح الصورة. شغّل الموقع من سيرفر أو ارفع الصورة يدوياً.","Image inaccessible. Utilisez un serveur ou importez-la.","Image blocked. Use a server or upload it."]};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store=(k,v)=>{try{return v===undefined?localStorage[k]:(localStorage[k]=v)}catch{}};
let lang=store("lang")||"ar",muted=store("muted")==="1",audio,current=null,color="white",face="back",mode="turn";
const li=()=>["ar","fr","en"].indexOf(lang),t=k=>T[k][li()],money=n=>n+" "+CONFIG.currency,cname=k=>C[k][li()+1];
const toast=m=>{$("#toast").textContent=m;setTimeout(()=>$("#toast").textContent="",3500)};

// الأصوات
document.addEventListener("click",e=>{
 if(muted||!e.target.closest("button,a,select,input"))return;
 audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();
 const o=audio.createOscillator(),g=audio.createGain(),n=audio.currentTime;
 o.frequency.value=520;g.gain.setValueAtTime(.06,n);g.gain.exponentialRampToValueAtTime(.001,n+.08);
 o.connect(g).connect(audio.destination);o.start(n);o.stop(n+.08);
});
$("#mute").onclick=()=>{muted=!muted;store("muted",muted?"1":"0");$("#mute").textContent=muted?"🔇":"🔊"};
$("#mute").textContent=muted?"🔇":"🔊";

function translate(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 $$("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
 $$("[data-p]").forEach(e=>e.placeholder=t(e.dataset.p));
 $("#oColor").innerHTML=Object.keys(C).map(k=>`<option value="${k}">${cname(k)}</option>`).join("");
 $("#grid").innerHTML=P.map(([id,name],i)=>`<article class="card"><img loading="lazy" src="images/${id}.jpg" alt="${name}"><h3>${name}</h3><b>${money(CONFIG.price)}</b><br><small>${t("note")}</small><select aria-label="Size">${["S","M","L","XL"].map(s=>`<option ${s==="L"?"selected":""}>${s}</option>`).join("")}</select><button class="cta" data-buy="${i}">${t("order")}</button><button data-copy="${i}">${t("copy")}</button></article>`).join("");
}
$("#lang").value=lang;$("#lang").onchange=e=>{lang=e.target.value;store("lang",lang);translate()};
const setTheme=v=>{document.documentElement.dataset.theme=v;$("#theme").value=v;store("theme",v)};
$("#theme").onchange=e=>setTheme(e.target.value);setTheme(store("theme")||"white");
$("#enter").onclick=()=>$("#welcome").classList.add("gone");
function route(){const s=location.hash==="#studio";$("#studio").hidden=!s;$("#shop").hidden=s;if(s){scrollTo(0,0);start()}}
addEventListener("hashchange",route);

// ===== استوديو 3D =====
const W=512,H=640,mk=(w=W,h=H)=>Object.assign(document.createElement("canvas"),{width:w,height:h});
const faces={};for(const f of ["front","back"])faces[f]={print:null,raw:null,x:W/2,y:H/2,s:1,r:0,paint:mk(),out:mk(),hist:[]};
let ren,scene,cam,group,body=[],planes={},ready=false;

function compose(f){
 const F=faces[f],g=F.out.getContext("2d");g.clearRect(0,0,W,H);
 const art=mk(),a=art.getContext("2d");
 if(F.print){a.translate(F.x,F.y);a.rotate(F.r*Math.PI/180);a.scale(F.s,F.s);a.drawImage(F.print,-F.print.width/2,-F.print.height/2)}
 a.setTransform(1,0,0,1,0,0);a.drawImage(F.paint,0,0);
 if($("#multiply").checked){g.fillStyle=C[color][0];g.fillRect(0,0,W,H);g.globalCompositeOperation="multiply";g.drawImage(art,0,0);g.globalCompositeOperation="destination-in"}
 g.drawImage(art,0,0);g.globalCompositeOperation="source-over";
 if(planes[f])planes[f].material.map.needsUpdate=true;
}
function paintHoodie(){body.forEach(m=>m.material.color.set(C[color][0]));compose("front");compose("back")}

function start(){
 if(ready)return resize();
 if(!window.THREE)return toast("3D: no connection");
 ready=true;scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(35,1,.1,50);cam.position.z=7.2;
 ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));
 $("#view").append(ren.domElement);
 scene.add(new THREE.HemisphereLight(0xffffff,0x555566,.85));const d=new THREE.DirectionalLight(0xffffff,.35);d.position.set(2,3,4);scene.add(d);
 group=new THREE.Group();scene.add(group);
 const fallback=fallbackHoodie();group.add(fallback);addPlanes(.34,-.34);
 if(THREE.GLTFLoader)new THREE.GLTFLoader().load("models/hoodie-base.glb",g=>{
  const m=g.scene,box=new THREE.Box3().setFromObject(m),size=box.getSize(new THREE.Vector3()),k=3.8/size.y;
  m.scale.setScalar(k);m.position.copy(box.getCenter(new THREE.Vector3())).multiplyScalar(-k);
  group.remove(fallback);body=[];m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.map=null;body.push(o)}});
  group.add(m);const z=size.z*k/2+.02;addPlanes(z,-z);paintHoodie();
 },undefined,()=>{});
 ren.domElement.onpointerdown=down;ren.domElement.onpointermove=move;ren.domElement.onpointerup=ren.domElement.onpointercancel=()=>last=null;
 paintHoodie();resize();(function loop(){requestAnimationFrame(loop);if(!$("#studio").hidden)ren.render(scene,cam)})();
 setFace(face);
}
function resize(){if(!ren)return;const v=$("#view");ren.setSize(v.clientWidth,v.clientHeight);cam.aspect=v.clientWidth/v.clientHeight;cam.position.z=Math.max(7.2,5.6/cam.aspect);cam.updateProjectionMatrix()}
addEventListener("resize",resize);

function fallbackHoodie(){
 const g=new THREE.Group();
 const add=(pts,depth,z)=>{const s=new THREE.Shape();s.moveTo(...pts[0]);pts.slice(1).forEach(p=>p.length>2?s.quadraticCurveTo(...p):s.lineTo(...p));
  const geo=new THREE.ExtrudeGeometry(s,{depth,bevelThickness:.08,bevelSize:.07,bevelSegments:4});
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({roughness:.95}));m.position.z=z;g.add(m);body.push(m);return m};
 add([[-1,-1.8],[1,-1.8],[1.02,.2],[1.3,-.1],[1.55,-1.55],[2,-1.45],[1.65,.5,1.5,1.05],[.5,1.4],[0,1.15,-.5,1.4],[-1.5,1.05],[-1.65,.5,-2,-1.45],[-1.55,-1.55],[-1.3,-.1],[-1.02,.2]],.4,-.2);
 add([[-.55,1.3],[0,1.05,.55,1.3],[.6,2.2,0,2.2],[-.6,2.2,-.55,1.3]],.3,-.28);
 return g;
}
function addPlanes(zf,zb){
 for(const [f,z] of [["front",zf],["back",zb]]){
  if(planes[f])group.remove(planes[f]);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.84,2.3),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(faces[f].out),transparent:true,roughness:.95}));
  m.position.set(0,-.35,z);if(f==="back")m.rotation.y=Math.PI;planes[f]=m;group.add(m);
 }
}
let last=null;
function uv(e){
 const r=ren.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
 const h=ray.intersectObject(planes[face])[0];return h?[h.uv.x*W,(1-h.uv.y)*H]:null;
}
function save(){const F=faces[face],copy=c=>{if(!c)return c;const n=mk(c.width,c.height);n.getContext("2d").drawImage(c,0,0);return n};
 F.hist.push({print:copy(F.print),paint:copy(F.paint),x:F.x,y:F.y,s:F.s,r:F.r});if(F.hist.length>12)F.hist.shift()}
function stroke(a,b){
 const F=faces[face],w=+$("#width").value;
 const line=(c,p,q,width,er)=>{const g=c.getContext("2d");g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation=er?"destination-out":"source-over";g.strokeStyle=$("#ink").value;g.lineWidth=width;g.lineCap="round";g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke();g.restore()};
 line(F.paint,a,b,w,mode==="erase");
 if(mode==="erase"&&F.print){const n=-F.r*Math.PI/180,loc=([x,y])=>{const dx=x-F.x,dy=y-F.y;return[(dx*Math.cos(n)-dy*Math.sin(n))/F.s+F.print.width/2,(dx*Math.sin(n)+dy*Math.cos(n))/F.s+F.print.height/2]};line(F.print,loc(a),loc(b),w/F.s,true)}
 compose(face);
}
function down(e){
 ren.domElement.setPointerCapture(e.pointerId);
 if(mode==="turn"){last=[e.clientX];return}
 last=uv(e);if(last){save();if(mode!=="move")stroke(last,last)}
}
function move(e){
 if(!last)return;
 if(mode==="turn"){group.rotation.y+=(e.clientX-last[0])/100;last=[e.clientX];return}
 const p=uv(e);if(!p)return;
 if(mode==="move"){const F=faces[face];F.x+=p[0]-last[0];F.y+=p[1]-last[1];compose(face)}else stroke(last,p);
 last=p;
}
function setFace(f){face=f;if(group)group.rotation.y=f==="back"?Math.PI:0;$("#scale").value=faces[f].s;$("#rot").value=faces[f].r;
 $$("[data-face]").forEach(b=>b.classList.toggle("on",b.dataset.face===f))}
function setMode(m){mode=m;$$("[data-mode]").forEach(b=>b.classList.toggle("on",b.dataset.mode===m))}

// ===== الطبعات =====
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
function cut(raw){ // إزالة لون القماش المأخوذ من زوايا القص
 const c=mk(raw.width,raw.height),g=c.getContext("2d");g.drawImage(raw,0,0);
 const tol=+$("#tol").value;if(!tol)return c;
 const d=g.getImageData(0,0,c.width,c.height),a=d.data,w=c.width,h=c.height;
 const corners=[0,w-1,w*(h-1),w*h-1].map(i=>[a[i*4],a[i*4+1],a[i*4+2]]).sort((p,q)=>(p[0]+p[1]+p[2])-(q[0]+q[1]+q[2]));
 const k=corners[1];
 for(let i=0;i<a.length;i+=4){const dist=Math.hypot(a[i]-k[0],a[i+1]-k[1],a[i+2]-k[2]);if(dist<tol)a[i+3]=0;else if(dist<tol+25)a[i+3]*=(dist-tol)/25}
 g.putImageData(d,0,0);return c;
}
function setPrint(f,img,[x,y,w,h]){
 const k=Math.min(360/w,460/h),raw=mk(Math.round(w*k),Math.round(h*k));
 raw.getContext("2d").drawImage(img,x,y,w,h,0,0,raw.width,raw.height);
 const F=faces[f];F.print=cut(raw);F.raw=raw;F.x=W/2;F.y=H/2;F.s=1;F.r=0;F.paint=mk();F.hist=[];
}
async function copyPrint(i){
 const [id,name,col,crops]=P[i];current={id,name};color=col;location.hash="studio";route();
 try{
  const img=await load(`images/${id}.jpg`);
  for(const f of ["front","back"]){Object.assign(faces[f],{print:null,raw:null,paint:mk(),hist:[]});if(crops[f])setPrint(f,img,crops[f])}
  paintHoodie();setFace("back");setMode("move");
 }catch{toast(t("err"))}
}
$("#file").onchange=async e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f);
 try{const i=await load(url);setPrint(face,i,[0,0,i.width,i.height]);compose(face);setMode("move")}catch{toast(t("err"))}URL.revokeObjectURL(url)};
$("#tol").onchange=()=>{const F=faces[face];if(!F.raw)return;save();F.print=cut(F.raw);compose(face)};
$("#multiply").onchange=paintHoodie;
$("#scale").oninput=e=>{faces[face].s=+e.target.value;compose(face)};
$("#rot").oninput=e=>{faces[face].r=+e.target.value;compose(face)};
$("#undo").onclick=()=>{const F=faces[face],s=F.hist.pop();if(s){Object.assign(F,s);compose(face);setFace(face)}};
$("#clear").onclick=()=>{save();Object.assign(faces[face],{print:null,paint:mk()});compose(face)};
$$("[data-face]").forEach(b=>b.onclick=()=>setFace(b.dataset.face));
$$("[data-mode]").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
Object.keys(C).forEach(k=>{const b=document.createElement("button");b.className="dot";b.style.background=C[k][0];b.setAttribute("aria-label",C[k][3]);b.onclick=()=>{color=k;paintHoodie()};$("#colors").append(b)});

function snapshot(){ // الأمام والخلف في صورة واحدة
 const s=ren.domElement,out=mk(s.width*2,s.height),g=out.getContext("2d"),old=group.rotation.y;
 g.fillStyle="#b9bbc0";g.fillRect(0,0,out.width,out.height);
 [0,Math.PI].forEach((r,i)=>{group.rotation.y=r;ren.render(scene,cam);g.drawImage(s,i*s.width,0)});
 group.rotation.y=old;return out.toDataURL("image/png");
}
$("#snap").onclick=()=>{if(ren)Object.assign(document.createElement("a"),{href:snapshot(),download:"walid-brand.png"}).click()};

// ===== الطلب =====
let order;
function openOrder(o){
 order=o;$("#form").hidden=false;$("#after").hidden=true;$("#model").textContent=o.model;
 $("#oColor").value=o.color;$("#oColor").disabled=o.fixed;
 $("#oSize").innerHTML=["S","M","L","XL"].map(s=>`<option ${s===o.size?"selected":""}>${s}</option>`).join("");
 $("#price").textContent=money(o.price)+" — "+t("note");$("#dlg").showModal();
}
$("#grid").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.copy)return copyPrint(+b.dataset.copy);
 const [id,name,col]=P[b.dataset.buy];
 openOrder({model:"جاهز: "+name,color:col,fixed:true,size:b.parentNode.querySelector("select").value,price:CONFIG.price,img:`images/${id}.jpg`,file:id+".jpg"});
};
$("#orderCustom").onclick=()=>{if(!ren)return;openOrder({model:current?"مقتبس من طبعة: "+current.name:"تصميم مخصص",color,fixed:false,size:"L",price:CONFIG.customPrice,img:null,file:"walid-design.png"})};
$("#form").onsubmit=e=>{
 e.preventDefault();const f=e.target,v=n=>f.elements[n].value.trim();
 const col=$("#oColor").value;
 if(!order.fixed){color=col;paintHoodie()}
 $("#png").href=order.img||snapshot();$("#png").download=order.file;
 const msg=["طلب جديد - Walid Brand",`الاسم: ${v("first")} ${v("last")}`,`الهاتف: ${v("phone")}`,`البلدية: ${v("town")}`,`العنوان: ${v("addr")}`,`الموديل: ${order.model}`,`اللون: ${C[col][1]}`,`المقاس: ${$("#oSize").value}`,`السعر: ${money(order.price)} (يتأكد عند المراجعة)`,"نرفق صورة الهودي، ونستنى التأكيد."].join("\n");
 $("#wa").href=`https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(msg)}`;
 $("#pay").innerHTML=`<p><b>${t("payinfo")}</b></p><p>CCP: <bdi>${CONFIG.ccp}</bdi> <button type="button" id="copyCcp">📋</button></p><p>Clé: ${CONFIG.cle||"—"}<br>${CONFIG.fullName}<br>${CONFIG.address}</p>`;
 $("#copyCcp").onclick=()=>navigator.clipboard.writeText(CONFIG.ccp).then(()=>$("#copyCcp").textContent=t("copied"));
 f.hidden=true;$("#after").hidden=false;
};
$("#close").onclick=()=>$("#dlg").close();
translate();setMode("turn");setFace("back");route();
