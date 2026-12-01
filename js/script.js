/* ====== EDIT DI SINI ====== */
const CONFIG = {
  weddingDate: "2027-03-20T08:00:00+07:00",
  whatsapp: "6281234567890",           // nomor WA mempelai (format 62..., tanpa +)
  mapQuery: "Monumen Nasional Jakarta" // nama tempat / alamat untuk Google Maps
};
/* ========================== */

const $ = s => document.querySelector(s);

// Nama tamu dari URL: ?to=Budi+Santoso
const to = new URLSearchParams(location.search).get("to");
if (to) $("#guest").textContent = to;

// Peta
const q = encodeURIComponent(CONFIG.mapQuery);
$(".map iframe").src = `https://www.google.com/maps?q=${q}&output=embed`;
$("#route").href = `https://www.google.com/maps/search/?api=1&query=${q}`;

// Musik: pakai assets/music.mp3; jika tidak ada, otomatis pakai melodi lembut buatan (WebAudio)
const audio = $("#bgm"), mbtn = $("#music");
let mode = null, ctx, timer, playing = false;
const melody = [392,494,587,784,659,587,494,440,392,440,494,587,523,494,440,392]; // G mayor, lembut
function synthStart(){
  ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
  ctx.resume(); let i = 0;
  const tick = () => {
    const f = melody[i++ % melody.length], t = ctx.currentTime;
    [f, f/2].forEach((fr,k) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = k ? "sine" : "triangle"; o.frequency.value = fr;
      g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(k?.05:.09,t+.03);
      g.gain.exponentialRampToValueAtTime(.0001,t+1.6);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+1.7);
    });
  };
  tick(); timer = setInterval(tick, 700);
}
function synthStop(){ clearInterval(timer); ctx && ctx.suspend(); }
async function play(){
  if(mode!=="synth"){
    try{ await audio.play(); mode="file"; playing=true; }
    catch(e){ mode="synth"; synthStart(); playing=true; }
  } else { synthStart(); playing=true; }
  mbtn.classList.add("playing");
}
function pause(){
  if(mode==="file") audio.pause(); else synthStop();
  playing=false; mbtn.classList.remove("playing");
}
mbtn.onclick = () => playing ? pause() : play();

// Buka undangan
$("#open").onclick = () => {
  $("#cover").classList.add("gone");
  document.body.classList.remove("locked");
  mbtn.classList.add("show");
  play();
  window.scrollTo(0,0);
};

// Countdown
const target = new Date(CONFIG.weddingDate).getTime();
let tick = function(){
  let d = Math.max(0, target - Date.now())/1000;
  $("#d").textContent = Math.floor(d/86400);
  $("#h").textContent = Math.floor(d%86400/3600);
  $("#m").textContent = Math.floor(d%3600/60);
  $("#s").textContent = Math.floor(d%60);
};
tick(); setInterval(() => tick(), 1000);

// Salin nomor rekening
document.querySelectorAll("[data-copy]").forEach(b => b.onclick = async () => {
  const txt = document.getElementById(b.dataset.copy).textContent;
  try{ await navigator.clipboard.writeText(txt); }catch(e){}
  const old = b.textContent; b.textContent = "Tersalin"; setTimeout(()=>b.textContent=old,1800);
});

// RSVP -> WhatsApp
$("#rsvp").onsubmit = e => {
  e.preventDefault();
  const msg = `Halo, saya ${$("#nm").value}.\nKonfirmasi: ${$("#at").value} (${$("#gs").value} orang)\nUcapan: ${$("#ms").value||"-"}`;
  open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`,"_blank");
};

// Reveal saat scroll
const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }),{threshold:.12});


/* ====== ANIMASI ====== */
// pecah nama jadi huruf-huruf
document.querySelectorAll("[data-split]").forEach(el => {
  const t = el.textContent; el.setAttribute("aria-label", t); el.textContent = "";
  [...t].forEach((c,i) => { const s = document.createElement("span");
    s.className="ch"; s.style.setProperty("--i",i); s.setAttribute("aria-hidden","true");
    s.innerHTML = c===" " ? "&nbsp;" : c; el.appendChild(s); });
});
// beri indeks untuk stagger
document.querySelectorAll("[data-stagger]").forEach(p => [...p.children].forEach((c,i)=>c.style.setProperty("--n",i)));
// amati semua elemen animasi
document.querySelectorAll(".reveal,.reveal-l,.reveal-r,[data-split],[data-stagger]").forEach(el => io.observe(el));

// countdown: animasi saat angka berubah
const _tick = tick; let last = {};
tick = function(){
  _tick();
  ["d","h","m","s"].forEach(k => { const el = $("#"+k);
    if(last[k] !== undefined && last[k] !== el.textContent){ el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); }
    last[k] = el.textContent; });
};

// parallax foto hero
const par = document.querySelector("[data-parallax]");
if(par && !matchMedia("(prefers-reduced-motion:reduce)").matches){
  addEventListener("scroll", () => { par.style.transform = `translateY(${Math.min(scrollY,520)*.25}px)`; }, {passive:true});
}

// kelopak jatuh setelah undangan dibuka
function petals(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const box = $("#petals");
  const spawn = () => {
    if(document.hidden) return;
    const p = document.createElement("i"); p.className="petal";
    const dur = 9 + Math.random()*7;
    p.style.cssText = `left:${Math.random()*100}%;--dx:${(Math.random()*160-80)}px;--rot:${Math.random()*720}deg;animation-duration:${dur}s;transform:scale(${.6+Math.random()*.8})`;
    box.appendChild(p); setTimeout(()=>p.remove(), dur*1000);
  };
  setInterval(spawn, 1100);
}
$("#open").addEventListener("click", petals, {once:true});
