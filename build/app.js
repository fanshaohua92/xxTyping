/* ================= 数据层 ================= */
const STORE_KEY = 'dazi_leyuan_v1';

const SKINS = [
  { id:'magic',  name:'魔法王国', sw:'sw-magic',  colors:['#6B3B8F','#FFD166','#E8453C'] },
  { id:'frost',  name:'冰雪王国', sw:'sw-frost',  colors:['#BFE8FF','#8FE3FF','#C9B6FF'] },
  { id:'ocean',  name:'海底世界', sw:'sw-ocean',  colors:['#8FE0DF','#7FE0DC','#FF9C7A'] },
  { id:'jungle', name:'丛林冒险', sw:'sw-jungle', colors:['#C3E79A','#A9E38A','#F2A63B'] },
  { id:'star',   name:'星际奇遇', sw:'sw-star',   colors:['#2C3163','#4B3F8F','#FF6FB5'] },
  { id:'toy',    name:'玩具乐园', sw:'sw-toy',    colors:['#BFE4FF','#FFD93D','#FF6B6B'] }
];
/* 旧版皮肤 id 兼容：老账号存的是这些名字 */
const SKIN_LEGACY = { honey:'magic', sakura:'frost', forest:'jungle', night:'star' };

const AVATARS = ['🐭','🐻','🐰','🐯','🦊','🐼','🐨','🦁','🐸','🐧','🦄','🐳'];

const CATS = [
  { id:'poemb',  name:'古诗词·基础' },
  { id:'poema',  name:'古诗词·进阶' },
  { id:'up',     name:'一年级上册' },
  { id:'down',   name:'一年级下册' },
  { id:'custom', name:'我的课程' }
];

const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
function esc(str){
  return String(str === undefined || str === null ? '' : str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

const MASCOT = `
<svg viewBox="0 0 120 120" aria-hidden="true">
  <g stroke="var(--mascot-line,#33201C)" stroke-width="4" stroke-linejoin="round">
    <circle cx="32" cy="34" r="17" fill="var(--mascot-body)"/>
    <circle cx="88" cy="34" r="17" fill="var(--mascot-body)"/>
    <circle cx="60" cy="66" r="41" fill="var(--mascot-body)"/>
    <ellipse cx="60" cy="76" rx="25" ry="19" fill="var(--mascot-belly)"/>
  </g>
  <g fill="var(--mascot-accent)" stroke="var(--mascot-line,#33201C)" stroke-width="3" stroke-linejoin="round">
    <path d="M57 21 L43 11 Q38 21 43 31 Z"/>
    <path d="M63 21 L77 11 Q82 21 77 31 Z"/>
    <circle cx="60" cy="21" r="5"/>
  </g>
  <g fill="var(--mascot-line,#33201C)"><ellipse cx="46" cy="60" rx="5" ry="6"/><ellipse cx="74" cy="60" rx="5" ry="6"/></g>
  <circle cx="47.5" cy="58" r="1.8" fill="#fff"/><circle cx="75.5" cy="58" r="1.8" fill="#fff"/>
  <ellipse cx="60" cy="70" rx="7" ry="5" fill="var(--mascot-line,#33201C)"/>
  <path d="M50 80 Q60 88 70 80" fill="none" stroke="var(--mascot-line,#33201C)" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="31" cy="75" r="6" fill="var(--mascot-accent)" opacity=".45"/>
  <circle cx="89" cy="75" r="6" fill="var(--mascot-accent)" opacity=".45"/>

  <!-- 主题配件（按 data-skin 显示） -->
  <g class="acc acc-magic" stroke="var(--mascot-line,#33201C)" stroke-width="2.6" stroke-linejoin="round">
    <path d="M38 24 L40 8 L50 17 L60 5 L70 17 L80 8 L82 24 Z" fill="#FFD166"/>
    <circle cx="60" cy="17" r="3.5" fill="var(--mascot-accent)"/>
    <circle cx="46" cy="16" r="2.6" fill="var(--mascot-accent)"/>
    <circle cx="74" cy="16" r="2.6" fill="var(--mascot-accent)"/>
  </g>
  <g class="acc acc-frost" stroke="var(--mascot-line,#33201C)" stroke-width="2.6" stroke-linejoin="round">
    <path d="M26 31 Q60 -8 94 31 L88 38 Q60 24 32 38 Z" fill="var(--scene1)"/>
    <circle cx="60" cy="3" r="7" fill="#fff"/>
    <path d="M32 33 Q60 26 88 33" fill="none" stroke="#fff" stroke-width="4" opacity=".75"/>
  </g>
  <g class="acc acc-ocean" stroke="var(--scene1)" stroke-width="5" fill="none">
    <circle cx="46" cy="58" r="13" fill="rgba(255,255,255,.22)"/>
    <circle cx="74" cy="58" r="13" fill="rgba(255,255,255,.22)"/>
    <path d="M20 56 H33 M59 58 H61 M87 56 H100"/>
    <path d="M50 51 Q54 46 58 51" stroke-width="3"/>
  </g>
  <g class="acc acc-jungle" stroke="var(--mascot-line,#33201C)" stroke-width="2.6" stroke-linejoin="round">
    <path d="M62 10 C40 2 27 18 31 33 C49 35 63 24 62 10 Z" fill="var(--scene2)"/>
    <path d="M62 10 C52 18 46 25 40 32" fill="none" stroke="var(--mascot-line,#33201C)" stroke-width="2" opacity=".5"/>
    <path d="M62 10 Q66 5 70 4" fill="none" stroke="var(--mascot-line,#33201C)" stroke-width="2.4"/>
  </g>
  <g class="acc acc-star" fill="none" stroke="var(--scene1)" stroke-width="3.4">
    <circle cx="60" cy="62" r="50" fill="rgba(180,225,255,.16)"/>
    <path d="M28 30 Q40 16 58 16" stroke="#fff" stroke-width="3" opacity=".8"/>
    <path d="M60 12 V3" stroke-width="2.6"/>
    <circle cx="60" cy="2" r="3.4" fill="var(--mascot-accent)" stroke="none"/>
  </g>
  <g class="acc acc-toy" stroke="var(--mascot-line,#33201C)" stroke-width="2.6" stroke-linejoin="round">
    <path d="M60 4 L39 36 H81 Z" fill="var(--scene1)"/>
    <circle cx="60" cy="3" r="5.5" fill="#FFD166"/>
    <circle cx="55" cy="20" r="2.4" fill="#fff" stroke="none"/>
    <circle cx="66" cy="28" r="2.4" fill="#FFD166" stroke="none"/>
  </g>
</svg>`;

function uid(p){ return (p||'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

let db = { accounts: [], current: null, data: {} };
let storageOK = true;

function loadDB(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw){
      const o = JSON.parse(raw);
      if(o && Array.isArray(o.accounts)) db = Object.assign({accounts:[],current:null,data:{}}, o);
      if(db.accounts) db.accounts.forEach(a=>{ if(!AVATARS.includes(a.avatar)) a.avatar = db.lastAvatar || AVATARS[0]; });
    }
  }catch(e){ storageOK = false; }
}
function saveDB(){
  db.savedAt = Date.now();
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(db)); }
  catch(e){ storageOK = false; }
  dfQueueWrite();
}
function acc(){ return db.accounts.find(a => a.id === db.current) || null; }
function accData(){
  if(!db.current) return { records:[], custom:[], lastLesson:null };
  if(!db.data[db.current]) db.data[db.current] = { records:[], custom:[], lastLesson:null };
  const d = db.data[db.current];
  d.records = d.records || []; d.custom = d.custom || [];
  return d;
}

/* ================= 数据文件（存在项目 data 目录的 json） ================= */
const DATA_FILE_NAME = '心心打字乐园-数据.json';
const DF_DB = 'xx_typing_datafile', DF_STORE = 'handles', DF_KEY = 'datafile';
let dfHandle = null, dfState = 'none', dfName = '', dfTimer = null;
let dfWriting = false, dfAgain = false, dfLastAt = 0;

function idbOpenDF(){
  return new Promise((res, rej)=>{
    try{
      const req = indexedDB.open(DF_DB, 1);
      req.onupgradeneeded = ()=>{ if(!req.result.objectStoreNames.contains(DF_STORE)) req.result.createObjectStore(DF_STORE); };
      req.onsuccess = ()=> res(req.result);
      req.onerror = ()=> rej(req.error);
    }catch(e){ rej(e); }
  });
}
async function dfHandleLoad(){
  try{
    const d = await idbOpenDF();
    return await new Promise(res=>{
      const rq = d.transaction(DF_STORE, 'readonly').objectStore(DF_STORE).get(DF_KEY);
      rq.onsuccess = ()=> res(rq.result || null);
      rq.onerror = ()=> res(null);
    });
  }catch(e){ return null; }
}
async function dfHandleStore(h){
  try{
    const d = await idbOpenDF();
    await new Promise(res=>{
      const tx = d.transaction(DF_STORE, 'readwrite');
      tx.objectStore(DF_STORE).put(h, DF_KEY);
      tx.oncomplete = ()=> res();
      tx.onerror = ()=> res();
    });
  }catch(e){}
}
function dfRender(){
  const nameEl = $('#dfName'), stEl = $('#dfStatus'), grant = $('#btnDfGrant');
  if(!nameEl) return;
  grant.classList.add('hidden');
  if(dfState === 'ok'){
    nameEl.textContent = dfName || DATA_FILE_NAME;
    stEl.textContent = dfLastAt
      ? `已连接 · 最近写入 ${new Date(dfLastAt).toLocaleTimeString('zh-CN', {hour12:false})}`
      : '已连接 · 每次练习会自动写进这个文件';
  } else if(dfState === 'prompt'){
    nameEl.textContent = dfName || DATA_FILE_NAME;
    stEl.textContent = '需要你点一下“允许写入”，才能继续写进这个文件';
    grant.classList.remove('hidden');
  } else if(dfState === 'unsupported'){
    nameEl.textContent = '这个浏览器不能直接写文件';
    stEl.textContent = '可以用“导出备份”另存一份，或者换 Chrome / Edge 打开';
  } else {
    nameEl.textContent = '还没有连接数据文件';
    stEl.textContent = '点“新建数据文件…”，存到项目的 data 文件夹里';
  }
}
function dfAdopt(o){
  db = Object.assign({accounts:[], current:null, data:{}}, o);
  if(!db.current || !db.accounts.some(a=>a.id === db.current)) db.current = db.accounts.length ? db.accounts[0].id : null;
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(db)); }catch(e){}
  applySkin((acc() && acc().skin) || 'magic');
  refresh(); renderSkins();
}
async function dfWriteNow(){
  if(!dfHandle || dfState !== 'ok') return;
  if(dfWriting){ dfAgain = true; return; }
  dfWriting = true;
  try{
    const p = await dfHandle.queryPermission({mode:'readwrite'});
    if(p !== 'granted'){ dfState = 'prompt'; dfRender(); return; }
    const w = await dfHandle.createWritable();
    await w.write(JSON.stringify(db, null, 2));
    await w.close();
    dfLastAt = Date.now();
    dfRender();
  }catch(e){
    dfState = 'prompt'; dfRender();
  }finally{
    dfWriting = false;
    if(dfAgain){ dfAgain = false; dfWriteNow(); }
  }
}
function dfQueueWrite(){
  if(dfState !== 'ok' || !dfHandle) return;
  clearTimeout(dfTimer);
  dfTimer = setTimeout(dfWriteNow, 200);
}
async function dfRead(preferFile){
  let o = null;
  try{
    const f = await dfHandle.getFile();
    dfName = f.name;
    const text = await f.text();
    if(text.trim()){ try{ o = JSON.parse(text); }catch(e){} }
  }catch(e){ dfState = 'prompt'; dfRender(); return; }
  if(o && Array.isArray(o.accounts) && o.accounts.length){
    const ft = o.savedAt || 0, lt = db.savedAt || 0;
    if(preferFile || !db.accounts.length || ft > lt){
      dfAdopt(o);
      dfState = 'ok'; dfRender();
      return;
    }
  }
  dfState = 'ok'; dfRender();
  if(db.accounts.length) dfWriteNow();
}
async function dfInit(){
  if(!window.showOpenFilePicker || !window.showSaveFilePicker){ dfState = 'unsupported'; dfRender(); return; }
  const h = await dfHandleLoad();
  if(!h){ dfState = 'none'; dfRender(); return; }
  dfHandle = h; dfName = h.name || DATA_FILE_NAME;
  try{
    const p = await h.queryPermission({mode:'readwrite'});
    if(p === 'granted'){ dfState = 'ok'; await dfRead(false); return; }
    dfState = 'prompt';
  }catch(e){ dfState = 'prompt'; }
  dfRender();
}
async function dfPickOpen(){
  if(!window.showOpenFilePicker){ dfState = 'unsupported'; dfRender(); return; }
  try{
    const [h] = await showOpenFilePicker({
      multiple: false,
      types: [{description:'打字乐园数据文件', accept:{'application/json':['.json']}}]
    });
    if(!h) return;
    dfHandle = h; dfName = h.name;
    dfHandleStore(h);
    const p = await h.requestPermission({mode:'readwrite'});
    if(p !== 'granted'){ dfState = 'prompt'; dfRender(); return; }
    dfState = 'ok';
    await dfRead(true);
    toast('数据文件已连接');
  }catch(e){}
}
async function dfPickNew(){
  if(!window.showSaveFilePicker){ dfState = 'unsupported'; dfRender(); return; }
  try{
    const h = await showSaveFilePicker({
      suggestedName: DATA_FILE_NAME,
      types: [{description:'打字乐园数据文件', accept:{'application/json':['.json']}}]
    });
    if(!h) return;
    dfHandle = h; dfName = h.name;
    dfHandleStore(h);
    dfState = 'ok';
    dfLastAt = 0;
    await dfWriteNow();
    if(dfLastAt) toast('已写入 ' + h.name);
  }catch(e){}
}
async function dfGrant(){
  if(!dfHandle) return;
  try{
    const p = await dfHandle.requestPermission({mode:'readwrite'});
    if(p === 'granted'){
      dfState = 'ok';
      await dfRead(false);
      toast('可以写进去了');
    } else dfRender();
  }catch(e){}
}

/* ================= 拼音工具 ================= */
const TONE_MAP = {
  'ā':'a','á':'a','ǎ':'a','à':'a','a':'a',
  'ē':'e','é':'e','ě':'e','è':'e','e':'e',
  'ī':'i','í':'i','ǐ':'i','ì':'i','i':'i',
  'ō':'o','ó':'o','ǒ':'o','ò':'o','o':'o',
  'ū':'u','ú':'u','ǔ':'u','ù':'u','u':'u',
  'ǖ':'v','ǘ':'v','ǚ':'v','ǜ':'v','ü':'v','v':'v',
  'ń':'n','ň':'n','ǹ':'n','n':'n','m̄':'m'
};
function toneStrip(str){
  let out = '';
  for(const ch of String(str||'')){
    out += TONE_MAP[ch] !== undefined ? TONE_MAP[ch] : ch.toLowerCase();
  }
  return out;
}

/* ================= 音效 ================= */
/* 按键音直接用打字鸭原版素材（内联 base64，运行时 decodeAudioData 播放） */
const SFX_CLICK = "__SND_CLICK__";
const SFX_ERROR = "__SND_ERROR__";
let audioCtx = null, soundOn = true, audioPrimed = false;
let sfxClickBuf = null, sfxErrBuf = null, sfxTried = false;
let clickAudio = null, errAudio = null, fallbackTried = false;

function b64ToBuffer(b64){
  const bin = atob(b64), n = bin.length, u = new Uint8Array(n);
  for(let i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
  return u.buffer;
}
/* Web Audio 被挡住时，退回到内联 MP3 的 <audio> 播放 */
function initFallbackAudio(){
  if(fallbackTried) return;
  fallbackTried = true;
  try{
    clickAudio = new Audio('data:audio/mpeg;base64,' + SFX_CLICK);
    errAudio = new Audio('data:audio/mpeg;base64,' + SFX_ERROR);
    clickAudio.preload = 'auto'; errAudio.preload = 'auto';
  }catch(e){ clickAudio = null; errAudio = null; }
}
function playFallback(a){
  if(!soundOn || !a) return false;
  try{
    a.currentTime = 0;
    const p = a.play();
    if(p && p.catch) p.catch(()=>{});
    return true;
  }catch(e){ return false; }
}
function loadSfx(){
  initFallbackAudio();
  if((sfxClickBuf && sfxErrBuf) || sfxTried) return;
  sfxTried = true;
  try{
    const a = ac();
    if(!a || !a.decodeAudioData) return;
    const one = (b64, set)=>{
      try{
        const ret = a.decodeAudioData(b64ToBuffer(b64), buf=>set(buf), ()=>{});
        if(ret && ret.then) ret.then(buf=>set(buf)).catch(()=>{});
      }catch(e){}
    };
    one(SFX_CLICK, b=>{ sfxClickBuf = b; });
    one(SFX_ERROR, b=>{ sfxErrBuf = b; });
  }catch(e){}
}
function playSfx(buf, gain){
  if(!soundOn || !buf) return false;
  try{
    const a = ac();
    if(!a) return false;
    const src = a.createBufferSource(), g = a.createGain();
    src.buffer = buf;
    g.gain.value = gain === undefined ? 0.85 : gain;
    src.connect(g); g.connect(a.destination);
    src.start(0);
    return true;
  }catch(e){ return false; }
}
function beep(freq, dur, type, gain){
  if(!soundOn) return;
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.value = gain === undefined ? 0.06 : gain;
    o.connect(g); g.connect(audioCtx.destination);
    const t = audioCtx.currentTime;
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t); o.stop(t + dur + 0.02);
  }catch(e){}
}
function ac(){
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if(!Ctx) return null;
  if(!audioCtx){
    try{ audioCtx = new Ctx(); }catch(e){ return null; }
  }
  if(audioCtx.state === 'suspended'){ try{ audioCtx.resume(); }catch(e){} }
  return audioCtx;
}
/* iOS / 部分浏览器要在用户手势里播一个空 buffer，后续声音才放得出来 */
function primeAudio(){
  if(audioPrimed) return;
  const a = ac();
  if(!a) return;
  try{
    const b = a.createBuffer(1, 1, 22050);
    const s = a.createBufferSource();
    s.buffer = b; s.connect(a.destination); s.start(0);
    audioPrimed = true;
  }catch(e){}
}
/* 机械键盘「嗒」：短噪声脉冲 + 低频腔体震动 */
function keyClick(){
  if(!soundOn) return;
  try{
    const a = ac(), t = a.currentTime;
    const len = Math.max(64, Math.floor(a.sampleRate * 0.028));
    const buf = a.createBuffer(1, len, a.sampleRate);
    const d = buf.getChannelData(0);
    for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 7);
    const src = a.createBufferSource(); src.buffer = buf;
    const bp = a.createBiquadFilter();
    bp.type = 'bandpass'; bp.Q.value = 1.2;
    bp.frequency.value = 1700 + Math.random() * 600;   // 每下略有差异，更像真键盘
    const g = a.createGain(); g.gain.value = 0.6;
    src.connect(bp); bp.connect(g); g.connect(a.destination);
    src.start(t);

    const o = a.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(185 + Math.random() * 25, t);
    o.frequency.exponentialRampToValueAtTime(88, t + 0.055);
    const og = a.createGain();
    og.gain.setValueAtTime(0.2, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    o.connect(og); og.connect(a.destination);
    o.start(t); o.stop(t + 0.09);
  }catch(e){}
}
/* 按错：闷一点的「咚」 */
function keyThud(){
  if(!soundOn) return;
  try{
    const a = ac(), t = a.currentTime;
    const o = a.createOscillator(); o.type = 'triangle';
    o.frequency.setValueAtTime(130, t);
    o.frequency.exponentialRampToValueAtTime(58, t + 0.13);
    const g = a.createGain();
    g.gain.setValueAtTime(0.17, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.17);
    const len = Math.max(64, Math.floor(a.sampleRate * 0.02));
    const buf = a.createBuffer(1, len, a.sampleRate);
    const d = buf.getChannelData(0);
    for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 5);
    const src = a.createBufferSource(); src.buffer = buf;
    const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const ng = a.createGain(); ng.gain.value = 0.25;
    src.connect(lp); lp.connect(ng); ng.connect(a.destination); src.start(t);
  }catch(e){}
}
const sndOK   = () => {
  if(!soundOn) return;
  if(playSfx(sfxClickBuf, 0.7)) return;
  if(playFallback(clickAudio)) return;
  keyClick();
};
const sndErr  = () => {
  if(!soundOn) return;
  if(playSfx(sfxErrBuf, 0.8)) return;
  if(playFallback(errAudio)) return;
  keyThud();
};
const sndWin  = () => { [660,880,1120,1320].forEach((f,i)=>setTimeout(()=>beep(f,0.16,'triangle',0.06), i*110)); };

/* ================= 朗读 ================= */
let speaking = false;
let curUtt = null;
let seqToken = 0;
let speakWatch = null;
function speechSupported(){
  return 'speechSynthesis' in window;
}
function setSpeakBtn(on){
  const b = $('#btnSpeak');
  if(!b) return;
  b.textContent = on ? '停止朗读' : '朗读';
  b.classList.toggle('on', !!on);
  b.setAttribute('aria-pressed', String(!!on));
  b.title = on ? '点一下停止朗读' : '把当前这一行读一遍';
}
function startSpeakWatch(){
  clearInterval(speakWatch);
  speakWatch = setInterval(()=>{
    try{ if(speaking && speechSynthesis.speaking && speechSynthesis.paused) speechSynthesis.resume(); }catch(e){}
  }, 900);
}
function stopSpeak(){
  seqToken++;
  speaking = false;
  curUtt = null;
  clearInterval(speakWatch); speakWatch = null;
  try{ if('speechSynthesis' in window) speechSynthesis.cancel(); }catch(e){}
  setSpeakBtn(false);
}
/* 中文用中文嗓音读汉字；纯拼音/字母那类课文用英文嗓音，读字母才清楚 */
function makeUtt(text, rate){
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN';
  u.rate = rate || 0.6;
  u.pitch = 1.05;
  return u;
}
function speakFail(err){
  const e = err || '';
  if(e === 'not-allowed') toast('浏览器挡住了朗读，请再点一次试试');
  else if(e === 'voice-unavailable' || e === 'language-unavailable') toast('这台电脑还没有中文语音，换 Chrome 或 Safari 试试');
  else if(e !== 'canceled' && e !== 'interrupted') toast('朗读失败啦');
}
function speak(text, rate){
  try{
    if(!speechSupported()){ toast('这台电脑的浏览器不支持朗读'); return; }
    text = String(text || '').trim();
    if(!text) return;
    /* Chrome 刚 cancel 完马上 speak 偶尔会把声音吞掉：先记下状态，忙的话缓一小拍再读 */
    const busy = speechSynthesis.speaking || speechSynthesis.pending;
    if(curUtt){ try{ curUtt.onend = null; curUtt.onerror = null; }catch(e){} }
    try{ speechSynthesis.cancel(); }catch(e){}
    const u = makeUtt(text, rate || 0.85);
    curUtt = u;
    const token = ++seqToken;
    u.onstart = ()=>{ if(token === seqToken){ speaking = true; setSpeakBtn(true); } };
    u.onend = ()=>{ if(token === seqToken && curUtt === u) stopSpeak(); };
    u.onerror = (ev)=>{ if(token !== seqToken || curUtt !== u) return; const er = ev && ev.error; stopSpeak(); speakFail(er); };
    speaking = true;
    setSpeakBtn(true);
    startSpeakWatch();
    const fire = ()=>{
      if(token !== seqToken || curUtt !== u) return;
      try{ speechSynthesis.resume(); speechSynthesis.speak(u); }
      catch(e){ stopSpeak(); toast('朗读失败啦'); }
    };
    if(busy) setTimeout(fire, 60); else fire();
  }catch(e){ toast('朗读失败啦'); stopSpeak(); }
}
/* 一句接一句地读（拼读用）：[{text, rate, gap}] */
function speakSeq(items){
  if(!speechSupported()){ toast('这台电脑的浏览器不支持朗读'); return; }
  if(!items || !items.length) return;
  stopSpeak();
  const token = ++seqToken;
  speaking = true;
  setSpeakBtn(true);
  startSpeakWatch();
  let i = 0, failed = false;
  const next = ()=>{
    if(token !== seqToken || !speaking) return;
    if(i >= items.length){ stopSpeak(); return; }
    const it = items[i++];
    const u = makeUtt(it.text, it.rate || 0.8);
    curUtt = u;
    u.onend = ()=>{ if(token !== seqToken) return; setTimeout(()=>{ if(token === seqToken) next(); }, it.gap || 160); };
    u.onerror = (ev)=>{
      if(token !== seqToken) return;
      if(!failed){ failed = true; speakFail(ev && ev.error); }
      setTimeout(()=>{ if(token === seqToken) next(); }, 80);
    };
    try{ speechSynthesis.resume(); speechSynthesis.speak(u); }
    catch(e){ stopSpeak(); toast('朗读失败啦'); }
  };
  next();
}

/* 当前正在打的字：拼音、汉字（打课文时取整个字，标点/回车取前面最近的字） */
function tokenInfo(tok){
  if(!tok) return null;
  const py = tok.querySelector('.py');
  const hz = tok.querySelector('.hz');
  const drill = tok.classList.contains('drill');
  const pinyin = ((drill ? (hz && hz.textContent) : (py && py.textContent)) || '').trim();
  const hanzi = (drill ? '' : ((hz && hz.textContent) || '')).trim();
  return (pinyin || hanzi) ? { pinyin, hanzi } : null;
}
function stepInfo(x){
  if(!x || x.kind !== 'letter' || !x.tok) return null;
  /* 指法练习一组字母是一个 token，拼读只读当前这一颗键 */
  if(x.tok.classList.contains('drill')) return { pinyin: x.ch, hanzi: '' };
  return tokenInfo(x.tok);
}
function currentTokenInfo(){
  const s = curStep();
  if(!s) return null;
  const own = stepInfo(s);
  if(own) return own;
  for(let i = Math.min(ty.idx, ty.steps.length - 1); i >= 0; i--){
    const x = ty.steps[i];
    const info = stepInfo(x);
    if(info) return info;
    if(x.page !== s.page) break;
  }
  /* 行首的《 没有前一个字，就往后找这一行的第一个字 */
  for(let i = Math.max(ty.idx, 0); i < ty.steps.length; i++){
    const x = ty.steps[i];
    const info = stepInfo(x);
    if(info) return info;
    if(x.page !== s.page) break;
  }
  return null;
}
/* 单个拼音字母用中文近似音读，孩子听到的才是拼音的读法 */
const LETTER_SOUND = {
  a:'啊', b:'玻', c:'雌', d:'得', e:'鹅', f:'佛', g:'哥', h:'喝', i:'衣', j:'基',
  k:'科', l:'勒', m:'摸', n:'讷', o:'喔', p:'坡', q:'欺', r:'日', s:'思', t:'特',
  u:'乌', v:'迂', w:'乌', x:'希', y:'衣', z:'资'
};
/* 声母、韵母的呼读音（一年级拼读时就是这么读的） */
const INITIAL_SOUND = {
  b:'玻', p:'坡', m:'摸', f:'佛', d:'得', t:'特', n:'讷', l:'勒', g:'哥', k:'科', h:'喝',
  j:'基', q:'欺', x:'希', zh:'知', ch:'吃', sh:'诗', r:'日', z:'资', c:'雌', s:'思', y:'衣', w:'乌'
};
const FINAL_SOUND = {
  a:'啊', o:'哦', e:'鹅', i:'衣', u:'乌', v:'迂',
  ai:'哀', ei:'诶', ui:'威', ao:'熬', ou:'欧', iu:'优', ie:'耶', ve:'约', er:'儿',
  an:'安', en:'恩', in:'因', un:'温', vn:'晕',
  ang:'昂', eng:'鞥', ing:'英', ong:'嗡',
  ia:'鸭', iao:'腰', ian:'烟', iang:'央', iong:'拥',
  ua:'蛙', uo:'窝', uai:'歪', uan:'弯', uang:'汪', van:'冤'
};
/* 整体认读音节不拆开拼 */
const WHOLE_SYLLABLE = new Set(['zhi','chi','shi','ri','zi','ci','si','yi','wu','yu','ye','yue','yuan','yin','yun','ying']);
/* 把一个音节拆成 声母 + 韵母（传进来的必须是不带声调的拼音，ü 记作 v） */
function splitSyllable(py){
  py = String(py || '').toLowerCase();
  if(!py) return null;
  if(WHOLE_SYLLABLE.has(py)) return { whole: py };
  const m = py.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])(.+)$/);
  if(m){
    let ini = m[1], fin = m[2];
    // j q x 后面写成 u 的，其实是 ü（ju qu xu = jü qü xü）
    if(/^[jqx]$/.test(ini) && fin[0] === 'u') fin = 'v' + fin.slice(1);
    return { initial: ini, final: fin };
  }
  if(FINAL_SOUND[py]) return { initial: '', final: py };   // 零声母：爱 ai、鹅 e、儿 er…
  return { whole: py };
}
/* 拼读：声母 → 韵母 → 拼在一起（慢、正常各一遍），拼音在提示条里闪出来 */
function spellCurrent(){
  const info = currentTokenInfo();
  if(!info){ toast('这里还没有可以拼读的字'); return; }
  if(!info.hanzi){
    // 指法练习：一组字母逐个读
    const letter = info.pinyin.toLowerCase();
    const sound = /^[a-z]$/.test(letter) ? LETTER_SOUND[letter] : '';
    if(info.pinyin) toast('拼音 ' + info.pinyin);
    speakSeq([{ text: sound || info.pinyin, rate: 0.55, gap: 0 }]);
    return;
  }
  const py = toneStrip(info.pinyin);
  const sp = splitSyllable(py);
  if(sp && !sp.whole && FINAL_SOUND[sp.final] && (!sp.initial || INITIAL_SOUND[sp.initial])){
    const items = [];
    if(sp.initial) items.push({ text: INITIAL_SOUND[sp.initial], rate: 0.5, gap: 300 });
    items.push({ text: FINAL_SOUND[sp.final], rate: 0.5, gap: 340 });
    items.push({ text: info.hanzi, rate: 0.55, gap: 360 });   // 两音相连：k-ou → kou
    items.push({ text: info.hanzi, rate: 0.85, gap: 0 });
    speakSeq(items);
    const finShow = sp.final.replace(/v/g, 'ü');
    toast('拼读 ' + (sp.initial ? sp.initial + ' - ' + finShow + ' → ' : '') + info.pinyin);
  } else {
    // 整体认读音节：不拆，慢读一遍再正常读一遍
    if(info.pinyin) toast('拼音 ' + info.pinyin);
    speakSeq([
      { text: info.hanzi, rate: 0.5, gap: 320 },
      { text: info.hanzi, rate: 0.85, gap: 0 }
    ]);
  }
}

/* ================= 通用提示 ================= */
let toastTimer = null;
function toast(msg){
  const el = $('#toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove('show'), 1800);
}

/* ================= 皮肤 ================= */
function applySkin(id){
  const key = SKIN_LEGACY[id] || id;
  const ok = SKINS.some(s => s.id === key) ? key : 'magic';
  document.documentElement.setAttribute('data-skin', ok);
}
function setSkin(id){
  const a = acc(); if(a){ a.skin = id; saveDB(); }
  applySkin(id);
  renderSkins();
}

/* ================= 路由 ================= */
let view = 'login';
function showView(v){
  view = v;
  document.body.dataset.view = v;
  ['login','home','records','custom','print'].forEach(k=>{
    const el = $('#view-' + k);
    if(el) el.classList.toggle('hidden', k !== v);
  });
  $('#typing').classList.add('hidden');
  window.scrollTo({top:0, behavior:'instant'});
}
function refresh(){
  renderHeader();
  if(view === 'login') renderLogin();
  if(view === 'home') renderHome();
  if(view === 'records') renderRecords();
  if(view === 'custom') renderCustomList();
  if(view === 'print') renderPrint();
}

/* ================= 头部 ================= */
function renderHeader(){
  const a = acc();
  $('#curAva').textContent = a ? a.avatar : '🐭';
  $('#curName').textContent = a ? a.name : '选择账号';
  $$('[data-mascot]').forEach(el=>{ el.innerHTML = MASCOT; });
}

/* ================= 选账号 ================= */
function renderLogin(){
  const grid = $('#accGrid'); grid.innerHTML = '';
  db.accounts.forEach(a=>{
    const d = db.data[a.id] || {records:[]};
    const card = document.createElement('div');
    card.className = 'acc-card';
    card.innerHTML = `<div class="big">${a.avatar}</div>
      <div class="nm">${esc(a.name)}</div>
      <div class="meta">练过 ${(d.records||[]).length} 次</div>`;
    card.onclick = ()=>{
      db.current = a.id; saveDB();
      applySkin(a.skin || 'magic');
      showView('home'); refresh();
      toast(`欢迎回来，${a.name}！`);
    };
    grid.appendChild(card);
  });
  const add = document.createElement('div');
  add.className = 'acc-card add';
  add.innerHTML = '<div><div class="plus">＋</div><div>新同学</div></div>';
  add.onclick = ()=> openAccSheet(true);
  grid.appendChild(add);
}

/* ================= 首页 ================= */
let curCat = 'poemb';
function lessonsOf(cat){
  if(cat === 'custom'){
    return accData().custom.map(c => ({
      id: c.id, cat: 'custom', title: c.title, lines: c.lines, custom: true
    }));
  }
  return LESSONS.filter(l => l.cat === cat);
}
function allLessons(){
  return LESSONS.concat(accData().custom.map(c=>({id:c.id, cat:'custom', title:c.title, lines:c.lines, custom:true})));
}
function lessonStars(id){
  const recs = accData().records.filter(r => r.lessonId === id);
  return recs.reduce((m,r)=>Math.max(m, r.stars||0), 0);
}
/* 正文（课文第一行是《标题》、古诗第二行是“唐：作者”，取卡片大字/拼音时跳过它们） */
function lessonBody(lesson){
  const ls = lesson.lines || [];
  let i = 0;
  while(i < ls.length - 1 && ls[i][0] && ls[i][0].ns) i++;
  return ls.slice(i);
}
function firstPinyin(lesson){
  for(const line of lessonBody(lesson)){
    for(const t of line){
      if(t.p){ return t.d; }
    }
  }
  return '';
}
function firstHanzi(lesson){
  const body = lessonBody(lesson);
  for(const line of body){
    for(const t of line){
      if(t.p && t.h) return t.h;   // 只要能打的字，标点不算
    }
  }
  return (body[0] && body[0][0] && body[0][0].d) || '';
}

function renderHome(){
  const a = acc();
  if(!a){ showView('login'); return; }
  const d = accData();
  const hour = new Date().getHours();
  const hi = hour < 11 ? '早上好' : hour < 18 ? '下午好' : '晚上好';
  $('#hello').textContent = `${hi}，${a.name}！`;
  const totalSec = d.records.reduce((s,r)=>s+(r.sec||0),0);
  const bestWpm = d.records.reduce((m,r)=>Math.max(m, r.wpm||0), 0);
  const todayN = d.records.filter(r=>sameDay(r.at, Date.now())).length;
  $('#heroMini').innerHTML = `
    <span class="chip"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-flame"/></svg>今天 ${todayN} 次</span>
    <span class="chip"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-clock"/></svg>累计 ${fmtSpan(totalSec).v} ${fmtSpan(totalSec).u}</span>
    <span class="chip"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-bolt"/></svg>最快 ${bestWpm} 字/分</span>`;
  $('#heroTip').textContent = d.records.length
    ? '练完一小节就休息一下眼睛哦。'
    : '第一次来，先试试“古诗词”里的《咏鹅》吧。';

  // tabs
  const tabs = $('#tabs'); tabs.innerHTML = '';
  CATS.forEach(c=>{
    const b = document.createElement('button');
    b.className = 'tab' + (c.id === curCat ? ' on' : '');
    b.textContent = c.name;
    b.onclick = ()=>{ curCat = c.id; renderHome(); };
    tabs.appendChild(b);
  });

  // lessons
  const list = lessonsOf(curCat);
  const grid = $('#lessonGrid'); grid.innerHTML = '';
  if(curCat === 'custom'){
    renderCustomArea();
  } else {
    $('#customArea').innerHTML = '';
  }
  if(!list.length){
    grid.innerHTML = `<div class="empty" style="grid-column:1/-1">
      ${curCat==='custom' ? '还没有自己的课程，点上面“新建课程”试试' : '这一类还没有内容'}
    </div>`;
    return;
  }
  list.forEach((l, i)=>{
    const stars = lessonStars(l.id);
    const el = document.createElement('div');
    el.className = 'lesson' + (stars ? ' done' : '');
    const zi = firstHanzi(l);
    const drill = l.lines[0] && l.lines[0][0] && !l.lines[0][0].h;
    el.innerHTML = `
      <span class="no">${i+1}</span>
      ${stars ? '' : `<span class="lock-badge" aria-hidden="true"><svg viewBox="0 0 36 36">
        <path class="lk-shackle-o" d="M11 16 V12 a7 7 0 0 1 14 0 V16" fill="none" stroke-linecap="round"/>
        <path class="lk-shackle-i" d="M11 16 V12 a7 7 0 0 1 14 0 V16" fill="none" stroke-linecap="round"/>
        <rect class="lk-body" x="6" y="14" width="24" height="20" rx="7" stroke-linejoin="round"/>
        <ellipse cx="12.4" cy="18.3" rx="3.4" ry="1.6" fill="#fff" opacity=".6" transform="rotate(-20 12.4 18.3)"/>
        <circle class="lk-hole" cx="18" cy="22.2" r="2.7"/>
        <path class="lk-stem" d="M18 24.6 V28.2" fill="none" stroke-linecap="round"/>
      </svg></span>`}
      <div class="py">${drill ? '指法练习' : esc(firstPinyin(l))}</div>
      <div class="zi" style="${zi.length>2?'font-size:30px':''}">${esc(zi)}</div>
      <div class="tt${l.title.length>=8?' xs':l.title.length>=6?' s':''}"><i>《</i>${esc(l.title)}<i>》</i></div>
      <div class="st">${starHTML(stars)}</div>`;
    el.onclick = ()=> stars ? showLastResult(l) : openTyping(l);
    grid.appendChild(el);
  });
}
function starSVG(){
  return `<svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 3.3 L20.1 11.1 L28.8 12.6 L22.7 19 L23.9 27.7 L16 23.8 L8.1 27.7 L9.3 19 L3.2 12.6 L11.9 11.1 Z"
      fill="currentColor" stroke="#6B4310" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="11.9" cy="10.3" rx="2.2" ry="1.15" fill="#fff" opacity=".68" transform="rotate(-28 11.9 10.3)"/>
    <circle cx="12.7" cy="17.2" r="1.05" fill="#5B3508"/>
    <circle cx="19.3" cy="17.2" r="1.05" fill="#5B3508"/>
    <path d="M13.8 19.6 Q16 21.9 18.2 19.6" fill="none" stroke="#5B3508" stroke-width="1.15" stroke-linecap="round"/>
    <circle cx="10.2" cy="19.7" r="1.25" fill="#FF8C8C" opacity=".55"/>
    <circle cx="21.8" cy="19.7" r="1.25" fill="#FF8C8C" opacity=".55"/>
  </svg>`;
}
function starHTML(n){
  let s = '';
  for(let i=0;i<3;i++) s += `<span class="${i<n?'':'star-off'}">${starSVG()}</span>`;
  return s;
}
function renderCustomArea(){
  const area = $('#customArea');
  area.innerHTML = `<div class="section-title">我的课程<small>自己粘的课文都在这里</small></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn sm" id="btnManageCustom">管理我的课程</button>
      <button class="btn sm ghost" id="btnNewCustom2">+ 新建课程</button>
    </div>`;
  $('#btnManageCustom').onclick = ()=>{ showView('custom'); renderCustomList(); };
  $('#btnNewCustom2').onclick = ()=> openCustomSheet(null);
}

/* ================= 记录 ================= */
function sameDay(ts, ref){
  const a = new Date(ts), b = new Date(ref);
  return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate();
}
function fmtSpan(sec){
  sec = Math.round(sec || 0);
  if(sec < 60) return { v: sec, u: '秒' };
  if(sec < 3600) return { v: Math.round(sec/60), u: '分钟' };
  return { v: (sec/3600).toFixed(1), u: '小时' };
}
function fmtTime(sec){
  sec = Math.round(sec||0);
  if(sec < 60) return sec + '"';
  return Math.floor(sec/60) + "'" + String(sec%60).padStart(2,'0') + '"';
}
function renderRecords(){
  const a = acc(); if(!a) return;
  const d = accData();
  const recs = d.records.slice().sort((x,y)=>y.at-x.at);
  $('#recWho').textContent = a.avatar + ' ' + a.name;
  const total = recs.length;
  const totalSec = recs.reduce((s,r)=>s+(r.sec||0),0);
  const dur = fmtSpan(totalSec);
  const best = recs.reduce((m,r)=>Math.max(m, r.wpm||0), 0);
  const avgAcc = total ? Math.round(recs.reduce((s,r)=>s+(r.acc||0),0)/total) : 0;
  $('#kpiRow').innerHTML = `
    <div class="kpi"><b>${total}</b><span>练习次数</span></div>
    <div class="kpi"><b>${dur.v}<small style="font-size:14px"> ${dur.u}</small></b><span>累计练习时长</span></div>
    <div class="kpi"><b>${best}</b><span>最快速度（字/分）</span></div>
    <div class="kpi"><b>${avgAcc}%</b><span>平均准确率</span></div>`;

  // 7天柱状图
  const days = [];
  for(let i=6;i>=0;i--){
    const t = new Date(); t.setHours(0,0,0,0); t.setDate(t.getDate()-i);
    const n = recs.filter(r=>sameDay(r.at, t.getTime())).length;
    days.push({label:(t.getMonth()+1)+'/'+t.getDate(), n});
  }
  const maxN = Math.max(1, ...days.map(x=>x.n));
  $('#chart').innerHTML = days.map(x=>`
    <div class="bar">
      <i class="${x.n ? '' : 'zero'}" style="height:${Math.max(4, Math.round(x.n/maxN*100))}%"></i>
      <span>${x.label}<br>${x.n}次</span>
    </div>`).join('');

  const box = $('#recTableBox');
  if(!recs.length){
    box.innerHTML = `<div class="empty">还没有练习记录，先去练一课吧
      <div style="margin-top:14px"><button class="btn sm" id="btnEmptyPractice">去练第一课</button></div>
    </div>`;
    const b = $('#btnEmptyPractice');
    if(b) b.onclick = ()=>{ showView('home'); renderHome(); };
    return;
  }
  box.innerHTML = `<table class="rec"><thead><tr>
      <th>课程</th><th>日期</th><th>速度</th><th>准确率</th><th>用时</th><th>星星</th>
    </tr></thead><tbody>
    ${recs.slice(0,20).map(r=>`<tr>
      <td><b>${esc(r.title)}</b></td>
      <td>${new Date(r.at).getMonth()+1}/${new Date(r.at).getDate()} ${String(new Date(r.at).getHours()).padStart(2,'0')}:${String(new Date(r.at).getMinutes()).padStart(2,'0')}</td>
      <td>${r.wpm} 字/分</td>
      <td>${r.acc}%</td>
      <td>${fmtTime(r.sec)}</td>
      <td style="color:var(--star-gold);letter-spacing:2px">${'★'.repeat(r.stars||0)}</td>
    </tr>`).join('')}
    </tbody></table>`;
}

/* ================= 我的课程列表 ================= */
function renderCustomList(){
  const list = $('#customList');
  const items = accData().custom;
  if(!items.length){
    list.innerHTML = `<div class="empty">还没有自己的课程，把课文粘进来就能练啦
      <div style="margin-top:14px"><button class="btn sm" id="btnEmptyCustom">+ 新建课程</button></div>
    </div>`;
    const b = $('#btnEmptyCustom');
    if(b) b.onclick = ()=> openCustomSheet(null);
    return;
  }
  list.innerHTML = '';
  items.forEach(c=>{
    const chars = c.lines.reduce((s,l)=>s + l.filter(t=>t.h && t.p).length, 0);
    const el = document.createElement('div');
    el.className = 'custom-item';
    el.innerHTML = `<div>
        <div class="ttl">${esc(c.title)}</div>
        <div class="meta">${c.lines.length} 行 · ${chars} 个字 · 最好 ${lessonStars(c.id)} 颗星</div>
      </div>
      <div class="acts">
        <button class="btn sm" data-act="play">开始练</button>
        <button class="btn sm ghost" data-act="print">打印</button>
        <button class="btn sm ghost" data-act="edit">编辑</button>
        <button class="btn sm ghost" data-act="del">删除</button>
      </div>`;
    el.querySelector('[data-act=play]').onclick = ()=> openTyping({id:c.id, cat:'custom', title:c.title, lines:c.lines, custom:true});
    el.querySelector('[data-act=print]').onclick = ()=>{ showView('print'); $('#printLesson').value = c.id; renderPrint(); };
    el.querySelector('[data-act=edit]').onclick = ()=> openCustomSheet(c);
    el.querySelector('[data-act=del]').onclick = ()=>{
      if(!confirm(`确定删掉《${c.title}》吗？删了就找不回来了`)) return;
      const d = accData();
      d.custom = d.custom.filter(x=>x.id !== c.id);
      saveDB(); renderCustomList();
      toast('删掉了');
    };
    list.appendChild(el);
  });
}

/* ================= 自定义课程编辑 ================= */
let editingCustomId = null;
let pendingLines = null;

function openCustomSheet(lesson){
  editingCustomId = lesson ? lesson.id : null;
  $('#customTitle').textContent = lesson ? '编辑课程' : '新建课程';
  $('#customName').value = lesson ? lesson.title : '';
  $('#customText').value = lesson ? linesToText(lesson.lines) : '';
  $('#calibBox').innerHTML = '';
  $('#calibHint').textContent = '粘贴后点一下，拼音会自动出来，可以逐个修改';
  pendingLines = lesson ? JSON.parse(JSON.stringify(lesson.lines)) : null;
  if(pendingLines) renderCalib();
  $('#customSheet').classList.remove('hidden');
}
function linesToText(lines){
  return lines.map(l=>l.map(t=>t.h || t.d).join('')).join('\n');
}
function parseText(text){
  const lines = [];
  String(text).split(/\r?\n/).forEach(raw=>{
    const s = raw.trim();
    if(!s) return;
    const tokens = [];
    let buf = '';
    const flush = ()=>{
      if(buf){
        tokens.push({ h:'', d:buf, p:toneStrip(buf) });
        buf = '';
      }
    };
    for(const ch of s){
      if(/[a-zA-ZüÜ]/.test(ch) && buf.length === 0 && /[a-zA-Z]/.test(ch)){
        buf += ch;
      } else if(buf && /[a-zA-ZüÜ]/.test(ch)){
        buf += ch;
      } else {
        flush();
        if(/[\u3400-\u9fa5]/.test(ch)){
          const d = DICT[ch] || ch;
          tokens.push({ h:ch, d:d, p:toneStrip(d) });
        } else if(/[，。！？、；：“”‘’（）《》…—,.!?;:]/.test(ch)){
          tokens.push({ h:ch, d:'', p:null });
        }
      }
    }
    flush();
    if(tokens.length) lines.push(tokens);
  });
  return lines;
}
function renderCalib(){
  const box = $('#calibBox');
  box.innerHTML = '';
  let idx = 0;
  pendingLines.forEach(line=>{
    line.forEach(t=>{
      if(t.p === null) return;
      const cell = document.createElement('div');
      cell.className = 'cell';
      const sp = document.createElement('span');
      sp.textContent = t.h || t.d;
      const inp = document.createElement('input');
      inp.type = 'text'; inp.value = t.d; inp.dataset.idx = idx++;
      inp.oninput = ()=>{ t.d = inp.value.trim(); t.p = toneStrip(t.d); };
      cell.appendChild(sp); cell.appendChild(inp);
      box.appendChild(cell);
    });
  });
  $('#calibHint').textContent = '拼音不对就直接在上面的小框里改，改完点保存';
}
function saveCustom(){
  const name = $('#customName').value.trim() || '没名字的课程';
  if(!pendingLines) pendingLines = parseText($('#customText').value);
  if(!pendingLines || !pendingLines.length){ toast('还没粘内容呢'); return; }
  for(const line of pendingLines){
    for(const t of line){
      if(t.p !== null && !/^[a-zv]+$/.test(t.p)){
        toast('有一个字还没拼音：' + (t.h || t.d) + '，请在上面的小框里补上');
        return;
      }
    }
  }
  const d = accData();
  if(editingCustomId){
    const c = d.custom.find(x=>x.id === editingCustomId);
    if(c){ c.title = name; c.lines = pendingLines; c.updatedAt = Date.now(); }
  } else {
    d.custom.unshift({ id: uid('c'), title: name, lines: pendingLines, createdAt: Date.now() });
  }
  saveDB();
  $('#customSheet').classList.add('hidden');
  pendingLines = null;
  toast('存好啦');
  curCat = 'custom';
  if(view === 'custom') renderCustomList(); else { showView('home'); renderHome(); }
  if(view === 'print') renderPrint();
}

/* ================= 打印 ================= */
let printLessonId = null;
function fillPrintSelect(){
  const sel = $('#printLesson');
  const groups = {};
  allLessons().forEach(l=>{ (groups[l.cat] = groups[l.cat] || []).push(l); });
  sel.innerHTML = '';
  CATS.forEach(c=>{
    const arr = groups[c.id];
    if(!arr || !arr.length) return;
    const og = document.createElement('optgroup');
    og.label = c.name;
    arr.forEach(l=>{
      const o = document.createElement('option');
      o.value = l.id; o.textContent = l.title;
      og.appendChild(o);
    });
    sel.appendChild(og);
  });
  sel.onchange = ()=>{ printLessonId = sel.value; renderPrint(); };
  if(!printLessonId || !allLessons().some(l=>l.id===printLessonId)){
    const firstText = allLessons().find(l => l.lines.some(x => x.some(t => t.h)));
    printLessonId = (firstText || allLessons()[0] || {}).id || null;
  }
  if(printLessonId) sel.value = printLessonId;
}
function renderPrint(){
  fillPrintSelect();
  const lesson = allLessons().find(l=>l.id===printLessonId);
  const paper = $('#paper');
  paper.className = 'paper ' + ($('#printLayout').value === 'tian' ? 'tian' : 'plain') + ' ' + $('#printSize').value;
  if(!lesson){ paper.innerHTML = '<div class="empty">没有可以打印的内容</div>'; return; }
  const hasHanzi = lesson.lines.some(l => l.some(t => t.h));
  if(!hasHanzi && $('#printLayout').value === 'tian'){
    $('#printLayout').value = 'plain';
    paper.className = 'paper plain ' + $('#printSize').value;
  }
  const layout = $('#printLayout').value;
  const a = acc();
  const rows = lesson.lines.map(line=>{
    const cells = line.map(t=>{
      if(t.p === null || (!t.h && !t.d)) return `<div class="p-cell"><span class="p-hz">${esc(t.h)}</span></div>`;
      if(layout === 'tian'){
        return `<div class="p-cell grid"><span class="p-py">${esc(t.d)}</span><span class="p-hz">${esc(t.h || '')}</span></div>`;
      }
      return `<div class="p-cell"><span class="p-py">${esc(t.d)}</span><span class="p-hz">${esc(t.h || t.d)}</span></div>`;
    }).join('');
    return `<div class="p-row">${cells}</div>`;
  }).join('<div style="height:4mm"></div>');
  paper.innerHTML = `<h1>${esc(lesson.title)}</h1>
    <p class="p-sub">${a ? '练习人：' + esc(a.name) + ' · ' : ''}${new Date().toLocaleDateString('zh-CN')} · 心心的打字乐园</p>
    ${rows}
    <div class="p-foot">拼音在上，汉字在下 · 打完记得读一遍</div>`;
}

/* ================= 打字引擎 ================= */
const ty = { lesson:null, steps:[], pages:[], page:0, idx:0, errors:0, startAt:0, timer:null, done:false, kbOn:true };
let undoHinted = false;

/* Mac 键盘：数字/符号键都是「上档符号 + 下档字符」两行标注（照打字鸭键盘图） */
const KB_ROWS = [
  // 数字行（1-5 左手，6-0 右手）
  [['`','~\n`','lp','1'],['1','!\n1','lp','1'],['2','@\n2','lr','1'],['3','#\n3','lm','1'],['4','$\n4','li','1'],['5','%\n5','li','1'],
   ['6','^\n6','ri','1'],['7','&\n7','ri','1'],['8','*\n8','rm','1'],['9','(\n9','rr','1'],['0',')\n0','rp','1'],['-','_\n-','rp','1'],['=','+\n=','rp','1'],
   ['back','back','rp','1.5']],
  // 上排
  [['tab','tab','lp','1.5'],['q','Q','lp','1'],['w','W','lr','1'],['e','E','lm','1'],['r','R','li','1'],['t','T','li','1'],
   ['y','Y','ri','1'],['u','U','ri','1'],['i','I','rm','1'],['o','O','rr','1'],['p','P','rp','1'],
   ['[','{\n[','rp','1'],[']','}\n]','rp','1'],['\\','|\n\\','rp','1']],
  // 中排
  [['caps','capslock','lp','1.8'],['a','A','lp','1'],['s','S','lr','1'],['d','D','lm','1'],['f','F','li','1'],['g','G','li','1'],
   ['h','H','ri','1'],['j','J','ri','1'],['k','K','rm','1'],['l','L','rr','1'],[';',':\n;','rp','1'],["'","\"\n'",'rp','1'],
   ['enter','enter','rp','1.8']],
  // 下排
  [['shift-l','shift','lp','2.25'],['z','Z','lp','1'],['x','X','lr','1'],['c','C','lm','1'],['v','V','li','1'],['b','B','li','1'],
   ['n','N','ri','1'],['m','M','ri','1'],[',','<\n,','rm','1'],['.','>\n.','rr','1'],['/','?\n/','rp','1'],
   ['shift-r','shift','rp','2.25']],
  // 空格行
  [['ctrl-l','ctrl','lp','1.15'],['opt-l','option','lp','1.35'],['cmd-l','command','lp','1.75'],
   ['space','space','th','5.6'],
   ['cmd-r','command','rp','1.75'],['opt-r','option','rp','1.35'],['ctrl-r','ctrl','rp','1.15']]
];
const FINGER_NAME = {
  lp:'左手小指', lr:'左手无名指', lm:'左手中指', li:'左手食指',
  ri:'右手食指', rm:'右手中指', rr:'右手无名指', rp:'右手小指', th:'大拇指'
};
const keyEls = {};
/* 中文标点 → 键盘上要按的键（Mac 中文输入法；! ? : < > 要按住 shift） */
const PUNCT_KEY = {
  '，': { id:',',  shift:false },
  '。': { id:'.',  shift:false },
  '、': { id:'\\', shift:false },
  '；': { id:';',  shift:false },
  '：': { id:';',  shift:true  },
  '？': { id:'/',  shift:true  },
  '！': { id:'1',  shift:true  },
  '《': { id:',',  shift:true  },
  '》': { id:'.',  shift:true  },
  '…': { id:'6',  shift:true  }
};
/* 敲出来的字符 → 中文标点（英文键位照中文输入法的习惯对应） */
const ASCII_TO_CN = { ',':'，', '.':'。', ';':'；', ':':'：', '?':'？', '!':'！', '<':'《', '>':'》', '\\':'、', '^':'…' };
/* 上档字符 → 那颗键本身的名字（用来把按错的键标红） */
const KEY_BASE = {
  '!':'1','@':'2','#':'3','$':'4','%':'5','^':'6','&':'7','*':'8','(':'9',')':'0',
  '_':'-','+':'=','{':'[','}':']','|':'\\',':':';','"':"'",'<':',','>':'.','?':'/'
};
/* 修饰键/功能键的 key 名 → 键盘上对应的那颗键（左右分开） */
const MOD_KEY_ID = {
  Shift: e=>e.code === 'ShiftRight' ? 'shift-r' : 'shift-l',
  Control: e=>e.code === 'ControlRight' ? 'ctrl-r' : 'ctrl-l',
  Alt: e=>e.code === 'AltRight' ? 'opt-r' : 'opt-l',
  Meta: e=>e.code === 'MetaRight' ? 'cmd-r' : 'cmd-l',
  CapsLock: 'caps',
  Tab: 'tab'
};

function buildKeyboard(){
  const kb = $('#kb');
  if(kb.dataset.built) return;
  kb.innerHTML = '';
  KB_ROWS.forEach((row, ri)=>{
    const r = document.createElement('div');
    r.className = 'kb-row' + (ri === 0 ? ' r-num' : '') + (ri === KB_ROWS.length - 1 ? ' r-bot' : '');
    row.forEach(([id, label, finger, grow])=>{
      const k = document.createElement('div');
      k.className = 'key' + (finger ? ' f-' + finger : '') + (id.length === 1 && /[a-z]/.test(id) ? ' alpha' : '');
      k.style.flexGrow = grow || 1;
      if(['f','j'].includes(id)) k.classList.add('home');
      k.dataset.key = id; keyEls[id] = k;
      const parts = String(label).split('\n');
      if(parts.length === 2){
        const box = document.createElement('span');
        box.className = 'k2';
        parts.forEach(p=>{ const s = document.createElement('span'); s.textContent = p; box.appendChild(s); });
        k.appendChild(box);
      } else {
        k.textContent = label;
      }
      if(id === 'back') k.addEventListener('click', ()=>undoChar());
      r.appendChild(k);
    });
    kb.appendChild(r);
  });
  kb.dataset.built = '1';
}

function openTyping(lesson){
  if(!lesson || !lesson.lines || !lesson.lines.length){ toast('这课还没有内容'); return; }
  stopSpeak();
  clearWrongKey();
  ty.lesson = lesson;
  ty.idx = 0; ty.errors = 0; ty.startAt = 0; ty.done = false;
  const catName = (CATS.find(c=>c.id===lesson.cat)||{}).name || '';
  const list = lessonsOf(lesson.cat);
  const no = list.findIndex(l=>l.id===lesson.id) + 1;
  $('#crumbCat').textContent = catName;
  $('#crumbIdx').textContent = '第 ' + (no || 1) + ' 课';
  $('#crumbTitle').textContent = lesson.title;
  buildKeyboard();
  buildText(lesson);
  resetStats();
  markCurrent();
  updateKeyboard();
  $('#typing').classList.remove('hidden');
  $('#kbWrap').classList.toggle('kb-hidden', !ty.kbOn);
  document.body.classList.add('typing-open');
  fitKeyboard();
  requestAnimationFrame(()=>{ fitKeyboard(); fitAll(); goPage(0,false); positionHands(); });
  // 首帧布局可能还没稳定，补两拍再对齐一次手掌与 F/J
  setTimeout(()=>{ fitKeyboard(); fitAll(); positionHands(); }, 120);
  setTimeout(()=>{ fitKeyboard(); positionHands(); }, 360);
  if(db.current){
  accData().lastLesson = lesson.id; saveDB();
  }
  clearInterval(ty.timer);
  ty.timer = setInterval(tick, 200);
  setTimeout(()=>{ try{ document.activeElement && document.activeElement.blur(); }catch(e){} }, 30);
}

function buildText(lesson){
  const wrap = $('#lines');
  wrap.innerHTML = '';
  ty.steps = [];
  ty.pages = [];
  ty.page = 0;
  lesson.lines.forEach((line, li)=>{
    const page = document.createElement('div');
    page.className = 'tpage';
    const tl = document.createElement('div');
    tl.className = 'tline';

    let firstTypedInLine = true;
    let afterPunct = false;
    line.forEach(t=>{
      if(t.p === null){
        // 标点也要自己打（，。？！《》：）
        const s = document.createElement('span');
        s.className = 'punct'; s.textContent = t.h;
        tl.appendChild(s);
        ty.steps.push({ el:s, ch:t.h, kind:'punct', tok:null, page:li });
        afterPunct = true;
        return;
      }
      if(!firstTypedInLine && !afterPunct){
        // 只留视觉间距：字与字之间不用按空格
        const sp = document.createElement('span');
        sp.className = 'sp';
        tl.appendChild(sp);
      }
      firstTypedInLine = false;
      afterPunct = false;

      const tok = document.createElement('div');
      tok.className = 'tok' + (t.h ? '' : ' drill');
      const py = document.createElement('div'); py.className = 'py';
      const hz = document.createElement('div'); hz.className = 'hz';
      const letters = Array.from(t.p);
      const shown = Array.from(t.d || t.p);
      const holder = t.h ? py : hz;
      letters.forEach((ch, i)=>{
        const i2 = document.createElement('i');
        i2.textContent = shown[i] || ch;
        holder.appendChild(i2);
        ty.steps.push({ el:i2, ch:ch, kind:'letter', tok:tok, page:li });
      });
      if(t.h) hz.textContent = t.h;
      tok.appendChild(py);
      tok.appendChild(hz);
      tl.appendChild(tok);
    });

    const en = document.createElement('span');
    en.className = 'tk-enter';
    en.textContent = '⏎';
    tl.appendChild(en);
    ty.steps.push({ el:en, ch:'Enter', kind:'enter', page:li });

    page.appendChild(tl);
    wrap.appendChild(page);
    ty.pages.push(page);
  });

  $('#tyHint').innerHTML = '';
  $('#progBar').style.width = '0%';
  requestAnimationFrame(()=>{
    ty.pages.forEach(p=>fitLine(p));
    goPage(0, false);
  });
}

/* 每一行单独算字号：先给大字号，放不下再缩 */
function fitLine(page){
  const tl = page.firstElementChild;
  const box = $('.textbox');
  if(!tl || !box) return;
  // 起始字号放大；放不下先靠换行，实在不行再缩，最低留 36px 保证看清
  let hz = 70, py = 34, guard = 0;
  const apply = ()=>{
    tl.style.setProperty('--hz', hz + 'px');
    tl.style.setProperty('--py', py + 'px');
  };
  apply();
  const maxW = box.clientWidth - 52, maxH = box.clientHeight - 26;
  // 行末 ⏎ 被挤到下一行也算放不下，继续缩一点
  const enterEl = tl.querySelector('.tk-enter');
  const toks = tl.querySelectorAll('.tok');
  const lastTok = toks.length ? toks[toks.length - 1] : null;
  const enterWrapped = ()=>{
    if(!enterEl || !lastTok) return false;
    const eb = enterEl.getBoundingClientRect(), lb = lastTok.getBoundingClientRect();
    return eb.top >= lb.bottom - 4;   // ⏎ 整个落到最后一个字下面 = 被挤换行了
  };
  while(guard < 40 && (tl.scrollWidth > maxW + 2 || tl.scrollHeight > maxH || enterWrapped()) && hz > 36){
    hz -= 2; py = Math.max(18, Math.round(hz * 0.49));
    apply(); guard++;
  }
}

function fitAll(){ ty.pages.forEach(p=>fitLine(p)); }

/* 翻行：自己写补间，避免 scroll-behavior:smooth 在部分内核里失效 */
let pageTween = 0;
function goPage(i, smooth){
  const box = $('.textbox'), p = ty.pages[i];
  if(!box || !p) return;
  const br = box.getBoundingClientRect(), pr = p.getBoundingClientRect();
  const to = Math.max(0, Math.round(box.scrollTop + (pr.top - br.top)));
  cancelAnimationFrame(pageTween);
  if(smooth === false){ box.scrollTop = to; return; }
  const from = box.scrollTop, dt = 300, t0 = performance.now();
  if(Math.abs(to - from) < 2) return;
  box.classList.add('nosnap');
  const step = (t)=>{
    const k = Math.min(1, (t - t0) / dt);
    const e = 1 - Math.pow(1 - k, 3);
    box.scrollTop = from + (to - from) * e;
    if(k < 1){ pageTween = requestAnimationFrame(step); }
    else { box.classList.remove('nosnap'); }
  };
  pageTween = requestAnimationFrame(step);
  // 兜底：rAF 被暂停（切后台/无渲染）时也保证最终落位
  clearTimeout(goPage._t);
  goPage._t = setTimeout(()=>{ if(box.classList.contains('nosnap')){ box.scrollTop = to; box.classList.remove('nosnap'); } }, dt + 60);
}

function resetStats(){
  $('#stSpeed').textContent = '0';
  $('#stAcc').textContent = '100%';
  $('#stTime').textContent = '0"';
  $('#stProg').textContent = '0%';
}

function curStep(){ return ty.steps[ty.idx] || null; }

function markCurrent(){
  $$('#lines .cur').forEach(e=>e.classList.remove('cur'));
  $$('#lines .active').forEach(e=>e.classList.remove('active'));
  const s = curStep();
  if(!s) return;
  s.el.classList.add('cur');
  if(s.kind === 'letter' && s.tok) s.tok.classList.add('active');
  if(typeof s.page === 'number' && s.page !== ty.page){
    ty.page = s.page;
    goPage(s.page, true);
    if(speaking) stopSpeak();   // 换行了，上一行的朗读自动停掉
  }
}

/* 每打完一行，在顶部导航栏闪一句鼓励（不挡正在打的字） */
let cheerTimer = null;
function cheerLine(){
  const el = $('#tyFlash');
  if(!el) return;
  const pool = ['很好！', '这行拿下！', '手速不错！', '棒棒的！', '稳得很！'];
  const tip = pool[Math.floor(Math.random()*pool.length)];
  const sec = Math.max(1, (Date.now() - ty.startAt) / 1000);
  const wpm = Math.max(1, Math.round((ty.idx / 5) / (sec / 60)));
  el.innerHTML = `<i>★</i>这一行打完啦 · ${wpm} 字/分，${tip}`;
  el.classList.add('show');
  clearTimeout(cheerTimer);
  cheerTimer = setTimeout(()=>el.classList.remove('show'), 2200);
}

function markTokDone(tok){
  if(!tok) return;
  const letters = tok.querySelectorAll('i');
  if(!letters.length) return;
  let allDone = true, hasErr = false;
  letters.forEach(x=>{
    if(x.classList.contains('err')) hasErr = true;
    if(!x.classList.contains('done') && !x.classList.contains('err')) allDone = false;
  });
  if(allDone){
    tok.classList.add('typed');
    if(hasErr) tok.classList.add('hasErr');
  }
}

/* 键盘区高度跟着键盘实际高度走（矮窗口下会缩键高、收起手掌） */
function fitKeyboard(){
  const kb = $('#kb'), wrap = $('#kbWrap');
  if(!kb || !wrap) return;
  const kh = kb.getBoundingClientRect().height;
  const hl = document.querySelector('.hand-l');
  const hh = hl ? hl.getBoundingClientRect().height : 0;
  if(kh > 0) wrap.style.height = Math.round(kh + (hh > 0 ? hh - 8 : 10)) + 'px';
}

function positionHands(){
  const stage = document.querySelector('.kb-stage');
  const f = keyEls['f'], j = keyEls['j'];
  const hl = document.querySelector('.hand-l'), hr = document.querySelector('.hand-r');
  if(!stage || !f || !j || !hl || !hr) return;
  const sr = stage.getBoundingClientRect();
  const fr = f.getBoundingClientRect(), jr = j.getBoundingClientRect();
  const hw = hl.getBoundingClientRect().width;
  if(!hw || !fr.width || !sr.width) return;
  // 食指中心位于手宽的比例（左 169/240，右 71/240）
  hl.style.right = 'auto';
  hr.style.right = 'auto';
  hl.style.left = Math.round(fr.left - sr.left + fr.width/2 - hw*(169/240)) + 'px';
  hr.style.left = Math.round(jr.left - sr.left + jr.width/2 - hw*(71/240)) + 'px';
}

function keyNameOf(step){
  if(!step) return null;
  if(step.kind === 'space') return 'space';
  if(step.kind === 'enter') return 'enter';
  if(step.kind === 'punct') return (PUNCT_KEY[step.ch] || {}).id || null;
  return step.ch;
}

/* 需要 shift 的标点，用哪只手的小指按 shift：跟主键反手 */
function shiftIdFor(baseId){
  const k = keyEls[baseId];
  const fc = k ? (Array.from(k.classList).find(c=>c.startsWith('f-')) || '') : '';
  const f = fc.slice(2);
  if(f && f[0] === 'r') return 'shift-l';
  if(f && f[0] === 'l') return 'shift-r';
  return 'shift-l';
}

function highlightFinger(f){
  $$('.hand .fg').forEach(el=>el.classList.remove('on'));
  if(!f) return;
  (Array.isArray(f) ? f : [f]).forEach(x=>{
    if(!x) return;
    if(x === 'th'){ $$('.hand .fg.f-th').forEach(el=>el.classList.add('on')); return; }
    const el = document.querySelector('.hand .fg.f-' + x);
    if(el) el.classList.add('on');
  });
}

/* 提示文字里的小手：复用页面上的手部 SVG，高亮对应手指 */
function cloneMiniHand(finger, side){
  const src = document.querySelector(side === 'l' ? '.hand-l' : '.hand-r');
  if(!src) return '';
  const svg = src.cloneNode(true);
  svg.classList.remove('hand','hand-l','hand-r');
  svg.classList.add('mini-hand');
  svg.removeAttribute('style');
  svg.querySelectorAll('.fg').forEach(el=>{
    el.classList.toggle('on', el.classList.contains('f-' + finger));
  });
  return svg.outerHTML;
}
function miniHandHTML(finger){
  if(!finger) return '';
  if(finger === 'th'){
    return `<span class="mini-hands" aria-hidden="true">${cloneMiniHand('th','l')}${cloneMiniHand('th','r')}</span>`;
  }
  return `<span class="mini-hand-wrap" aria-hidden="true">${cloneMiniHand(finger, finger[0] === 'r' ? 'r' : 'l')}</span>`;
}

function clearWrongKey(){
  $$('.key.wrong').forEach(k=>k.classList.remove('wrong'));
}

function updateKeyboard(){
  Object.values(keyEls).forEach(k=>k.classList.remove('cur','next'));
  const s = curStep();
  if(!s) return;
  const k = keyEls[keyNameOf(s)];
  if(k){ k.classList.remove('wrong'); k.classList.add('cur'); }
  const n = ty.steps[ty.idx + 1];
  if(n){
    const nk = keyEls[keyNameOf(n)];
    if(nk) nk.classList.add('next');
  }
  // 提示文字
  const hint = $('#tyHint');
  if(s.kind === 'punct'){
    const info = PUNCT_KEY[s.ch] || {};
    const bk = keyEls[info.id];
    const bfc = bk ? (Array.from(bk.classList).find(c=>c.startsWith('f-')) || '') : '';
    const bcode = bfc ? bfc.slice(2) : '';
    const bfn = bcode ? FINGER_NAME[bcode] : '';
    if(info.shift){
      const shId = shiftIdFor(info.id);
      const sk = keyEls[shId];
      if(sk){ sk.classList.remove('wrong'); sk.classList.add('cur'); }
      highlightFinger([bcode, shId === 'shift-l' ? 'lp' : 'rp']);
      hint.innerHTML = `<span>用${shId === 'shift-l' ? '左' : '右'}手小指按住 <b class="kbd">shift</b>，再用${bfn || '手指'} ${miniHandHTML(bcode)} 按 <b class="kbd">${esc(s.ch)}</b></span>`;
    } else {
      highlightFinger(bcode);
      hint.innerHTML = `<span>用${bfn || '手指'} ${miniHandHTML(bcode)} 按 <b class="kbd">${esc(s.ch)}</b></span>`;
    }
    return;
  }
  if(s.kind === 'enter'){
    highlightFinger('rp');
    hint.innerHTML = `<span>这一行打完啦，用右手小指 ${miniHandHTML('rp')} 按 <b class="kbd">enter</b> 换下一行</span>`;
    return;
  }
  if(s.kind === 'space'){
    highlightFinger('th');
    hint.innerHTML = `<span>打完这个词啦，用大拇指 ${miniHandHTML('th')} 按 <b class="kbd">空格</b> 到下一个</span>`;
  } else {
    const finger = keyEls[s.ch] ? (Array.from(keyEls[s.ch].classList).find(c=>c.startsWith('f-'))||'') : '';
    const code = finger ? finger.slice(2) : '';
    const fn = code ? FINGER_NAME[code] : '';
    highlightFinger(code);
    const note = /[üǖǘǚǜv]/.test(s.el.textContent) ? '　<span class="chip">ü 打 v 键</span>' : '';
    hint.innerHTML = `<span>用 ${fn || '键盘'} ${miniHandHTML(code)} 按 <b class="kbd">${s.ch === ' ' ? '空格' : esc(s.ch)}</b></span>${note}`;
  }
}

function tick(){
  if(!ty.startAt || ty.done) return;
  const sec = (Date.now() - ty.startAt) / 1000;
  const wpm = Math.round((ty.idx / 5) / Math.max(sec/60, 0.05));
  $('#stSpeed').textContent = wpm;
  $('#stTime').textContent = fmtTime(sec);
  $('#stAcc').textContent = calcAcc() + '%';
  $('#stProg').textContent = Math.round(ty.idx / ty.steps.length * 100) + '%';
  $('#progBar').style.width = Math.round(ty.idx / ty.steps.length * 100) + '%';
}
function calcAcc(){
  const total = ty.idx + ty.errors;
  return total ? Math.round(ty.idx / total * 100) : 100;
}

function handleChar(ch, keyId){
  if(ty.done) return;
  const s = curStep();
  if(!s) return;
  clearWrongKey();   // 上一颗红键，等下一次按键才消失
  if(!ty.startAt) ty.startAt = Date.now();
  if(ch === s.ch){
    s.el.classList.remove('cur');
    s.el.classList.add('done');
    if(s.tok) markTokDone(s.tok);
    ty.idx++;
    sndOK();
    if(s.kind === 'enter') cheerLine();
    if(ty.idx >= ty.steps.length){ finish(); return; }
    markCurrent(); updateKeyboard(); tick();
  } else {
    ty.errors++;
    sndErr();
    if(!undoHinted){ undoHinted = true; toast('打错了没关系，按 back 可以退回去重打'); }
    // 按到的那颗键闪红
    const kId = keyId || (ch === ' ' ? 'space' : ch === 'Enter' ? 'enter' : ch);
    const k = keyEls[kId] || null;
    if(k){ k.classList.remove('wrong'); void k.offsetWidth; k.classList.add('wrong'); }
    if(s.kind === 'letter'){
      // 打错也往前走：当前字母标红，这个字也标红，直接进入下一个字母
      s.el.classList.remove('cur');
      s.el.classList.add('err');
      if(s.tok){ s.tok.classList.add('hasErr'); markTokDone(s.tok); }
      ty.idx++;
      const t = s.tok;
      if(t){ t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); }
      if(ty.idx >= ty.steps.length){ finish(); return; }
      markCurrent(); updateKeyboard(); tick();
    } else {
      const t = s.tok || (s.kind === 'punct' ? s.el : null);
      if(t){ t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); }
      $('#stAcc').textContent = calcAcc() + '%';
    }
  }
}

/* 按下的键 → 实际"打出来"的字符：字母小写，英文标点键按中文输入法习惯变成中文标点 */
function normKey(k){
  if(k.length !== 1) return k;
  if(/[A-Z]/.test(k)) return k.toLowerCase();
  return ASCII_TO_CN[k] || k.toLowerCase();
}
function baseKeyId(k){
  if(k === ' ') return 'space';
  if(k === 'Enter') return 'enter';
  const lk = /[A-Z]/.test(k) ? k.toLowerCase() : k;
  return KEY_BASE[lk] || lk;
}

/* 单独按 shift：按下去有反馈就行，不算错（标点要靠它配合） */
function pressTap(id){
  if(ty.done) return;
  const k = keyEls[id];
  if(!k) return;
  k.classList.remove('press'); void k.offsetWidth; k.classList.add('press');
  clearTimeout(k._pt);
  k._pt = setTimeout(()=>k.classList.remove('press'), 140);
  sndOK();
}

/* 修饰键 / 用不到的按键也一样：按下去红键 ✕、抖一下、错误音 */
function pressOtherKey(id){
  if(ty.done) return;
  const s = curStep();
  if(!s) return;
  clearWrongKey();
  if(!ty.startAt) ty.startAt = Date.now();
  ty.errors++;
  sndErr();
  const k = keyEls[id];
  if(k){ k.classList.remove('wrong'); void k.offsetWidth; k.classList.add('wrong'); }
  const t = s.tok;
  if(t){ t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); }
  $('#stAcc').textContent = calcAcc() + '%';
}

/* 退格：把上一个字退回来重打（打错的也能退） */
function undoChar(){
  clearWrongKey();
  if(ty.done || ty.idx <= 0) return;
  ty.idx--;
  const s = ty.steps[ty.idx];
  if(!s) return;
  s.el.classList.remove('done','err');
  if(s.tok){
    s.tok.classList.remove('typed','hasErr','shake');
    if(s.tok.querySelector('i.err')) s.tok.classList.add('hasErr');   // 退回到还有错字母的字，保持红色
  }
  sndOK();
  const k = keyEls['back'];
  if(k){ k.classList.remove('press'); void k.offsetWidth; k.classList.add('press'); setTimeout(()=>k.classList.remove('press'), 140); }
  markCurrent(); updateKeyboard(); tick();
}

let resultMode = 'finish';
let resultLesson = null;

function fillResultView(rec){
  $('#resStars').innerHTML = [0,1,2].map(i=>`<span class="${i<rec.stars?'':'star-off'}" style="animation-delay:${i*0.12}s">${starSVG()}</span>`).join('');
  $('#resWpm').textContent = rec.wpm;
  $('#resAcc').textContent = rec.acc + '%';
  $('#resTime').textContent = fmtTime(rec.sec);
}

/* 已完成的课再点一次：先看上次成绩，再确认要不要再练一次 */
function showLastResult(lesson){
  const recs = accData().records.filter(r=>r.lessonId === lesson.id);
  const rec = recs[recs.length-1];
  if(!rec){ openTyping(lesson); return; }
  resultMode = 'review';
  resultLesson = lesson;
  fillResultView(rec);
  $('#resTitle').textContent = rec.stars === 3 ? '太棒了，三颗星！' : rec.stars === 2 ? '两颗星，真不错' : '完成啦，继续加油';
  $('#resSub').textContent = `这是上次《${lesson.title}》的成绩，要再练一次吗？`;
  $('#btnAgain').textContent = '再练一次';
  $('#btnNext').classList.add('hidden');
  $('#btnBackList').textContent = '先不练了';
  $('#resultModal').classList.remove('hidden');
  setTimeout(()=>{ const b = $('#btnAgain'); if(b) b.focus(); }, 60);
}

function finish(){
  ty.done = true;
  clearInterval(ty.timer);
  const sec = Math.max(1, (Date.now() - ty.startAt) / 1000);
  const wpm = Math.round((ty.steps.length / 5) / (sec / 60));
  const acc = calcAcc();
  let stars = 1;
  if(acc >= 95 && wpm >= 4) stars = 3;
  else if(acc >= 85) stars = 2;
  const d = accData();
  const prevBest = d.records.filter(r=>r.lessonId === ty.lesson.id).reduce((m,r)=>Math.max(m, r.wpm||0), 0);
  d.records.push({
    lessonId: ty.lesson.id, title: ty.lesson.title,
    wpm, acc, sec: Math.round(sec), stars, at: Date.now()
  });
  saveDB();
  sndWin();

  resultMode = 'finish';
  resultLesson = ty.lesson;
  fillResultView({stars, wpm, acc, sec});
  $('#btnAgain').textContent = '再来一次';
  $('#btnNext').classList.remove('hidden');
  $('#btnBackList').textContent = '回课程列表';
  const perfect = acc === 100;
  const cheer = ['第一次就完成啦！','一字不差，厉害！','你的手指越来越灵活了','键盘开始认识你了'][Math.floor(Math.random()*4)];
  $('#resTitle').textContent = stars === 3 ? '太棒了，三颗星！' : stars === 2 ? '两颗星，真不错' : '完成啦，继续加油';
  $('#resSub').textContent = (perfect ? '全部打对，太厉害了！' : cheer) + (wpm > prevBest && prevBest > 0 ? ' 还破了纪录！' : '');
  $('#resultModal').classList.remove('hidden');
  setTimeout(()=>{ const b = $('#btnNext'); if(b) b.focus(); }, 60);
}

function closeResult(){
  $('#resultModal').classList.add('hidden');
}

/* ================= 账号弹层 ================= */
let pickedAvatar = AVATARS[0];
let pickedAvatarDirty = false;
let avatarEditId = null;

function syncAvaPick(){
  $$('#avaPick button').forEach(b=> b.classList.toggle('on', b.textContent === pickedAvatar));
}

function openAccSheet(focusName){
  const grid = $('#sheetAccGrid');
  grid.innerHTML = '';
  avatarEditId = null;
  $('#avaPickLabel').textContent = '先选个头像';
  if(!pickedAvatarDirty){
    const cur = acc();
    pickedAvatar = (cur && AVATARS.includes(cur.avatar)) ? cur.avatar : (db.lastAvatar || AVATARS[0]);
  }
  db.accounts.forEach(a=>{
    const d = db.data[a.id] || {records:[]};
    const el = document.createElement('div');
    el.className = 'acc-card' + (a.id === db.current ? ' done' : '');
    el.innerHTML = `<div class="big">${a.avatar}</div>
      <div class="nm">${esc(a.name)}</div>
      <div class="meta">${(d.records||[]).length} 次</div>
      <div style="display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin-top:8px">
        <button class="btn sm ghost" style="font-size:12px;padding:3px 5px" data-ren="1">改名</button>
        <button class="btn sm ghost" style="font-size:12px;padding:3px 5px" data-ava="1">换头像</button>
        <button class="btn sm ghost" style="font-size:12px;padding:3px 5px" data-del="1">删掉</button>
      </div>`;
    el.onclick = (e)=>{
      if(e.target.dataset.ren){
        e.stopPropagation();
        const nn = prompt('改成什么名字？', a.name);
        if(nn && nn.trim()){ a.name = nn.trim().slice(0,8); saveDB(); pickedAvatarDirty = false; openAccSheet(); refresh(); }
        return;
      }
      if(e.target.dataset.ava){
        e.stopPropagation();
        avatarEditId = a.id;
        pickedAvatar = a.avatar;
        pickedAvatarDirty = true;
        $('#avaPickLabel').textContent = `点一个头像，给「${a.name}」换上新头像`;
        syncAvaPick();
        $('#avaPick').scrollIntoView({block:'nearest'});
        return;
      }
      if(e.target.dataset.del){
        e.stopPropagation();
        if(db.accounts.length <= 1) return toast('至少留一个账号');
        if(!confirm(`删掉账号“${a.name}”？练习记录会一起没掉`)) return;
        db.accounts = db.accounts.filter(x=>x.id !== a.id);
        delete db.data[a.id];
        if(db.current === a.id) db.current = db.accounts[0].id;
        pickedAvatarDirty = false;
        saveDB(); openAccSheet(); refresh();
        return;
      }
      db.current = a.id; pickedAvatarDirty = false; saveDB();
      applySkin(a.skin || 'magic');
      $('#accSheet').classList.add('hidden');
      showView('home'); refresh();
      toast(`换成 ${a.name} 了`);
    };
    grid.appendChild(el);
  });
  const ap = $('#avaPick');
  if(!ap.dataset.built){
    AVATARS.forEach((e)=>{
      const b = document.createElement('button');
      b.textContent = e;
      b.onclick = ()=>{
        pickedAvatar = e;
        pickedAvatarDirty = true;
        syncAvaPick();
        if(avatarEditId){
          const target = db.accounts.find(x=>x.id === avatarEditId);
          if(target){
            target.avatar = e;
            db.lastAvatar = e;
            saveDB();
            pickedAvatarDirty = false;
            toast(`${target.name} 的头像换好啦`);
            refresh();
            openAccSheet();
          }
        }
      };
      ap.appendChild(b);
    });
    ap.dataset.built = '1';
  }
  syncAvaPick();
  $('#accSheet').classList.remove('hidden');
  if(focusName) setTimeout(()=>$('#newName').focus(), 50);
}

function addAccount(){
  const name = $('#newName').value.trim();
  if(!name) return toast('先写个名字吧');
  const a = { id: uid('a'), name, avatar: pickedAvatar, skin: 'magic', createdAt: Date.now() };
  db.accounts.push(a);
  db.data[a.id] = { records:[], custom:[], lastLesson:null };
  db.current = a.id;
  db.lastAvatar = a.avatar;
  pickedAvatarDirty = false;
  saveDB();
  applySkin('magic');
  $('#newName').value = '';
  $('#accSheet').classList.add('hidden');
  showView('home'); refresh();
  toast(`${name}，欢迎你！`);
}

/* ================= 皮肤弹层 ================= */
function renderSkins(){
  const box = $('#skinList');
  if(!box) return;
  box.innerHTML = '';
  const cur = (document.documentElement.getAttribute('data-skin') || 'magic');
  SKINS.forEach(s=>{
    const b = document.createElement('button');
    const on = s.id === cur;
    b.className = 'skin-card ' + s.sw + (on ? ' on' : '');
    b.title = s.name;
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.setAttribute('aria-label', '主题：' + s.name);
    b.innerHTML = `
      <span class="thumb" aria-hidden="true"></span>
      <span class="nm"><span>${esc(s.name)}</span><span class="check" aria-hidden="true">✓</span></span>
      <span class="dots" aria-hidden="true">${s.colors.map(c=>`<i style="background:${c}"></i>`).join('')}</span>`;
    b.onclick = ()=>{ setSkin(s.id); applySkin(s.id); };
    box.appendChild(b);
  });
}

/* ================= 备份 ================= */
function exportData(){
  const blob = new Blob([JSON.stringify(db, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  const t = new Date();
  a.href = URL.createObjectURL(blob);
  a.download = `心心打字乐园备份_${t.getFullYear()}${String(t.getMonth()+1).padStart(2,'0')}${String(t.getDate()).padStart(2,'0')}.json`;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 3000);
  toast('已导出备份文件');
}
function importData(file){
  const fr = new FileReader();
  fr.onload = ()=>{
    try{
      const o = JSON.parse(fr.result);
      if(!o || !Array.isArray(o.accounts)) throw new Error('bad');
      if(!confirm('导入会覆盖这台电脑上现有的全部记录，继续吗？')) return;
      db = o; saveDB();
      applySkin((acc() && acc().skin) || 'magic');
      refresh(); renderSkins();
      toast('导入成功');
    }catch(e){ toast('这个文件好像不对'); }
  };
  fr.readAsText(file);
}

/* ================= 事件绑定 ================= */
function bind(){
  $('#brandHome').onclick = ()=>{ if(db.current){ showView('home'); refresh(); } };
  $('#btnAccount').onclick = ()=> openAccSheet(false);
  $('#btnSkin').onclick = ()=>{ renderSkins(); $('#skinSheet').classList.remove('hidden'); };
  $('#btnCloseAcc').onclick = ()=> $('#accSheet').classList.add('hidden');
  $('#btnCloseSkin').onclick = ()=> $('#skinSheet').classList.add('hidden');
  $('#btnAddAcc').onclick = addAccount;
  $('#newName').addEventListener('keydown', e=>{ if(e.key === 'Enter') addAccount(); });
  $('#btnExport').onclick = exportData;
  $('#btnImport').onclick = ()=> $('#fileImport').click();
  $('#btnDataFile').onclick = ()=>{ $('#accSheet').classList.add('hidden'); dfRender(); $('#dataSheet').classList.remove('hidden'); };
  $('#btnCloseData').onclick = ()=>{ $('#dataSheet').classList.add('hidden'); openAccSheet(false); };
  $('#btnDfOpen').onclick = dfPickOpen;
  $('#btnDfNew').onclick = dfPickNew;
  $('#btnDfGrant').onclick = dfGrant;
  $('#fileImport').onchange = e=>{ if(e.target.files[0]) importData(e.target.files[0]); e.target.value = ''; };

  $('#btnContinue').onclick = ()=>{
    const d = accData();
    const last = allLessons().find(l=>l.id === d.lastLesson);
    const next = allLessons().find(l=>lessonStars(l.id) < 3);
    const target = last || next || allLessons()[0];
    if(target) openTyping(target);
  };

  $('#navRecords').onclick = ()=>{ showView('records'); renderRecords(); };
  $('#navCustom').onclick = ()=>{ showView('custom'); renderCustomList(); };
  $('#navPrint').onclick = ()=>{ printLessonId = null; showView('print'); renderPrint(); };
  $('#btnBackHome').onclick = ()=>{ showView('home'); renderHome(); };
  $('#btnBackHome2').onclick = ()=>{ showView('home'); renderHome(); };
  $('#btnBackHome3').onclick = ()=>{ showView('home'); renderHome(); };

  $('#btnNewCustom').onclick = ()=> openCustomSheet(null);
  $('#btnCalib').onclick = ()=>{
    pendingLines = parseText($('#customText').value);
    if(!pendingLines.length){ toast('先粘一段文字进来'); return; }
    renderCalib();
  };
  $('#btnSaveCustom').onclick = saveCustom;
  $('#btnCancelCustom').onclick = ()=>{ $('#customSheet').classList.add('hidden'); pendingLines = null; };

  $('#printLayout').onchange = renderPrint;
  $('#printSize').onchange = renderPrint;
  $('#btnDoPrint').onclick = ()=> window.print();

  // 打字页按钮
  $('#btnQuit').onclick = ()=>{
    clearInterval(ty.timer);
    $('#typing').classList.add('hidden');
    document.body.classList.remove('typing-open');
    showView('home'); renderHome();
  };
  $('#btnRestart').onclick = ()=>{
    closeResult();
    openTyping(ty.lesson);
  };
  $('#btnSpeak').onclick = ()=>{
    if(speaking){ stopSpeak(); toast('停止朗读'); return; }
    // 只读当前正在打的这一行，读完就停
    const s = curStep();
    const li = s ? s.page : ty.page;
    const line = ty.lesson.lines[li] || [];
    const hasHz = line.some(t => t.h);
    const txt = hasHz
      ? line.map(t=>t.h || '').join('')
      : line.map(t=>t.d).join(' ');
    if(!txt) return;
    speak(txt, hasHz ? 0.6 : 0.5);
  };
  $('#btnKbToggle').onclick = ()=>{
    ty.kbOn = !ty.kbOn;
    $('#kbWrap').classList.toggle('kb-hidden', !ty.kbOn);
  };
  $('#btnSpell').onclick = ()=>{ primeAudio(); spellCurrent(); };
  $('#btnSound').onclick = ()=>{
    const b = $('#btnSound');
    soundOn = !soundOn;
    b.textContent = soundOn ? '音效' : '静音';
    b.setAttribute('aria-pressed', String(soundOn));
    if(soundOn){ primeAudio(); loadSfx(); sndOK(); }
    toast(soundOn ? '音效打开' : '音效关掉');
  };
  $('#btnAgain').onclick = ()=>{
    const lesson = resultMode === 'review' ? resultLesson : ty.lesson;
    closeResult();
    if(lesson) openTyping(lesson);
  };
  $('#btnBackList').onclick = ()=>{ closeResult(); $('#typing').classList.add('hidden'); document.body.classList.remove('typing-open'); showView('home'); renderHome(); };
  $('#btnNext').onclick = ()=>{
    closeResult();
    const all = allLessons();
    const i = all.findIndex(l=>l.id === ty.lesson.id);
    const nx = all[i+1] || all[0];
    openTyping(nx);
  };

  document.addEventListener('keydown', e=>{
    if(e.repeat) return;
    if(e.key === 'Escape'){
      if(!$('#accSheet').classList.contains('hidden')) return $('#accSheet').classList.add('hidden');
      if(!$('#skinSheet').classList.contains('hidden')) return $('#skinSheet').classList.add('hidden');
      if(!$('#customSheet').classList.contains('hidden')) return $('#customSheet').classList.add('hidden');
      if(!$('#resultModal').classList.contains('hidden')){ closeResult(); $('#typing').classList.add('hidden'); document.body.classList.remove('typing-open'); showView('home'); renderHome(); return; }
      if(!$('#typing').classList.contains('hidden')){ $('#btnQuit').click(); return; }
      return;
    }
    if($('#typing').classList.contains('hidden')) return;
    if(!$('#resultModal').classList.contains('hidden')) return;
    if(MOD_KEY_ID[e.key]) { if(e.key === 'Tab') e.preventDefault(); }
    else if(e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if(tag === 'input' || tag === 'textarea') return;
    if(e.key === ' ' || e.key === 'Enter' || e.key === 'Tab') e.preventDefault();
    if(e.key === 'Backspace'){ e.preventDefault(); undoChar(); return; }
    if(e.key === 'Enter'){ handleChar('Enter', 'enter'); return; }
    if(e.key === ' '){ handleChar(' ', 'space'); return; }
    if(e.key === 'Shift'){
      pressTap(e.code === 'ShiftRight' ? 'shift-r' : 'shift-l');
      return;
    }
    const mid = MOD_KEY_ID[e.key];
    if(mid){ pressOtherKey(typeof mid === 'function' ? mid(e) : mid); return; }
    if(e.key.length === 1){
      handleChar(normKey(e.key), baseKeyId(e.key));
      return;
    }
    // 方向键等其它键：忽略（不当作错误）
  });

  // 首次交互就把打字鸭按键音解码好，免得第一声还是合成音
  // 任何一次点按/敲键都把声音通道解锁、把按键音解码好，免得第一声是合成音
  document.addEventListener('pointerdown', ()=>{ primeAudio(); loadSfx(); }, {passive:true});
  document.addEventListener('keydown', ()=>{ primeAudio(); loadSfx(); }, {passive:true});

  // 点遮罩关闭弹层
  ['accSheet','skinSheet','dataSheet'].forEach(id=>{
    const el = $('#' + id);
    el.addEventListener('click', ev=>{ if(ev.target === el) el.classList.add('hidden'); });
  });
  // 已学课程的“上次成绩”二次确认框：点空白等于“先不练了”
  $('#resultModal').addEventListener('click', ev=>{
    if(ev.target === $('#resultModal') && resultMode === 'review') closeResult();
  });
}

/* ================= 启动 ================= */
function boot(){
  loadDB();
  if(!db.accounts.length){ db.current = null; }
  if(!db.current || !db.accounts.some(a=>a.id === db.current)) db.current = db.accounts.length ? db.accounts[0].id : null;
  applySkin((acc() && acc().skin) || 'magic');
  initFallbackAudio();
  bind();
  renderSkins();
  refresh();
  showView('login');
  if(!storageOK) toast('提示：这个浏览器不让存本地数据，请用 Chrome 打开');
  dfInit();
}

let rzTimer = null;
window.addEventListener('resize', ()=>{
  if($('#typing').classList.contains('hidden')) return;
  clearTimeout(rzTimer);
  rzTimer = setTimeout(()=>{ fitKeyboard(); fitAll(); positionHands(); }, 120);
});

document.addEventListener('DOMContentLoaded', boot);