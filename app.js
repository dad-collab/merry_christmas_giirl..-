"use strict";
if(typeof structuredClone!=="function")window.structuredClone=o=>JSON.parse(JSON.stringify(o));
/* Christmas World — original 3D surprise. Config: URL params > #c= link > saved profile > default. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
const DEFAULTS={to:"Eish",from:"Aman",theme:"classic",music:"",character:"couple",
 message:"I made a little snow-covered world just for you. Come inside, explore, and find a surprise hidden in every corner.",
 letter:"Hey {to},\n\nMaine socha nahi tha ki Roblox pe milne wali koi itni achhi dost ban jayegi. Tere saath baat karna easy lagta hai, aur humari random chats aur game wale moments kaafi fun hote hain. Tu jab online hoti hai toh game aur bhi interesting lagta hai 😄\n\nMain ye website tere liye bana raha tha, kyunki sirf “thanks for being my friend” bolna thoda kam laga. Teri dosti mere liye important hai, aur main glad hoon ki hum mile. Hamesha khush rehna, aur jab bhi Roblox pe milen toh phir saath game khelenge 🫶\n\n— AMAN",
 final:"That is all — the snow, the lights and this little village, all made just for you. I hope you liked it. Merry Christmas, my friend!",
 surprises:["Merry Christmas, my friend!","If you eat cake, do not forget to send a photo","Did you brush the snow off the board and make a wish?","Did you see the train? It is going around just for you"],
 photos:[],sections:{letter:true,gallery:true,globe:true,secret:true,final:true,wish:true}};
const LS_PROFILES="cw-profiles-v1", LS_ACTIVE="cw-active-v1";
function loadProfiles(){try{return JSON.parse(localStorage.getItem(LS_PROFILES))||{}}catch(e){return{}}}
function saveProfiles(p){try{localStorage.setItem(LS_PROFILES,JSON.stringify(p));return true}catch(e){return false}}
let profiles=loadProfiles();
let activeName=localStorage.getItem(LS_ACTIVE)||"";
let cfg=structuredClone(DEFAULTS);
function mergeCfg(base,over){const c={...structuredClone(base),...(over||{})};
 c.sections={...base.sections,...((over&&over.sections)||{})};
 if(typeof c.surprises==="string")c.surprises=c.surprises.split("\n").filter(Boolean);
 return c;}
(function initCfg(){
 const q=new URLSearchParams(location.search);
 if(location.hash.startsWith("#c=")){try{cfg=mergeCfg(cfg,JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(3))))))}catch(e){}}
 else if(activeName&&profiles[activeName])cfg=mergeCfg(cfg,profiles[activeName]);
 if(cfg.letter&&!cfg.letter.includes("thanks for being my friend")&&(cfg.letter.startsWith("Meri pyaari")||cfg.letter.includes("sirf ek normal wish")||cfg.letter.includes("avatar banke ghumte")||cfg.letter.includes("Pata hai, hum Roblox")||cfg.letter.includes("Merry Christmas, meri best friend")||cfg.letter.includes("Cake khao toh photo")||cfg.letter.includes("Enjoy karna!")))cfg.letter=DEFAULTS.letter;
 if(cfg.final&&(cfg.final.includes("greatest Christmas gift")||cfg.final.startsWith("Bas itna hi tha")))cfg.final=DEFAULTS.final;
 if(Array.isArray(cfg.surprises)&&cfg.surprises.some(s=>s.includes("bhejna mat bhoolna")||s.includes("maangi ya nahi")))cfg.surprises=DEFAULTS.surprises;
 if(q.get("to"))cfg.to=q.get("to"); if(q.get("from"))cfg.from=q.get("from");
 if(q.get("theme"))cfg.theme=q.get("theme"); if(q.get("character"))cfg.character=q.get("character"); if(q.get("msg"))cfg.message=q.get("msg");
})();
function applyCfg(){
 document.body.dataset.theme=cfg.theme||"classic";
 document.title="Merry Christmas, "+cfg.to;
 $$("[data-bind]").forEach(el=>{const k=el.dataset.bind;el.textContent=(cfg[k]||"").replaceAll("{to}",cfg.to).replaceAll("{from}",cfg.from);});
 if(typeof refreshHintVisibility==="function")refreshHintVisibility();
 renderGallery();
 if(typeof updateEaselPhotos==="function")try{updateEaselPhotos()}catch(e){}
 if(typeof scene!=="undefined"&&scene&&typeof avatar!=="undefined"&&avatar&&cfg.character!==currentCharacter)setAvatar(cfg.character);
}
let toastT;function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3400);}

/* ---------- Gallery ---------- */
let galIdx=0;
function galItems(){return ["hain hi nhi memorise dekhegi kya 😭😭"];}
function renderGallery(){
 const g=$("#gallery");
 g.innerHTML=`<div class="art" style="font-size:clamp(30px,7vw,46px);line-height:1.25;padding:28px">hain hi nhi memorise dekhegi kya 😭😭</div>`;
 const nav=document.querySelector(".gal-nav");if(nav)nav.style.display="none";}
$("#galPrev").onclick=renderGallery;
$("#galNext").onclick=renderGallery;

/* ---------- Panels ---------- */
let typeTimer=null;
function openPanel(id){$("#"+id).hidden=false;if(id!=="wishPanel")markHintDone(id);
 if(window.gsap&&!REDUCED)gsap.fromTo("#"+id+" .panel",{y:34,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.45,ease:"back.out(1.6)"});
 if(id==="letterPanel")typeLetter(); if(id==="globePanel")startGlobe();}
function closePanels(){$$(".overlay").forEach(o=>o.hidden=true);clearInterval(typeTimer);}
$$("[data-close]").forEach(b=>b.onclick=closePanels);
$$(".overlay").forEach(o=>o.addEventListener("click",e=>{if(e.target===o)closePanels();}));
function typeLetter(){const el=$("#letterText");const fr=$("#letterPanel .from");if(fr)fr.style.display=cfg.letter.includes("— AMAN")?"none":"";const full=cfg.letter.replaceAll("{to}",cfg.to).replaceAll("{from}",cfg.from);
 clearInterval(typeTimer);el.textContent="";const t0=Date.now();
 typeTimer=setInterval(()=>{const i=REDUCED?full.length:Math.floor((Date.now()-t0)/22);
  el.textContent=full.slice(0,i);if(i>=full.length)clearInterval(typeTimer);},50);}
let surIdx=0;
function showSurprise(){$("#surpriseText").textContent=cfg.surprises[surIdx++%cfg.surprises.length]||"Merry Christmas";openPanel("surprisePanel");burst(avatar.position,0xf4c95d,60);}
$("#againBtn").onclick=showSurprise;
$("#fireBtn").onclick=()=>{closePanels();fireworks();};


/* ---------- Arrow hints (screen saaf — ishara world mein, button nahi) ---------- */
const HINT_DEFS=[
 {key:"wish",   label:"Wish board",  panel:"wishPanel",   section:"wish",    pos:[4.9,2.9,8.6]},
 {key:"letter", label:"Letter",      panel:"letterPanel",  section:"letter",  pos:[-3.4,2.75,1.8]},
 {key:"photos", label:"Photos",      panel:"galleryPanel", section:"gallery", pos:[5.6,3.4,6]},
 {key:"globe",  label:"Snow globe",  panel:"globePanel",   section:"globe",   pos:[3.4,2.6,1.2]},
 {key:"gift",   label:"Secret gift", panel:"surprisePanel",section:"secret",  pos:[6.4,3.0,-3.4], keep:true},
 {key:"tree",   label:"Final wish",  panel:"finalPanel",   section:"final",   pos:[0,6.6,-9]},
 {key:"sleigh", label:"Santa",       panel:null,           section:null,      pos:null, keep:true, sleigh:true}
];
const hintState={};
(function buildHintMarkers(){
 const wrap=$("#hints");if(!wrap)return;
 HINT_DEFS.forEach(d=>{
  const el=document.createElement("div");el.className="hint-marker";el.dataset.hint=d.key;
  el.innerHTML='<span class="hm-label">'+d.label+'</span>'+
   '<svg class="hm-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v16M5 13l7 7 7-7"/></svg>'+
   '<svg class="hm-heart" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.2 3.6 3.6 6.7C19.5 16.4 12 21 12 21z" transform="scale(.92) translate(1,0)"/></svg>';
  el.style.opacity="0";wrap.appendChild(el);
  hintState[d.key]={def:d,el,done:false,enabled:true};});
})();
function refreshHintVisibility(){
 HINT_DEFS.forEach(d=>{const h=hintState[d.key];if(!h)return;
  h.enabled=!d.section||cfg.sections[d.section]!==false;
  if(!h.enabled)h.el.style.opacity="0";});}
function markHintDone(panelId){
 HINT_DEFS.forEach(d=>{if(d.panel===panelId&&hintState[d.key])hintState[d.key].done=true;});
 const found=HINT_DEFS.filter(d=>d.panel&&hintState[d.key]&&hintState[d.key].done).length;
 const mc=$("#memCount");if(mc)mc.textContent=found+"/6";}
let _hv=null;
let lookKey=null;
function triggerHint(key){
 if(key==="wish")openWishBoard();
 else if(key==="letter")openPanel("letterPanel");
 else if(key==="photos")openPanel("galleryPanel");
 else if(key==="globe")openPanel("globePanel");
 else if(key==="gift"){if(!giftOpen&&giftLid){giftOpen=true;
   if(window.gsap)gsap.to(giftLid.rotation,{x:-1.9,duration:.7,ease:"back.out(1.5)"});
   else giftLid.rotation.x=-1.9;}
  if(cfg.sections.secret!==false)setTimeout(showSurprise,400);}
 else if(key==="tree"){fireworks();
  if(cfg.sections.final!==false)setTimeout(()=>openPanel("finalPanel"),650);}
 else if(key==="sleigh"&&sleigh){sleighWave=2.6;bellSound();fireworks();
  hintState.sleigh.done=true;
  burst(sleigh.position.clone().add(new THREE.Vector3(0,2.2,0)),0xf4c95d,70);
  toast("Ho ho ho! Merry Christmas, "+cfg.to+"!");}}
function updateHints(){
 if(!entered||typeof THREE==="undefined"||!camera||!avatar)return;
 if(!sleighLanded){HINT_DEFS.forEach(d=>{const h=hintState[d.key];if(h)h.el.style.opacity="0";});
  const lp0=$("#lookPrompt");if(lp0)lp0.hidden=true;lookKey=null;return;}
 if(!_hv)_hv=new THREE.Vector3();
 let nearest=null,nearestDist=3.4;
 const cands=[];
 HINT_DEFS.forEach(d=>{
  const h=hintState[d.key];if(!h)return;
  if(!h.enabled||(h.done&&!d.keep)){h.el.style.opacity="0";return;}
  if(d.sleigh){
   if(!sleigh||!sleigh.visible||!sleighLanded){h.el.style.opacity="0";return;}
   _hv.copy(sleigh.position);_hv.y+=3.6;
  }else _hv.set(d.pos[0],d.pos[1],d.pos[2]);
  const dist=Math.hypot(avatar.position.x-_hv.x,avatar.position.z-_hv.z);
  if(dist<nearestDist){nearestDist=dist;nearest=d;}
  _hv.project(camera);
  if(_hv.z>1||_hv.z<-1||_hv.x<-1.02||_hv.x>1.02||_hv.y>1.02||_hv.y<-1.02){h.el.style.opacity="0";return;}
  const x=(_hv.x*.5+.5)*innerWidth, y=(-_hv.y*.5+.5)*innerHeight;
  /* HUD zones + screen edges — label wahan ghuse to gayab */
  if(y<104||y>innerHeight-96||x<64||x>innerWidth-64){h.el.style.opacity="0";return;}
  if(x<310&&y<150){h.el.style.opacity="0";return;}            /* top-left Memories/Guide */
  if(x>innerWidth-210&&y<150){h.el.style.opacity="0";return;} /* top-right icons */
  if(x<170&&y>innerHeight-190){h.el.style.opacity="0";return;} /* joystick zone */
  let op=1;
  if(h.done)op=.45;
  else if(dist<2.4)op=.55;
  else if(dist>24)op=.8;
  const edge=Math.min(x-64,innerWidth-64-x,y-104,innerHeight-96-y);
  if(edge<70)op*=Math.max(.15,edge/70);
  cands.push({h,x,y,dist,op});
 });
 /* sirf nearest 3, aur screen par takraaye to peeche wala chhupa do */
 cands.sort((a,b)=>a.dist-b.dist);
 const shown=[];
 cands.forEach((c,i)=>{
  if(i>=4||shown.some(o=>Math.abs(o.x-c.x)<104&&Math.abs(o.y-c.y)<46)){c.h.el.style.opacity="0";return;}
  shown.push(c);
  const sc=(c.dist<6?1.05:c.dist<14?0.95:.85);
  c.h.el.style.opacity=c.op;
  c.h.el.style.transform="translate("+c.x.toFixed(1)+"px,"+c.y.toFixed(1)+"px) translate(-50%,-100%) scale("+sc+")";
 });
 const lp=$("#lookPrompt");
 if(lp){const anyOpen=$$(".overlay").some(o=>!o.hidden);
  if(nearest&&!anyOpen){lookKey=nearest.key;$("#lookName").textContent=nearest.label;lp.hidden=false;}
  else{lookKey=null;lp.hidden=true;}}}
/* ---------- Music: sirf music.mp3, halki awaaz, mute/volume option nahi ---------- */
let audioCtx=null,musicStarted=false;
function setMusic(on){if(!on||musicStarted)return;musicStarted=true;
 const ca=$("#customAudio");ca.volume=.25;ca.loop=true;
 try{const AC=window.AudioContext||window.webkitAudioContext;
  if(AC&&!ca._gainRouted){audioCtx=audioCtx||new AC();
   const src=audioCtx.createMediaElementSource(ca);
   const g=audioCtx.createGain();g.gain.value=.25;
   src.connect(g);g.connect(audioCtx.destination);ca._gainRouted=true;ca.volume=1;}
  if(audioCtx&&audioCtx.state==="suspended")audioCtx.resume();}catch(e){}
 ca.play().catch(()=>{musicStarted=false;});}
/* ---------- Snow globe (2D canvas) ---------- */
let globeFlakes=[],globeRunning=false;
function startGlobe(){const c=$("#globeCanvas"),x=c.getContext("2d");
 if(!globeFlakes.length)for(let i=0;i<140;i++)globeFlakes.push({x:Math.random()*300,y:Math.random()*300,r:1+Math.random()*2.6,s:.4+Math.random()*1.4,ph:Math.random()*6});
 if(globeRunning)return;globeRunning=true;
 (function draw(t){if($("#globePanel").hidden){globeRunning=false;return;}
  x.clearRect(0,0,300,300);
  x.fillStyle="#0e2a52";x.beginPath();x.arc(150,150,148,0,7);x.fill();
  x.fillStyle="#eaf4ff";x.beginPath();x.ellipse(150,268,150,44,0,0,7);x.fill();
  x.fillStyle="#14532d";[0,1,2].forEach(k=>{const w=92-k*22,y=150+k*34;
   x.beginPath();x.moveTo(150,y-58);x.lineTo(150-w/2,y+18);x.lineTo(150+w/2,y+18);x.closePath();x.fill();});
  x.fillStyle="#6b4426";x.fillRect(143,238,14,20);
  x.fillStyle="#f4c95d";x.beginPath();x.arc(150,86,7,0,7);x.fill();
  ["#e63946","#f4c95d","#38b6ff","#ff5d8f"].forEach((c,k)=>{x.fillStyle=c;
   for(let j=0;j<4;j++){x.beginPath();x.arc(126+((k*17+j*23)%52),132+j*30,4,0,7);x.fill();}});
  x.fillStyle="#ffffff";x.beginPath();x.arc(78,238,20,0,7);x.fill();
  x.beginPath();x.arc(78,208,14,0,7);x.fill();
  x.fillStyle="#22242e";x.fillRect(64,192,28,5);x.fillRect(69,176,18,17);
  x.fillStyle="#b81f2d";x.fillRect(206,224,36,32);x.fillStyle="#f4c95d";
  x.fillRect(220,224,8,32);x.fillRect(206,236,36,7);
  x.fillStyle="#fff";globeFlakes.forEach(f=>{f.y+=f.s;f.x+=Math.sin(t/700+f.ph)*.5;
   if(f.y>300){f.y=-4;f.x=Math.random()*300;}x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill();});
  requestAnimationFrame(draw);})(0);}
$("#shakeBtn").onclick=()=>{globeFlakes.forEach(f=>{f.y=Math.random()*160;f.s=1+Math.random()*2.4;});startGlobe();};

/* ---------- Dashboard ---------- */
function fillDash(){const sel=$("#profileSel");const names=Object.keys(profiles);
 sel.innerHTML=names.length?names.map(n=>`<option ${n===activeName?"selected":""}>${n}</option>`).join(""):`<option value="">(no profile yet)</option>`;
 $("#f_to").value=cfg.to;$("#f_from").value=cfg.from;$("#f_message").value=cfg.message;
 $("#f_letter").value=cfg.letter;$("#f_final").value=cfg.final;
 $("#f_surprises").value=cfg.surprises.join("\n");$("#f_theme").value=cfg.theme;$("#f_character").value=cfg.character||"couple";
 ["letter","gallery","globe","secret","final","wish"].forEach(k=>$("#s_"+k).checked=cfg.sections[k]!==false);
 renderThumbs();}
function renderThumbs(){$("#photoThumbs").innerHTML=cfg.photos.map((p,i)=>
 `<figure><img src="${p}" alt=""><button data-del="${i}" aria-label="Remove photo">✕</button></figure>`).join("");
 $$("#photoThumbs [data-del]").forEach(b=>b.onclick=()=>{cfg.photos.splice(+b.dataset.del,1);renderThumbs();});}
function readDash(){cfg.to=$("#f_to").value.trim()||"Eish";cfg.from=$("#f_from").value.trim()||"Aman";
 cfg.message=$("#f_message").value;cfg.letter=$("#f_letter").value;cfg.final=$("#f_final").value;
 cfg.surprises=$("#f_surprises").value.split("\n").filter(Boolean);
 cfg.theme=$("#f_theme").value;cfg.character=$("#f_character").value;
 ["letter","gallery","globe","secret","final","wish"].forEach(k=>cfg.sections[k]=$("#s_"+k).checked);}
function persist(){if(!activeName)activeName=cfg.to;profiles[activeName]=structuredClone(cfg);
 localStorage.setItem(LS_ACTIVE,activeName);
 if(!saveProfiles(profiles))toast("The photos are too large to save in this browser. Please use fewer or smaller photos.");}
function openDashboard(){fillDash();openPanel("dashPanel");}
$("#saveBtn").onclick=()=>{readDash();if(!activeName||profiles[activeName]===undefined)activeName=cfg.to;
 persist();applyCfg();fillDash();toast("Saved. This is your live preview — close the panel to see it.");};
$("#newProfile").onclick=()=>{readDash();persist();
 const name=prompt("New profile name (her name)?");if(!name)return;
 activeName=name.trim();cfg=mergeCfg(DEFAULTS,{to:activeName});persist();applyCfg();fillDash();
 toast("New profile created for "+activeName);};
$("#delProfile").onclick=()=>{if(!activeName||!profiles[activeName])return;
 if(!confirm("Delete the profile for "+activeName+"?"))return;
 delete profiles[activeName];saveProfiles(profiles);
 activeName=Object.keys(profiles)[0]||"";localStorage.setItem(LS_ACTIVE,activeName);
 cfg=activeName?mergeCfg(DEFAULTS,profiles[activeName]):structuredClone(DEFAULTS);
 applyCfg();fillDash();toast("Profile deleted.");};
$("#profileSel").onchange=e=>{readDash();persist();activeName=e.target.value;
 if(profiles[activeName])cfg=mergeCfg(DEFAULTS,profiles[activeName]);
 localStorage.setItem(LS_ACTIVE,activeName);applyCfg();fillDash();
 toast("Opened the profile for "+activeName+".");};
$("#copyLink").onclick=async()=>{readDash();persist();applyCfg();
 const base=location.origin+location.pathname;
 let link=base+"?to="+encodeURIComponent(cfg.to)+"&from="+encodeURIComponent(cfg.from)+"&theme="+cfg.theme+"&character="+(cfg.character||"couple");
 const full={...cfg};let encoded=btoa(unescape(encodeURIComponent(JSON.stringify(full))));
 if(encoded.length<6000)link=base+"#c="+encoded;
 else{delete full.photos;encoded=btoa(unescape(encodeURIComponent(JSON.stringify(full))));
  link=base+"#c="+encoded;toast("Link copied — the photos were too large for the link, so they stay only in your browser.");}
 try{await navigator.clipboard.writeText(link);if(encoded.length<6000)toast("Link for "+cfg.to+" copied!");}
 catch(e){prompt("Copy this link:",link);}};
$("#f_photos").onchange=e=>{const files=[...e.target.files].slice(0,6-cfg.photos.length);
 files.forEach(file=>{const img=new Image();const url=URL.createObjectURL(file);
  img.onload=()=>{const scale=Math.min(1,800/Math.max(img.width,img.height));
   const c=document.createElement("canvas");c.width=img.width*scale;c.height=img.height*scale;
   c.getContext("2d").drawImage(img,0,0,c.width,c.height);
   cfg.photos.push(c.toDataURL("image/jpeg",.78));URL.revokeObjectURL(url);renderThumbs();renderGallery();};
  img.src=url;});
 if(e.target.files.length>files.length)toast("You can add up to 6 photos.");};

/* ---------- 3D Village (Three.js) — realistic procedural edition ---------- */
let scene,camera,renderer,avatar,avatarFill=null,snow,snowLayers=[],glowPts,giftLid,giftGroup,bigTree,entered=false,introT=0;
const clock={last:performance.now()};
const moveVec={x:0,z:0};const keys={};
const bursts=[];const smokePuffs=[];const flickerLights=[];let auroraMats=[],pondStreaks=[],treeGlow=null;
const isMobile=matchMedia("(pointer:coarse)").matches||Math.min(innerWidth,innerHeight)<560;
/* seeded random — har load par wahi khoobsurat gaon */
let _seed=20261225;
function rnd(){_seed|=0;_seed=_seed+0x6D2B79F5|0;let t=Math.imul(_seed^_seed>>>15,1|_seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}
function rr(a,b){return a+rnd()*(b-a);}
function pick(arr){return arr[Math.floor(rnd()*arr.length)];}

/* ----- procedural canvas textures (koi bahar ki photo nahi) ----- */
function makeTex(w,h,draw,rx=1,ry=1){const c=document.createElement("canvas");c.width=w;c.height=h;
 draw(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);
 t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(16,(typeof renderer!=="undefined"&&renderer)?renderer.capabilities.getMaxAnisotropy():4);return t;}
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 r=Math.min(255,Math.max(0,Math.round(r*f)));g=Math.min(255,Math.max(0,Math.round(g*f)));b=Math.min(255,Math.max(0,Math.round(b*f)));
 return `rgb(${r},${g},${b})`;}
const _woodCache={};
function woodTex(base,planks=6,horizontal=true){const key=base+planks+horizontal;
 if(_woodCache[key])return _woodCache[key];
 const t=makeTex(256,256,(x,w,h)=>{
 x.fillStyle=base;x.fillRect(0,0,w,h);const ph=h/planks;
 for(let i=0;i<planks;i++){x.fillStyle=shade(base,rr(.82,1.14));
  if(horizontal)x.fillRect(0,i*ph,w,ph);else x.fillRect(i*ph,0,ph,h);
  x.strokeStyle="rgba(30,16,8,.55)";x.lineWidth=2;x.beginPath();
  if(horizontal){x.moveTo(0,i*ph);x.lineTo(w,i*ph);}else{x.moveTo(i*ph,0);x.lineTo(i*ph,h);}x.stroke();
  for(let g=0;g<26;g++){x.strokeStyle=`rgba(40,20,8,${rr(.05,.2)})`;x.lineWidth=1;x.beginPath();
   if(horizontal){const y=i*ph+rr(2,ph-2);x.moveTo(0,y);x.bezierCurveTo(w*.3,y+rr(-3,3),w*.7,y+rr(-3,3),w,y);}
   else{const xx=i*ph+rr(2,ph-2);x.moveTo(xx,0);x.bezierCurveTo(xx+rr(-3,3),h*.3,xx+rr(-3,3),h*.7,xx,h);}x.stroke();}
  if(rnd()<.7){const kx=rr(20,w-20),ky=horizontal?i*ph+ph/2:rr(20,h-20);
   x.strokeStyle="rgba(35,18,8,.5)";for(let k=1;k<4;k++){x.beginPath();x.ellipse(kx,ky,k*3,k*2,0,0,7);x.stroke();}}}
 for(let i=0;i<900;i++){x.fillStyle=`rgba(255,255,255,${rr(.01,.05)})`;x.fillRect(rr(0,w),rr(0,h),2,2);}},1,1);
 _woodCache[key]=t;return t;}
const _brickCache={};
function brickTex(base){if(_brickCache[base])return _brickCache[base];
 const t=makeTex(256,256,(x,w,h)=>{
 x.fillStyle="#b8a894";x.fillRect(0,0,w,h);const bh=22,bw=62;
 for(let row=0;row<h/bh;row++){const off=(row%2)*bw/2;
  for(let col=-1;col<w/bw+1;col++){x.fillStyle=shade(base,rr(.78,1.18));
   x.fillRect(col*bw+off+2,row*bh+2,bw-4,bh-4);
   x.fillStyle="rgba(255,255,255,.10)";x.fillRect(col*bw+off+2,row*bh+2,bw-4,3);
   x.fillStyle="rgba(0,0,0,.16)";x.fillRect(col*bw+off+2,row*bh+bh-5,bw-4,3);}}
 for(let i=0;i<1600;i++){x.fillStyle=`rgba(0,0,0,${rr(.02,.1)})`;x.fillRect(rr(0,w),rr(0,h),2,2);}});
 _brickCache[base]=t;return t;}
function stoneTex(){return makeTex(256,256,(x,w,h)=>{
 x.fillStyle="#6d7480";x.fillRect(0,0,w,h);
 for(let i=0;i<70;i++){const cx=rr(0,w),cy=rr(0,h),r=rr(14,38);
  x.fillStyle=shade("#7d8593",rr(.75,1.2));x.beginPath();
  for(let a=0;a<7;a++){const ang=a/7*Math.PI*2,rad=r*rr(.7,1.05);
   const px=cx+Math.cos(ang)*rad,py=cy+Math.sin(ang)*rad*.72;a?x.lineTo(px,py):x.moveTo(px,py);}
  x.closePath();x.fill();x.strokeStyle="rgba(35,40,50,.6)";x.stroke();
  x.fillStyle="rgba(255,255,255,.13)";x.beginPath();x.ellipse(cx-r*.25,cy-r*.3,r*.45,r*.18,-.5,0,7);x.fill();}});}
const _shingleCache={};
function shingleTex(base){if(_shingleCache[base])return _shingleCache[base];
 const t=makeTex(256,256,(x,w,h)=>{
 x.fillStyle=shade(base,.8);x.fillRect(0,0,w,h);const rh=30,sw=42;
 for(let row=0;row<h/rh+1;row++){const off=(row%2)*sw/2;
  for(let col=-1;col<w/sw+1;col++){x.fillStyle=shade(base,rr(.8,1.16));
   x.beginPath();x.moveTo(col*sw+off,row*rh);x.lineTo(col*sw+off+sw,row*rh);
   x.lineTo(col*sw+off+sw,row*rh+rh-6);x.quadraticCurveTo(col*sw+off+sw/2,row*rh+rh+5,col*sw+off,row*rh+rh-6);
   x.closePath();x.fill();x.strokeStyle="rgba(0,0,0,.4)";x.stroke();
   x.fillStyle="rgba(255,255,255,.08)";x.fillRect(col*sw+off+3,row*rh+2,sw-6,3);}}
 for(let i=0;i<500;i++){x.fillStyle=`rgba(255,255,255,${rr(.03,.13)})`;x.fillRect(rr(0,w),rr(0,h),rr(2,7),2);}});
 _shingleCache[base]=t;return t;}
function snowTex(){return makeTex(512,512,(x,w,h)=>{
 const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#fbf7ff");g.addColorStop(.55,"#eee9fb");g.addColorStop(1,"#e3e2f6");
 x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<90;i++){x.fillStyle=`rgba(${205+rr(0,35)|0},${190+rr(0,30)|0},235,${rr(.04,.12)})`;
  x.beginPath();x.ellipse(rr(0,w),rr(0,h),rr(24,95),rr(8,30),rr(0,3),0,7);x.fill();}
 for(let i=0;i<5200;i++){const a=rr(.04,.5);x.fillStyle=rnd()<.16?`rgba(255,255,255,${a+.25})`:`rgba(165,190,228,${a})`;
  x.fillRect(rr(0,w),rr(0,h),rr(1,2.6),rr(1,2.6));}
 for(let i=0;i<130;i++){x.fillStyle=`rgba(255,255,255,${rr(.55,.95)})`;const px=rr(0,w),py=rr(0,h);
  x.fillRect(px-3,py,7,1);x.fillRect(px,py-3,1,7);}},16,16);}
function pathTex(){return makeTex(256,256,(x,w,h)=>{
 const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#eef4fc");g.addColorStop(1,"#dde9f7");
 x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<64;i++){const cx=rr(0,w),cy=rr(0,h),r=rr(16,34);
  x.fillStyle=shade("#a7b4c6",rr(.85,1.12));x.globalAlpha=rr(.16,.3);
  x.beginPath();x.ellipse(cx,cy,r,r*.72,rr(0,3),0,7);x.fill();
  x.globalAlpha=rr(.18,.34);x.strokeStyle="#7e90a9";x.lineWidth=2;x.stroke();
  x.globalAlpha=1;x.fillStyle="rgba(255,255,255,.5)";
  x.beginPath();x.ellipse(cx-r*.18,cy-r*.3,r*.62,r*.3,-.4,0,7);x.fill();}
 for(let i=0;i<46;i++){x.fillStyle=`rgba(255,255,255,${rr(.25,.6)})`;
  x.beginPath();x.ellipse(rr(0,w),rr(0,h),rr(14,44),rr(5,14),rr(0,3),0,7);x.fill();}
 for(let i=0;i<2400;i++){x.fillStyle=`rgba(255,255,255,${rr(.2,.7)})`;x.fillRect(rr(0,w),rr(0,h),2,2);}
 for(let i=0;i<500;i++){x.fillStyle=`rgba(150,175,210,${rr(.08,.25)})`;x.fillRect(rr(0,w),rr(0,h),2,2);}},1,1);}
function foliageTex(){return makeTex(256,256,(x,w,h)=>{
 x.fillStyle="#0e3d24";x.fillRect(0,0,w,h);
 for(let i=0;i<9500;i++){const px=rr(0,w),py=rr(0,h),a=rr(.7,2.4),l=rr(5,13);
  x.strokeStyle=pick(["#14532d","#1a6b3a","#0a2e1a","#237a44","#2e8b57"]);
  x.globalAlpha=rr(.35,.95);x.lineWidth=rr(.7,1.7);x.beginPath();x.moveTo(px,py);
  x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke();}
 x.globalAlpha=1;
 for(let i=0;i<260;i++){x.fillStyle=`rgba(240,248,255,${rr(.1,.42)})`;x.fillRect(rr(0,w),rr(0,h),rr(2,6),2);}},3,2);}
function iceTex(){return makeTex(256,256,(x,w,h)=>{
 const g=x.createRadialGradient(w*.38,h*.35,10,w/2,h/2,w*.72);
 g.addColorStop(0,"#9fd4ef");g.addColorStop(.5,"#4d86b8");g.addColorStop(1,"#224e7d");
 x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<42;i++){x.strokeStyle=`rgba(235,248,255,${rr(.18,.55)})`;x.lineWidth=rr(.6,1.8);
  let px=rr(0,w),py=rr(0,h);x.beginPath();x.moveTo(px,py);
  for(let s=0;s<5;s++){px+=rr(-42,42);py+=rr(-30,30);x.lineTo(px,py);}x.stroke();}
 for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${rr(.08,.3)})`;
  x.beginPath();x.ellipse(rr(0,w),rr(0,h),rr(8,38),rr(3,10),rr(0,3),0,7);x.fill();}});}
function wrapTex(){return makeTex(256,256,(x,w,h)=>{
 x.fillStyle="#b81f2d";x.fillRect(0,0,w,h);
 x.strokeStyle="rgba(244,201,93,.5)";x.lineWidth=9;
 for(let i=-4;i<9;i++){x.beginPath();x.moveTo(i*44,h+10);x.lineTo(i*44+120,-10);x.stroke();}
 for(let i=0;i<90;i++){x.fillStyle=`rgba(255,235,180,${rr(.35,.9)})`;
  x.beginPath();x.arc(rr(0,w),rr(0,h),rr(1.5,3.4),0,7);x.fill();}});}
function windowTex(){const t=makeTex(256,256,(x,w,h)=>{
 x.clearRect(0,0,w,h);
 /* shutters */
 [8,w-58].forEach(sx=>{x.fillStyle="#31556b";x.fillRect(sx,28,50,196);
  x.strokeStyle="rgba(10,25,40,.65)";x.lineWidth=3;x.strokeRect(sx,28,50,196);
  x.strokeStyle="rgba(255,255,255,.16)";x.lineWidth=2;
  for(let i=0;i<9;i++){x.beginPath();x.moveTo(sx+5,48+i*20);x.lineTo(sx+45,40+i*20);x.stroke();}});
 /* frame */
 x.fillStyle="#4a2e1c";x.fillRect(62,18,132,216);
 x.fillStyle="#6b4426";x.fillRect(68,24,120,204);
 /* warm glass */
 const g=x.createRadialGradient(128,104,8,128,126,118);
 g.addColorStop(0,"#fff3c4");g.addColorStop(.55,"#ffc95e");g.addColorStop(1,"#dd7c1d");
 x.fillStyle=g;x.fillRect(76,32,104,188);
 x.fillStyle="rgba(120,52,16,.30)";x.beginPath();x.ellipse(128,226,38,44,0,Math.PI,0);x.fill();
 x.fillStyle="rgba(255,255,255,.18)";x.beginPath();x.moveTo(82,220);x.lineTo(132,32);x.lineTo(156,32);x.lineTo(112,220);x.fill();
 /* mullions */
 x.fillStyle="#4a2e1c";x.fillRect(124,32,8,188);x.fillRect(76,122,104,8);
 x.strokeStyle="rgba(255,220,150,.5)";x.lineWidth=2;x.strokeRect(76,32,104,188);
 /* snowy sill */
 x.fillStyle="#f2f7ff";x.beginPath();x.ellipse(128,238,86,13,0,0,7);x.fill();
 x.fillStyle="rgba(170,198,235,.5)";x.beginPath();x.ellipse(128,243,80,8,0,0,7);x.fill();
 for(let i=0;i<120;i++){x.fillStyle=`rgba(255,255,255,${rr(.1,.4)})`;x.fillRect(rr(70,186),rr(28,224),2,2);}});
 t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t;}
function moonTex(){const t=makeTex(256,256,(x,w,h)=>{
 const g=x.createRadialGradient(w*.4,h*.38,10,w/2,h/2,w/2);
 g.addColorStop(0,"#fffbe8");g.addColorStop(.8,"#f3e5bb");g.addColorStop(1,"#d9c48f");
 x.fillStyle=g;x.beginPath();x.arc(w/2,h/2,w/2,0,7);x.fill();
 for(let i=0;i<46;i++){const a=rr(0,6.28),d=rr(0,w*.4),px=w/2+Math.cos(a)*d,py=h/2+Math.sin(a)*d,r=rr(4,20);
  x.fillStyle=`rgba(178,155,105,${rr(.12,.34)})`;x.beginPath();x.arc(px,py,r,0,7);x.fill();
  x.strokeStyle="rgba(255,255,255,.28)";x.beginPath();x.arc(px-r*.2,py-r*.2,r*.82,3.4,5.4);x.stroke();}});
 t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t;}
function radialTex(inner,outer){const c=document.createElement("canvas");c.width=c.height=128;
 const x=c.getContext("2d");const g=x.createRadialGradient(64,64,2,64,64,62);
 g.addColorStop(0,inner);g.addColorStop(1,outer);x.fillStyle=g;x.fillRect(0,0,128,128);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
let TEX=null;
function buildTextures(){TEX={
 snow:snowTex(),path:pathTex(),foliage:foliageTex(),stone:stoneTex(),ice:iceTex(),wrap:wrapTex(),
 window:windowTex(),moon:moonTex(),
 glow:radialTex("rgba(255,214,140,.95)","rgba(255,160,60,0)"),
 halo:radialTex("rgba(220,235,255,.8)","rgba(160,190,255,0)"),
 smoke:radialTex("rgba(235,240,248,.55)","rgba(220,228,240,0)"),
 flake:radialTex("rgba(255,255,255,1)","rgba(255,255,255,0)"),
 bark:woodTex("#4a2e1c",9,false),door:woodTex("#5b3421",5,false)};}
function std(o){return new THREE.MeshStandardMaterial(o);}
function texMat(tex,rough=.88,extra={}){return std({map:tex,roughness:rough,...extra});}
function plain(c,r=.85,extra={}){return std({color:c,roughness:r,...extra});}
function shadowed(m,cast=true,recv=true){m.castShadow=cast;m.receiveShadow=recv;return m;}
function box(w,h,d,material,x=0,y=0,z=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
 m.position.set(x,y,z);return shadowed(m);}
function jitter(geo,amt,freq=1.6){const p=geo.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const n=Math.sin(x*freq*2.1+y*1.7)*Math.cos(z*freq*1.9-y)*amt+Math.sin((x+z)*freq*3.7)*amt*.45;
  const len=Math.hypot(x,z)||1;p.setX(i,x+x/len*n);p.setZ(i,z+z/len*n);}
 geo.computeVertexNormals();return geo;}
function glowSprite(scale,opacity=.5,tex){const s=new THREE.Sprite(new THREE.SpriteMaterial({
 map:tex||TEX.glow,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending}));
 s.scale.setScalar(scale);s.userData.noShadow=true;return s;}

/* instanced collectors — bulbs / ornaments / icicles / snow patches */
const inst={bulb:[],orn:[],icicle:[],patch:[],post:[],cap:[]};
function pushInst(kind,group,local,color,scale=1,rotY=0){
 /* group ki final position baad mein set hoti hai — world pos finalize par niklega */
 inst[kind].push({group,local:local.clone(),color,scale,rotY});}
function finalizeInstanced(){
 const defs={
  bulb:[new THREE.SphereGeometry(.075,10,10),new THREE.MeshBasicMaterial({color:0xffffff})],
  orn:[new THREE.SphereGeometry(.13,14,14),std({color:0xffffff,roughness:.22,metalness:.85})],
  icicle:[new THREE.ConeGeometry(.055,.5,7),std({color:0xcfeaff,roughness:.15,metalness:.05,transparent:true,opacity:.82})],
  patch:[new THREE.SphereGeometry(.5,12,8),std({map:TEX.snow,roughness:.97,transparent:true,opacity:.62})],
  post:[new THREE.BoxGeometry(.14,1.05,.14),texMat(TEX.bark,.92)],
  cap:[new THREE.BoxGeometry(.2,.09,.2),texMat(TEX.snow,.95)]};
 for(const kind in defs){const list=inst[kind];if(!list.length)continue;
  const [geo,material]=defs[kind];const im=new THREE.InstancedMesh(geo,material,list.length);
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),col=new THREE.Color();
  list.forEach((it,i)=>{it.group.updateMatrixWorld(true);
   const wp=it.local.clone().applyMatrix4(it.group.matrixWorld);
   e.set(kind==="icicle"?Math.PI:0,(it.rotY||0)+it.group.rotation.y,0);q.setFromEuler(e);
   const s=it.scale;m4.compose(wp,q,new THREE.Vector3(s,kind==="patch"?s*.16:s,s));
   im.setMatrixAt(i,m4);if(it.color)im.setColorAt(i,col.set(it.color));});
  im.castShadow=kind==="post";im.receiveShadow=true;im.userData.noShadow=kind==="bulb";
  scene.add(im);}}
const BULB_COLS=[0xffd27a,0xff6b6b,0x6bcbff,0xff9de2,0x9dffb0,0xffe9a8];

function garland(group,points,bulbs=true){const curve=new THREE.CatmullRomCurve3(points);
 const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,32,.026,6),
  std({map:TEX.foliage,color:0x9fd8ae,roughness:.95}));
 tube.castShadow=true;group.add(tube);
 if(bulbs)for(let i=0;i<=14;i++){const p=curve.getPoint(i/14);p.y-=.1;
  pushInst("bulb",group,p,BULB_COLS[i%BULB_COLS.length],rr(.85,1.15));}
 return curve;}
function wreath(r=.34){const g=new THREE.Group();
 const ring=new THREE.Mesh(new THREE.TorusGeometry(r,r*.34,10,26),
  std({map:TEX.foliage,color:0xbfe6c8,roughness:.95}));
 ring.castShadow=true;g.add(ring);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;
  pushInst("orn",g,new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*r,r*.3),
   pick([0xd7263d,0xf4c95d]),.36);}
 const bow=new THREE.Mesh(new THREE.ConeGeometry(.11,.2,4),plain(0xd7263d,.5));
 bow.position.y=-r-.08;bow.rotation.z=Math.PI;g.add(bow);return g;}
function windowUnit(w=.92,h=1.12,withWreath=false){const g=new THREE.Group();
 const plane=new THREE.Mesh(new THREE.PlaneGeometry(w+.98,h+.42),
  new THREE.MeshBasicMaterial({map:TEX.window,transparent:true}));
 plane.userData.noShadow=true;g.add(plane);
 const back=box(w+.2,h+.2,.08,texMat(TEX.door,.85),0,0,-.05);g.add(back);
 if(withWreath){const glow=glowSprite(2.2,.3);glow.position.z=.32;g.add(glow);
  const wr=wreath(.19);wr.position.set(0,h/2+.4,.1);g.add(wr);}
 return g;}

const smokeOrigins=[];
function house(x,z,ry,wallBase,roofBase,opts={}){const g=new THREE.Group();
 const W=opts.w||4.3,D=opts.d||3.9,H=opts.h||3.05;
 const wallTex=opts.brick?brickTex(wallBase):woodTex(wallBase,7,true);
 const wallMat=texMat(wallTex,.9,{bumpMap:wallTex,bumpScale:.55});
 const roofTex=shingleTex(roofBase);const roofMat=texMat(roofTex,.94,{bumpMap:roofTex,bumpScale:.7});
 const snowMat=texMat(TEX.snow,.96);
 const trimMat=texMat(TEX.door,.85);
 /* foundation + body */
 g.add(box(W+.35,.55,D+.35,texMat(TEX.stone,.95),0,.27,0));
 const body=box(W,H,D,wallMat,0,H/2+.42,0);g.add(body);
 const topY=H+.42;
 /* corner posts + beams */
 g.add(box(W+.16,.22,D+.16,trimMat,0,topY-.05,0));
 /* gables */
 const roofH=opts.roofH||1.95,over=.5;
 const shape=new THREE.Shape();shape.moveTo(-W/2,0);shape.lineTo(W/2,0);shape.lineTo(0,roofH);shape.closePath();
 [-1,1].forEach(s=>{const gab=new THREE.Mesh(new THREE.ShapeGeometry(shape),
   std({map:wallTex,color:0xd8c8b8,roughness:.92,side:THREE.DoubleSide}));
  gab.position.set(0,topY,s*(D/2-.02));gab.castShadow=true;gab.receiveShadow=true;g.add(gab);
  if(s>0){const circ=windowUnit(.52,.62);circ.scale.setScalar(.72);
   circ.position.set(0,topY+roofH*.42,s*(D/2+.06));g.add(circ);}});
 /* roof slabs + snow */
 const halfW=W/2+over,slope=Math.hypot(halfW,roofH),ang=Math.atan2(roofH,halfW);
 [-1,1].forEach(s=>{const slab=box(slope+.25,.17,D+.85,roofMat,s*halfW/2,topY+roofH/2,0);
  slab.rotation.z=-s*ang;g.add(slab);
  const snowSlab=box(slope-.1,.15,D+.92,snowMat,s*(halfW/2-.04),topY+roofH/2+.16,0);
  snowSlab.rotation.z=-s*ang;g.add(snowSlab);
  /* icicles on front/back eave edge */
  for(let i=0;i<9;i++){const t=i/8,ix=s*(halfW-.15-t*halfW*.55),iy=topY+.18+t*roofH*.55;
   pushInst("icicle",g,new THREE.Vector3(ix,iy-.22,D/2+.42),0xd8f2ff,rr(.7,1.5));}});
 const ridge=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,D+.95,12),snowMat);
 ridge.rotation.x=Math.PI/2;ridge.position.y=topY+roofH+.17;shadowed(ridge);g.add(ridge);
 /* chimney + smoke */
 const chX=W*.27,chZ=-D*.18;
 g.add(box(.72,2.1,.72,texMat(TEX.stone,.95),chX,topY+roofH-.35,chZ));
 g.add(box(.92,.18,.92,texMat(TEX.stone,.95),chX,topY+roofH+.72,chZ));
 g.add(box(.96,.14,.96,snowMat,chX,topY+roofH+.86,chZ));
 smokeOrigins.push({group:g,local:new THREE.Vector3(chX,topY+roofH+1,chZ)});
 /* door + porch */
 const doorG=new THREE.Group();doorG.position.set(opts.doorX||0,.42,D/2+.03);
 doorG.add(box(1.16,2.14,.12,trimMat,0,1.07,0));
 const door=box(.94,1.96,.1,texMat(TEX.door,.82),0,.98,.05);doorG.add(door);
 const knob=new THREE.Mesh(new THREE.SphereGeometry(.06,10,10),
  std({color:0xf4c95d,roughness:.25,metalness:.9}));
 knob.position.set(.34,1,.14);doorG.add(knob);
 const wr=wreath(.36);wr.position.set(0,1.48,.16);doorG.add(wr);
 const lantern=new THREE.Mesh(new THREE.SphereGeometry(.13,12,12),
  new THREE.MeshBasicMaterial({color:0xffdf9e}));
 lantern.position.set(.82,1.86,.22);lantern.userData.noShadow=true;doorG.add(lantern);
 const lg=glowSprite(1.25,.5);lg.position.copy(lantern.position);doorG.add(lg);
 g.add(doorG);
 g.add(box(1.7,.18,.85,texMat(TEX.stone,.95),opts.doorX||0,.32,D/2+.48));
 g.add(box(1.5,.12,.6,snowMat,opts.doorX||0,.45,D/2+.5));
 /* windows front + sides */
 const wy=topY-1.05;
 [-W*.3,W*.3].forEach(wx=>{if(Math.abs(wx-(opts.doorX||0))<.95)return;
  const win=windowUnit(.92,1.12,true);win.position.set(wx,wy,D/2+.07);g.add(win);});
 {const s=x<0?1:-1;const win=windowUnit(.8,1);win.position.set(s*(W/2+.07),wy,-.35);
  win.rotation.y=s*Math.PI/2;g.add(win);}
 /* garland with bulbs across the front eave */
 const gp=[];for(let i=0;i<=6;i++){const t=i/6;
  gp.push(new THREE.Vector3(-W/2+.15+t*(W-.3),topY-.28-Math.sin(t*Math.PI)*.34,D/2+.3));}
 garland(g,gp);
 /* snow drifts against walls */
 for(let i=0;i<7;i++){const sx=rr(-W/2,W/2);
  pushInst("patch",g,new THREE.Vector3(sx,.1,D/2+rr(.25,.75)),0xffffff,rr(1.1,2.1));}
 /* warm window light spilling onto the snow */
 const spill=new THREE.Mesh(new THREE.PlaneGeometry(W*.95,3.4),
  new THREE.MeshBasicMaterial({map:TEX.glow,transparent:true,opacity:.30,depthWrite:false,blending:THREE.AdditiveBlending}));
 spill.rotation.x=-Math.PI/2;spill.position.set(0,.055,D/2+1.55);spill.userData.noShadow=true;g.add(spill);
 if(opts.light&&!isMobile){const l=new THREE.PointLight(0xffb45e,17,12,2);
  l.position.set(0,2.2,D/2+1.5);g.add(l);flickerLights.push({l,base:17,ph:rr(0,9)});}
 g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);return g;}

function pine(x,z,s=1,decorated=false){const g=new THREE.Group();
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.2*s,.34*s,1.5*s,10),texMat(TEX.bark,.95));
 trunk.position.y=.7*s;shadowed(trunk);g.add(trunk);
 for(let i=0;i<(decorated?5:0);i++){const root=new THREE.Mesh(new THREE.ConeGeometry(.16*s,.85*s,7),texMat(TEX.bark,.95));
  const a=i/5*Math.PI*2;root.position.set(Math.cos(a)*.42*s,.16*s,Math.sin(a)*.42*s);
  root.rotation.z=Math.cos(a)*1.15;root.rotation.x=-Math.sin(a)*1.15;shadowed(root);g.add(root);}
 const layers=decorated?7:5;
 const folMat=std({map:TEX.foliage,bumpMap:TEX.foliage,bumpScale:.8,roughness:.96,
  color:decorated?0xcfe8d2:0xa9c8b2});
 for(let i=0;i<layers;i++){const t=i/(layers-1);
  const rad=(2.25-t*1.55)*s,hgt=(2.05-t*.55)*s,y=(1.55+i*.78)*s;
  const geo=jitter(new THREE.ConeGeometry(rad,hgt,decorated?22:16,3),.09*s,2.2);
  const cone=new THREE.Mesh(geo,folMat);cone.position.y=y;cone.rotation.y=rr(0,6.28);
  shadowed(cone);g.add(cone);
  /* drooping branch skirt */
  const skirt=new THREE.Mesh(jitter(new THREE.ConeGeometry(rad*1.04,hgt*.42,decorated?22:16,2),.11*s,2.6),folMat);
  skirt.position.y=y-hgt*.34;skirt.rotation.y=rr(0,6.28);shadowed(skirt);g.add(skirt);
  /* snow dusting patches on this layer */
  const n=decorated?9:4;
  for(let j=0;j<n;j++){const a=rr(0,6.28),pr=rad*rr(.22,.72);
   pushInst("patch",g,new THREE.Vector3(Math.cos(a)*pr,y+hgt*.07,Math.sin(a)*pr),
    0xeaf2fd,rr(.34,.68)*s);}}
 const topY=(1.55+(layers-1)*.78)*s+1.05*s;
 if(decorated){
  /* spiral garland + bulbs + reflective ornaments */
  const pts=[];const turns=4.2;
  for(let i=0;i<=90;i++){const t=i/90,a=t*turns*Math.PI*2;
   const y=(1.25+t*5.1)*s,rad=(2.28-t*1.72)*s;
   pts.push(new THREE.Vector3(Math.cos(a)*rad,y,Math.sin(a)*rad));}
  const curve=new THREE.CatmullRomCurve3(pts);
  const rope=new THREE.Mesh(new THREE.TubeGeometry(curve,140,.035*s,6),
   std({color:0xf4c95d,roughness:.35,metalness:.75}));
  rope.castShadow=true;g.add(rope);
  for(let i=0;i<110;i++){const p=curve.getPoint(i/110);
   pushInst("bulb",g,p,BULB_COLS[i%BULB_COLS.length],rr(.9,1.35)*s);}
  const ornCols=[0xd7263d,0xf4c95d,0x2e9bdc,0xff7eb6,0x8e5bd6,0xe8eef7];
  for(let i=0;i<95;i++){const t=rnd(),a=rr(0,6.28);
   const y=(1.3+t*4.9)*s,rad=(2.3-t*1.7)*s;
   pushInst("orn",g,new THREE.Vector3(Math.cos(a)*rad,y,Math.sin(a)*rad),
    pick(ornCols),rr(.75,1.3)*s);}
  /* star — extruded, glowing */
  const starShape=new THREE.Shape();
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,rad=i%2?.24:.55;
   const px=Math.cos(a)*rad,py=Math.sin(a)*rad;i?starShape.lineTo(px,py):starShape.moveTo(px,py);}
  starShape.closePath();
  const star=new THREE.Mesh(new THREE.ExtrudeGeometry(starShape,{depth:.14,bevelEnabled:true,bevelSize:.03,bevelThickness:.03}),
   std({color:0xffe27a,emissive:0xffb52e,emissiveIntensity:1.6,roughness:.3,metalness:.4}));
  star.scale.setScalar(s);star.position.y=topY+.42*s;star.name="star";g.add(star);
  treeGlow=glowSprite(4.6*s,.55);treeGlow.position.y=topY+.42*s;g.add(treeGlow);
  const tl=new THREE.PointLight(0xffc978,55,27,2);tl.position.y=3.6*s;g.add(tl);
  flickerLights.push({l:tl,base:55,ph:2.2});
  /* snow mound + little presents at base */
  const mound=new THREE.Mesh(jitter(new THREE.SphereGeometry(2.75*s,24,14),.12*s,1.8),texMat(TEX.snow,.96));
  mound.scale.y=.24;mound.position.y=.02;shadowed(mound,false,true);g.add(mound);
  [[1.9,.7,.55,0x2e9bdc],[-1.8,1,.45,0x7b2d8b],[1.2,-1.7,.5,0x1d7a4f],[-1.5,-1.4,.4,0xd7263d]]
   .forEach(p=>{const pr=box(p[2]*s,p[2]*.8*s,p[2]*s,texMat(TEX.wrap,.5),p[0]*s,p[2]*.4*s,p[1]*s);
    pr.rotation.y=rr(0,1);g.add(pr);});
 }
 g.position.set(x,0,z);scene.add(g);return g;}

function stickArm(side){const arm=new THREE.Group();
 const mat=texMat(TEX.bark,.95);
 const main=new THREE.Mesh(new THREE.CylinderGeometry(.035,.055,.95,7),mat);
 main.position.y=.45;shadowed(main);arm.add(main);
 [[.72,.7],[.86,-.65]].forEach(f=>{const twig=new THREE.Mesh(new THREE.CylinderGeometry(.018,.03,.42,6),mat);
  twig.position.y=f[0];twig.rotation.z=f[1]*side;twig.position.x=Math.sin(f[1]*side)*.16;
  shadowed(twig);arm.add(twig);});
 arm.rotation.z=side*1.95;return arm;}
function snowman(x,z,s=1,faceRy=0){const g=new THREE.Group();
 const snowMat=std({map:TEX.snow,bumpMap:TEX.snow,bumpScale:.35,roughness:.92});
 const balls=[[.78,.72],[.54,1.72],[.37,2.52]];
 balls.forEach((p,i)=>{const geo=jitter(new THREE.SphereGeometry(p[0],26,20),.018,3);
  const b=new THREE.Mesh(geo,snowMat);b.position.y=p[1];b.scale.y=i===0?.92:1;
  shadowed(b);g.add(b);});
 const coal=plain(0x14161c,.45);
 [1.95,1.68,1.42].forEach(y=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.055,10,10),coal);
  c.position.set(0,y,.5-(1.95-y)*.16);g.add(c);});
 const nose=new THREE.Mesh(new THREE.ConeGeometry(.085,.58,10),plain(0xe8720c,.65));
 nose.rotation.x=Math.PI/2;nose.position.set(0,2.52,.5);shadowed(nose);g.add(nose);
 [-.13,.13].forEach(dx=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.048,10,10),coal);
  c.position.set(dx,2.68,.33);g.add(c);});
 for(let i=0;i<5;i++){const a=(i-2)*.32;
  const c=new THREE.Mesh(new THREE.SphereGeometry(.029,8,8),coal);
  c.position.set(Math.sin(a)*.17,2.425-Math.cos(a)*.045,.345);g.add(c);}
 [-1,1].forEach(side=>{const cheek=new THREE.Mesh(new THREE.CircleGeometry(.075,14),
   new THREE.MeshBasicMaterial({color:0xff9db0,transparent:true,opacity:.55}));
  cheek.position.set(side*.24,2.5,.3);cheek.rotation.y=side*.55;g.add(cheek);});
 const scarfMat=texMat(woodTex("#c81f36",7,true),.9);
 const scarf=new THREE.Mesh(new THREE.TorusGeometry(.35,.13,12,26),scarfMat);
 scarf.rotation.x=Math.PI/2;scarf.position.y=2.2;shadowed(scarf);g.add(scarf);
 const tail=box(.24,.78,.07,scarfMat,.3,1.82,.42);tail.rotation.z=.16;g.add(tail);
 for(let i=0;i<4;i++)g.add(box(.035,.16,.03,scarfMat,.22+i*.055,1.38,.44));
 const armL=stickArm(-1);armL.position.set(-.48,1.95,0);g.add(armL);
 const armR=stickArm(1);armR.position.set(.48,1.95,0);g.add(armR);
 g.userData.armL=armL;g.userData.armR=armR;
 g.scale.setScalar(s);g.position.set(x,0,z);g.rotation.y=faceRy;scene.add(g);return g;}

function lamp(x,z,withLight){const g=new THREE.Group();
 const iron=plain(0x1d2738,.45,{metalness:.65});
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.24,.34,.5,12),iron);
 base.position.y=.25;shadowed(base);g.add(base);
 const poleMat=iron.clone();poleMat.transparent=true;const pole=new THREE.Mesh(new THREE.CylinderGeometry(.055,.085,2.9,10),poleMat);poleFades.push({mat:poleMat,x,z});
 pole.position.y=1.85;shadowed(pole);g.add(pole);
 const collar=new THREE.Mesh(new THREE.TorusGeometry(.11,.035,8,16),iron);
 collar.rotation.x=Math.PI/2;collar.position.y=2.6;g.add(collar);
 const glass=new THREE.Mesh(new THREE.CylinderGeometry(.24,.3,.55,6),
  new THREE.MeshBasicMaterial({color:0xffdf9e}));
 glass.position.y=3.55;glass.userData.noShadow=true;g.add(glass);
 const cap=new THREE.Mesh(new THREE.ConeGeometry(.48,.42,6),iron);
 cap.position.y=4.02;shadowed(cap);g.add(cap);
 const snowCap=new THREE.Mesh(new THREE.ConeGeometry(.42,.24,6),texMat(TEX.snow,.96));
 snowCap.position.y=4.16;shadowed(snowCap);g.add(snowCap);
 const glow=glowSprite(2.9,.62);glow.position.y=3.55;g.add(glow);
 if(!isMobile){const halo2=glowSprite(5.4,.16);halo2.position.y=3.55;g.add(halo2);}
 const pool=new THREE.Mesh(new THREE.CircleGeometry(2.5,26),
  new THREE.MeshBasicMaterial({map:TEX.glow,transparent:true,opacity:.34,
   depthWrite:false,blending:THREE.AdditiveBlending}));
 pool.rotation.x=-Math.PI/2;pool.position.y=.045;pool.userData.noShadow=true;g.add(pool);
 if(withLight&&!isMobile){const l=new THREE.PointLight(0xffbe62,20,13,2);l.position.y=3.55;g.add(l);
  flickerLights.push({l,base:20,ph:rr(0,9)});}
 g.position.set(x,0,z);scene.add(g);return g;}


/* ----- cute stylized-realistic character (original, primitives + procedural knit) ----- */
let currentCharacter=null,walkPhase=0,blinkT=2.4,breathT=0,stepDist=0,stepSide=1;
const footprints=[],breathPuffs=[];
function knitTex(base){return makeTex(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);
 for(let row=0;row<h/10;row++)for(let col=0;col<w/12;col++){
  x.strokeStyle=`rgba(0,0,0,${.10+((row+col)%3)*.05})`;x.lineWidth=2.4;x.beginPath();
  x.moveTo(col*12,row*10+2);x.lineTo(col*12+6,row*10+9);x.lineTo(col*12+12,row*10+2);x.stroke();
  x.strokeStyle="rgba(255,255,255,.10)";x.lineWidth=1;x.beginPath();
  x.moveTo(col*12,row*10+1);x.lineTo(col*12+6,row*10+8);x.lineTo(col*12+12,row*10+1);x.stroke();}
 for(let i=0;i<700;i++){x.fillStyle=`rgba(255,255,255,${rr(.02,.07)})`;x.fillRect(rr(0,w),rr(0,h),2,2);}},2,2);}
function limb(r1,r2,len,material){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,len,14),material);
 m.position.y=-len/2;shadowed(m);return m;}
function buildHuman(kind){
 const girl=kind!=="boy";
 const g=new THREE.Group();
 const skin=std({color:girl?0xf6c9a3:0xeebd96,roughness:.52});
 const coatCol=girl?"#c81f36":"#1d4e6b";
 const coat=std({map:knitTex(coatCol),bumpMap:knitTex(coatCol),bumpScale:.35,roughness:.88});
 const fur=std({color:0xf7f1e3,roughness:.98});
 const pants=std({color:girl?0x3a2b4f:0x27324a,roughness:.9});
 const bootM=std({color:0x4a2c1a,roughness:.55});
 const hairM=std({color:girl?0x3a2114:0x241610,roughness:.72});
 const scarfM=std({map:knitTex(girl?"#f4c95d":"#c81f36"),roughness:.9});
 /* legs (pivot at hip y=.78) */
 function leg(side){const hip=new THREE.Group();hip.position.set(side*.16,.8,0);
  hip.add(limb(.105,.085,.62,pants));
  const boot=new THREE.Group();boot.position.y=-.66;
  const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.105,.115,.24,14),bootM);
  shaft.position.y=.1;shadowed(shaft);boot.add(shaft);
  const foot=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),bootM);
  foot.scale.set(.85,.55,1.55);foot.position.set(0,-.02,.09);shadowed(foot);boot.add(foot);
  const cuff=new THREE.Mesh(new THREE.TorusGeometry(.115,.045,10,20),fur);
  cuff.rotation.x=Math.PI/2;cuff.position.y=.23;boot.add(cuff);
  hip.add(boot);g.add(hip);return hip;}
 const legL=leg(-1),legR=leg(1);
 /* coat body */
 const body=new THREE.Group();body.position.y=.78;g.add(body);
 const torso=new THREE.Mesh(new THREE.CylinderGeometry(.30,.47,.92,22),coat);
 torso.position.y=.42;shadowed(torso);body.add(torso);
 const skirt=new THREE.Mesh(new THREE.CylinderGeometry(.47,.56,.3,22,1,true),coat);
 skirt.position.y=.02;shadowed(skirt);body.add(skirt);
 const hem=new THREE.Mesh(new THREE.TorusGeometry(.545,.065,12,28),fur);
 hem.rotation.x=Math.PI/2;hem.position.y=-.1;shadowed(hem);body.add(hem);
 const belt=new THREE.Mesh(new THREE.TorusGeometry(.40,.045,10,28),std({color:0x2b1c10,roughness:.5}));
 belt.rotation.x=Math.PI/2;belt.position.y=.34;body.add(belt);
 const buckle=box(.13,.1,.04,std({color:0xf4c95d,roughness:.25,metalness:.85}),0,.34,.42);body.add(buckle);
 [.68,.52].forEach(y=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.04,12,12),
   std({color:0xf4c95d,roughness:.25,metalness:.85}));
  b.position.set(0,y,.30+(.68-y)*.35);body.add(b);});
 const placket=box(.07,.8,.03,fur,0,.45,.40);placket.rotation.x=.1;body.add(placket);
 /* arms (pivot at shoulder) */
 function arm(side){const sh=new THREE.Group();sh.position.set(side*.34,.78,0);
  sh.rotation.z=side*.28;
  sh.add(limb(.095,.08,.52,coat));
  const cuff=new THREE.Mesh(new THREE.TorusGeometry(.09,.04,10,18),fur);
  cuff.rotation.x=Math.PI/2;cuff.position.y=-.5;sh.add(cuff);
  const mitt=new THREE.Mesh(new THREE.SphereGeometry(.105,16,14),scarfM);
  mitt.scale.set(.9,1.15,1);mitt.position.y=-.62;shadowed(mitt);sh.add(mitt);
  const thumb=new THREE.Mesh(new THREE.SphereGeometry(.045,10,10),scarfM);
  thumb.position.set(-side*.08,-.58,.05);sh.add(thumb);
  body.add(sh);return sh;}
 const armL=arm(-1),armR=arm(1);
 if(girl){/* cream crossbody bag with red flap, like approved sheet */
  const strap=box(.035,.52,.02,std({color:0x7a4a26,roughness:.7}),.02,.34,.185);
  strap.rotation.z=.62;body.add(strap);
  const bag=new THREE.Mesh(new THREE.SphereGeometry(.115,18,14),std({color:0xf6ead6,roughness:.65}));
  bag.scale.set(1.05,.88,.55);bag.position.set(.20,.10,.16);shadowed(bag);body.add(bag);
  const flap=new THREE.Mesh(new THREE.SphereGeometry(.10,16,12),std({color:0xd7263d,roughness:.6}));
  flap.scale.set(1,.62,.5);flap.position.set(.20,.145,.195);body.add(flap);
 }else{/* navy scarf + cream hood lining, like approved sheet */
  const scarf=new THREE.Mesh(new THREE.TorusGeometry(.145,.055,10,24),std({color:0x1d3557,roughness:.95}));
  scarf.rotation.x=Math.PI/2;scarf.scale.set(1,1,.85);scarf.position.y=.60;body.add(scarf);
  const tail=box(.11,.30,.035,std({color:0x1d3557,roughness:.95}),.045,.40,.175);tail.rotation.z=.06;body.add(tail);
  const hood=new THREE.Mesh(new THREE.TorusGeometry(.16,.05,10,24,Math.PI),std({color:0xf2ead8,roughness:.98}));
  hood.rotation.set(Math.PI/2,0,Math.PI);hood.position.set(0,.62,-.05);body.add(hood);
 }
 /* scarf: wrap + flowing tail segments */
 const wrap=new THREE.Mesh(new THREE.TorusGeometry(.24,.105,14,28),scarfM);
 wrap.rotation.x=Math.PI/2.15;wrap.position.y=.94;shadowed(wrap);body.add(wrap);
 const scarfSegs=[];let parent=body,py=.88,pz=-.24;
 for(let i=0;i<4;i++){const seg=new THREE.Group();seg.position.set(.12,i===0?py:-.2,i===0?pz:-.03);
  const cloth=box(.2,.24,.045,scarfM,0,-.11,0);seg.add(cloth);
  if(i===3)for(let f=0;f<4;f++)seg.add(box(.03,.12,.02,scarfM,-.07+f*.047,-.28,0));
  parent.add(seg);scarfSegs.push(seg);parent=seg;}
 /* head */
 const head=new THREE.Group();head.position.y=1.22;body.add(head);
 const skull=new THREE.Mesh(new THREE.SphereGeometry(.34,30,24),skin);
 skull.scale.set(.94,1.02,.96);skull.position.y=.18;shadowed(skull);head.add(skull);
 [-1,1].forEach(side=>{const ear=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),skin);
  ear.scale.set(.55,1,.8);ear.position.set(side*.315,.16,0);head.add(ear);});
 const nose=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),
  std({color:0xe8a87e,roughness:.5}));
 nose.position.set(0,.13,.325);head.add(nose);
 const eyes=[];
 [-1,1].forEach(side=>{const eye=new THREE.Group();eye.position.set(side*.125,.24,.29);
  const white=new THREE.Mesh(new THREE.SphereGeometry(.062,16,14),
   std({color:0xffffff,roughness:.18}));
  white.scale.set(.9,1.15,.55);eye.add(white);
  const iris=new THREE.Mesh(new THREE.SphereGeometry(.036,14,12),
   std({color:girl?0x5a3418:0x2c1c10,roughness:.15}));
  iris.scale.z=.5;iris.position.z=.035;eye.add(iris);
  const pupil=new THREE.Mesh(new THREE.SphereGeometry(.018,10,10),plain(0x0c0c10,.2));
  pupil.scale.z=.5;pupil.position.z=.055;eye.add(pupil);
  const hi=new THREE.Mesh(new THREE.SphereGeometry(.012,8,8),
   new THREE.MeshBasicMaterial({color:0xffffff}));
  hi.position.set(.016,.024,.068);eye.add(hi);
  const lash=new THREE.Mesh(new THREE.TorusGeometry(.062,.011,8,18,Math.PI),
   plain(0x241610,.6));
  lash.position.set(0,.028,.045);lash.rotation.z=0;eye.add(lash);
  const brow=new THREE.Mesh(new THREE.TorusGeometry(.07,.013,8,18,Math.PI*.75),hairM);
  brow.position.set(0,.105,.04);brow.rotation.z=Math.PI*.12;head.add(brow);
  brow.position.x=side*.125;
  head.add(eye);eyes.push(eye);
  const blush=new THREE.Mesh(new THREE.CircleGeometry(.062,16),
   new THREE.MeshBasicMaterial({color:0xff8fa5,transparent:true,opacity:.5}));
  blush.position.set(side*.205,.075,.265);blush.rotation.y=side*.5;head.add(blush);});
 const smile=new THREE.Mesh(new THREE.TorusGeometry(.075,.014,8,20,Math.PI*.8),
  std({color:0xb84a5e,roughness:.45}));
 smile.position.set(0,.045,.305);smile.rotation.z=Math.PI*1.1;head.add(smile);
 const lip=new THREE.Mesh(new THREE.SphereGeometry(.032,12,10),
  std({color:0xe77a8c,roughness:.4}));
 lip.scale.set(1.5,.55,.6);lip.position.set(0,.012,.30);head.add(lip);
 /* hair */
 if(girl){
  const cap=new THREE.Mesh(new THREE.SphereGeometry(.365,30,24),hairM);
  cap.scale.set(.98,1.04,1);cap.position.set(0,.30,-.075);shadowed(cap);head.add(cap);
  const fringe=new THREE.Mesh(new THREE.SphereGeometry(.345,26,18),hairM);
  fringe.scale.set(.95,.48,.92);fringe.position.set(0,.47,.06);head.add(fringe);
  [-1,1].forEach(side=>{const lock=new THREE.Mesh(new THREE.CylinderGeometry(.085,.045,.78,12),hairM);
   lock.position.set(side*.30,-.12,-.02);lock.rotation.z=side*.08;shadowed(lock);head.add(lock);
   const wave=new THREE.Mesh(new THREE.SphereGeometry(.09,14,12),hairM);
   wave.position.set(side*.315,-.48,0);head.add(wave);});
  const back=new THREE.Mesh(new THREE.CylinderGeometry(.27,.17,.85,18),hairM);
  back.scale.z=.62;back.position.set(0,-.14,-.22);shadowed(back);head.add(back);
  const bowM=std({color:0xd7263d,roughness:.5});
  [-1,1].forEach(side=>{const loop=new THREE.Mesh(new THREE.ConeGeometry(.085,.2,4),bowM);
   loop.position.set(.2+side*.09,.56,.12);loop.rotation.z=side*1.9;head.add(loop);});
  const knot=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),bowM);
  knot.position.set(.2,.56,.14);head.add(knot);
 }else{
  const cap=new THREE.Mesh(new THREE.SphereGeometry(.36,30,24),hairM);
  cap.scale.set(.97,.92,.98);cap.position.set(0,.30,-.04);shadowed(cap);head.add(cap);
  for(let i=0;i<5;i++){const spike=new THREE.Mesh(new THREE.ConeGeometry(.07,.2,8),hairM);
   spike.position.set(-.2+i*.1,.50,.16-Math.abs(i-2)*.03);
   spike.rotation.x=-.5;spike.rotation.z=(i-2)*.22;head.add(spike);}
 }
 /* knit beanie with pompom (boy) / earmuffs (girl) */
 if(girl){
  const band=new THREE.Mesh(new THREE.TorusGeometry(.35,.035,10,30),
   std({map:knitTex("#f4c95d"),roughness:.9}));
  band.position.y=.34;band.rotation.x=.12;head.add(band);
  [-1,1].forEach(side=>{const muff=new THREE.Mesh(new THREE.SphereGeometry(.115,16,14),
    std({map:knitTex("#f4c95d"),roughness:.95}));
   muff.scale.set(.55,1,1);muff.position.set(side*.345,.20,0);shadowed(muff);head.add(muff);});
 }else{
  const beanie=new THREE.Mesh(new THREE.SphereGeometry(.375,28,18,0,Math.PI*2,0,Math.PI*.52),
   std({map:knitTex("#c81f36"),roughness:.92,side:THREE.DoubleSide}));
  beanie.position.y=.30;shadowed(beanie);head.add(beanie);
  const brim=new THREE.Mesh(new THREE.TorusGeometry(.355,.06,12,30),fur);
  brim.rotation.x=Math.PI/2;brim.position.y=.335;head.add(brim);
  const pom=new THREE.Mesh(new THREE.SphereGeometry(.11,16,14),fur);
  pom.position.y=.70;shadowed(pom);head.add(pom);
 }
 g.userData={armL,armR,legL,legR,head,body,eyes,scarfSegs,human:true};
 return g;
}

/* ----- v8: slim cute chibi couple + cat (original primitives, screenshot-inspired feel) ----- */
let poleFades=[];
let dog=null,heartPts=null,easelMats=[],easelPlaceholders=[],easelGroups=[],bulbMats=[],pawT=0;
let mailboxGroup=null,globeProp=null,wishBoardGroup=null,wishFaceMat=null;
function buildAnime(kind){
 const girl=kind==="girl";
 const g=new THREE.Group();
 const skin=std({color:0xffe3c2,roughness:.5});
 const hairM=std({color:girl?0x6b3a22:0x17181d,roughness:.55});
 const jacket=std({color:girl?0xd7263d:0x14919b,roughness:.75});
 const jacketDark=std({color:girl?0xa8162a:0x0d6e77,roughness:.8});
 const legM=std({color:girl?0x3a2b33:0x27324a,roughness:.9});
 const shoeM=std({color:girl?0x1d1a1e:0xe8e2d4,roughness:.5});
 const hairParts=[];
 /* slim, slightly longer legs, hip pivot y=.54 */
 function leg(side){const hip=new THREE.Group();hip.position.set(side*.095,.54,0);
  hip.add(limb(.055,.047,.30,legM));
  const shin=new THREE.Group();shin.position.y=-.30;hip.add(shin);
  shin.add(limb(.044,.038,.18,legM));
  const shoe=new THREE.Mesh(new THREE.SphereGeometry(.082,16,12),shoeM);
  shoe.scale.set(.78,.48,1.42);shoe.position.set(0,-.20,.045);shadowed(shoe);shin.add(shoe);
  const sole=box(.11,.035,.20,std({color:girl?0x111111:0x14919b,roughness:.6}),0,-.235,.05);shin.add(sole);
  if(girl){const frill=new THREE.Mesh(new THREE.TorusGeometry(.052,.022,8,16),
    std({color:0xfff6ea,roughness:.95}));frill.rotation.x=Math.PI/2;frill.position.y=-.13;shin.add(frill);
   const sbow=new THREE.Mesh(new THREE.SphereGeometry(.032,10,8),std({color:0xd7263d,roughness:.5}));
   sbow.scale.set(1.5,.6,.7);sbow.position.set(0,-.165,.13);shin.add(sbow);}
  g.add(hip);return {hip,shin};}
 const legL=leg(-1),legR=leg(1);
 /* slim fitted torso with a visible neck */
 const body=new THREE.Group();body.position.y=.54;g.add(body);
 const torso=new THREE.Mesh(new THREE.SphereGeometry(.25,24,18),jacket);
 torso.scale.set(.82,1.14,.68);torso.position.y=.31;shadowed(torso);body.add(torso);
 const belly=new THREE.Mesh(new THREE.CylinderGeometry(.185,.215,.34,20),jacket);
 belly.scale.z=.78;belly.position.y=.09;shadowed(belly);body.add(belly);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.068,.078,.18,16),skin);
 neck.position.y=.65;shadowed(neck);body.add(neck);
 if(girl){
  const plaid=makeTex(128,128,(x,w,h)=>{x.fillStyle="#2b4a8f";x.fillRect(0,0,w,h);
   x.fillStyle="rgba(20,30,70,.55)";for(let i=0;i<4;i++){x.fillRect(i*32,0,14,h);x.fillRect(0,i*32,w,14);}
   x.fillStyle="rgba(190,220,255,.5)";for(let i=0;i<4;i++){x.fillRect(i*32+20,0,3,h);x.fillRect(0,i*32+20,w,3);}},3,1);
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(.19,.305,.30,22,1,true),
   std({map:plaid,roughness:.85,side:THREE.DoubleSide}));
  skirt.scale.z=.82;skirt.position.y=.02;shadowed(skirt);body.add(skirt);
  const inner=box(.13,.38,.035,std({color:0x1c1822,roughness:.9}),0,.36,.165);body.add(inner);
  [-1,1].forEach(side=>{const edge=box(.045,.43,.03,jacketDark,side*.095,.34,.17);
   edge.rotation.z=side*.05;body.add(edge);});
  [.47,.35,.23].forEach(y=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.023,10,8),
    plain(0x2a1a12,.5));b.position.set(.095,y,.19);body.add(b);});
  const bow=new THREE.Group();bow.position.set(.18,.64,.16);bow.scale.setScalar(.82);body.add(bow);
  [-1,1].forEach(w=>{const wing=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),
    std({color:0xff5d8f,roughness:.55}));wing.scale.set(1.25,.7,.55);
   wing.position.x=w*.075;wing.rotation.z=w*.35;bow.add(wing);});
  const knot=new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),std({color:0xd7263d,roughness:.5}));
  bow.add(knot);
 }else{
  const zip=box(.024,.48,.022,plain(0x0a4a52,.5),0,.31,.175);body.add(zip);
  const collar=new THREE.Mesh(new THREE.TorusGeometry(.13,.045,10,22),
   std({color:0xeaf6f5,roughness:.98}));
  collar.rotation.x=Math.PI/2;collar.position.y=.59;body.add(collar);
  [.18,.32,.46].forEach(y=>{const quilt=new THREE.Mesh(new THREE.TorusGeometry(.205,.016,8,24),jacketDark);
   quilt.scale.set(1,1,.78);quilt.rotation.x=Math.PI/2;quilt.position.y=y;body.add(quilt);});
  [-1,1].forEach(side=>{const pocket=box(.085,.075,.025,jacketDark,side*.125,.15,.155);
   pocket.rotation.z=side*-.2;body.add(pocket);});
 }
 /* tiny arms, round mitten hands (no fingers = cute, not horror) */
 function arm(side){const sh=new THREE.Group();sh.position.set(side*.205,.50,0);
  const upper=new THREE.Mesh(new THREE.SphereGeometry(.078,16,12),jacket);
  upper.scale.set(.78,1.12,.78);shadowed(upper);sh.add(upper);
  sh.add(limb(.052,.045,.28,jacket));
  const el=new THREE.Group();el.position.y=-.28;sh.add(el);
  el.add(limb(.042,.037,.23,jacket));
  const cuff=new THREE.Mesh(new THREE.TorusGeometry(.043,.02,8,16),
   std({color:0xfff3e0,roughness:.95}));
  cuff.rotation.x=Math.PI/2;cuff.position.y=-.22;el.add(cuff);
  const hand=new THREE.Mesh(new THREE.SphereGeometry(.06,16,12),skin);
  hand.scale.set(.82,1.05,.82);hand.position.y=-.30;shadowed(hand);el.add(hand);
  body.add(sh);return {sh,el,hand};}
 const armL=arm(-1),armR=arm(1);
 /* cute big head, but narrower than v7 */
 const head=new THREE.Group();head.position.y=.72;body.add(head);
 const skull=new THREE.Mesh(new THREE.SphereGeometry(.365,32,26),skin);
 skull.scale.set(.92,.97,.92);skull.position.y=.31;shadowed(skull);head.add(skull);
 [-1,1].forEach(side=>{const ear=new THREE.Mesh(new THREE.SphereGeometry(.062,12,10),skin);
  ear.scale.set(.45,.95,.75);ear.position.set(side*.335,.27,0);head.add(ear);});
 /* simple dot-oval eyes */
 const eyes=[];
 [-1,1].forEach(side=>{const eye=new THREE.Group();eye.position.set(side*.13,.31,.315);
  const dot=new THREE.Mesh(new THREE.SphereGeometry(.052,16,14),plain(0x241610,.15));
  dot.scale.set(.82,1.35,.45);eye.add(dot);
  const hi=new THREE.Mesh(new THREE.SphereGeometry(.017,8,8),new THREE.MeshBasicMaterial({color:0xffffff}));
  hi.position.set(.016,.032,.032);eye.add(hi);
  const hi2=new THREE.Mesh(new THREE.SphereGeometry(.009,8,8),new THREE.MeshBasicMaterial({color:0xffffff}));
  hi2.position.set(-.014,-.028,.032);eye.add(hi2);
  head.add(eye);eyes.push(eye);
  const brow=new THREE.Mesh(new THREE.TorusGeometry(.055,.011,8,16,Math.PI*.7),
   plain(0x4a2e1c,.6));
  brow.position.set(side*.13,.425,.315);brow.rotation.z=Math.PI*.15;head.add(brow);
  const blush=new THREE.Mesh(new THREE.CircleGeometry(.085,18),
   new THREE.MeshBasicMaterial({color:0xff9db0,transparent:true,opacity:.65}));
  blush.scale.set(1.3,.75,1);blush.position.set(side*.225,.18,.275);blush.rotation.y=side*.55;
  head.add(blush);});
 const nose=new THREE.Mesh(new THREE.SphereGeometry(.022,10,8),std({color:0xf0aa82,roughness:.5}));
 nose.position.set(0,.235,.34);head.add(nose);
 const mouth=new THREE.Mesh(new THREE.TorusGeometry(.045,.013,8,18,Math.PI*.85),
  std({color:0xc24a5e,roughness:.45}));
 mouth.position.set(0,.155,.325);mouth.rotation.z=Math.PI*1.07;head.add(mouth);
 const tongue=new THREE.Mesh(new THREE.SphereGeometry(.026,10,8),std({color:0xff9db0,roughness:.5}));
 tongue.scale.set(1.15,.6,.5);tongue.position.set(0,.13,.32);head.add(tongue);
 /* smooth hair cap */
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.38,30,24),hairM);
 cap.scale.set(.94,.97,.95);cap.position.set(0,.40,-.05);shadowed(cap);head.add(cap);hairParts.push(cap);
 const fringe=new THREE.Mesh(new THREE.SphereGeometry(.355,26,18),hairM);
 fringe.scale.set(.94,.5,.92);fringe.position.set(0,.54,.06);head.add(fringe);hairParts.push(fringe);
 if(girl){
  [-1,1].forEach(side=>{
   const panel=new THREE.Mesh(new THREE.SphereGeometry(.17,18,14),hairM);
   panel.scale.set(.55,1.45,.85);panel.position.set(side*.325,.20,-.03);shadowed(panel);
   head.add(panel);hairParts.push(panel);});
  const back=new THREE.Mesh(new THREE.SphereGeometry(.34,24,18),hairM);
  back.scale.set(.95,1.08,.58);back.position.set(0,.23,-.20);shadowed(back);head.add(back);hairParts.push(back);
  const bow=new THREE.Group();bow.position.set(.23,.66,.18);bow.scale.setScalar(.85);head.add(bow);
  [-1,1].forEach(w=>{const wing=new THREE.Mesh(new THREE.SphereGeometry(.085,12,10),
    std({color:0xff5d8f,roughness:.55}));wing.scale.set(1.3,.72,.55);
   wing.position.x=w*.09;wing.rotation.z=w*.4;bow.add(wing);});
  const knot=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),std({color:0xd7263d,roughness:.5}));
  bow.add(knot);hairParts.push(bow);
 }else{
  [-.20,-.07,.07,.20].forEach((x,i)=>{const bump=new THREE.Mesh(new THREE.SphereGeometry(.11,14,12),hairM);
   bump.scale.set(1,.78,.9);bump.position.set(x,.54-Math.abs(i-1.5)*.02,.25);head.add(bump);hairParts.push(bump);});
 }
 /* no hat — approved sheet hairstyle stays visible */
 g.userData={armL:armL.sh,armR:armR.sh,elL:armL.el,elR:armR.el,
  legL:legL.hip,legR:legR.hip,shinL:legL.shin,shinR:legR.shin,
  head,body,eyes,hairParts,scarfSegs:[],baseY:.54,human:true,anime:true,kind};
 return g;
}
function buildCouple(){
 const g=new THREE.Group();
 const boy=buildAnime("boy");boy.position.set(-.36,0,0);boy.rotation.y=.05;g.add(boy);
 const girl=buildAnime("girl");girl.position.set(.36,0,0);girl.rotation.y=-.05;g.add(girl);
 /* inner arms reach to centre — hands meet */
 boy.userData.armR.rotation.z=.58;boy.userData.elR.rotation.z=.30;boy.userData.elR.rotation.x=-.12;
 girl.userData.armL.rotation.z=-.58;girl.userData.elL.rotation.z=-.30;girl.userData.elL.rotation.x=-.12;
 boy.userData.armL.rotation.z=-.13;girl.userData.armR.rotation.z=.13;
 g.userData={couple:true,boy:boy.userData,girl:girl.userData,boyG:boy,girlG:girl};
 return g;
}
function buildDog(){
 /* chibi orange cat companion — round, cute, matches user ref */
 const g=new THREE.Group();
 const fur=std({color:0xf09a3e,roughness:.9});
 const furLight=std({color:0xffc98a,roughness:.9});
 const cream=std({color:0xfff1dc,roughness:.95});
 const dark=plain(0x241610,.4);
 const body=new THREE.Mesh(new THREE.SphereGeometry(.24,22,16),fur);
 body.scale.set(.78,.82,1.18);body.position.y=.36;shadowed(body);g.add(body);
 const belly=new THREE.Mesh(new THREE.SphereGeometry(.175,18,14),cream);
 belly.scale.set(.68,.68,1.02);belly.position.set(0,.28,.05);g.add(belly);
 const head=new THREE.Group();head.position.set(0,.60,.33);g.add(head);
 const skull=new THREE.Mesh(new THREE.SphereGeometry(.27,26,20),fur);
 skull.scale.set(.94,.94,.94);shadowed(skull);head.add(skull);
 const muzzle=new THREE.Mesh(new THREE.SphereGeometry(.15,18,14),cream);
 muzzle.scale.set(1.05,.72,.9);muzzle.position.set(0,-.10,.20);head.add(muzzle);
 const nose=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),std({color:0xe86a8a,roughness:.45}));
 nose.scale.set(1.2,.75,.7);nose.position.set(0,-.05,.33);head.add(nose);
 const mouth=new THREE.Mesh(new THREE.TorusGeometry(.035,.009,8,16,Math.PI*.8),
  std({color:0xa84a5e,roughness:.5}));
 mouth.position.set(0,-.13,.31);mouth.rotation.z=Math.PI*1.1;head.add(mouth);
 const eyes=[],ears=[];
 [-1,1].forEach(side=>{
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.048,16,14),dark);
  eye.scale.set(.85,1.3,.5);eye.position.set(side*.11,.045,.235);head.add(eye);eyes.push(eye);
  const hi=new THREE.Mesh(new THREE.SphereGeometry(.016,8,8),new THREE.MeshBasicMaterial({color:0xffffff}));
  hi.position.set(side*.11+.015,.075,.265);head.add(hi);
  const blush=new THREE.Mesh(new THREE.CircleGeometry(.055,14),
   new THREE.MeshBasicMaterial({color:0xff9db0,transparent:true,opacity:.6}));
  blush.scale.set(1.3,.75,1);blush.position.set(side*.185,-.07,.19);blush.rotation.y=side*.6;head.add(blush);
  const ear=new THREE.Group();ear.position.set(side*.155,.22,-.02);head.add(ear);
  const outer=new THREE.Mesh(new THREE.ConeGeometry(.11,.24,12),fur);
  outer.position.y=.08;shadowed(outer);ear.add(outer);
  const inner=new THREE.Mesh(new THREE.ConeGeometry(.06,.15,10),std({color:0xffb3c2,roughness:.8}));
  inner.position.set(0,.06,.045);ear.add(inner);
  ear.rotation.z=side*-.18;ears.push(ear);
  /* whiskers */
  [-.02,.015].forEach(dy=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.2,5),
    plain(0xffffff,.6));w.rotation.z=Math.PI/2+side*dy*6;
   w.position.set(side*.30,-.08+dy,.24);head.add(w);});
  /* forehead stripes */
  const stripe=box(.035,.09,.02,std({color:0xc96a1e,roughness:.9}),side*.09,.24,.24);
  stripe.rotation.x=-.5;head.add(stripe);});
 const collar=new THREE.Mesh(new THREE.TorusGeometry(.185,.055,10,24),std({color:0xc81f36,roughness:.95}));
 collar.rotation.x=Math.PI/2.25;collar.position.set(0,.42,.30);g.add(collar);
 const bell=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),
  std({color:0xf4c95d,roughness:.25,metalness:.85}));
 bell.position.set(0,.27,.45);g.add(bell);
 const scarfTail=box(.09,.16,.03,std({color:0xc81f36,roughness:.95}),.10,.24,.42);scarfTail.rotation.z=.15;g.add(scarfTail);
 const legs=[];
 [[-.11,.19],[.11,.19],[-.11,-.21],[.11,-.21]].forEach(p=>{
  const hip=new THREE.Group();hip.position.set(p[0],.28,p[1]);
  hip.add(limb(.047,.041,.25,fur));
  const paw=new THREE.Mesh(new THREE.SphereGeometry(.064,12,10),cream);
  paw.scale.set(.85,.5,1.35);paw.position.set(0,-.27,.04);shadowed(paw);hip.add(paw);
  g.add(hip);legs.push(hip);});
 /* curled-up tail */
 const tail=new THREE.Group();tail.position.set(0,.42,-.32);g.add(tail);
 const tailCurve=new THREE.Mesh(new THREE.TorusGeometry(.20,.05,10,22,Math.PI*1.15),fur);
 tailCurve.position.y=.14;tailCurve.rotation.set(0,Math.PI/2,2.4);shadowed(tailCurve);tail.add(tailCurve);
 const tailTip=new THREE.Mesh(new THREE.SphereGeometry(.075,12,10),cream);
 tailTip.position.set(0,.36,-.10);tail.add(tailTip);
 head.scale.setScalar(.82);g.scale.setScalar(.74);
 g.userData={head,legs,tail,ears,eyes};
 return g;
}
function candyTex(){return makeTex(128,128,(x,w,h)=>{x.fillStyle="#fff6f0";x.fillRect(0,0,w,h);
 x.fillStyle="#d7263d";for(let i=-2;i<6;i++){x.save();x.translate(i*36,0);x.rotate(.6);
  x.fillRect(0,-40,17,220);x.restore();}},3,3);}
function heartTexture(){return makeTex(128,128,(x)=>{x.clearRect(0,0,128,128);
 x.fillStyle="#ff5d8f";x.beginPath();x.moveTo(64,112);
 x.bezierCurveTo(8,72,14,22,42,18);x.bezierCurveTo(56,16,64,28,64,38);
 x.bezierCurveTo(64,28,72,16,86,18);x.bezierCurveTo(114,22,120,72,64,112);x.fill();
 x.fillStyle="rgba(255,255,255,.55)";x.beginPath();x.ellipse(42,40,12,8,-.6,0,7);x.fill();});}
function placeholderArt(i){return makeTex(256,320,(x,w,h)=>{
 const grad=x.createLinearGradient(0,0,0,h);grad.addColorStop(0,"#8fa8d8");grad.addColorStop(.55,"#c9b8e4");grad.addColorStop(1,"#e8b7c8");x.textAlign="center";
 x.fillStyle=grad;x.fillRect(0,0,w,h);
 x.fillStyle="#fff";for(let k=0;k<70;k++)x.fillRect(rr(0,w),rr(0,h*.6),2,2);
 x.fillStyle="#f7f1e3";x.beginPath();x.ellipse(w/2,h+18,w*.75,74,0,0,7);x.fill();
 x.fillStyle="#14532d";[0,1,2].forEach(k=>{const tw=118-k*28,ty=88+k*46;
  x.beginPath();x.moveTo(w/2,ty-52);x.lineTo(w/2-tw/2,ty+34);x.lineTo(w/2+tw/2,ty+34);x.fill();});
 x.fillStyle="#6b4426";x.fillRect(w/2-9,222,18,30);
 ["#e63946","#f4c95d","#38b6ff","#ff5d8f"].forEach((c,k)=>{x.fillStyle=c;
  for(let j=0;j<5;j++){x.beginPath();x.arc(w/2+rr(-46,46),108+j*26+rr(-6,6),5,0,7);x.fill();}});
 x.fillStyle="#f4c95d";x.save();x.translate(w/2,58);x.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?7:16;x[k?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r);}x.closePath();x.fill();x.restore();
 x.fillStyle="#ff5d8f";[36+i*8,w-36].forEach((hx,hi)=>{x.save();x.translate(hx,hi?70:44);x.scale(.55,.55);x.beginPath();x.moveTo(0,14);x.bezierCurveTo(-16,2,-12,-12,-4,-12);x.bezierCurveTo(0,-12,0,-6,0,-4);x.bezierCurveTo(0,-6,0,-12,4,-12);x.bezierCurveTo(12,-12,16,2,0,14);x.fill();x.restore();});
 x.fillStyle="#ffffff";x.font="italic 700 22px Georgia";x.shadowColor="rgba(60,40,90,.55)";x.shadowBlur=6;x.fillText("Merry Christmas",w/2,292);});}
function updateEaselPhotos(){
 if(!easelMats.length||typeof THREE==="undefined")return;
 if(cfg.photos&&cfg.photos.length){
  const loader=new THREE.TextureLoader();
  easelMats.forEach((m,i)=>{loader.load(cfg.photos[i%cfg.photos.length],tex=>{
   tex.colorSpace=THREE.SRGBColorSpace;m.map=tex;m.needsUpdate=true;});});
 }else easelMats.forEach((m,i)=>{m.map=easelPlaceholders[i%easelPlaceholders.length];m.needsUpdate=true;});
}
function stringLights(z,sag=.62){
 const g=new THREE.Group();const iron=plain(0x1d2738,.5,{metalness:.55});
 [-1,1].forEach(side=>{const poleMat=iron.clone();poleMat.transparent=true;
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.05,.075,3.7,10),poleMat);
  poleFades.push({mat:poleMat,x:side*4.45,z});
  pole.position.set(side*4.45,1.85,z);shadowed(pole);g.add(pole);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),texMat(TEX.snow,.96));
  cap.position.set(side*4.45,3.78,z);g.add(cap);});
 const pts=[];for(let i=0;i<=24;i++){const t=i/24;
  pts.push(new THREE.Vector3(-4.45+t*8.9,3.68-Math.sin(t*Math.PI)*sag,z));}
 const curve=new THREE.CatmullRomCurve3(pts);
 const wire=new THREE.Mesh(new THREE.TubeGeometry(curve,32,.014,5),plain(0x14161c,.7));
 g.add(wire);
 const colors=[0xff5d5d,0xffc95d,0x5dd6ff,0xff7ab0,0x7dff8a,0xc49aff];
 for(let i=1;i<16;i++){const t=i/16,p=curve.getPoint(t);
  const col=colors[i%colors.length];
  let mat=bulbMats.find(b=>b.userData.col===col);
  if(!mat){mat=new THREE.MeshBasicMaterial({color:col});mat.userData={col,ph:i};bulbMats.push(mat);}
  const drop=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.12,5),plain(0x14161c,.7));
  drop.position.set(p.x,p.y-.06,p.z);g.add(drop);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.062,12,10),mat);
  bulb.scale.y=1.3;bulb.position.set(p.x,p.y-.17,p.z);bulb.userData.noShadow=true;g.add(bulb);
  if(i%3===0){const glow=glowSprite(.75,.4);glow.position.copy(bulb.position);g.add(glow);}}
 scene.add(g);
}
function buildFestivePath(){
 /* candy-cane arch over the path */
 const candy=std({map:candyTex(),roughness:.42});
 const arch=new THREE.Group();arch.position.set(0,0,7.2);const ARCH_R=4.65;
 [-1,1].forEach(side=>{
  const poleMat=candy.clone();poleMat.transparent=true;const pole=new THREE.Mesh(new THREE.CylinderGeometry(.17,.19,4.3,16),poleMat);poleFades.push({mat:poleMat,x:side*ARCH_R,z:7.2});
  pole.position.set(side*ARCH_R,2.15,0);shadowed(pole);arch.add(pole);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.42,.55,.5,14),texMat(TEX.snow,.96));
  base.position.set(side*ARCH_R,.22,0);shadowed(base);arch.add(base);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.24,16,12),std({color:0xd7263d,roughness:.3,metalness:.35}));
  ball.position.set(side*ARCH_R,4.42,0);arch.add(ball);});
 const arc=new THREE.Mesh(new THREE.TorusGeometry(ARCH_R,.17,14,44,Math.PI),candy);
 arc.position.y=4.3;shadowed(arc);arch.add(arc);
 const garland=new THREE.Mesh(new THREE.TorusGeometry(ARCH_R,.075,10,44,Math.PI),
  std({map:TEX.foliage,roughness:.95,color:0x9fc4a8}));
 garland.position.set(0,4.3,.16);arch.add(garland);
 const colors=[0xff5d5d,0xffc95d,0x5dd6ff,0xff7ab0];
 for(let i=0;i<=14;i++){const a=i/14*Math.PI;
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),
   new THREE.MeshBasicMaterial({color:colors[i%4]}));
  bulb.position.set(Math.cos(a)*ARCH_R,4.3+Math.sin(a)*ARCH_R,.26);bulb.userData.noShadow=true;arch.add(bulb);
  if(i%3===0){const glow=glowSprite(.9,.42);glow.position.copy(bulb.position);arch.add(glow);}}
 const star=new THREE.Mesh(new THREE.OctahedronGeometry(.3),
  new THREE.MeshBasicMaterial({color:0xffd98a}));
 star.scale.y=1.5;star.position.set(0,7.65,.1);arch.add(star);
 const starGlow=glowSprite(2.2,.55);starGlow.position.copy(star.position);arch.add(starGlow);
 scene.add(arch);
 [-16].forEach((z,i)=>stringLights(z,.55));
 /* photo easels along the path */
 easelPlaceholders=[0,1,2].map(placeholderArt);easelMats=[];easelGroups=[];
 [[-6.4,12.5,.5],[6.4,5.5,-.5]]
 .forEach((p,i)=>{const g=new THREE.Group();g.position.set(p[0],0,p[1]);g.rotation.y=p[2];
  const frame=box(1.18,1.45,.07,texMat(woodTex("#6b4426",6,false),.8),0,1.28,0);g.add(frame);
  const mat=new THREE.MeshBasicMaterial({map:easelPlaceholders[i%3]});
  easelMats.push(mat);
  const photo=new THREE.Mesh(new THREE.PlaneGeometry(1.02,1.28),mat);
  photo.position.set(0,1.28,.045);g.add(photo);
  const cap=box(1.24,.09,.16,texMat(TEX.snow,.96),0,2.05,0);g.add(cap);
  [-1,1].forEach(side=>{const legM=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,1.5,8),
    texMat(TEX.bark,.92));
   legM.position.set(side*.48,.68,-.05);legM.rotation.z=side*.16;shadowed(legM);g.add(legM);});
  const backLeg=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,1.55,8),texMat(TEX.bark,.92));
  backLeg.position.set(0,.68,-.34);backLeg.rotation.x=.42;shadowed(backLeg);g.add(backLeg);
  const ledge=box(1.18,.07,.2,texMat(TEX.door,.88),0,.54,.06);g.add(ledge);
  easelGroups.push(g);scene.add(g);});
 updateEaselPhotos();
 /* extra benches */
 [[6.6,9.5,-.7]].forEach(p=>{
  const bench=new THREE.Group();bench.position.set(p[0],0,p[1]);bench.rotation.y=p[2];
  [-.7,.7].forEach(x=>bench.add(box(.14,.55,.6,plain(0x1d2738,.5,{metalness:.6}),x,.28,0)));
  bench.add(box(1.9,.1,.62,texMat(TEX.door,.88),0,.58,0));
  bench.add(box(1.9,.09,.5,texMat(TEX.snow,.96),0,.67,0));
  const back=box(1.9,.5,.09,texMat(TEX.door,.88),0,1.02,-.3);back.rotation.x=-.16;bench.add(back);
  scene.add(bench);});
 /* subtle floating hearts */
 const count=isMobile?12:20;const pos=new Float32Array(count*3);
 for(let i=0;i<count;i++)pos.set([(rnd()-.5)*17,rr(.8,5.2),rr(-16,17)],i*3);
 const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
 heartPts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xff8fb3,size:.34,
  map:heartTexture(),transparent:true,opacity:.55,depthWrite:false}));
 heartPts.userData.noShadow=true;scene.add(heartPts);
}



/* letter mailbox + snow-globe pedestal — arrow inhi par ishara karta hai, tap se panel khulta hai */
function buildHintProps(){
 /* mailbox (letter) */
 mailboxGroup=new THREE.Group();mailboxGroup.position.set(-3.4,0,1.8);mailboxGroup.rotation.y=.5;
 const post=box(.14,1.15,.14,texMat(TEX.door,.88),0,.57,0);mailboxGroup.add(post);
 const mbBody=box(.95,.62,.62,plain(0xb81f2d,.45,{metalness:.25}),0,1.42,0);mailboxGroup.add(mbBody);
 const mbTop=new THREE.Mesh(new THREE.CylinderGeometry(.31,.31,.95,18,1,false,0,Math.PI),
  plain(0xd7263d,.42,{metalness:.25}));
 mbTop.rotation.z=Math.PI/2;mbTop.rotation.y=Math.PI/2;mbTop.position.y=1.73;shadowed(mbTop);mailboxGroup.add(mbTop);
 const mbSnow=box(1.0,.09,.68,texMat(TEX.snow,.96),0,1.98,0);mailboxGroup.add(mbSnow);
 const env=box(.62,.42,.03,plain(0xfff6e3,.6),0,1.86,.2);env.rotation.x=-.28;mailboxGroup.add(env);
 const envFlap=box(.62,.05,.035,plain(0xe63946,.55),0,2.02,.26);envFlap.rotation.x=-.28;mailboxGroup.add(envFlap);
 const mbGlow=glowSprite(1.7,.34);mbGlow.position.y=1.55;mailboxGroup.add(mbGlow);
 mailboxGroup.name="mailbox";scene.add(mailboxGroup);
 /* snow globe on pedestal */
 globeProp=new THREE.Group();globeProp.position.set(3.4,0,1.2);globeProp.rotation.y=-.4;
 const ped=new THREE.Mesh(new THREE.CylinderGeometry(.34,.46,1.05,16),texMat(TEX.door,.85));
 ped.position.y=.52;shadowed(ped);globeProp.add(ped);
 const pedSnow=new THREE.Mesh(new THREE.CylinderGeometry(.5,.56,.12,16),texMat(TEX.snow,.96));
 pedSnow.position.y=.06;shadowed(pedSnow);globeProp.add(pedSnow);
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.52,.6,.22,20),plain(0x7b1e3b,.5,{metalness:.2}));
 base.position.y=1.16;shadowed(base);globeProp.add(base);
 const innerSnow=new THREE.Mesh(new THREE.CylinderGeometry(.44,.48,.1,20),texMat(TEX.snow,.96));
 innerSnow.position.y=1.3;globeProp.add(innerSnow);
 [[0,.52,.34],[ -.2,.34,.22],[.22,.38,.25]].forEach(p=>{
  const cone=new THREE.Mesh(new THREE.ConeGeometry(p[2],p[1]*1.7,12),
   std({map:TEX.foliage,roughness:.95,color:0x9fc4a8}));
  cone.position.set(p[0],1.35+p[1]*.85,p[0]*.4);globeProp.add(cone);});
 const gStar=new THREE.Mesh(new THREE.OctahedronGeometry(.09),
  new THREE.MeshBasicMaterial({color:0xffd98a}));
 gStar.scale.y=1.5;gStar.position.y=2.32;globeProp.add(gStar);
 const glass=new THREE.Mesh(new THREE.SphereGeometry(.58,28,22),
  std({color:0xcfe8ff,roughness:.08,metalness:0,transparent:true,opacity:.26}));
 glass.position.y=1.86;glass.userData.noShadow=true;globeProp.add(glass);
 const gGlow=glowSprite(1.9,.36);gGlow.position.y=1.9;globeProp.add(gGlow);
 globeProp.name="globeProp";scene.add(globeProp);
 /* wish board — path ke paas lakdi ka board, barf se dhaka (game ke andar) */
 wishBoardGroup=new THREE.Group();wishBoardGroup.position.set(4.9,0,8.6);wishBoardGroup.rotation.y=-.5;wishBoardGroup.scale.setScalar(.86);
 [-0.85,0.85].forEach(x=>{const p=box(.16,2.1,.16,texMat(TEX.door,.88),x,1.05,-.05);wishBoardGroup.add(p);});
 const wbFrame=box(2.3,1.35,.1,texMat(woodTex("#5b3a22",6,false),.85),0,1.78,0);wishBoardGroup.add(wbFrame);
 wishFaceMat=new THREE.MeshBasicMaterial({map:wishBoardTex(false)});
 const wbFace=new THREE.Mesh(new THREE.PlaneGeometry(2.12,1.18),wishFaceMat);
 wbFace.position.set(0,1.78,.056);wishBoardGroup.add(wbFace);
 const wbSnowTop=box(2.42,.14,.24,texMat(TEX.snow,.96),0,2.52,0);wishBoardGroup.add(wbSnowTop);
 const wbRoof=box(2.5,.07,.42,texMat(TEX.door,.85),0,2.62,-.04);wbRoof.rotation.x=.18;wishBoardGroup.add(wbRoof);
 [-1,1].forEach(s=>{const lamp=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),
   new THREE.MeshBasicMaterial({color:0xffc95d}));lamp.position.set(s*1.02,2.42,.14);wishBoardGroup.add(lamp);
  const gl=glowSprite(.85,.4);gl.position.copy(lamp.position);wishBoardGroup.add(gl);});
 const wbGlow=glowSprite(2.4,.3);wbGlow.position.set(0,1.85,.3);wishBoardGroup.add(wbGlow);
 wishBoardGroup.name="wishBoard";scene.add(wishBoardGroup);
}
function wishBoardTex(cleared){
 return makeTex(512,288,(x,w,h)=>{
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#7a5230");g.addColorStop(1,"#54371f");
  x.fillStyle=g;x.fillRect(0,0,w,h);
  x.strokeStyle="rgba(0,0,0,.35)";x.lineWidth=3;
  for(let y=72;y<h;y+=72){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();}
  x.textAlign="center";
  x.fillStyle="#ffe9b8";x.font="800 46px Georgia,serif";
  x.fillText("Make a wish",w/2,112,w-56);
  x.fillStyle="#ffb3c2";x.font="italic 600 36px Georgia,serif";
  x.fillText(cfg.to,w/2,168,w-56);
  x.fillStyle="#f3e3c2";x.font="23px Georgia,serif";
  x.fillText("rub the snow away",w/2,222,w-56);
  if(!cleared){
   x.fillStyle="rgba(240,247,255,.8)";
   for(let i=0;i<30;i++){const px=rnd()*w,py=rnd()*h,r=20+rnd()*46;
    x.beginPath();x.ellipse(px,py,r,r*.55,rnd(),0,7);x.fill();}
   x.fillStyle="rgba(255,255,255,.95)";x.fillRect(0,0,w,26);
  }else{
   x.fillStyle="rgba(255,255,255,.9)";x.fillRect(0,0,w,14);
   x.fillStyle="#ffd98a";
   for(let i=0;i<26;i++){x.beginPath();x.arc(rnd()*w,rnd()*h,2.4,0,7);x.fill();}
  }
 });
}

/* ----- user's own VRoid characters (boy.vrm / girl.vrm beside index.html) ----- */
let avatarToken=0,vrmState="idle",pendingSleigh=false;const vrmPct={boy:0,girl:0};
const vrmCache={},vrmReady={},vrmBytes={boy:{loaded:0,total:2555904},girl:{loaded:0,total:3142656}};
function vrmOverallPct(){
 const kinds=currentCharacter==="couple"?["boy","girl"]:[currentCharacter];
 let l=0,t=0;kinds.forEach(k=>{const b=vrmBytes[k];if(b){l+=Math.min(b.loaded,b.total);t+=b.total;}});
 return t?Math.min(100,Math.round(l/t*100)):0;}
function vrmStatus(msg,pct){const el=$("#vrmStatus");if(!el)return;
 const eb=$("#enterBtn");if(eb&&!entered){eb.disabled=false;eb.textContent="Enter the Christmas World";}
 if(!msg){el.hidden=true;el.style.background="";return;}
 /* BUG FIX: pehle loading ke time pill hidden tha — mobile par character bhi nahi,
    progress bhi nahi, user ko laga game kharab hai. Ab progress hamesha dikhega. */
 el.hidden=false;el.textContent=msg;
 if(pct!=null)el.style.background="linear-gradient(90deg,rgba(230,57,70,.35) "+pct+"%,rgba(255,255,255,.92) "+pct+"%)";
 else el.style.background="";}
function vrmProgress(kind){
 const p=vrmOverallPct();
 const label=vrmReady.boy&&!vrmReady.girl?"One character is here — loading the second… "
  :vrmReady.girl&&!vrmReady.boy?"One character is here — loading the second… "
  :"Loading your characters… ";
 vrmStatus(label+p+"%",p);}
async function fetchVRMBytes(kind,url,stallMs){
 const ctrl=("AbortController" in window)?new AbortController():null;
 let stallTimer=null;
 const armStall=()=>{if(stallTimer)clearTimeout(stallTimer);
  stallTimer=setTimeout(()=>{if(ctrl)ctrl.abort();},stallMs);};
 try{
  armStall();
  const res=await fetch(url,ctrl?{signal:ctrl.signal}:undefined);
  if(!res.ok)throw new Error("http "+res.status);
  const total=parseInt(res.headers.get("content-length")||"0",10);
  if(total)vrmBytes[kind].total=total;
  if(!res.body||!res.body.getReader){const buf=await res.arrayBuffer();
   vrmBytes[kind].loaded=buf.byteLength;vrmProgress(kind);return buf;}
  const reader=res.body.getReader(),chunks=[];let loaded=0;
  for(;;){armStall();const{done,value}=await reader.read();if(done)break;
   chunks.push(value);loaded+=value.byteLength;
   vrmBytes[kind].loaded=loaded;vrmProgress(kind);}
  const buf=new Uint8Array(loaded);let off=0;
  chunks.forEach(c=>{buf.set(c,off);off+=c.byteLength;});
  return buf.buffer;
 }finally{if(stallTimer)clearTimeout(stallTimer);}}
async function getVRMBytes(kind){
 /* index.html ne page khulte hi download shuru kar diya tha — wahi use karo */
 const early=window.__vrmEarly&&window.__vrmEarly[kind];
 if(early){const poll=setInterval(()=>{const st=window.__vrmEarlyState&&window.__vrmEarlyState[kind];
   if(st){vrmBytes[kind].loaded=st.loaded;if(st.total)vrmBytes[kind].total=st.total;vrmProgress(kind);}},300);
  try{const buf=await early;clearInterval(poll);
   vrmBytes[kind].loaded=buf.byteLength;vrmBytes[kind].total=buf.byteLength;
   vrmProgress(kind);return buf;}catch(e){clearInterval(poll);/* neeche retry */}}
 const urls=[kind+".vrm",kind+".vrm?retry="+Date.now(),
  "https://raw.githubusercontent.com/dad-collab/merry_christmas_giirl..-/main/"+kind+".vrm"];
 let lastErr=null;
 for(let i=0;i<urls.length;i++){
  try{vrmBytes[kind].loaded=0;
   if(i>0)vrmStatus("Slow network — retrying your characters… "+vrmOverallPct()+"%",vrmOverallPct());
   return await fetchVRMBytes(kind,urls[i],30000);
  }catch(e){lastErr=e;await new Promise(r=>setTimeout(r,800*(i+1)));}}
 throw lastErr||new Error("download failed");}
function loadVRMFile(kind){
 if(vrmCache[kind])return vrmCache[kind];
 vrmCache[kind]=(async()=>{
  if(!window.GLTFLoader)throw new Error("loader missing");
  const buf=await getVRMBytes(kind);
  const loader=new window.GLTFLoader();
  return await new Promise((resolve,reject)=>{
   loader.parse(buf,"",gltf=>resolve(gltf.scene),reject);});
 })();
 vrmCache[kind].catch(()=>{delete vrmCache[kind];});
 return vrmCache[kind];
}
const BONE={hips:"J_Bip_C_Hips",spine:"J_Bip_C_Spine",chest:"J_Bip_C_UpperChest",neck:"J_Bip_C_Neck",head:"J_Bip_C_Head",
 armL:"J_Bip_L_UpperArm",armR:"J_Bip_R_UpperArm",elL:"J_Bip_L_LowerArm",elR:"J_Bip_R_LowerArm",
 legL:"J_Bip_L_UpperLeg",legR:"J_Bip_R_UpperLeg",shinL:"J_Bip_L_LowerLeg",shinR:"J_Bip_R_LowerLeg",
 footL:"J_Bip_L_Foot",footR:"J_Bip_R_Foot"};
function prepareVRM(src,kind){
 const model=window.__skClone?window.__skClone(src):src.clone(true);
 const wrap=new THREE.Group(); /* VRM0 faces -Z; turn to face +Z like the village avatar */
 model.rotation.y=Math.PI;wrap.add(model);
 const bones={},base={};
 Object.entries(BONE).forEach(([k,name])=>{const b=model.getObjectByName(name);
  if(b){bones[k]=b;base[k]=b.quaternion.clone();}});
 const morphs=[];
 model.traverse(o=>{
  if(o.isMesh||o.isSkinnedMesh){o.frustumCulled=false;o.castShadow=false;o.receiveShadow=false;
   const mats=Array.isArray(o.material)?o.material:[o.material];
   mats.forEach(m=>{if(m){if(m.color)m.color.multiplyScalar(1.12);if(m.emissive)m.emissive.setRGB(.045,.04,.05);}if(m&&m.map){m.map.anisotropy=Math.min(isMobile?8:16,renderer?renderer.capabilities.getMaxAnisotropy():4);}});
   if(o.morphTargetDictionary&&o.morphTargetInfluences){
    const d=o.morphTargetDictionary;
    if(d.Fcl_EYE_Close!=null)morphs.push({inf:o.morphTargetInfluences,blink:d.Fcl_EYE_Close,joy:d.Fcl_ALL_Joy});}}
 });
 /* arms down from T-pose, then measure + scale to a cute ~1.45m */
 poseBone(bones,base,"armL",0,0,1.32);poseBone(bones,base,"armR",0,0,-1.32);
 wrap.updateMatrixWorld(true);
 const box=new THREE.Box3().setFromObject(wrap);
 const h=Math.max(.1,box.max.y-box.min.y);
 const s=(kind==="boy"?1.98:1.84)/h;wrap.scale.setScalar(s);
 wrap.position.y=-box.min.y*s-.06; /* sole snow surface par, halka sink = contact */
 const holder=new THREE.Group();holder.add(wrap);
 return {holder,bones,base,morphs,kind,baseY:wrap.position.y};
}
const _e=new THREE.Euler(),_q=new THREE.Quaternion();
function poseBone(bones,base,key,x,y,z){const b=bones[key];if(!b)return;
 _e.set(x,y,z);_q.setFromEuler(_e);
 b.quaternion.copy(base[key]).multiply(_q);}
function buildVRMGroup(kind,prepared){
 const g=new THREE.Group();const chars=[];
 if(kind==="couple"){
  const boy=prepared.boy,girl=prepared.girl;
  boy.holder.position.x=-.40;girl.holder.position.x=.40;
  boy.holder.rotation.y=0;girl.holder.rotation.y=0;
  g.add(boy.holder);g.add(girl.holder);chars.push(boy,girl);
 }else{const c=prepared[kind];g.add(c.holder);chars.push(c);}
 g.userData={vrm:true,couple:kind==="couple",chars};
 return g;
}
async function loadVRMCharacter(kind,token){
 const kinds=kind==="couple"?["boy","girl"]:[kind];
 const yieldFrame=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
 if(kinds.every(k=>vrmReady[k])){vrmState="loaded";vrmStatus(null);return;}
 vrmState=kinds.some(k=>vrmReady[k])?"partial":"loading";
 vrmProgress(kind);
 let failed=false;
 for(const k of kinds){
  if(vrmReady[k])continue;
  try{
   const src=await loadVRMFile(k);await yieldFrame();
   if(token!==avatarToken||currentCharacter!==kind)return;
   const prepared=prepareVRM(src,k);await yieldFrame();
   if(token!==avatarToken||currentCharacter!==kind)return;
   /* PROGRESSIVE: jo character ready, wo turant dikhe — dono ke 34MB ka wait nahi */
   if(!avatar.userData||!avatar.userData.vrm){
    avatar.userData={vrm:true,couple:kind==="couple",chars:[]};
    if(!avatar.getObjectByName("avatarBlob")){
     const blob=new THREE.Mesh(new THREE.CircleGeometry(.62,24),
      new THREE.MeshBasicMaterial({color:0x5a6cae,transparent:true,opacity:.30,depthWrite:false}));
     if(kind==="couple")blob.scale.set(1.75,1,1);
     blob.name="avatarBlob";blob.rotation.x=-Math.PI/2;blob.position.y=.055;
     blob.userData.noShadow=true;avatar.add(blob);}}
   prepared.holder.position.x=kind==="couple"?(k==="boy"?-.40:.40):0;
   avatar.add(prepared.holder);
   avatar.userData.chars.push(prepared);
   avatar.visible=true;
   const b=avatar.getObjectByName("avatarBlob");
   if(b)b.visible=rideState!=="riding";
   if(dog)dog.visible=true;
   vrmReady[k]=true;
   /* compile background mein — visible hona compile par atka nahi rahega */
   try{if(renderer&&renderer.compileAsync)renderer.compileAsync(scene,camera).catch(()=>{});
    else if(renderer&&renderer.compile)renderer.compile(scene,camera);}catch(e){}
   if(rideState==="riding")attachAvatarToSleigh();
   if(pendingSleigh&&entered){pendingSleigh=false;startSleigh(true);
    toast("Look up — Santa is bringing them by sleigh!");}
   vrmState=kinds.every(x=>vrmReady[x])?"loaded":"partial";
   if(vrmState==="loaded")vrmStatus(null);else vrmProgress(k);
  }catch(err){
   if(token!==avatarToken)return;
   failed=true;
   /* ek fail ho to doosra dikhta rahega, fail wala tap se retry */
   vrmStatus((vrmReady.boy||vrmReady.girl)
    ?"One character could not load — check internet, then tap here to retry."
    :"Your characters could not load — check internet, then tap here to retry.",vrmOverallPct());
  }
 }
 if(token!==avatarToken)return;
 if(kinds.every(k=>vrmReady[k])){vrmState="loaded";vrmStatus(null);
  if(entered)setMusic(true);
  if(renderer)renderer.shadowMap.needsUpdate=true;}
 else if(!failed)vrmProgress(kind);
 else vrmState=kinds.some(k=>vrmReady[k])?"partial":"error";
}
function animateVRM(U,moving,t,dt){
 if(danceT>0)danceT-=dt;
 blinkT-=dt;const blink=blinkT<.14?Math.sin(Math.min(1,blinkT/.14)*Math.PI):0;
 if(blinkT<=0)blinkT=2.2+Math.random()*2.6;
 breathT-=dt;if(breathT<=0){breathT=moving?1.2:2.3;spawnBreath();}
 U.chars.forEach((C,ci)=>{
  const B=C.bones,base=C.base,ph=walkPhase;
  const swing=moving?Math.sin(ph)*.26:0;
  poseBone(B,base,"legL",swing,0,0);poseBone(B,base,"legR",-swing,0,0);
  poseBone(B,base,"shinL",moving?-Math.max(0,-Math.cos(ph))*.45:0,0,0);
  poseBone(B,base,"shinR",moving?-Math.max(0,Math.cos(ph))*.45:0,0,0);
  poseBone(B,base,"footL",moving?Math.sin(ph)*.25:0,0,0);
  poseBone(B,base,"footR",moving?-Math.sin(ph)*.25:0,0,0);
  const couple=U.couple;
  /* inner arms reach toward each other (hands meet), outer arms swing / wave */
  const innerL=ci===1; /* girl inner = L, boy inner = R (VRM0 mirrored) */
  const downL=couple&&innerL?.78:1.32, downR=couple&&!innerL?-.78:-1.32;
  const wave=sleighWave>0&&!moving;
  const dancing=danceT>0&&!moving;
  if(dancing){const sw=Math.sin(t*5.2+ci*1.4);
   poseBone(B,base,"armL",sw*.25,0,-2.5+sw*.35);poseBone(B,base,"elL",0,0,-.35);
   poseBone(B,base,"armR",-sw*.25,0,2.5-sw*.35);poseBone(B,base,"elR",0,0,.35);}
  else if(wave&&ci===0){poseBone(B,base,"armL",0,0,-2.35+Math.sin(t*7)*.3);poseBone(B,base,"elL",0,0,-.2);}
  else if(!dancing){poseBone(B,base,"armL",moving?(couple&&innerL?Math.sin(ph)*.06:-swing*.38):Math.sin(t*1.5+ci)*.04,0,downL);
       poseBone(B,base,"elL",moving?-.18:0,0,couple&&innerL?.15:.08);}
  if(!dancing&&wave&&ci===1){poseBone(B,base,"armR",0,0,2.35-Math.sin(t*7+.6)*.3);poseBone(B,base,"elR",0,0,.2);}
  else if(!dancing){poseBone(B,base,"armR",moving?(couple&&!innerL?Math.sin(ph)*.06:swing*.38):Math.sin(t*1.5+ci+1)*.04,0,downR);
       poseBone(B,base,"elR",moving?-.18:0,0,couple&&!innerL?-.15:-.08);}
  poseBone(B,base,"hips",0,0,0);
  poseBone(B,base,"chest",0,0,0);
  const look=moving||dancing?0:Math.sin(t*.55+ci)*.10; /* chalte waqt seedha saamne dekhein */
  poseBone(B,base,"head",wave?-.3:0,look,0);
  C.holder.position.y=0;C.holder.position.z=0;C.holder.rotation.set(0,0,0); /* pair hamesha zameen par, seedha khada */
  if(couple)C.holder.position.x=ci===0?-.40:.40;
  C.morphs.forEach(m=>{m.inf[m.blink]=blink;if(m.joy!=null)m.inf[m.joy]=danceT>0?.85:.28;});
 });
}
function setAvatar(kind){
 kind=["couple","girl","boy","snowman"].includes(kind)?kind:"couple";
 const pos=avatar?avatar.position.clone():new THREE.Vector3(0,0,13.5);
 const ry=avatar?avatar.rotation.y:Math.PI;
 if(avatar)scene.remove(avatar);
 if(kind==="snowman"){vrmStatus(null);
  avatar=snowman(pos.x,pos.z,.66,ry);
  const hat=new THREE.Group();
  const brim=new THREE.Mesh(new THREE.CylinderGeometry(.52,.55,.07,22),plain(0x22242e,.55));
  brim.position.y=2.86;shadowed(brim);hat.add(brim);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(.36,.4,.58,22),plain(0x2b2e3a,.5));
  top.position.y=3.16;shadowed(top);hat.add(top);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.41,.42,.16,22),plain(0xd7263d,.55));
  band.position.y=2.96;hat.add(band);
  avatar.add(hat);
 }else{
  /* NO backup/chibi character — VRM load hone tak khaali jagah + loading percent.
     User ke apne boy.vrm/girl.vrm hi dikhenge, kabhi doosra character nahi. */
  avatar=new THREE.Group();
  avatar.userData={vrmPending:true,isCouple:kind==="couple"};
  avatar.position.copy(pos);avatar.rotation.y=ry;scene.add(avatar);
  vrmPct.boy=0;vrmPct.girl=0;delete vrmReady.boy;delete vrmReady.girl;vrmBytes.boy.loaded=0;vrmBytes.girl.loaded=0;vrmState="loading";vrmStatus("Loading your characters… 0%",0);
 }
 if(!dog){dog=buildDog();dog.position.set(pos.x+1.5,0,pos.z+.8);scene.add(dog);}
 const blob=new THREE.Mesh(new THREE.CircleGeometry(.62,24),
  new THREE.MeshBasicMaterial({color:0x5a6cae,transparent:true,opacity:.30,depthWrite:false}));
 if(kind==="couple")blob.scale.set(1.75,1,1);blob.name="avatarBlob";blob.rotation.x=-Math.PI/2;blob.position.y=.055;blob.userData.noShadow=true;if(kind!=="snowman")blob.visible=false;avatar.add(blob);
 if(dog)dog.visible=(kind==="snowman");
 currentCharacter=kind;
 if(rideState==="riding")attachAvatarToSleigh();
 const token=++avatarToken;
 if(kind!=="snowman")loadVRMCharacter(kind,token); /* turant shuru — download index se pehle hi chal raha hai */
 if(renderer)renderer.shadowMap.needsUpdate=true;
}
function spawnFootprint(sideOff=0){
 const fp=new THREE.Mesh(new THREE.CircleGeometry(.105,14),
  new THREE.MeshBasicMaterial({color:0x9db8dd,transparent:true,opacity:.26,depthWrite:false}));
 fp.rotation.x=-Math.PI/2;
 const fx=Math.sin(avatar.rotation.y),fz=Math.cos(avatar.rotation.y);
 fp.position.set(avatar.position.x+fz*(.16*stepSide+sideOff),.05,avatar.position.z-fx*(.16*stepSide+sideOff));
 fp.scale.set(.75,1.5,1);fp.rotation.z=-avatar.rotation.y;
 fp.userData.noShadow=true;scene.add(fp);
 footprints.push({m:fp,life:1});
 if(footprints.length>70){const old=footprints.shift();scene.remove(old.m);}
 stepSide*=-1;
}
function spawnBreath(){if(rideState!=="none")return;
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX.smoke,transparent:true,opacity:0,depthWrite:false}));
 const fx=Math.sin(avatar.rotation.y),fz=Math.cos(avatar.rotation.y);
 s.position.set(avatar.position.x+fx*.45,1.28,avatar.position.z+fz*.45);
 s.scale.setScalar(.14);s.userData.noShadow=true;scene.add(s);
 breathPuffs.push({s,life:0,fx,fz});
}

function makeGift(x,z){giftGroup=new THREE.Group();
 const wrap=texMat(TEX.wrap,.42);
 const boxM=box(1.5,1.1,1.5,wrap,0,.55,0);giftGroup.add(boxM);
 giftLid=new THREE.Group();giftLid.position.set(0,1.1,-.75);
 const lid=box(1.66,.34,1.66,wrap,0,.17,.75);giftLid.add(lid);
 const lidRibbon=box(.34,.38,1.7,std({color:0xf4c95d,roughness:.3,metalness:.55}),0,.17,.75);
 giftLid.add(lidRibbon);giftGroup.add(giftLid);
 const gold=std({color:0xf4c95d,roughness:.3,metalness:.55});
 giftGroup.add(box(.34,1.14,1.54,gold,0,.56,0));
 giftGroup.add(box(1.54,1.14,.34,gold,0,.56,0));
 [-1,1].forEach(s=>{const loop=new THREE.Mesh(new THREE.TorusGeometry(.3,.1,10,22),gold);
  loop.position.set(s*.26,1.52,0);loop.rotation.set(.5,s*.7,s*.5);shadowed(loop);giftGroup.add(loop);});
 const knot=new THREE.Mesh(new THREE.SphereGeometry(.15,12,12),gold);
 knot.position.y=1.48;giftGroup.add(knot);
 const glow=glowSprite(2.6,.4);glow.position.y=.9;giftGroup.add(glow);
 giftGroup.scale.setScalar(1.02);giftGroup.position.set(x,0,z);giftGroup.name="gift";scene.add(giftGroup);}

function burst(pos,color,n=50){if(!scene)return;
 const geo=new THREE.BufferGeometry();const p=new Float32Array(n*3);const v=[];
 for(let i=0;i<n;i++){p.set([pos.x,pos.y+1.4,pos.z],i*3);
  v.push([(Math.random()-.5)*7,Math.random()*6+2,(Math.random()-.5)*7]);}
 geo.setAttribute("position",new THREE.BufferAttribute(p,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({color,size:.3,transparent:true,opacity:1,
  map:TEX?TEX.flake:null,depthWrite:false,blending:THREE.AdditiveBlending}));
 pts.userData.noShadow=true;scene.add(pts);bursts.push({pts,v,life:1});}
function fireworks(){const cols=[0xe63946,0xf4c95d,0x38b6ff,0xff5d8f,0x9dffb0,0xc49aff];
 cols.forEach((c,i)=>setTimeout(()=>burst(new THREE.Vector3((Math.random()-.5)*18,8.5+Math.random()*4.5,-4-Math.random()*9),c,150),i*240));}

function buildEnvironment(){
 /* gradient night sky dome */
 const sky=new THREE.Mesh(new THREE.SphereGeometry(160,32,18),new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{top:{value:new THREE.Color(0x2b4076)},mid:{value:new THREE.Color(0x6d84bd)},
   horizon:{value:new THREE.Color(0xd6c9e4)},glow:{value:new THREE.Color(0xf2b8c6)}},
  vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:`varying vec3 vP;uniform vec3 top;uniform vec3 mid;uniform vec3 horizon;uniform vec3 glow;
   void main(){float h=normalize(vP).y;
    vec3 c=mix(horizon,mid,smoothstep(0.,.32,h));
    c=mix(c,top,smoothstep(.3,.85,h));
    c+=glow*pow(max(0.,1.-abs(h-.02)*5.),3.)*.35;
    gl_FragColor=vec4(c,1.);}`}));
 sky.userData.noShadow=true;scene.add(sky);
 /* stars — two depths */
 [[900,.5,.95],[500,1.05,.8]].forEach(cfg=>{
  const geo=new THREE.BufferGeometry();const pos=new Float32Array(cfg[0]*3);
  for(let i=0;i<cfg[0];i++){const a=rr(0,Math.PI*2),el=rr(.08,1.35),rad=145;
   pos.set([Math.cos(a)*Math.cos(el)*rad,Math.sin(el)*rad,Math.sin(a)*Math.cos(el)*rad],i*3);}
  geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xeaf2ff,size:cfg[1],
   map:TEX.flake,transparent:true,opacity:cfg[2],depthWrite:false,fog:false}));
  pts.userData.noShadow=true;scene.add(pts);});
 /* moon + halo */
 const moonDisc=new THREE.Mesh(new THREE.CircleGeometry(7.5,40),
  new THREE.MeshBasicMaterial({map:TEX.moon,transparent:true,fog:false}));
 moonDisc.position.set(-52,58,-118);moonDisc.lookAt(0,4,20);moonDisc.userData.noShadow=true;
 scene.add(moonDisc);
 const halo=glowSprite(42,.5,TEX.halo);halo.position.copy(moonDisc.position);scene.add(halo);
 /* aurora ribbons */
 [[0x2effa8,.07,56,-125,0],[0x38b6ff,.05,66,-132,14]].forEach(cfg=>{
  const geo=new THREE.PlaneGeometry(190,13,90,1);const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){const px=p.getX(i);
   p.setY(i,p.getY(i)+Math.sin(px*.045+cfg[4])*(3.2-Math.abs(p.getY(i))*.18));
   p.setZ(i,Math.cos(px*.03+cfg[4])*7);}
  geo.computeVertexNormals();
  const material=new THREE.MeshBasicMaterial({color:cfg[0],transparent:true,opacity:cfg[1],
   side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
  const rib=new THREE.Mesh(geo,material);rib.position.set(0,cfg[2],cfg[3]);
  rib.rotation.x=.32;rib.userData.noShadow=true;scene.add(rib);
  auroraMats.push({m:material,base:cfg[1],ph:cfg[4]});});
 /* distant mountains */
 const mMat=std({color:0x33476e,roughness:1,flatShading:true});
 const mSnow=std({color:0xdfeaf8,roughness:.95,flatShading:true});
 [[-72,-96,30,34],[-34,-108,38,44],[8,-112,42,48],[52,-100,34,38],[86,-78,28,30],
  [-96,-40,26,28],[98,-34,26,27],[-88,26,24,22],[92,30,24,23]].forEach(m=>{
  const geo=jitter(new THREE.ConeGeometry(m[2],m[3],9,4),2.6,.16);
  const cone=new THREE.Mesh(geo,mMat);cone.position.set(m[0],m[3]/2-2,m[1]);
  cone.rotation.y=rr(0,6);scene.add(cone);
  const cap=new THREE.Mesh(jitter(new THREE.ConeGeometry(m[2]*.42,m[3]*.4,9,3),1.1,.2),mSnow);
  cap.position.set(m[0],m[3]-2-m[3]*.2,m[1]);cap.rotation.y=cone.rotation.y;scene.add(cap);});
 /* pine forest ring — instanced */
 const treeCount=isMobile?36:90;
 const trunkIM=new THREE.InstancedMesh(new THREE.CylinderGeometry(.22,.36,2,7),texMat(TEX.bark,.95),treeCount);
 const folIM=new THREE.InstancedMesh(jitter(new THREE.ConeGeometry(2.3,6.4,10,3),.22,1.8),
  std({map:TEX.foliage,roughness:.97,color:0x8fb49a}),treeCount);
 const snowIM=new THREE.InstancedMesh(new THREE.ConeGeometry(1.15,2.4,10),texMat(TEX.snow,.96),treeCount);
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),col=new THREE.Color();
 for(let i=0;i<treeCount;i++){const a=rr(0,Math.PI*2),rad=rr(39,68);
  const px=Math.cos(a)*rad,pz=Math.sin(a)*rad-6,sc=rr(.9,1.9);
  e.set(0,rr(0,6.28),0);q.setFromEuler(e);
  m4.compose(new THREE.Vector3(px,1*sc,pz),q,new THREE.Vector3(sc,sc,sc));trunkIM.setMatrixAt(i,m4);
  m4.compose(new THREE.Vector3(px,(2+3.2)*sc,pz),q,new THREE.Vector3(sc,sc,sc));folIM.setMatrixAt(i,m4);
  folIM.setColorAt(i,col.setHSL(.36+rr(-.03,.03),rr(.32,.5),rr(.16,.3)));
  m4.compose(new THREE.Vector3(px,(2+5.4)*sc,pz),q,new THREE.Vector3(sc,sc,sc));snowIM.setMatrixAt(i,m4);}
 folIM.castShadow=true;scene.add(trunkIM,folIM,snowIM);
}
function buildGround(){
 const geo=new THREE.PlaneGeometry(210,210,72,72);geo.rotateX(-Math.PI/2);
 const p=geo.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),d=Math.hypot(x,z+4);
  const lift=THREE.MathUtils.smoothstep(d,30,95);
  const h=(Math.sin(x*.09)*Math.cos(z*.075)*2.4+Math.sin(x*.23+z*.17)*.8)*lift
   +Math.sin(x*.55)*Math.cos(z*.5)*.05;
  p.setY(i,h-.03);}
 geo.computeVertexNormals();
 const ground=new THREE.Mesh(geo,std({map:TEX.snow,bumpMap:TEX.snow,bumpScale:.7,roughness:.96}));
 ground.receiveShadow=true;ground.userData.ground=true;scene.add(ground);
 /* curved cobble path */
 const pts=[];for(let i=0;i<=28;i++){const t=i/28,z=26-t*50;
  pts.push(new THREE.Vector3(Math.sin(z*.075)*1.5,0,z));}
 const curve=new THREE.CatmullRomCurve3(pts);
 const seg=72,positions=[],uvs=[],indices=[];
 for(let i=0;i<=seg;i++){const t=i/seg,c=curve.getPoint(t),tan=curve.getTangent(t);
  const nx=-tan.z,nz=tan.x,w=2.05;
  positions.push(c.x-nx*w,.035,c.z-nz*w,c.x+nx*w,.035,c.z+nz*w);
  uvs.push(0,t*11,1,t*11);
  if(i<seg){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}}
 const pg=new THREE.BufferGeometry();
 pg.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
 pg.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));
 pg.setIndex(indices);pg.computeVertexNormals();
 const path=new THREE.Mesh(pg,texMat(TEX.path,.94));
 path.receiveShadow=true;scene.add(path);
 /* plaza around the big tree */
 const plaza=new THREE.Mesh(new THREE.CircleGeometry(6.4,40),texMat(TEX.path,.94));
 plaza.rotation.x=-Math.PI/2;plaza.position.set(0,.04,-9);plaza.receiveShadow=true;scene.add(plaza);
 const plazaRing=new THREE.Mesh(new THREE.RingGeometry(6.4,6.85,40),texMat(TEX.snow,.96));
 plazaRing.rotation.x=-Math.PI/2;plazaRing.position.set(0,.045,-9);plazaRing.receiveShadow=true;scene.add(plazaRing);
 /* frozen pond */
 const pond=new THREE.Group();pond.position.set(14.5,0,13);pond.rotation.y=-.5;
 const ice=new THREE.Mesh(new THREE.CircleGeometry(4.6,40),
  std({map:TEX.ice,roughness:.12,metalness:.28,transparent:true,opacity:.96}));
 ice.rotation.x=-Math.PI/2;ice.scale.set(1.25,1,.78);ice.position.y=.05;
 ice.receiveShadow=true;pond.add(ice);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(4.6,.22,10,44),std({map:TEX.snow,roughness:.97,transparent:true,opacity:.72}));
 rim.rotation.x=Math.PI/2;rim.scale.set(1.25,.78,.32);rim.position.y=.025;
 shadowed(rim,false,true);pond.add(rim);
 for(let i=0;i<5;i++){const streak=new THREE.Mesh(new THREE.PlaneGeometry(rr(1.4,3),.16),
   new THREE.MeshBasicMaterial({color:0xdff2ff,transparent:true,opacity:.32,
    depthWrite:false,blending:THREE.AdditiveBlending}));
  streak.rotation.x=-Math.PI/2;streak.rotation.z=rr(-.4,.4);
  streak.position.set(rr(-3,3),.075,rr(-1.8,1.8));streak.userData.noShadow=true;
  pond.add(streak);pondStreaks.push({m:streak.material,ph:rr(0,9),base:.16});}
 scene.add(pond);
 /* rocks + drifts */
 for(let i=0;i<11;i++){const a=rr(0,6.28),rad=rr(14,34);
  const px=Math.cos(a)*rad,pz=Math.sin(a)*rad-2;
  if(Math.abs(px)<4.6&&pz>-26&&pz<26)continue;
  const rock=new THREE.Mesh(jitter(new THREE.DodecahedronGeometry(rr(.32,.95),1),.1,2.4),
   texMat(TEX.stone,.95));
  rock.position.set(px,rr(.05,.3),pz);rock.rotation.set(rr(0,3),rr(0,3),rr(0,3));
  shadowed(rock);scene.add(rock);
  const drift=new THREE.Mesh(jitter(new THREE.SphereGeometry(rr(.8,2),18,12),.1,2),texMat(TEX.snow,.96));
  drift.scale.y=.3;drift.position.set(px+rr(-1,1),.02,pz+rr(-1,1));
  shadowed(drift,false,true);scene.add(drift);}
 /* ground sparkle */
 const count=isMobile?260:1000;const pos=new Float32Array(count*3);
 for(let i=0;i<count;i++){const a=rr(0,6.28),rad=Math.sqrt(rnd())*34;
  pos.set([Math.cos(a)*rad,.07,Math.sin(a)*rad-3],i*3);}
 const sg=new THREE.BufferGeometry();sg.setAttribute("position",new THREE.BufferAttribute(pos,3));
 const sparkle=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.09,
  map:TEX.flake,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));
 sparkle.userData.noShadow=true;scene.add(sparkle);
}
function buildFencesAndProps(){
 const railMat=texMat(TEX.bark,.92);
 [-1,1].forEach(side=>{let prev=null;
  for(let z=19;z>=-19;z-=2.4){if(z<2.5&&z>-16){prev=null;continue;}
   const x=side*4.15;
   const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
   pushInst("post",g,new THREE.Vector3(0,.52,0),0xffffff,1);
   pushInst("cap",g,new THREE.Vector3(0,1.08,0),0xffffff,1);
   if(prev){[.78,.42].forEach(h=>{const dx=x-prev.x,dz=z-prev.z,len=Math.hypot(dx,dz);
     const rail=box(.09,.13,len,railMat,(x+prev.x)/2,h,(z+prev.z)/2);
     rail.rotation.y=Math.atan2(dx,dz);scene.add(rail);});}
   prev={x,z};}});
 /* barrels, crates, bench, sled */
 function barrel(x,z){const g=new THREE.Group();
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.95,14),texMat(woodTex("#6b4426",8,false),.9));
  body.position.y=.48;shadowed(body);g.add(body);
  [.18,.78].forEach(y=>{const band=new THREE.Mesh(new THREE.TorusGeometry(.435,.03,8,22),
   plain(0x2a2f38,.4,{metalness:.7}));band.rotation.x=Math.PI/2;band.position.y=y;g.add(band);});
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.44,.44,.1,14),texMat(TEX.snow,.96));
  cap.position.y=1;shadowed(cap);g.add(cap);
  g.position.set(x,0,z);scene.add(g);}
 barrel(-8.8,-4.6);barrel(8.8,-4.6);
 [[9.6,-4.4,.8],[-9.6,-4.4,.8]].forEach(c=>{
  const crate=box(c[2],c[2],c[2],texMat(woodTex("#7a5636",5,true),.9),c[0],c[2]/2,c[1]);
  crate.rotation.y=rr(0,1);scene.add(crate);
  const cap=box(c[2]*1.04,.1,c[2]*1.04,texMat(TEX.snow,.96),c[0],c[2]+.04,c[1]);
  cap.rotation.y=crate.rotation.y;scene.add(cap);});
 const bench=new THREE.Group();bench.position.set(-6.3,0,9.5);bench.rotation.y=.7;
 [-.7,.7].forEach(x=>bench.add(box(.14,.55,.6,plain(0x1d2738,.5,{metalness:.6}),x,.28,0)));
 bench.add(box(1.9,.1,.62,texMat(TEX.door,.88),0,.58,0));
 bench.add(box(1.9,.09,.5,texMat(TEX.snow,.96),0,.67,0));
 const back=box(1.9,.5,.09,texMat(TEX.door,.88),0,1.02,-.3);back.rotation.x=-.16;bench.add(back);
 scene.add(bench);
 const sled=new THREE.Group();sled.position.set(5.8,0,11.5);sled.rotation.y=-.8;
 [-.34,.34].forEach(x=>{const runner=box(.07,.09,1.7,plain(0xb81f2d,.45),x,.1,0);sled.add(runner);});
 for(let i=0;i<5;i++)sled.add(box(.85,.06,.24,texMat(TEX.door,.88),0,.24,-.66+i*.33));
 scene.add(sled);
}
function buildSmoke(){
 smokeOrigins.forEach(o=>{o.group.updateMatrixWorld(true);
  o.world=o.local.clone().applyMatrix4(o.group.matrixWorld);});
 const per=isMobile?1:4;
 smokeOrigins.forEach(o=>{for(let i=0;i<per;i++){
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX.smoke,transparent:true,
   opacity:0,depthWrite:false}));
  s.userData.noShadow=true;scene.add(s);
  smokePuffs.push({s,origin:o.world,ph:rnd(),speed:rr(.055,.085),drift:rr(.5,1.1)});}});
}
function buildSnowfall(){
 const layers=isMobile?[[420,.16,.75],[260,.3,.9],[110,.55,.95]]
                     :[[1300,.15,.7],[900,.3,.88],[360,.58,.95]];
 if(REDUCED)layers.forEach(l=>l[0]=Math.floor(l[0]*.3));
 snow=new THREE.Group();snowLayers=[];
 layers.forEach(cfg=>{const count=cfg[0];
  const pos=new Float32Array(count*3),vel=new Float32Array(count),phase=new Float32Array(count);
  for(let i=0;i<count;i++){pos.set([(rnd()-.5)*96,rnd()*38,(rnd()-.5)*96],i*3);
   vel[i]=rr(.9,2.6)*(cfg[1]*2.2);phase[i]=rr(0,6.28);}
  const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffffff,size:cfg[1],
   map:TEX.flake,transparent:true,opacity:cfg[2],depthWrite:false}));
  pts.userData.noShadow=true;snow.add(pts);
  snowLayers.push({pts,vel,phase,total:count});});
 scene.add(snow);
 /* warm glowing dust near the village */
 const count=isMobile?80:260;const pos=new Float32Array(count*3);
 for(let i=0;i<count;i++)pos.set([(rnd()-.5)*46,rr(.4,7.5),(rnd()-.5)*46-4],i*3);
 const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
 glowPts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffd98a,size:.13,
  map:TEX.flake,transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}));
 glowPts.userData.noShadow=true;scene.add(glowPts);
}

/* ----- v5: Santa sleigh entry (original primitives) ----- */
let sleigh=null,sleighT=-1,sleighCurve=null,sleighTrail=null,sleighBlob=null;
let sleighLanded=false,sleighWave=0,danceT=0;const sleighPuffs=[];
let rideState="none",stepT=0;const stepFrom=new THREE.Vector3(),stepTo=new THREE.Vector3(0,0,9.8);
function attachAvatarToSleigh(){if(!avatar||!sleigh)return;sleigh.add(avatar);
 avatar.position.set(.42,1.16,-.05);avatar.rotation.set(0,0,0);avatar.scale.setScalar(1);
 const b=avatar.getObjectByName("avatarBlob");if(b)b.visible=false;}
function detachAvatarToGround(){if(!avatar)return;scene.add(avatar);
 avatar.position.copy(stepTo);avatar.rotation.set(0,0,0);
 const b=avatar.getObjectByName("avatarBlob");if(b)b.visible=true;rideState="none";}
const SLEIGH_DUR=8.5;
function cylBetween(a,b,r,material,parent){
 const dir=new THREE.Vector3().subVectors(b,a),len=dir.length();
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,8),material);
 m.position.copy(a).addScaledVector(dir,.5);
 m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());
 shadowed(m);parent.add(m);return m;}
function buildReindeer(lead){
 const g=new THREE.Group();
 const fur=std({color:0x8a5a38,roughness:.92}),furL=std({color:0xc99a68,roughness:.92});
 const dark=plain(0x241610,.5),cream=std({color:0xf3e3c2,roughness:.95});
 const body=new THREE.Mesh(new THREE.SphereGeometry(.46,22,16),fur);
 body.scale.set(.82,.86,1.45);body.position.y=1.08;shadowed(body);g.add(body);
 const chest=new THREE.Mesh(new THREE.SphereGeometry(.34,18,14),cream);
 chest.scale.set(.8,.95,.8);chest.position.set(0,1.02,.52);g.add(chest);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.17,.24,.72,14),fur);
 neck.position.set(0,1.38,.62);neck.rotation.x=-.62;shadowed(neck);g.add(neck);
 const head=new THREE.Group();head.position.set(0,1.68,.92);g.add(head);
 const skull=new THREE.Mesh(new THREE.SphereGeometry(.27,22,16),fur);
 skull.scale.set(.82,.9,1.05);shadowed(skull);head.add(skull);
 const muzzle=new THREE.Mesh(new THREE.SphereGeometry(.16,16,12),furL);
 muzzle.scale.set(.82,.72,1.25);muzzle.position.set(0,-.08,.27);head.add(muzzle);
 const nose=new THREE.Mesh(new THREE.SphereGeometry(.075,14,12),
  lead?std({color:0xff2e3e,emissive:0xd90429,emissiveIntensity:1.5,roughness:.3}):dark);
 nose.position.set(0,-.04,.48);head.add(nose);
 if(lead){const ng=glowSprite(.85,.65);ng.position.copy(nose.position);head.add(ng);}
 const ears=[];
 [-1,1].forEach(side=>{
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.04,12,10),dark);
  eye.position.set(side*.15,.08,.19);head.add(eye);
  const hi=new THREE.Mesh(new THREE.SphereGeometry(.013,8,8),new THREE.MeshBasicMaterial({color:0xffffff}));
  hi.position.set(side*.15+.015,.105,.225);head.add(hi);
  const ear=new THREE.Group();ear.position.set(side*.2,.2,-.04);head.add(ear);
  const flap=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),furL);
  flap.scale.set(1.15,.45,.7);flap.position.x=side*.1;shadowed(flap);ear.add(flap);
  ear.rotation.z=side*.5;ears.push(ear);
  /* antlers — branching */
  const antlerMat=std({color:0xd9c39a,roughness:.8});
  const base=new THREE.Vector3(side*.13,.24,-.05);
  const tip=new THREE.Vector3(side*.34,.78,-.28);
  cylBetween(base,tip,.032,antlerMat,head);
  cylBetween(new THREE.Vector3(side*.2,.46,-.14),new THREE.Vector3(side*.42,.62,-.1),.024,antlerMat,head);
  cylBetween(new THREE.Vector3(side*.27,.62,-.21),new THREE.Vector3(side*.3,.92,-.18),.022,antlerMat,head);
  cylBetween(base.clone().add(new THREE.Vector3(0,.08,.02)),new THREE.Vector3(side*.2,.5,.16),.022,antlerMat,head);});
 const legs=[];
 [[-.24,.42],[.24,.42],[-.24,-.45],[.24,-.45]].forEach(p=>{
  const hip=new THREE.Group();hip.position.set(p[0],.88,p[1]);
  hip.add(limb(.075,.055,.72,fur));
  const hoof=box(.13,.1,.2,dark,0,-.76,.04);hip.add(hoof);
  g.add(hip);legs.push(hip);});
 const tail=new THREE.Group();tail.position.set(0,1.28,-.66);g.add(tail);
 const tailM=new THREE.Mesh(new THREE.ConeGeometry(.11,.34,10),cream);
 tailM.position.y=-.12;tailM.rotation.x=.5;tail.add(tailM);
 /* harness + bells */
 const harness=new THREE.Mesh(new THREE.TorusGeometry(.42,.045,10,26),
  std({color:0xb81f2d,roughness:.55}));
 harness.scale.set(.9,1.05,1);harness.position.set(0,1.1,.38);g.add(harness);
 const gold=std({color:0xf4c95d,roughness:.25,metalness:.85});
 const bells=[];
 [-.3,-.15,0,.15,.3].forEach((x,i)=>{
  const bell=new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),gold);
  bell.position.set(x,.72-Math.abs(x)*.18,.52);g.add(bell);bells.push(bell);});
 g.userData={legs,head,tail,ears,bells};
 return g;}
function buildSanta(){
 const g=new THREE.Group();
 const red=std({color:0xc81f36,roughness:.82}),white=std({color:0xfbf6ea,roughness:.98});
 const skin=std({color:0xf2c49b,roughness:.55}),dark=plain(0x1c1410,.55);
 const torso=new THREE.Mesh(new THREE.SphereGeometry(.52,24,18),red);
 torso.scale.set(1,1.08,.88);torso.position.y=.62;shadowed(torso);g.add(torso);
 const belly=new THREE.Mesh(new THREE.SphereGeometry(.42,22,16),red);
 belly.scale.set(.92,.9,.75);belly.position.set(0,.42,.22);g.add(belly);
 const belt=new THREE.Mesh(new THREE.TorusGeometry(.5,.075,10,28),dark);
 belt.scale.set(1,.92,1);belt.rotation.x=Math.PI/2;belt.position.y=.38;g.add(belt);
 const buckle=box(.22,.17,.05,std({color:0xf4c95d,roughness:.25,metalness:.85}),0,.38,.5);g.add(buckle);
 const trim=box(.13,.78,.05,white,0,.72,.46);g.add(trim);
 [-1,1].forEach(side=>{
  const leg=new THREE.Mesh(new THREE.CylinderGeometry(.15,.17,.72,14),red);
  leg.position.set(side*.27,.18,.42);leg.rotation.x=Math.PI/2.25;shadowed(leg);g.add(leg);
  const boot=box(.2,.16,.42,dark,side*.27,.02,.82);g.add(boot);
  const cuff=new THREE.Mesh(new THREE.TorusGeometry(.17,.05,8,18),white);
  cuff.position.set(side*.27,.16,.66);cuff.rotation.x=.45;g.add(cuff);});
 function arm(side){const sh=new THREE.Group();sh.position.set(side*.5,.92,0);
  sh.add(limb(.14,.115,.52,red));
  const el=new THREE.Group();el.position.y=-.52;sh.add(el);
  el.add(limb(.11,.095,.42,red));
  const cuff=new THREE.Mesh(new THREE.TorusGeometry(.11,.045,8,18),white);
  cuff.rotation.x=Math.PI/2;cuff.position.y=-.4;el.add(cuff);
  const hand=new THREE.Mesh(new THREE.SphereGeometry(.11,14,12),skin);
  hand.position.y=-.52;shadowed(hand);el.add(hand);
  sh.rotation.z=side*.38;sh.rotation.x=-.55;el.rotation.x=-.35;g.add(sh);
  return {sh,el};}
 const armL=arm(-1),armR=arm(1);
 const head=new THREE.Group();head.position.y=1.38;g.add(head);
 const skull=new THREE.Mesh(new THREE.SphereGeometry(.34,26,20),skin);
 skull.scale.set(.92,1,.94);shadowed(skull);head.add(skull);
 const beard=new THREE.Mesh(new THREE.SphereGeometry(.34,24,18),white);
 beard.scale.set(.95,1.35,.72);beard.position.set(0,-.34,.13);shadowed(beard);head.add(beard);
 const beardTip=new THREE.Mesh(new THREE.ConeGeometry(.24,.55,18),white);
 beardTip.rotation.x=Math.PI;beardTip.position.set(0,-.82,.16);head.add(beardTip);
 [-1,1].forEach(side=>{
  const mo=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),white);
  mo.scale.set(1.25,.42,.6);mo.position.set(side*.13,-.13,.3);mo.rotation.z=side*-.28;head.add(mo);
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),dark);
  eye.position.set(side*.12,.1,.3);head.add(eye);
  const brow=box(.13,.035,.03,white,side*.12,.2,.31);brow.rotation.z=side*.12;head.add(brow);
  const blush=new THREE.Mesh(new THREE.CircleGeometry(.07,14),
   new THREE.MeshBasicMaterial({color:0xff8fa5,transparent:true,opacity:.55}));
  blush.position.set(side*.2,-.02,.28);blush.rotation.y=side*.5;head.add(blush);});
 const nose=new THREE.Mesh(new THREE.SphereGeometry(.07,14,12),std({color:0xe89a72,roughness:.5}));
 nose.position.set(0,0,.34);head.add(nose);
 const hatBand=new THREE.Mesh(new THREE.CylinderGeometry(.36,.38,.17,24),white);
 hatBand.position.y=.3;hatBand.rotation.z=.08;head.add(hatBand);
 const hat=new THREE.Mesh(new THREE.ConeGeometry(.34,.78,24),red);
 hat.position.set(-.08,.72,-.02);hat.rotation.z=.42;shadowed(hat);head.add(hat);
 const pom=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),white);
 pom.position.set(-.42,1.02,-.02);head.add(pom);
 g.userData={armL:armL.sh,armR:armR.sh,elL:armL.el,elR:armR.el,head};
 return g;}
function buildSleigh(){
 const g=new THREE.Group();g.name="santaSleigh";
 const red=std({color:0xb81f2d,roughness:.42,metalness:.08});
 const redDark=std({color:0x8e1420,roughness:.5});
 const gold=std({color:0xf4c95d,roughness:.28,metalness:.8});
 const wood=texMat(TEX.door,.82),green=std({map:TEX.foliage,color:0xbfe6c8,roughness:.95});
 const cream=std({color:0xfbf6ea,roughness:.95});
 /* runners with front curl */
 [-1,1].forEach(side=>{
  const runner=box(.09,.1,3.5,gold,side*.82,.18,-.9);g.add(runner);
  const curl=new THREE.Mesh(new THREE.TorusGeometry(.42,.055,10,26,Math.PI*1.15),gold);
  curl.position.set(side*.82,.58,.82);curl.rotation.y=Math.PI/2;curl.rotation.z=-.25;
  shadowed(curl);g.add(curl);
  [-2.2,-1.2,-.2].forEach(z=>cylBetween(new THREE.Vector3(side*.82,.2,z),
   new THREE.Vector3(side*.68,.72,z+.12),.045,gold,g));});
 /* hull + seat + backrest */
 const hull=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),red);
 hull.scale.set(.92,.58,1.72);hull.position.set(0,.82,-1.05);shadowed(hull);g.add(hull);
 const deck=box(1.55,.16,3.05,redDark,0,1.08,-1.05);g.add(deck);
 [-1,1].forEach(side=>{
  const panel=box(.13,.78,2.75,red,side*.78,1.32,-1.08);panel.rotation.z=side*-.1;g.add(panel);
  const trim=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,2.8,10),gold);
  trim.rotation.x=Math.PI/2;trim.position.set(side*.86,1.73,-1.08);g.add(trim);
  const swirl=new THREE.Mesh(new THREE.TorusGeometry(.3,.055,10,26),gold);
  swirl.position.set(side*.88,1.2,-.35);swirl.rotation.y=Math.PI/2;g.add(swirl);
  const lantern=new THREE.Mesh(new THREE.SphereGeometry(.13,14,12),
   new THREE.MeshBasicMaterial({color:0xffe2a0}));
  lantern.position.set(side*.82,1.72,.48);lantern.userData.noShadow=true;g.add(lantern);
  const lg=glowSprite(1.5,.55);lg.position.copy(lantern.position);g.add(lg);});
 const dash=box(1.62,.72,.14,red,0,1.42,.38);dash.rotation.x=-.28;g.add(dash);
 const dashTrim=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,1.66,10),gold);
 dashTrim.rotation.z=Math.PI/2;dashTrim.position.set(0,1.8,.28);g.add(dashTrim);
 const back=box(1.58,1.05,.16,red,0,1.62,-2.42);back.rotation.x=.18;g.add(back);
 const backTrim=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,1.62,10),gold);
 backTrim.rotation.z=Math.PI/2;backTrim.position.set(0,2.16,-2.52);g.add(backTrim);
 const seat=box(1.3,.2,1.05,std({color:0x14532d,roughness:.9}),0,1.22,-1.35);g.add(seat);
 const seatBack=box(1.3,.72,.16,std({color:0x14532d,roughness:.9}),0,1.58,-1.92);
 seatBack.rotation.x=.14;g.add(seatBack);
 /* garland + bulbs around hull (own meshes — sleigh moves) */
 const bulbCols=[0xffd27a,0xff6b6b,0x6bcbff,0xff9de2,0x9dffb0];
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2;
  const x=Math.cos(a)*.94,z=-1.05+Math.sin(a)*1.78;
  const leaf=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),green);
  leaf.scale.set(1,.72,1);leaf.position.set(x,1.62+Math.sin(a*3)*.03,z);g.add(leaf);
  if(i%2===0){const bulb=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),
   new THREE.MeshBasicMaterial({color:bulbCols[i%bulbCols.length]}));
   bulb.position.set(x*1.03,1.52,z);bulb.userData.noShadow=true;g.add(bulb);}}
 /* gift sack + presents behind Santa */
 const sack=new THREE.Mesh(new THREE.SphereGeometry(.68,22,16),
  std({color:0x1d7a4f,roughness:.92}));
 sack.scale.set(1,1.08,.9);sack.position.set(-.55,1.72,-2.25);shadowed(sack);g.add(sack);
 const sackTop=new THREE.Mesh(new THREE.ConeGeometry(.3,.42,14),std({color:0x14532d,roughness:.92}));
 sackTop.position.set(-.55,2.48,-2.25);sackTop.rotation.z=.25;g.add(sackTop);
 [[.42,2.0,-2.25,.46,0x2e9bdc],[.62,1.62,-1.95,.38,0xff5d8f],[-.72,1.45,-1.9,.34,0xf4c95d]]
 .forEach(p=>{const pr=box(p[3],p[3]*.82,p[3],texMat(TEX.wrap,.5),p[0],p[1],p[2]);
  pr.rotation.set(rr(-.25,.25),rr(0,1),rr(-.2,.2));g.add(pr);});
 const santa=buildSanta();santa.position.set(-.52,1.3,-1.35);santa.scale.setScalar(1.02);g.add(santa);
 /* reindeer team — 2 pairs, lead pair in front */
 const deer=[];
 [[-1.08,4.45,true],[1.08,4.45,false],[-1.16,2.05,false],[1.16,2.05,false]].forEach(p=>{
  const d=buildReindeer(p[2]);d.position.set(p[0],.12,p[1]);d.scale.setScalar(p[2]?.98:.92);
  g.add(d);deer.push(d);});
 /* harness straps + reins */
 const strapMat=std({color:0x5b3421,roughness:.8});
 [-1,1].forEach(side=>{
  cylBetween(new THREE.Vector3(side*.62,1.35,.3),new THREE.Vector3(side*1.16,1.2,1.9),.032,strapMat,g);
  cylBetween(new THREE.Vector3(side*1.16,1.2,2.45),new THREE.Vector3(side*1.08,1.22,4.25),.03,strapMat,g);
  const reinCurve=new THREE.CatmullRomCurve3([
   new THREE.Vector3(-.52+side*.48,2.1,-.8),
   new THREE.Vector3(side*.85,1.95,.9),
   new THREE.Vector3(side*1.12,1.85,2.8),
   new THREE.Vector3(side*1.08,1.82,5.2)]);
  const rein=new THREE.Mesh(new THREE.TubeGeometry(reinCurve,28,.018,6),strapMat);
  g.add(rein);});
 const glow=glowSprite(5.2,.34);glow.position.set(0,1.7,.6);g.add(glow);
 g.userData={santa:santa.userData,deer};
 g.scale.setScalar(1.08);
 g.position.set(-6.2,0,1.2);g.rotation.y=.85;g.visible=false;
 scene.add(g);sleigh=g;
 /* sparkle trail */
 const n=isMobile?150:240,pos=new Float32Array(n*3);
 for(let i=0;i<n;i++)pos.set([0,-60,0],i*3);
 const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
 sleighTrail=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffd98a,size:.24,
  map:TEX.flake,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));
 sleighTrail.userData.noShadow=true;sleighTrail.frustumCulled=false;scene.add(sleighTrail);
 /* soft blob shadow that follows (static shadow map) */
 sleighBlob=new THREE.Mesh(new THREE.CircleGeometry(2.6,28),
  new THREE.MeshBasicMaterial({color:0x16294f,transparent:true,opacity:0,depthWrite:false}));
 sleighBlob.rotation.x=-Math.PI/2;sleighBlob.position.y=.06;
 sleighBlob.scale.set(.75,1.7,1);sleighBlob.userData.noShadow=true;scene.add(sleighBlob);
 sleighCurve=new THREE.CatmullRomCurve3([
  new THREE.Vector3(-36,17,-40),new THREE.Vector3(-23,16,-36),
  new THREE.Vector3(-5,15,-38),new THREE.Vector3(11,13,-30),
  new THREE.Vector3(20,10,-16),new THREE.Vector3(14,7,-4),
  new THREE.Vector3(4,5,-13),new THREE.Vector3(-6,3,-16.5),
  new THREE.Vector3(-10,1.35,-4),new THREE.Vector3(-6.2,0,1.2)],false,"catmullrom",.32);
 return g;}
function bellSound(){
 try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
  audioCtx.resume();const t0=audioCtx.currentTime;
  [1567,2093,2637,2093].forEach((f,i)=>{const o=audioCtx.createOscillator(),gn=audioCtx.createGain();
   o.type="sine";o.frequency.value=f;const t=t0+i*.13;
   gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(.11,t+.015);
   gn.gain.exponentialRampToValueAtTime(.0001,t+.5);
   o.connect(gn).connect(audioCtx.destination);o.start(t);o.stop(t+.55);});}catch(e){}}
function spawnSleighPuffs(){
 for(let i=0;i<(isMobile?16:26);i++){
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX.smoke,transparent:true,
   opacity:0,depthWrite:false}));
  const a=Math.random()*Math.PI*2,r=1+Math.random()*2.4;
  s.position.set(sleigh.position.x+Math.cos(a)*r,.35,sleigh.position.z+Math.sin(a)*r);
  s.scale.setScalar(.7+Math.random());s.userData.noShadow=true;scene.add(s);
  sleighPuffs.push({s,life:0,vx:Math.cos(a)*(1.2+Math.random()*1.6),
   vz:Math.sin(a)*(1.2+Math.random()*1.6)});}}
function finishSleigh(instant){
 if(!sleigh)return;sleighT=-1;sleighLanded=true;sleigh.visible=true;
 if(rideState==="riding"||rideState==="stepdown"){
  if(instant||REDUCED)detachAvatarToGround();
  else{scene.attach(avatar);stepFrom.copy(avatar.position);stepT=0;rideState="stepdown";
   const b=avatar.getObjectByName("avatarBlob");if(b)b.visible=true;}}
 sleigh.position.set(-6.2,0,1.2);sleigh.rotation.set(0,.85,0);
 if(sleighBlob){sleighBlob.position.set(-6.2,.06,1.2);
  sleighBlob.rotation.z=-.43;sleighBlob.material.opacity=.3;}
 if(!instant){spawnSleighPuffs();burst(new THREE.Vector3(-6.2,1,1.2),0xffffff,55);
  burst(new THREE.Vector3(-6.2,1.6,1.2),0xf4c95d,45);bellSound();
  sleighWave=2.6;cineT=2.8;
  if(rideState==="none")toast("Santa has landed! Follow the arrows to find every surprise.");}
 camYaw=0;camYawT=0;introT=1;if(instant)cineT=-1;if(camera&&avatar){camera.position.set(avatar.position.x,camH,avatar.position.z+camDist);if(camTarget)camTarget.set(avatar.position.x,1.45,avatar.position.z-.45);}
 if(renderer)renderer.shadowMap.needsUpdate=true;}
function startSleigh(withCouple){
 if(!sleigh)return;
 if(withCouple){rideState="riding";attachAvatarToSleigh();
  if(dog)dog.position.set(1.7,0,10.6);}
 if(REDUCED){finishSleigh(true);return;}
 sleigh.visible=true;sleighLanded=false;sleighT=0;sleighWave=SLEIGH_DUR+2;
 const arr=sleighTrail.geometry.attributes.position.array;
 for(let i=0;i<arr.length;i+=3){arr[i]=0;arr[i+1]=-60;arr[i+2]=0;}
 sleighTrail.geometry.attributes.position.needsUpdate=true;
 sleighTrail.material.opacity=.8;}
function updateSleigh(dt,t){
 if(!sleigh||!sleigh.visible)return;
 const flying=sleighT>=0;
 if(sleighWave>0)sleighWave-=dt;
 if(flying){
  sleighT+=dt;const raw=Math.min(1,sleighT/SLEIGH_DUR);
  const u=raw*raw*(3-2*raw);
  const pos=sleighCurve.getPoint(u,_slP),tan=sleighCurve.getTangent(u,_slT);
  pos.y+=Math.sin(t*2.4)*.14*(1-raw);
  sleigh.position.copy(pos);
  sleigh.lookAt(_slB.copy(pos).add(tan));
  sleigh.rotateZ(Math.sin(u*Math.PI*3.2)*.13*(1-raw*.6));
  sleigh.rotateX(Math.sin(t*2.4)*.018*(1-raw));
  /* trail */
  const attr=sleighTrail.geometry.attributes.position,arr=attr.array;
  arr.copyWithin(3,0,arr.length-3);
  const back=_slB.set(0,1.5,-3).applyMatrix4(sleigh.matrixWorld);
  arr[0]=back.x+(Math.random()-.5)*.7;arr[1]=back.y+(Math.random()-.5)*.7;
  arr[2]=back.z+(Math.random()-.5)*.7;attr.needsUpdate=true;
  if(sleighBlob){sleighBlob.position.set(pos.x,.06,pos.z);
   sleighBlob.rotation.z=-sleigh.rotation.y;
   const h=THREE.MathUtils.clamp(1-pos.y/24,.12,1);
   sleighBlob.material.opacity=.3*h;
   sleighBlob.scale.set(.75*(2-h),1.7*(2-h),1);}
  if(raw>=1)finishSleigh(false);
 }
 /* reindeer + Santa life */
 const U=sleigh.userData;
 U.deer.forEach((d,di)=>{const D=d.userData,ph=t*9.5+di*1.7;
  D.legs.forEach((leg,li)=>{
   const target=flying?Math.sin(ph+(li===0||li===3?0:Math.PI))*.78:0;
   leg.rotation.x+=(target-leg.rotation.x)*Math.min(1,dt*10);});
  d.position.y=.12+(flying?Math.abs(Math.sin(ph))*.13:Math.sin(t*1.8+di)*.012);
  D.head.rotation.x=flying?Math.sin(ph)*.09:Math.sin(t*.9+di*2)*.05;
  D.head.rotation.y=flying?0:Math.sin(t*.55+di*1.8)*.18;
  D.tail.rotation.z=Math.sin(t*(flying?9:5)+di)*.5;
  D.ears.forEach((e,ei)=>e.rotation.x=flying?Math.sin(ph+ei)*.2:Math.sin(t*2+di+ei)*.06);
  D.bells.forEach((b,bi)=>b.position.y=.72-Math.abs(b.position.x)*.18
   +(flying?Math.sin(ph*1.4+bi)*.03:0));});
 const waving=flying||sleighWave>0;
 const armTarget=waving?2.45+Math.sin(t*7)*.38:.42;
 U.santa.armR.rotation.z+=(armTarget-U.santa.armR.rotation.z)*Math.min(1,dt*7);
 U.santa.armR.rotation.x=waving?-.25:-.55;
 U.santa.elR.rotation.x=waving?-.25+Math.sin(t*7)*.22:-.35;
 U.santa.head.rotation.y=Math.sin(t*.8)*.16;
 U.santa.head.rotation.z=Math.sin(t*1.6)*.04;
 if(!flying&&sleighTrail.material.opacity>0)
  sleighTrail.material.opacity=Math.max(0,sleighTrail.material.opacity-dt*.35);
 for(let i=sleighPuffs.length-1;i>=0;i--){const p=sleighPuffs[i];p.life+=dt/1.6;
  p.s.position.x+=p.vx*dt;p.s.position.z+=p.vz*dt;p.s.position.y+=dt*.35;
  const sc=p.s.scale.x+dt*1.7;p.s.scale.set(sc,sc*.72,1);
  p.s.material.opacity=Math.sin(Math.min(1,p.life)*Math.PI)*.42;
  if(p.life>=1){scene.remove(p.s);sleighPuffs.splice(i,1);}}
}


/* ----- cute Christmas toy train — big tree ke chaaron or circular track ----- */
let trainCars=[],trainAngle=0,steamPool=[],steamT=0,trainLight=null;
const TRAIN_C={x:0,z:-9,r:6.9};
function trainWheel(x,z,r,parent,mat){
 const w=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.09,16),mat);
 w.rotation.z=Math.PI/2;w.position.set(x,r,z);parent.add(w);return w;}
function buildTrain(){
 const track=new THREE.Group();track.position.set(TRAIN_C.x,0,TRAIN_C.z);
 const railMat=std({color:0x9aa7b8,roughness:.32,metalness:.85});
 [-.34,.34].forEach(off=>{
  const rail=new THREE.Mesh(new THREE.TorusGeometry(TRAIN_C.r+off,.05,8,110),railMat);
  rail.rotation.x=Math.PI/2;rail.position.y=.14;track.add(rail);});
 const sleeperGeo=new THREE.BoxGeometry(1.3,.08,.36);
 const sleeperMat=texMat(TEX.door,.9);
 const sleepers=new THREE.InstancedMesh(sleeperGeo,sleeperMat,56);
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),one=new THREE.Vector3(1,1,1),pv=new THREE.Vector3();
 for(let i=0;i<56;i++){const ang=i/56*Math.PI*2;
  pv.set(Math.cos(ang)*TRAIN_C.r,.07,Math.sin(ang)*TRAIN_C.r);
  e.set(0,-ang,0);q.setFromEuler(e);m4.compose(pv,q,one);sleepers.setMatrixAt(i,m4);}
 sleepers.receiveShadow=true;track.add(sleepers);scene.add(track);

 const red=std({color:0xb81f2d,roughness:.42,metalness:.1});
 const green=std({color:0x1d7a4f,roughness:.5});
 const gold=std({color:0xf4c95d,roughness:.28,metalness:.8});
 const dark=plain(0x22242e,.5),cream=std({color:0xfbf6ea,roughness:.9});
 const bulbCols=[0xffd27a,0xff6b6b,0x6bcbff,0xff9de2,0x9dffb0];
 function bulbs(parent,n,y,z0,z1){
  for(let i=0;i<n;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.045,8,8),
   new THREE.MeshBasicMaterial({color:bulbCols[i%bulbCols.length]}));
   b.position.set(i%2?.34:-.34,y,z0+(z1-z0)*(n===1?.5:i/(n-1)));
   b.userData.noShadow=true;parent.add(b);}}
 function wagonBase(color){
  const g=new THREE.Group();
  const body=box(.72,.42,1.25,color,0,.48,0);g.add(body);
  const rim=box(.8,.09,1.33,gold,0,.72,0);g.add(rim);
  const wheels=[trainWheel(-.34,.42,.17,g,dark),trainWheel(.34,.42,.17,g,dark),
                trainWheel(-.34,-.42,.17,g,dark),trainWheel(.34,-.42,.17,g,dark)];
  g.userData.wheels=wheels;return g;}
 /* locomotive */
 const loco=new THREE.Group();
 const boiler=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,1.05,18),green);
 boiler.rotation.x=Math.PI/2;boiler.position.set(0,.62,.28);loco.add(boiler);
 const nose=new THREE.Mesh(new THREE.SphereGeometry(.3,18,14),red);
 nose.scale.z=.55;nose.position.set(0,.62,.82);loco.add(nose);
 const chimney=new THREE.Mesh(new THREE.CylinderGeometry(.11,.16,.42,14),dark);
 chimney.position.set(0,1.08,.62);loco.add(chimney);
 const chimTop=new THREE.Mesh(new THREE.CylinderGeometry(.19,.13,.16,14),gold);
 chimTop.position.set(0,1.34,.62);loco.add(chimTop);
 const dome=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),gold);
 dome.position.set(0,.94,.18);loco.add(dome);
 const cab=box(.78,.85,.72,red,0,.78,-.52);loco.add(cab);
 const roof=box(.92,.1,.88,cream,0,1.26,-.52);loco.add(roof);
 [-1,1].forEach(s=>{const win=box(.04,.34,.4,std({color:0xffd98a,emissive:0xffb45e,emissiveIntensity:1.4,roughness:.3}),s*.4,.92,-.52);loco.add(win);});
 const base=box(.8,.16,1.9,dark,0,.3,0);loco.add(base);
 const cow=new THREE.Mesh(new THREE.ConeGeometry(.42,.55,4),gold);
 cow.rotation.set(Math.PI/2.4,Math.PI/4,0);cow.position.set(0,.34,1.05);loco.add(cow);
 const lampM=new THREE.Mesh(new THREE.SphereGeometry(.11,12,10),
  new THREE.MeshBasicMaterial({color:0xffe2a0}));
 lampM.position.set(0,.68,1.0);lampM.userData.noShadow=true;loco.add(lampM);
 const lg=glowSprite(1.5,.6);lg.position.copy(lampM.position);loco.add(lg);
 trainLight=new THREE.PointLight(0xffc978,7,8,2);trainLight.position.set(0,.8,1.2);loco.add(trainLight);
 loco.userData.wheels=[trainWheel(-.36,.62,.24,loco,red),trainWheel(.36,.62,.24,loco,red),
  trainWheel(-.36,-.05,.24,loco,red),trainWheel(.36,-.05,.24,loco,red),
  trainWheel(-.36,-.68,.19,loco,dark),trainWheel(.36,-.68,.19,loco,dark)];
 bulbs(loco,6,.42,-.85,.8);
 scene.add(loco);loco.scale.setScalar(1.28);trainCars.push({g:loco,off:0});
 /* wagon 1 — gifts */
 const w1=wagonBase(red);
 [[-.16,.95,.3,.34,0x2e9bdc],[.17,.92,-.25,.3,0xff5d8f],[0,1.22,.02,.28,0xf4c95d]].forEach(pr=>{
  const gift=box(pr[3],pr[3]*.85,pr[3],texMat(TEX.wrap,.5),pr[0],pr[1],pr[2]);
  gift.rotation.y=pr[0]*2;w1.add(gift);});
 bulbs(w1,5,.78,-.55,.55);w1.scale.setScalar(1.28);scene.add(w1);trainCars.push({g:w1,off:2.6});
 /* wagon 2 — mini tree */
 const w2=wagonBase(green);
 const mini=new THREE.Group();
 const mTrunk=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,.4,8),texMat(TEX.bark,.95));
 mTrunk.position.y=.2;mini.add(mTrunk);
 [[.52,.75,.62],[.4,.65,1.02],[.27,.55,1.38]].forEach(L=>{
  const cone=new THREE.Mesh(new THREE.ConeGeometry(L[0],L[1],14),
   std({map:TEX.foliage,color:0xa9c8b2,roughness:.95}));
  cone.position.y=L[2];mini.add(cone);});
 const mStar=new THREE.Mesh(new THREE.OctahedronGeometry(.11),
  std({color:0xf4c95d,emissive:0xd9a441,emissiveIntensity:.9,roughness:.3}));
 mStar.position.y=1.78;mini.add(mStar);
 mini.position.set(0,.68,0);w2.add(mini);
 bulbs(w2,5,.78,-.55,.55);w2.scale.setScalar(1.28);scene.add(w2);trainCars.push({g:w2,off:4.75});
 /* wagon 3 — candy + snowman */
 const w3=wagonBase(std({color:0x8a4b8a,roughness:.5}));
 const sm=snowman(0,0,.3,0);sm.position.set(0,.7,-.25);w3.add(sm);
 [-1,1].forEach(s=>{const cane=new THREE.Mesh(new THREE.TorusGeometry(.17,.05,8,16,Math.PI),
   std({color:0xe63946,roughness:.4}));
  cane.position.set(s*.2,1.05,.38);cane.rotation.z=s*.3;w3.add(cane);
  const stick=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.55,8),cream);
  stick.position.set(s*.2,.78,.38);w3.add(stick);});
 bulbs(w3,5,.78,-.55,.55);w3.scale.setScalar(1.28);scene.add(w3);trainCars.push({g:w3,off:6.9});
 /* steam pool */
 for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX.smoke,
   transparent:true,opacity:0,depthWrite:false}));
  s.userData.noShadow=true;s.visible=false;scene.add(s);
  steamPool.push({s,life:1});}
 updateTrain(0,0);
}
function updateTrain(dt,t){
 if(!trainCars.length)return;
 let _spd=REDUCED?.07:.21;
 if(avatar&&rideState==="none"){const lx=TRAIN_C.x+Math.cos(trainAngle)*TRAIN_C.r,lz=TRAIN_C.z+Math.sin(trainAngle)*TRAIN_C.r;
  const d=Math.hypot(avatar.position.x-lx,avatar.position.z-lz);
  if(d<3.6)_spd*=Math.max(0,Math.min(1,(d-1.7)/1.9));}
 trainAngle+=dt*_spd;
 trainCars.forEach(c=>{
  const ang=trainAngle-c.off/TRAIN_C.r;
  c.g.position.set(TRAIN_C.x+Math.cos(ang)*TRAIN_C.r,.16,TRAIN_C.z+Math.sin(ang)*TRAIN_C.r);
  c.g.rotation.y=-ang;
  if(c.g.userData.wheels)c.g.userData.wheels.forEach(w=>w.rotation.x+=dt*4.2);});
 if(trainLight)trainLight.visible=!isMobile&&pixelStep<2;
 steamT-=dt;
 if(steamT<=0&&pixelStep<3){steamT=.22;
  const p=steamPool.find(x=>x.life>=1);
  if(p){const ang=trainAngle;
   p.life=0;p.s.visible=true;
   p.s.position.set(TRAIN_C.x+Math.cos(ang+.11)*TRAIN_C.r,2.05,
                    TRAIN_C.z+Math.sin(ang+.11)*TRAIN_C.r);
   p.s.scale.setScalar(.32);}}
 steamPool.forEach(p=>{if(p.life>=1)return;p.life+=dt/1.5;
  p.s.position.y+=dt*.75;p.s.position.x+=dt*.35;
  const sc=.32+p.life*1.15;p.s.scale.set(sc,sc,1);
  p.s.material.opacity=Math.sin(Math.min(1,p.life)*Math.PI)*.4;
  if(p.life>=1)p.s.visible=false;});
}

function initScene(){
 buildTextures();
 scene=new THREE.Scene();
 scene.fog=new THREE.FogExp2(0xb8c4e6,.0046);scene.background=new THREE.Color(0x8fa3d4);
 camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,340);
 camTarget=new THREE.Vector3(0,2.6,-7);
 camera.position.set(16,9,34);
 renderer=new THREE.WebGLRenderer({canvas:$("#scene"),antialias:true,powerPreference:"high-performance"});
 renderer.setSize(innerWidth,innerHeight);
 renderer.setPixelRatio(Math.min(devicePixelRatio,isMobile?1.6:2.5));quality.pixelRatio=renderer.getPixelRatio();
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=isMobile?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false; /* static village — shadow ek baar banta hai, FPS bachta hai */
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 /* lighting — moon key + sky/ground bounce + warm practicals */
 scene.add(new THREE.HemisphereLight(0xcdd9ff,0xf3d9e2,.95));
 scene.add(new THREE.AmbientLight(0x9fb4e8,.34));
 const rim=new THREE.DirectionalLight(0xffc2d4,1.15);rim.position.set(18,14,-24);scene.add(rim);
 avatarFill=new THREE.PointLight(0xffe3c2,26,15,1.8);avatarFill.position.set(0,3.4,14);scene.add(avatarFill);
 const moon=new THREE.DirectionalLight(0xdce8ff,1.75);
 moon.position.set(-30,42,18);moon.castShadow=true;
 moon.shadow.mapSize.set(isMobile?1024:2048,isMobile?1024:2048);
 moon.shadow.camera.left=-40;moon.shadow.camera.right=40;
 moon.shadow.camera.top=40;moon.shadow.camera.bottom=-40;
 moon.shadow.camera.near=8;moon.shadow.camera.far=115;
 moon.shadow.bias=-.0004;moon.shadow.normalBias=.05;moon.shadow.radius=4;
 scene.add(moon);scene.add(moon.target);
 
 buildEnvironment();
 buildGround();
 /* village */
 house(-11,-7,.52,"#8a4b3a","#5e2b3a",{light:true});
 house(11,-7,-.52,"#3a5a8a","#24365e",{light:true});
 house(-15.5,3,1.08,"#6b4a8a","#3a2b5e",{brick:true});
 house(15.5,3,-1.08,"#2f6b5e","#1d443c",{});
 house(-8.5,-17.5,.28,"#a05a2c","#6b3410",{});
 house(8.5,-17.5,-.28,"#7a3b4f","#4a2432",{brick:true});
 house(0,-26,0,"#44598a","#2b3a5e",{w:5.2,h:3.5,roofH:2.3});
 house(-19,-13,.85,"#71563a","#42301f",{w:3.7,h:2.8});
 house(19.5,-13,-.85,"#5d4a72","#33264a",{w:3.7,h:2.8});
 bigTree=pine(0,-9,1.62,true);bigTree.name="bigTree";
 [[-8.8,-1.5,1],[8.8,-1.5,.95],[-20,-8,1.25],[20,-8,1.2],[-12.5,11.5,1.05],[12.5,11,.9],
  [-22,4.5,1.3],[22,4.5,1.25],[-4.5,-21.5,1.1],[5.5,-22,1.15],[-17,14,.95],[18,15,1],
  [-9,17.5,.8],[9.5,18,.85]].forEach(p=>pine(p[0],p[1],p[2]));
 snowman(-7.4,2.0,.95,.35);snowman(7.4,2.0,.95,-.35);snowman(-13.5,-1.6,.92,.8);
 lamp(-5.7,-1,true);lamp(5.7,-1,false);lamp(-5.7,9.5,false);
 lamp(5.7,9.5,true);lamp(-5.7,-14.5,false);lamp(5.7,-14.5,false);
 buildFencesAndProps();
 makeGift(6.4,-3.4);
 buildSleigh();
 buildTrain();
 buildFestivePath();
 buildHintProps();
 refreshHintVisibility();
 setAvatar(cfg.character||"couple");
 buildSmoke();
 buildSnowfall();
 finalizeInstanced();
 renderer.shadowMap.needsUpdate=true;
 let _rw=innerWidth,_rh=innerHeight;
 addEventListener("resize",()=>{const w=innerWidth,h=innerHeight;
  if(w===_rw&&Math.abs(h-_rh)<140)return; /* URL bar show/hide — ignore */
  _rw=w;_rh=h;camera.aspect=w/h;
  camera.updateProjectionMatrix();renderer.setSize(w,h);});
 const cvEl=$("#scene");
 cvEl.addEventListener("webglcontextlost",e=>{e.preventDefault();
  const el=$("#vrmStatus");if(el){el.hidden=false;
   el.textContent="Graphics paused by the phone — tap here to reload the world.";
   el.onclick=()=>location.reload();}});
 cvEl.addEventListener("webglcontextrestored",()=>location.reload());
 applyQuality(isMobile?2:0); /* mobile Low se shuru, tez phone par khud upar jayega */
 animate();
 requestAnimationFrame(()=>$("#loader").classList.add("done"));
}
let snowLevel=2;
function setSnow(level){snowLevel=level;
 const sb=$("#snowBtn"),ss=$("#snowState");
 if(ss)ss.textContent=["Off","Light","Full"][level];
 if(sb)sb.setAttribute("aria-label","Snow: "+["off","light","full"][level]+". Tap to change");
 if(!snow)return;snow.visible=level>0;
 snowLayers.forEach((l,i)=>{const frac=level===0?0:level===1?(i===0?.55:i===1?.3:.12):1;
  l.pts.geometry.setDrawRange(0,Math.floor(l.total*frac*(quality?quality.snowScale:1)));});}
$("#guideBtn").onclick=()=>openPanel("guidePanel");
$("#photosBtn").onclick=()=>{if(cfg.sections.gallery!==false)openPanel("galleryPanel");};
$("#lookBtn").onclick=()=>{if(lookKey)triggerHint(lookKey);};
$("#snowBtn").onclick=()=>{const next=(snowLevel+2)%3;setSnow(next);
 toast(next===0?"Snow off":next===1?"Light snowfall":"Full snowfall");};
let camTarget=null,camFreeze=false,cineT=-1;
let camYaw=0,camYawT=0,camDist=isMobile?8.6:8.0,camDistT=isMobile?8.6:8.0;
let camH=isMobile?3.9:3.7,camHT=isMobile?3.9:3.7;const _camW=typeof THREE!=="undefined"?new THREE.Vector3():null,_camT=typeof THREE!=="undefined"?new THREE.Vector3():null,_slP=typeof THREE!=="undefined"?new THREE.Vector3():null,_slT=typeof THREE!=="undefined"?new THREE.Vector3():null,_slB=typeof THREE!=="undefined"?new THREE.Vector3():null; /* THREE load hone ke baad initScene mein banta hai */
let frameCount=0,frameMs=16,pixelStep=0,lastRenderMs=0,lastQualityMs=0;
const quality={level:"High",pixelRatio:1,snowScale:1};
function applyQuality(step){pixelStep=step;quality.level=["High","Medium","Low","Smooth"][step];
 /* character ki quality nahi girti: model/texture same, pixelRatio floor bhi uncha.
    Sirf scene effects (snow/lights/smoke/glow) step ke saath kam hote hain. */
 const base=Math.min(devicePixelRatio,isMobile?1.6:2.5);
 quality.pixelRatio=Math.max(isMobile?1:0.6,base*[1,.94,.88,.8][step]);
 if(renderer)renderer.setPixelRatio(quality.pixelRatio);
 quality.snowScale=[1,.7,.45,.25][step];
 flickerLights.forEach((f,i)=>{f.l.visible=step<2||i<1;});
 smokePuffs.forEach(p=>p.s.visible=step<2);
 if(glowPts)glowPts.visible=step<3;
 if(typeof setSnow==="function"&&snow)setSnow(snowLevel);}

const COLLIDERS=[[-11,-7,3.4],[11,-7,3.4],[-15.5,3,3.2],[15.5,3,3.2],[-8.5,-17.5,3.2],[8.5,-17.5,3.2],[0,-26,3.8],[-19,-13,3],[19.5,-13,3],[0,-9,2.9],[-8.8,-1.5,1.3],[8.8,-1.5,1.3],[-12.5,11.5,1.3],[12.5,11,1.2],[-7.4,2,1.1],[7.4,2,1.1],[-5.7,-1,.55],[5.7,-1,.55],[-5.7,9.5,.55],[5.7,9.5,.55],[6.4,-3.4,1.25],[-3.4,1.8,.85],[3.4,1.2,.85],[4.9,8.6,1.2],[-6.4,12.5,.85],[6.4,5.5,.85],[14.5,13,4.6],[-4.65,7.2,.5],[4.65,7.2,.5]];
function resolveCollisions(p,pad=0){COLLIDERS.forEach(c=>{const dx=p.x-c[0],dz=p.z-c[1],min=c[2]+pad,d=Math.hypot(dx,dz);
 if(d<min&&d>.001){p.x=c[0]+dx/d*min;p.z=c[1]+dz/d*min;}});return p;}
function animate(){requestAnimationFrame(animate);
 const now=performance.now();const rawMs=now-clock.last;
 const dt=Math.min(.05,rawMs/1000);clock.last=now;const t=now/1000;
 /* adaptive quality — slow phone par pixel ratio ghata do, feature nahi */
 frameMs=frameMs*.9+Math.min(rawMs,250)*.1;frameCount++;
 if(frameCount>=30||now-lastQualityMs>2000){frameCount=0;lastQualityMs=now;
  if(frameMs>26&&pixelStep<3)applyQuality(pixelStep+1);
  else if(frameMs<11&&pixelStep>(isMobile?1:0)&&now>9000)applyQuality(pixelStep-1);}
 let mx=moveVec.x,mz=moveVec.z;
 if(keys.w||keys.arrowup)mz-=1;if(keys.s||keys.arrowdown)mz+=1;
 if(keys.a||keys.arrowleft)mx-=1;if(keys.d||keys.arrowright)mx+=1;
 const len0=Math.hypot(mx,mz);
 if(len0>.05){const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw);
  const rx=Math.cos(camYaw),rz=-Math.sin(camYaw);
  const wx=fx*(-mz)+rx*mx,wz=fz*(-mz)+rz*mx;mx=wx;mz=wz;}
 const len=Math.hypot(mx,mz);let moving=entered&&len>.05&&(!avatar.userData.vrmPending||vrmState==="error");
 if(moving&&(rideState==="riding"||rideState==="stepdown")){finishSleigh(true);moving=false;}
 else if(moving&&sleighT>=0)finishSleigh(true);
 if(rideState!=="none")moving=false;
 if(moving&&cineT>=0){cineT=-1;introT=1;}
 updateSleigh(dt,t);
 updateTrain(dt,t);
 if(rideState==="stepdown"){stepT+=dt/1.25;const k=Math.min(1,stepT),e=k*k*(3-2*k);
  avatar.position.lerpVectors(stepFrom,stepTo,e); /* seedha neeche utarna, hawa mein uchhal nahi */
  avatar.rotation.y+=(0-avatar.rotation.y)*Math.min(1,dt*4);
  if(k>=1){avatar.position.copy(stepTo);rideState="none";
   toast("They have arrived! Follow the arrows to find every surprise.");}}
 if(moving){const sp=1.55*dt/Math.max(1,len);
  avatar.position.x=THREE.MathUtils.clamp(avatar.position.x+mx*sp,-24,24);
  avatar.position.z=THREE.MathUtils.clamp(avatar.position.z+mz*sp,-22,22);resolveCollisions(avatar.position,.55);
  const targetRy=Math.atan2(mx,mz);
  let diff=targetRy-avatar.rotation.y;
  while(diff>Math.PI)diff-=Math.PI*2;while(diff<-Math.PI)diff+=Math.PI*2;
  avatar.rotation.y+=diff*(1-Math.exp(-dt*5.5));
  walkPhase+=dt*2.6;
  avatar.position.y=0;avatar.rotation.x=0;avatar.rotation.z=0;
  stepDist+=sp;if(stepDist>.42){stepDist=0;if(avatar.userData.couple||avatar.userData.isCouple){spawnFootprint(-.44);spawnFootprint(.44);}else spawnFootprint();}}
 else if(rideState==="none"){avatar.position.y=0;avatar.rotation.x=0;avatar.rotation.z=0;
  walkPhase+=(0-walkPhase)*Math.min(1,dt*6);}

 /* dog companion follows with lag */
 if(dog&&dog.visible){const fx=Math.sin(avatar.rotation.y),fz=Math.cos(avatar.rotation.y);
  const rx=fz,rz=-fx;
  const tx=avatar.position.x+rx*1.45-fx*.85,tz=avatar.position.z+rz*1.45-fz*.85;
  const dx=tx-dog.position.x,dz=tz-dog.position.z,dist=Math.hypot(dx,dz);
  const dogMoving=dist>.22&&rideState==="none";
  if(dogMoving){const step=Math.min(dist,dt*(1.7+dist*1.1));
   dog.position.x+=dx/dist*step;dog.position.z+=dz/dist*step;
   const targetRy=Math.atan2(dx,dz);let dd=targetRy-dog.rotation.y;
   while(dd>Math.PI)dd-=Math.PI*2;while(dd<-Math.PI)dd+=Math.PI*2;
   dog.rotation.y+=dd*Math.min(1,dt*8);}resolveCollisions(dog.position,.3);
  const DU=dog.userData,trot=dogMoving?Math.sin(t*8.5):0;
  DU.legs[0].rotation.x=trot*.75;DU.legs[3].rotation.x=trot*.75;
  DU.legs[1].rotation.x=-trot*.75;DU.legs[2].rotation.x=-trot*.75;
  dog.position.y=0;dog.rotation.x=0;dog.rotation.z=0;
  DU.tail.rotation.z=Math.sin(t*(dogMoving?11:6))*.55;
  DU.head.rotation.z=Math.sin(t*2.4)*.05;
  DU.head.rotation.y=dogMoving?0:Math.sin(t*.8)*.22;
  DU.ears.forEach((e,i)=>e.rotation.x=dogMoving?Math.sin(t*13+i)*.28:Math.sin(t*2+i)*.05);
  pawT-=dt;
  if(dogMoving&&pawT<=0){pawT=.3;
   const paw=new THREE.Mesh(new THREE.CircleGeometry(.07,10),
    new THREE.MeshBasicMaterial({color:0x9db8dd,transparent:true,opacity:.22,depthWrite:false}));
   paw.rotation.x=-Math.PI/2;paw.position.set(dog.position.x,.05,dog.position.z);
   paw.scale.set(.8,1.3,1);paw.userData.noShadow=true;scene.add(paw);
   footprints.push({m:paw,life:.8});}}
 if(heartPts){heartPts.position.y=Math.sin(t*.7)*.18;
  heartPts.material.opacity=.4+Math.sin(t*1.6)*.16;heartPts.rotation.y=t*.018;}
 bulbMats.forEach((m,i)=>{const k=.82+.34*Math.sin(t*3.2+i*1.7);
  m.color.setHex(m.userData.col).multiplyScalar(k);});
 const U=avatar.userData;
 if(U.vrm){animateVRM(U,moving,t,dt);}
 else if(U.couple){
  [U.boy,U.girl].forEach((C,ci)=>{
   const phase=walkPhase+(ci?0:0);
   const swing=moving?Math.sin(phase)*.45:Math.sin(t*1.5+ci)*.03;
   C.legL.rotation.x=swing;C.legR.rotation.x=-swing;
   C.shinL.rotation.x=moving?Math.max(0,-Math.cos(phase))*.7:0;
   C.shinR.rotation.x=moving?Math.max(0,Math.cos(phase))*.7:0;
   const outer=ci===0?C.armL:C.armR,inner=ci===0?C.armR:C.armL;
   const outerEl=ci===0?C.elL:C.elR,innerEl=ci===0?C.elR:C.elL;
   outer.rotation.x=moving?-swing*.8:Math.sin(t*1.5+ci)*.04;
   outerEl.rotation.x=moving?-.25-Math.max(0,swing)*.3:-.12;
   inner.rotation.x=moving?Math.sin(phase)*.07:Math.sin(t*1.8+ci)*.025;
   innerEl.rotation.x=-.12+(moving?Math.sin(phase)*.05:0);
   C.body.position.y=(C.baseY??.42)+(moving?Math.abs(Math.sin(phase))*.04:Math.sin(t*1.9+ci*1.3)*.012);
   C.body.rotation.x=moving?.055:Math.sin(t*1.5+ci)*.01;
   C.body.rotation.z=moving?Math.sin(phase)*.09:Math.sin(t*1.8+ci)*.015;
   C.head.rotation.y=moving?Math.sin(phase*.5)*.06:(ci===0?.22:-.22)+Math.sin(t*.6+ci)*.08;
   C.head.rotation.z=moving?Math.sin(phase)*.03:Math.sin(t*.8+ci)*.02;
   C.hairParts.forEach((h,hi)=>{h.rotation.z=(h.userData.baseZ??(h.userData.baseZ=h.rotation.z))
     +(moving?Math.sin(phase-hi*.7)*.035:Math.sin(t*1.6+hi)*.012);});
  });
  if(sleighWave>0&&!moving){
   U.boy.armL.rotation.z=-2.5+Math.sin(t*7)*.36;U.boy.elL.rotation.x=-.3;
   U.girl.armR.rotation.z=2.5-Math.sin(t*7+.6)*.36;U.girl.elR.rotation.x=-.3;
   U.boy.head.rotation.x=-.34;U.girl.head.rotation.x=-.34;
   if(dog)dog.userData.head.rotation.x=-.3;}
  blinkT-=dt;const blink=blinkT<.12?Math.max(.08,blinkT/.12):1;
  if(blinkT<=0)blinkT=2.2+Math.random()*2.6;
  U.boy.eyes.forEach(e=>e.scale.y=blink);U.girl.eyes.forEach(e=>e.scale.y=blink);
  breathT-=dt;if(breathT<=0){breathT=moving?1.2:2.3;spawnBreath();}
 }else if(U.human){
  const swing=moving?Math.sin(walkPhase)*.72:Math.sin(t*1.6)*.05;
  U.legL.rotation.x=swing;U.legR.rotation.x=-swing;
  U.armL.rotation.x=-swing*.85;U.armR.rotation.x=swing*.85;
  U.armL.rotation.z=-.28+(moving?Math.sin(walkPhase)*.06:Math.sin(t*1.6)*.03);
  U.armR.rotation.z=.28-(moving?Math.sin(walkPhase)*.06:Math.sin(t*1.6)*.03);
  U.body.rotation.x=moving?.09:Math.sin(t*1.6)*.012;
  U.body.position.y=(U.baseY??.42)+(moving?Math.abs(Math.sin(walkPhase))*.035:Math.sin(t*1.9)*.012);
  U.head.rotation.y=moving?Math.sin(walkPhase*.5)*.07:Math.sin(t*.55)*.16;
  U.head.rotation.z=moving?Math.sin(walkPhase)*.035:Math.sin(t*.8)*.02;
  U.scarfSegs.forEach((seg,i)=>{seg.rotation.x=(moving?.5+Math.sin(walkPhase-i*.9)*.22:.14+Math.sin(t*1.7-i*.8)*.09);
   seg.rotation.z=Math.sin(t*1.3-i)*.07;});
  blinkT-=dt;const blink=blinkT<.12?Math.max(.08,blinkT/.12):1;
  if(blinkT<=0)blinkT=2.2+Math.random()*2.6;
  U.eyes.forEach(e=>e.scale.y=blink);
  breathT-=dt;if(breathT<=0){breathT=moving?1.1:2.1;spawnBreath();}
 }else if(U.armL){const swing=moving?Math.sin(walkPhase)*.55:Math.sin(t*1.8)*.12;
  U.armL.rotation.x=swing;U.armR.rotation.x=-swing;}
 for(let i=footprints.length-1;i>=0;i--){const f=footprints[i];f.life-=dt/7;
  f.m.material.opacity=Math.max(0,f.life)*.26;
  if(f.life<=0){scene.remove(f.m);footprints.splice(i,1);}}
 for(let i=breathPuffs.length-1;i>=0;i--){const b=breathPuffs[i];b.life+=dt/1.5;
  b.s.position.x+=b.fx*dt*.55;b.s.position.z+=b.fz*dt*.55;b.s.position.y+=dt*.22;
  const sc=.14+b.life*.5;b.s.scale.set(sc,sc,1);
  b.s.material.opacity=Math.sin(Math.min(1,b.life)*Math.PI)*.32;
  if(b.life>=1){scene.remove(b.s);breathPuffs.splice(i,1);}}
 /* cinematic camera — pehle orbit, phir snowman ke peeche */
 if(!camFreeze&&entered&&sleighT>=0&&!moving){
  const p=Math.min(1,sleighT/SLEIGH_DUR);
  const camPos=p<.55?new THREE.Vector3(-9.5,5.2,15)
   :new THREE.Vector3(-9.5,5.2,15).lerp(new THREE.Vector3(-4.5,3.0,12.5),(p-.55)/.45);
  camera.position.lerp(camPos,1-Math.exp(-dt*2.4));
  camTarget.lerp(_camT.copy(sleigh.position).add(_slB.set(0,1.6,0)),1-Math.exp(-dt*4.5));}
 else if(!camFreeze&&entered&&cineT>=0&&cineT<7&&!moving){cineT+=dt;
  const A=avatar.position;
  const keys=[[0,new THREE.Vector3(A.x+6.5,4.6,A.z+9.5),new THREE.Vector3(A.x,1.8,A.z-1)],
   [3.2,new THREE.Vector3(A.x+.15,2.2,A.z+6.0),new THREE.Vector3(A.x,1.35,A.z)],
   [5.0,new THREE.Vector3(A.x+1.9,1.9,A.z+5.0),new THREE.Vector3(A.x,1.3,A.z)],
   [7.0,new THREE.Vector3(A.x*.92,isMobile?3.9:3.7,A.z+(isMobile?8.6:8.0)),new THREE.Vector3(A.x,1.25,A.z-2.2)]];
  let i=0;while(i<keys.length-2&&cineT>keys[i+1][0])i++;
  const k0=keys[i],k1=keys[i+1];let f=(cineT-k0[0])/(k1[0]-k0[0]);f=Math.max(0,Math.min(1,f));
  f=f*f*(3-2*f);
  camera.position.lerpVectors(k0[1],k1[1],f);
  camTarget.lerpVectors(k0[2],k1[2],f);
  if(cineT>=7){cineT=-1;introT=1;}}
 else if(!camFreeze&&(!entered||introT<1)){introT=entered?Math.min(1,introT+dt/2.8):0;
  const a=t*.055+.5;
  const orbit=new THREE.Vector3(Math.sin(a)*24,8.6+Math.sin(t*.23)*.9,Math.cos(a)*24-3);
  const follow=new THREE.Vector3(avatar.position.x*.92,isMobile?3.9:3.7,avatar.position.z+(isMobile?8.6:8.0));
  const e=introT*introT*(3-2*introT);
  camera.position.lerpVectors(orbit,follow,entered?e:0);
  camTarget.lerp(new THREE.Vector3(0,3,-8),.05);}
 else if(!camFreeze){
  let dyaw=camYawT-camYaw;while(dyaw>Math.PI)dyaw-=Math.PI*2;while(dyaw<-Math.PI)dyaw+=Math.PI*2;
  camYaw+=dyaw*(1-Math.exp(-dt*7));
  camDist+=(camDistT-camDist)*(1-Math.exp(-dt*6));
  camH+=(camHT-camH)*(1-Math.exp(-dt*6));
  const want=_camW.set(avatar.position.x+Math.sin(camYaw)*camDist,
   camH+Math.sin(t*.7)*.06,avatar.position.z+Math.cos(camYaw)*camDist);
  camera.position.lerp(want,1-Math.exp(-dt*5));
  _camT.set(avatar.position.x-Math.sin(camYaw)*.45,1.28,avatar.position.z-Math.cos(camYaw)*.45);
  camTarget.lerp(_camT,1-Math.exp(-dt*6));}
 if(!camFreeze&&entered){resolveCollisions(camera.position,.35);camera.position.y=Math.max(.7,camera.position.y);}
 if(avatarFill&&avatar)avatarFill.position.set(avatar.position.x+2.5,3.6,avatar.position.z+3.5);
 if(!camFreeze)camera.lookAt(camTarget);
 /* snowfall with wind gusts */
 if(snow&&snow.visible){const wind=Math.sin(t*.35)*1.15+Math.sin(t*.9)*.35;
  snowLayers.forEach((l,li)=>{const attr=l.pts.geometry.attributes.position;
   const arr=attr.array;
   const draw=l.pts.geometry.drawRange.count===Infinity?l.total:l.pts.geometry.drawRange.count;
   const wx=wind*(.35+li*.3);
   for(let i=0;i<draw;i++){const j=i*3;
    arr[j+1]-=l.vel[i]*dt;
    arr[j]+=(wx+Math.sin(t*1.4+l.phase[i])*.55)*dt;
    if(arr[j+1]<0){arr[j+1]=38;arr[j]=(Math.random()-.5)*96;}
    if(arr[j]>50)arr[j]=-50;else if(arr[j]<-50)arr[j]=50;}
   attr.needsUpdate=true;});}
 if(glowPts){glowPts.rotation.y=t*.025;glowPts.position.y=Math.sin(t*.7)*.22;}
 /* chimney smoke */
 smokePuffs.forEach(p=>{p.ph+=dt*p.speed;if(p.ph>1)p.ph-=1;
  const k=p.ph;
  p.s.position.set(p.origin.x+Math.sin(k*7+p.drift*9)*.35+k*k*2.6*p.drift,
   p.origin.y+k*4.6,p.origin.z+k*.8);
  const sc=.9+k*3.9;p.s.scale.set(sc,sc,1);
  p.s.material.opacity=Math.sin(Math.min(1,k*1.15)*Math.PI)*.22;});
 /* living light */
 flickerLights.forEach(f=>{f.l.intensity=f.base*(1+Math.sin(t*7+f.ph)*.045+Math.sin(t*13.7+f.ph*2)*.03);});
 auroraMats.forEach(a=>{a.m.opacity=a.base*(0.72+0.28*Math.sin(t*.24+a.ph));});
 pondStreaks.forEach(s=>{s.m.opacity=s.base*(0.55+0.45*Math.sin(t*1.6+s.ph));});
 if(bigTree){const star=bigTree.getObjectByName("star");
  if(star){star.rotation.y=t*1.25;star.scale.setScalar(1.62*(1+Math.sin(t*3)*.07));}
  if(treeGlow)treeGlow.material.opacity=.46+Math.sin(t*3)*.13;}
 if(giftGroup)giftGroup.position.y=Math.abs(Math.sin(t*2.2))*.15;
 for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];b.life-=dt*.5;
  const p=b.pts.geometry.attributes.position;
  for(let j=0;j<p.count;j++){p.setXYZ(j,p.getX(j)+b.v[j][0]*dt,p.getY(j)+b.v[j][1]*dt,p.getZ(j)+b.v[j][2]*dt);
   b.v[j][1]-=5.5*dt;}
  p.needsUpdate=true;b.pts.material.opacity=Math.max(0,b.life);
  if(b.life<=0){scene.remove(b.pts);bursts.splice(i,1);}}
 poleFades.forEach(pf=>{const d=Math.hypot(camera.position.x-pf.x,camera.position.z-pf.z);pf.mat.opacity=d<2.3?.05:d<4.4?.05+.95*(d-2.3)/2.1:1;});
 if(!isMobile||(frameCount&1)===0)updateHints();
 if(vrmState==="loading"&&now-lastRenderMs<(entered?66:450))return;lastRenderMs=now;
 renderer.render(scene,camera);}

/* tap gift / tree */
let giftOpen=false;
function handleTap(e){if(!entered)return;
 const ray=new THREE.Raycaster();const m=new THREE.Vector2(
  (e.clientX/innerWidth)*2-1,-(e.clientY/innerHeight)*2+1);
 ray.setFromCamera(m,camera);
 if(sleigh&&sleigh.visible&&ray.intersectObject(sleigh,true).length){
  sleighWave=2.6;bellSound();fireworks();hintState.sleigh.done=true;
  burst(sleigh.position.clone().add(new THREE.Vector3(0,2.2,0)),0xf4c95d,70);
  toast("Ho ho ho! Merry Christmas, "+cfg.to+"!");return;}
 if(giftGroup&&ray.intersectObject(giftGroup,true).length){giftOpen=!giftOpen;
  if(window.gsap)gsap.to(giftLid.rotation,{x:giftOpen?-1.9:0,duration:.7,ease:"back.out(1.5)"});
  else giftLid.rotation.x=giftOpen?-1.9:0;
  if(giftOpen&&cfg.sections.secret!==false)setTimeout(showSurprise,450);return;}
 if(wishBoardGroup&&cfg.sections.wish!==false&&ray.intersectObject(wishBoardGroup,true).length){
  openWishBoard();return;}
 if(mailboxGroup&&cfg.sections.letter!==false&&ray.intersectObject(mailboxGroup,true).length){
  burst(mailboxGroup.position.clone().add(new THREE.Vector3(0,2,0)),0xff8fb3,36);
  openPanel("letterPanel");return;}
 if(globeProp&&cfg.sections.globe!==false&&ray.intersectObject(globeProp,true).length){
  burst(globeProp.position.clone().add(new THREE.Vector3(0,2.1,0)),0x9fd8ff,36);
  openPanel("globePanel");return;}
 if(cfg.sections.gallery!==false&&easelGroups.some(g=>ray.intersectObject(g,true).length)){
  openPanel("galleryPanel");return;}
 if(bigTree&&ray.intersectObject(bigTree,true).length){fireworks();
  if(cfg.sections.final!==false)setTimeout(()=>openPanel("finalPanel"),650);
  else toast("Merry Christmas, "+cfg.to+"!");}}
/* camera drag-rotate + pinch/wheel zoom (tap alag pehchana jata hai) */
(function(){const cv=$("#scene");const ptrs=new Map();
 let downX=0,downY=0,downT=0,dragged=false,pinchD=0;
 cv.addEventListener("pointerdown",e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptrs.size===1){downX=e.clientX;downY=e.clientY;downT=performance.now();dragged=false;}
  if(ptrs.size===2){const v=[...ptrs.values()];
   pinchD=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y);dragged=true;}});
 cv.addEventListener("pointermove",e=>{if(!ptrs.has(e.pointerId))return;
  const prev=ptrs.get(e.pointerId);
  ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(!entered)return;
  if(ptrs.size===2){const v=[...ptrs.values()];
   const d=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y);
   if(pinchD>0)camDistT=Math.max(4,Math.min(14,camDistT*pinchD/Math.max(20,d)));
   pinchD=d;dragged=true;if(cineT>=0){cineT=-1;introT=1;}return;}
  const dx=e.clientX-prev.x,dy=e.clientY-prev.y;
  if(Math.hypot(e.clientX-downX,e.clientY-downY)>9)dragged=true;
  if(dragged){camYawT-=dx*.0052;
   camHT=Math.max(1.7,Math.min(6.5,camHT+dy*.012));
   if(cineT>=0){cineT=-1;introT=1;}}});
 const end=e=>{const wasDrag=dragged;ptrs.delete(e.pointerId);
  if(ptrs.size<2)pinchD=0;
  if(!wasDrag&&performance.now()-downT<450)handleTap(e);};
 cv.addEventListener("pointerup",end);
 cv.addEventListener("pointercancel",e=>{ptrs.delete(e.pointerId);pinchD=0;});
 cv.addEventListener("wheel",e=>{if(!entered)return;e.preventDefault();
  camDistT=Math.max(4,Math.min(14,camDistT*Math.exp(e.deltaY*.0011)));
  if(cineT>=0){cineT=-1;introT=1;}},{passive:false});})();
/* joystick */
(function(){const base=$("#joyBase"),knob=$("#joyKnob");let drag=null;
 function setKnob(dx,dy){knob.style.transform=`translate(${dx}px,${dy}px)`;}
 base.addEventListener("pointerdown",e=>{drag=e.pointerId;base.setPointerCapture(drag);move(e);});
 base.addEventListener("pointermove",e=>{if(drag===e.pointerId)move(e);});
 const end=e=>{if(drag!==e.pointerId)return;drag=null;moveVec.x=moveVec.z=0;setKnob(0,0);};
 base.addEventListener("pointerup",end);base.addEventListener("pointercancel",end);
 function move(e){const r=base.getBoundingClientRect();
  let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
  const max=r.width/2-14,d=Math.hypot(dx,dy);
  if(d>max){dx*=max/d;dy*=max/d;}
  setKnob(dx,dy);moveVec.x=dx/max;moveVec.z=dy/max;}})();
addEventListener("keydown",e=>keys[e.key.toLowerCase()]=true);
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
/* enter */
$("#enterBtn").onclick=()=>{entered=true;introT=REDUCED?1:0;cineT=0;
 if(vrmState==="loaded"||vrmState==="partial"||currentCharacter==="snowman")startSleigh(true);
 else{pendingSleigh=true;toast("Your characters are loading — Santa will arrive with them in a moment.");}
 const w=$("#welcome");
 if(window.gsap&&!REDUCED){gsap.to(w,{opacity:0,y:-40,scale:.94,duration:.6,onComplete:()=>w.remove()});
  setTimeout(()=>{if(w.parentNode)w.remove();},1000);}
 else w.remove();
 $("#hud").hidden=false;if(vrmState==="loaded"||vrmState==="error"||currentCharacter==="snowman")setMusic(true);/* slow net: pehle character, gana baad mein */
 const th=$("#tempHint");if(th){th.hidden=false;
  setTimeout(()=>th.classList.add("fade"),4200);
  setTimeout(()=>{th.hidden=true;},5100);}
 if(!pendingSleigh)setTimeout(()=>toast("Look up — Santa is bringing them by sleigh!"),700);};
$("#danceBtn").onclick=()=>{if(!entered||!sleighLanded)return;danceT=6;
 toast("A little dance, just for you, "+cfg.to+"!");
 if(avatar)burst(avatar.position.clone().add(new THREE.Vector3(0,2.1,0)),0xff8fb3,55);};
$("#sleighBtn").onclick=()=>{if(!entered)return;startSleigh();
 toast("Santa is coming by sleigh — look up!");};
$("#vrmStatus").onclick=()=>{if(vrmState==="error"||vrmState==="partial")loadVRMCharacter(currentCharacter,avatarToken);};
/* wish board game ke ANDAR hai — board ke paas jao, Look dabao, barf wipe karo */
let wishDone=false;
function openWishBoard(){
 openPanel("wishPanel");
 const board=$("#wishBoard"),cv=$("#wbSnow");if(!board||!cv)return;
 if(wishDone){board.classList.add("done");cv.style.display="none";
  $("#wbNote").textContent="Your wish is written in the snow, "+cfg.to+".";return;}
 cv.style.display="";cv.style.opacity="1";
 requestAnimationFrame(()=>paintWishSnow());
}
function paintWishSnow(){
 const board=$("#wishBoard"),cv=$("#wbSnow");if(!board||!cv||wishDone)return;
 const x=cv.getContext("2d"),r=board.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);
 if(r.width<10)return;
 cv.width=Math.max(2,r.width*d);cv.height=Math.max(2,r.height*d);
 const g=x.createLinearGradient(0,0,cv.width,cv.height);
 g.addColorStop(0,"#ffffff");g.addColorStop(.55,"#e8f1fc");g.addColorStop(1,"#d7e6f8");
 x.fillStyle=g;x.fillRect(0,0,cv.width,cv.height);
 for(let i=0;i<900;i++){x.fillStyle="rgba(170,198,235,"+(0.08+Math.random()*0.3)+")";
  x.beginPath();x.arc(Math.random()*cv.width,Math.random()*cv.height,1+Math.random()*3.2,0,7);x.fill();}
 for(let i=0;i<70;i++){x.fillStyle="rgba(255,255,255,.95)";
  const px=Math.random()*cv.width,py=Math.random()*cv.height;
  x.fillRect(px-4,py,9,1.4);x.fillRect(px,py-4,1.4,9);}
}
(function initWishBoard(){
 const board=$("#wishBoard"),cv=$("#wbSnow");if(!board||!cv)return;
 const x=cv.getContext("2d");let down=false,checks=0,lastPx=null,lastPy=null;
 function cleared(){try{const d=x.getImageData(0,0,cv.width,cv.height).data;
  let clear=0,total=0;for(let i=3;i<d.length;i+=64){total++;if(d[i]<40)clear++;}
  return clear/total;}catch(e){return 0;}}
 function stamp(px,py){const rad=cv.width*.14;
  const gr=x.createRadialGradient(px,py,2,px,py,rad);
  gr.addColorStop(0,"rgba(0,0,0,1)");gr.addColorStop(.75,"rgba(0,0,0,.92)");gr.addColorStop(1,"rgba(0,0,0,0)");
  x.fillStyle=gr;x.beginPath();x.arc(px,py,rad,0,7);x.fill();}
 function wipe(e){if(wishDone)return;const r=cv.getBoundingClientRect();
  const px=(e.clientX-r.left)/r.width*cv.width,py=(e.clientY-r.top)/r.height*cv.height;
  x.globalCompositeOperation="destination-out";
  if(lastPx!=null){const d=Math.hypot(px-lastPx,py-lastPy),steps=Math.max(1,Math.floor(d/(cv.width*.035)));
   for(let i=1;i<=steps;i++)stamp(lastPx+(px-lastPx)*i/steps,lastPy+(py-lastPy)*i/steps);}
  else stamp(px,py);
  lastPx=px;lastPy=py;
  x.globalCompositeOperation="source-over";
  if(++checks%3===0&&cleared()>.3){wishDone=true;board.classList.add("done");
   cv.style.opacity="0";setTimeout(()=>{cv.style.display="none";},750);
   markHintDone("wishPanel");
   if(wishFaceMat){wishFaceMat.map=wishBoardTex(true);wishFaceMat.needsUpdate=true;}
   if(avatar)burst(avatar.position.clone().add(new THREE.Vector3(0,2.2,0)),0xff8fb3,60);
   $("#wbNote").textContent="Your wish is written in the snow, "+cfg.to+".";
   toast("Wish made, "+cfg.to+"!");}}
 cv.addEventListener("pointerdown",e=>{down=true;try{cv.setPointerCapture(e.pointerId);}catch(err){}wipe(e);});
 cv.addEventListener("pointermove",e=>{if(down)wipe(e);});
 cv.addEventListener("pointerup",()=>{down=false;lastPx=lastPy=null;});
 cv.addEventListener("pointercancel",()=>{down=false;lastPx=lastPy=null;});
})();
/* boot */
applyCfg();
if(window.THREE)initScene();
else{$("#loader").innerHTML="<p>The 3D world could not load — check your internet and refresh.</p>";}
function checkEditHash(){if(location.hash==="#aman-edit")setTimeout(()=>{if(!entered)$("#enterBtn").click();openDashboard();},600);}
addEventListener("hashchange",checkEditHash);checkEditHash();
window.__cw={get cfg(){return cfg},get avatar(){return avatar},setSnow,showSurprise,
 get snowLevel(){return snowLevel},get entered(){return entered},get renderer(){return renderer},get scene(){return scene},get camera(){return camera},get character(){return currentCharacter},get vrmState(){return vrmState},get quality(){return quality},get dog(){return dog},get easels(){return easelMats.length},get walkPhase(){return walkPhase},get footprints(){return footprints.length},get sleigh(){return sleigh},get sleighT(){return sleighT},get sleighLanded(){return sleighLanded},get rideState(){return rideState},get trainAngle(){return trainAngle},get trainCars(){return trainCars.length},get camYaw(){return camYaw},get camYawT(){return camYawT},get camDist(){return camDist},get camDistT(){return camDistT},get musicVolume(){return $("#customAudio").volume},get lookKey(){return lookKey},get danceT(){return danceT},get wishDone(){return wishDone},triggerHint,startSleigh,finishSleigh,openPanel,hintState,setSleighT:v=>{if(sleighT>=0)sleighT=v},setAvatar,setCamFreeze:v=>{camFreeze=v}};
