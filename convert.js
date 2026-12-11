/* 만든 파일 — 고치지 말고 make_home.py 로 다시 만든다 */
(function(){
var host=document.getElementById("sy-root");if(!host||host.shadowRoot)return;
var l=document.createElement("link");l.rel="stylesheet";l.href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css";document.head.appendChild(l);
var R=host.attachShadow({mode:"open"});
R.innerHTML="<style>\n.sy{--bg:#f0ece1;--fg:#2c2b25;--dim:rgba(44,43,37,.6);--line:rgba(44,43,37,.35);--hi:rgba(44,43,37,.08);--danger:#a8352a;\n--sans:\"Pretendard\",\"Apple SD Gothic Neo\",\"Noto Sans KR\",\"Malgun Gothic\",sans-serif;--mono:\"Menlo\",\"D2Coding\",\"Consolas\",monospace;color-scheme:light}\n*{box-sizing:border-box;margin:0;padding:0}\n[hidden]{display:none!important}\n.sy{background:var(--bg);color:var(--fg);font:14px/1.85 var(--sans);min-height:100vh;display:flex;flex-direction:column;word-break:keep-all;overflow-wrap:break-word}\na{color:inherit;text-decoration:none}\na:hover{text-decoration:underline;text-underline-offset:3px}\nbutton,input{font:inherit;color:inherit}\nbutton{background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible,summary:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid var(--fg);outline-offset:3px}\n.wrap{width:100%;max-width:1180px;margin:0 auto;padding:0 56px}\nheader{padding:32px 0 0}\nheader .wrap{display:flex;justify-content:space-between;align-items:baseline;gap:24px}\n.logo{font-weight:700;font-size:1.5em;line-height:1}\nnav{display:flex;gap:26px;flex-wrap:wrap;justify-content:flex-end}\nmain{flex:1;padding-bottom:72px}\n.hero h1{font-size:15px;font-weight:600;margin:64px 0 30px}\n.lede{display:none}\nfooter{border-top:1px dotted var(--line);padding:22px 0 40px;font-size:13px}\nfooter .wrap{display:block;text-align:center}\nfooter .gap{margin-left:18px}\nfooter .addr{margin-top:1.85em}\n\n.seg{display:flex;flex-wrap:wrap;gap:4px 22px}\n.seg .ind{display:none}\n.seg button{color:var(--dim);padding:2px 0;border-bottom:1px solid transparent}\n.seg button[aria-checked=true]{color:var(--fg);border-bottom-color:var(--fg)}\n.menu{margin-bottom:26px}\n\n.pad,.col{display:flex;flex-direction:column;gap:24px}\n.drop{width:100%;border:1px dotted var(--line);padding:56px 20px;display:flex;flex-direction:column;align-items:center;gap:4px}\n.drop:hover,.panel.over .drop{background:var(--hi);border-color:var(--fg)}\n.drop .dot svg{width:22px;height:22px;display:block;margin:0 auto 10px}\n.drop b{font-weight:600}\n.drop span{color:var(--dim)}\n.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin-top:14px;font:12.5px var(--mono)}\n.chips i{font-style:normal}\n\n.list{list-style:none;border-top:1px dotted var(--line)}\n.row{display:grid;grid-template-columns:22px 40px minmax(0,1fr) 32px;align-items:center;gap:12px;padding:10px 0;border-bottom:1px dotted var(--line)}\n.row.drag{background:var(--hi)}\n.grip{height:40px;color:var(--dim);cursor:grab;touch-action:none;display:grid;place-items:center}\n.grip svg{width:10px;height:16px}\n.thumb{width:40px;height:40px;overflow:hidden;display:grid;place-items:center;background:var(--hi);font:10px var(--mono)}\n.thumb img,.card .pic img{width:100%;height:100%;object-fit:cover;display:block}\n.meta{min-width:0}\n.meta .n,.meta .m{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.meta .m{font:12.5px var(--mono);color:var(--dim)}\n.meta .m.err{color:var(--danger)}\n.x{width:32px;height:40px;display:grid;place-items:center;color:var(--dim)}\n.x svg{width:12px;height:12px}\n.more{display:flex;align-items:center;gap:8px;padding:12px 0}\n.more svg{width:12px;height:12px}\n\n.lbl{font:12.5px var(--mono);color:var(--dim);margin-bottom:6px}\n.mergebox{margin-top:18px}\n.sum{margin-top:18px;color:var(--dim);min-height:26px}\ndetails{border-top:1px dotted var(--line);border-bottom:1px dotted var(--line)}\nsummary{list-style:none;cursor:pointer;padding:12px 0;display:flex;align-items:center;gap:8px}\nsummary::-webkit-details-marker{display:none}\nsummary svg{width:10px;height:10px}\ndetails[open] summary svg{transform:rotate(90deg)}\n.opt{display:flex;flex-direction:column;gap:20px;padding:4px 0 18px}\n.rng{display:flex;align-items:center;gap:14px}\n.rng input{flex:1;min-width:0;max-width:360px;accent-color:var(--fg);height:36px}\n.rng output{font:12.5px var(--mono)}\n.help{font-size:13px;color:var(--dim);margin-top:6px}\n\n.go,.ghost{align-self:flex-start;min-height:44px;padding:0 28px;border:1px solid var(--fg);display:inline-flex;align-items:center;justify-content:center}\n.go{background:var(--fg);color:var(--bg);font-weight:600}\na.go:hover{text-decoration:none}\n.go:disabled{background:transparent;color:var(--dim);border-color:var(--line);cursor:default}\n.ghost:hover{background:var(--hi)}\n.acts{display:flex;gap:10px;flex-wrap:wrap}\n.link{align-self:flex-start;font-size:13px;color:var(--dim);text-decoration:underline;text-underline-offset:3px}\n\n.prog{display:flex;flex-direction:column;align-items:flex-start;gap:14px}\n.prog p{color:var(--dim)}\nprogress{-webkit-appearance:none;appearance:none;width:100%;height:2px;border:0;background:var(--line)}\nprogress::-webkit-progress-bar{background:var(--line)}\nprogress::-webkit-progress-value{background:var(--fg)}\nprogress::-moz-progress-bar{background:var(--fg)}\n\n.ok{display:none}\n.done h2{font-size:15px;font-weight:600}\n.done .sub{color:var(--dim)}\n.res{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:22px 10px}\n.card{display:flex;flex-direction:column;gap:2px;min-width:0;font-size:12.5px}\n.card .pic{aspect-ratio:1;overflow:hidden;display:grid;place-items:center;background:var(--hi);margin-bottom:6px}\n.card .pic img{object-fit:contain}\n.card .nm{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.card .sz{color:var(--dim)}\n.card button{align-self:flex-start;border-bottom:1px dotted var(--fg);margin-top:2px}\n.note{color:var(--dim);font-size:13px}\n.note.bad{color:var(--danger);white-space:pre-line}\n\n.field{width:100%;height:44px;background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;font-size:16px}\n.field::placeholder{color:var(--dim)}\n.field:focus{outline:none;border-bottom-color:var(--fg)}\n.vid{display:grid;grid-template-columns:112px minmax(0,1fr);gap:14px;align-items:center}\n.vid img{width:112px;aspect-ratio:16/9;object-fit:cover;display:block}\n.vid b{display:block;font-weight:600}\n.vid span{font:12.5px var(--mono);color:var(--dim)}\n.rest{display:flex;flex-direction:column;align-items:flex-start;gap:8px}\n.rest p{color:var(--dim)}\n.foot{margin-top:40px;font-size:13px;color:var(--dim)}\n.foot svg,.foot span+span{display:none}\n@media (max-width:640px){\n  .wrap{padding:0 22px}\n  header .wrap{flex-direction:column;gap:14px}\n  nav{gap:16px;justify-content:flex-start}\n  .hero h1{margin:40px 0 24px}\n  .drop{padding:40px 16px}\n}\n</style>"+"<div class=\"sy\"><header><div class=\"wrap\"><a class=\"logo\" href=\"/\">사이시옷</a><nav><a href=\"/meet\">만나고</a><a href=\"/books\">읽고</a><a href=\"/text\">쓰고</a><a href=\"/lab\">만들고</a><a href=\"/walk\">걷고</a><a href=\"/tablegraphy\">일하고</a></nav></div></header><main><div class=\"wrap\">\n  <section class=\"hero\">\n    <div>\n      <h1><span class=\"mark\">문서가 사진으로,</span> 사진이 문서로.</h1>\n      <p class=\"lede\">PDF, JPG, PNG, WebP, HEIC를 서로 바꾸고, WEBM 영상은 MP4로 바꿔요.<br>파일은 이 기기 밖으로 전송되지 않아요.</p>\n    </div>\n    \n  </section>\n\n  <div class=\"menu\"><div class=\"seg\" id=\"menu\" role=\"radiogroup\" aria-label=\"메뉴\"></div></div>\n\n  <section class=\"panel\" id=\"win\" aria-label=\"변환\">\n    <div class=\"pad\">\n\n      <!-- 비어 있을 때 -->\n      <button class=\"drop\" id=\"drop\" type=\"button\">\n        <span class=\"dot\"><svg viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 5v13M8.500 13 14 18.500 19.500 13M5 23h18\"/></svg></span>\n        <b>파일을 여기에 놓으세요</b>\n        <span>또는 눌러서 고르기</span>\n        <span class=\"chips\" aria-hidden=\"true\"><i>PDF</i><i>JPG</i><i>PNG</i><i>WebP</i><i>HEIC</i><i>WEBM</i></span>\n      </button>\n      <input type=\"file\" id=\"pick\" multiple hidden accept=\".pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,.gif,.bmp,.avif,.webm,application/pdf,image/*,video/webm\">\n\n      <!-- 파일을 올린 뒤 -->\n      <div id=\"edit\" class=\"col\" hidden>\n        <div>\n          <ul class=\"list\" id=\"list\"></ul>\n          <button class=\"more\" id=\"more\" type=\"button\"><svg viewBox=\"0 0 14 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M7 1v12M1 7h12\"/></svg>파일 추가</button>\n        </div>\n        <div>\n          <p class=\"lbl\">변환할 형식</p>\n          <div class=\"seg\" id=\"target\" role=\"radiogroup\" aria-label=\"변환할 형식\"></div>\n          <div class=\"mergebox\" id=\"mergeBox\" hidden>\n            <p class=\"lbl\">PDF 만드는 방식</p>\n            <div class=\"seg s\" id=\"mergeSeg\" role=\"radiogroup\" aria-label=\"PDF 만드는 방식\"></div>\n          </div>\n          <p class=\"sum\" id=\"sum\" aria-live=\"polite\"></p>\n        </div>\n        <details id=\"opts\">\n          <summary>옵션<svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 1.500 8.500 6 4 10.500\"/></svg></summary>\n          <div class=\"opt\">\n            <div>\n              <p class=\"lbl\">해상도</p>\n              <div class=\"seg s\" id=\"dpiSeg\" role=\"radiogroup\" aria-label=\"해상도\"></div>\n              <p class=\"help\">PDF를 이미지로 만들 때 선명도예요. 이미지를 PDF로 만들 때는 쪽 크기에 쓰여요.</p>\n            </div>\n            <div>\n              <p class=\"lbl\">화질</p>\n              <div class=\"rng\"><input type=\"range\" id=\"q\" min=\"50\" max=\"100\" step=\"1\" aria-label=\"화질\"><output id=\"qv\"></output></div>\n              <p class=\"help\" id=\"qhelp\">JPG, WebP, PDF에 들어가는 사진에 적용돼요. PNG는 화질이 그대로예요.</p>\n            </div>\n            <div id=\"paperBox\">\n              <p class=\"lbl\">PDF 쪽 크기</p>\n              <div class=\"seg s\" id=\"paperSeg\" role=\"radiogroup\" aria-label=\"PDF 쪽 크기\"></div>\n            </div>\n          </div>\n        </details>\n        <button class=\"go\" id=\"go\" type=\"button\">변환하기</button>\n      </div>\n\n      <!-- 변환 중 -->\n      <div class=\"prog\" id=\"prog\" hidden>\n        <progress id=\"fill\" max=\"100\" value=\"0\" aria-label=\"변환 진행률\"></progress>\n        <p id=\"progTxt\">준비하는 중…</p>\n        <button class=\"ghost\" id=\"cancel\" type=\"button\">취소</button>\n      </div>\n\n      <!-- 변환 끝 -->\n      <div class=\"done col\" id=\"done\" hidden>\n        <div class=\"okrow\">\n          <div class=\"ok\" id=\"ok\"><svg viewBox=\"0 0 26 26\" fill=\"none\" stroke=\"#363636\" stroke-width=\"3.200\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5.500 13.500 10.500 18.500 20.500 8\"/></svg></div>\n          <div><h2 id=\"doneH\">변환했어요</h2><p class=\"sub\" id=\"doneS\"></p></div>\n        </div>\n        <div class=\"res\" id=\"res\"></div>\n        <p class=\"note\" id=\"hint\" hidden></p>\n        <p class=\"note bad\" id=\"errs\" hidden></p>\n        <div class=\"acts\">\n          <button class=\"go\" id=\"dlAll\" type=\"button\"></button>\n          <button class=\"ghost\" id=\"again\" type=\"button\">처음부터</button>\n        </div>\n      </div>\n\n      <p class=\"note\" id=\"msg\" hidden role=\"status\"></p>\n    </div>\n  </section>\n\n  <section class=\"panel\" id=\"yt\" aria-label=\"오디오 추출\" hidden>\n    <div class=\"pad\">\n\n      <div class=\"rest\" id=\"ytRest\" hidden>\n        <b id=\"ytRestH\">확인하는 중…</b>\n        <p id=\"ytRestP\"></p>\n        <button class=\"ghost\" id=\"ytRetry\" type=\"button\" hidden>다시 확인</button>\n      </div>\n\n      <form class=\"col\" id=\"ytForm\" hidden novalidate>\n        <div id=\"ytPwBox\">\n          <p class=\"lbl\">비밀번호</p>\n          <input class=\"field\" id=\"ytPw\" type=\"password\" autocomplete=\"current-password\" placeholder=\"받은 비밀번호\" aria-label=\"비밀번호\">\n        </div>\n        <div>\n          <p class=\"lbl\">유튜브 링크</p>\n          <input class=\"field\" id=\"ytUrl\" type=\"url\" inputmode=\"url\" autocomplete=\"off\" spellcheck=\"false\" placeholder=\"https://youtu.be/…\" aria-label=\"유튜브 링크\">\n        </div>\n        <div class=\"vid\" id=\"ytVid\" hidden><img id=\"ytThumb\" src=\"https://tablegraphy.github.io/imgconv/assets/favicon.png\" alt=\"\"><div><b id=\"ytTitle\"></b><span id=\"ytMeta\"></span></div></div>\n        <div>\n          <p class=\"lbl\">파일 형식</p>\n          <div class=\"seg\" id=\"ytFmt\" role=\"radiogroup\" aria-label=\"파일 형식\"></div>\n          <p class=\"help\">mp3는 가볍고, wav는 편집용이라 용량이 커요. 2시간까지의 영상을 받을 수 있어요.</p>\n        </div>\n        <p class=\"note bad\" id=\"ytErr\" role=\"alert\" hidden></p>\n        <button class=\"go\" id=\"ytGo\" type=\"submit\">소리 받기</button>\n        <p class=\"help\">내 영상이거나 사용 허락을 받은 영상만 받아 주세요.</p>\n        <button class=\"link\" id=\"ytForget\" type=\"button\" hidden>비밀번호 다시 넣기</button>\n      </form>\n\n      <div class=\"prog\" id=\"ytProg\" hidden>\n        <progress id=\"ytBar\" max=\"100\" value=\"0\" aria-label=\"받기 진행률\"></progress>\n        <p id=\"ytProgTxt\" aria-live=\"polite\">준비하는 중…</p>\n      </div>\n\n      <div class=\"done col\" id=\"ytDone\" hidden>\n        <div class=\"okrow\">\n          <div class=\"ok\"><svg viewBox=\"0 0 26 26\" fill=\"none\" stroke=\"#363636\" stroke-width=\"3.200\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5.500 13.500 10.500 18.500 20.500 8\"/></svg></div>\n          <div><h2>다 됐어요</h2><p class=\"sub\" id=\"ytDoneS\"></p></div>\n        </div>\n        <p class=\"note\">5분 안에 받아 주세요. 카카오톡 안에서 열었다면 Safari나 Chrome에서 열어야 저장돼요.</p>\n        <div class=\"acts\">\n          <a class=\"go\" id=\"ytSave\" href=\"#\">파일 받기</a>\n          <button class=\"ghost\" id=\"ytAgain\" type=\"button\">처음부터</button>\n        </div>\n      </div>\n\n    </div>\n  </section>\n\n  <p class=\"foot\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.300\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2.500\" y=\"5.500\" width=\"7\" height=\"5\" rx=\"1.200\"/><path d=\"M4 5.500V4a2 2 0 0 1 4 0v1.500\"/></svg><span id=\"footTxt\">파일은 이 기기 안에서만 처리하고 어디로도 보내지 않아요</span><span><a href=\"https://www.saysiot.com/\" target=\"_blank\" rel=\"noopener\">사이시옷</a>이 만들었어요</span></p>\n</div></main><footer><div class=\"wrap\">\n<div><a href=\"https://www.instagram.com/saysiot/\" target=\"_blank\" rel=\"noopener\">@saysiot ↗</a><a class=\"gap\" href=\"https://www.instagram.com/tablegraphy/\" target=\"_blank\" rel=\"noopener\">@tablegraphy ↗</a></div>\n<div>사이시옷은 테이블그라피가 만들어가는 브랜드입니다.</div>\n<div class=\"addr\">서울 마포구 양화로7길 14, 5층</div>\n</div></footer></div>";
document.title="변한 사이 · 사이시옷";
(function(){
'use strict';
var $=function(s){return R.querySelector(s)};
var CDN='https://cdnjs.cloudflare.com/ajax/libs/';
var LIBS={
  pdfjs:[CDN+'pdf.js/3.11.174/pdf.min.js'],
  pdflib:[CDN+'pdf-lib/1.17.1/pdf-lib.min.js'],
  jszip:[CDN+'jszip/3.10.1/jszip.min.js'],
  heic:['https://cdn.jsdelivr.net/npm/heic-to@1.6.7/dist/iife/heic-to.js'] /* 최신 아이폰 HEIC(톤 매핑 tmap 포함)까지 여는 libheif 기반. 예전 heic2any 0.0.4 는 ERR_LIBHEIF 로 실패했다 */
};
var WORKER=CDN+'pdf.js/3.11.174/pdf.worker.min.js';
var loaded={};
function loadLib(name){
  if(loaded[name])return loaded[name];
  loaded[name]=LIBS[name].reduce(function(p,url){return p.then(function(){return new Promise(function(res,rej){
    var s=document.createElement('script');s.src=url;s.onload=res;s.onerror=function(){rej(new Error('라이브러리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.'))};document.head.appendChild(s)})})},Promise.resolve())
    .then(function(){if(name==='pdfjs'){window.pdfjsLib.GlobalWorkerOptions.workerSrc=WORKER}})
    .catch(function(e){delete loaded[name];throw e});
  return loaded[name];
}

var MIME={jpg:'image/jpeg',png:'image/png',webp:'image/webp'};
var LABEL={pdf:'PDF',jpg:'JPG',png:'PNG',webp:'WebP',mp4:'MP4'};
var AAC_URL='https://cdn.jsdelivr.net/npm/@mediabunny/aac-encoder@1.66.3/+esm';
var MB_URL='https://cdn.jsdelivr.net/npm/mediabunny@1.66.2/+esm'; /* aac-encoder 가 부르는 판과 같아야 한다 */ /* 브라우저에 AAC 인코더가 없을 때만 */
var IMGEXT={jpg:'jpg',jpeg:'jpg',png:'png',webp:'webp',heic:'heic',heif:'heic',gif:'gif',bmp:'bmp',avif:'avif'};
var MAXPX=16000000; /* 아이폰 캔버스 한도(약 1677만 화소) 안쪽 */
var state={files:[],target:'pdf',picked:false,merge:true,dpi:150,q:90,paper:'orig',view:'edit',results:[],cancel:false,noSave:false};
var uid=0;

try{var sv=JSON.parse(localStorage.getItem('imgconv.opts')||'{}');
  if([72,150,300].indexOf(sv.dpi)>=0)state.dpi=sv.dpi;
  if(sv.q>=50&&sv.q<=100)state.q=sv.q;
  if(sv.paper==='a4'||sv.paper==='orig')state.paper=sv.paper;}catch(e){}
function saveOpts(){try{localStorage.setItem('imgconv.opts',JSON.stringify({dpi:state.dpi,q:state.q,paper:state.paper}))}catch(e){}}

/* ---------- 작은 도구들 ---------- */
function h(tag,attrs){
  var e=document.createElement(tag);attrs=attrs||{};
  Object.keys(attrs).forEach(function(k){var v=attrs[k];
    if(k==='class')e.className=v;else if(k.indexOf('on')===0)e.addEventListener(k.slice(2),v);
    else if(v===true)e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)});
  for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;
    (Array.isArray(c)?c:[c]).forEach(function(n){if(n==null||n===false)return;e.append(n.nodeType?n:document.createTextNode(n))})}
  return e;
}
function fmtSize(b){return b<1048576?Math.max(1,Math.round(b/1024))+' KB':(b/1048576).toFixed(1)+' MB'}
function baseOf(name){name=name.replace(/[\\/]/g,'_');var i=name.lastIndexOf('.');return i>0?name.slice(0,i):name}
function kindOf(f){
  var ext=(f.name.split('.').pop()||'').toLowerCase();
  if(f.type==='application/pdf'||ext==='pdf')return 'pdf';
  if(f.type==='video/webm'||ext==='webm')return 'webm';
  if(IMGEXT[ext])return IMGEXT[ext];
  if(/^image\/(jpeg|png|webp|heic|heif|gif|bmp|avif)$/.test(f.type))return IMGEXT[f.type.slice(6)];
  return null;
}
function uniq(name,used){
  if(!used[name]){used[name]=1;return name}
  var i=name.lastIndexOf('.'),b=name.slice(0,i),e=name.slice(i),n=2;
  while(used[b+'_'+n+e])n++;used[b+'_'+n+e]=1;return b+'_'+n+e;
}
function tick(){return new Promise(function(r){setTimeout(r,0)})}
function toBlob(c,mime,q){return new Promise(function(res,rej){c.toBlob(function(b){
  if(!b)return rej(new Error('이미지를 만들지 못했어요.'));
  if(mime&&b.type!==mime)return rej(new Error('이 브라우저는 '+(LABEL[Object.keys(MIME).filter(function(k){return MIME[k]===mime})[0]]||mime)+' 저장을 지원하지 않아요.'));
  res(b)},mime,q)})}
var msgT;
function note(text,bad){var m=$('#msg');m.textContent=text;m.className='note'+(bad?' bad':'');m.hidden=false;clearTimeout(msgT);msgT=setTimeout(function(){m.hidden=true},6000)}

/* ---------- 파일 올리기 ---------- */
function addFiles(list){
  if(state.view!=='edit')return;
  var bad=[],mixed=false;
  Array.prototype.forEach.call(list,function(f){
    var k=kindOf(f);
    if(!k){bad.push(f.name);return}
    if(state.files.length&&(k==='webm')!==(state.files[0].kind==='webm')){mixed=true;return}
    var it={id:++uid,file:f,kind:k,name:f.name,base:baseOf(f.name),size:f.size,thumb:null,pages:null,err:null,doc:null};
    if(k!=='pdf'&&k!=='heic'&&k!=='webm'){it.thumb=URL.createObjectURL(f)}
    state.files.push(it);
    if(k==='pdf')probePdf(it);
    if(k==='webm')probeVideo(it);
  });
  if(bad.length)note('지원하지 않는 파일이에요: '+bad.slice(0,3).join(', ')+(bad.length>3?' 외 '+(bad.length-3)+'개':''),true);
  if(mixed&&!bad.length)note('영상은 영상끼리, 문서와 사진은 따로 넣어 주세요.',true);
  syncTarget();render();
}
function probeVideo(it){
  /* 첫 장면으로 작은 미리보기. 브라우저가 못 열면 글자(WEBM)로 둔다 */
  var v=document.createElement('video'),u=URL.createObjectURL(it.file),over=false;
  function end(){if(over)return;over=true;URL.revokeObjectURL(u);v.removeAttribute('src');v.load();if(state.view==='edit'&&state.files.indexOf(it)>=0)render()}
  v.muted=true;v.preload='auto';v.playsInline=true;
  v.onloadeddata=function(){try{var c=document.createElement('canvas'),k=Math.min(1,240/Math.max(v.videoWidth,v.videoHeight));
    c.width=Math.max(1,Math.round(v.videoWidth*k));c.height=Math.max(1,Math.round(v.videoHeight*k));c.getContext('2d').drawImage(v,0,0,c.width,c.height);it.thumb=c.toDataURL('image/jpeg',.7)}catch(e){}end()};
  v.onerror=end;setTimeout(end,8000);v.src=u;
}
async function openPdf(it){
  if(it.doc)return it.doc;
  await loadLib('pdfjs');
  var data=new Uint8Array(await it.file.arrayBuffer());
  it.doc=await window.pdfjsLib.getDocument({data:data}).promise;
  return it.doc;
}
async function probePdf(it){
  try{
    var doc=await openPdf(it);it.pages=doc.numPages;
    var pg=await doc.getPage(1),vp=pg.getViewport({scale:1}),s=96/vp.width;
    var v=pg.getViewport({scale:s}),c=document.createElement('canvas');c.width=Math.ceil(v.width);c.height=Math.ceil(v.height);
    await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;
    it.thumb=c.toDataURL('image/jpeg',.7);
  }catch(e){
    if(!it.pages)it.err=(e&&e.name==='PasswordException')?'암호가 걸린 PDF예요':'열 수 없는 PDF예요';
  }
  if(state.files.indexOf(it)>=0){syncTarget();render()}
}
function removeItem(id){
  var i=state.files.findIndex(function(f){return f.id===id});if(i<0)return;
  var it=state.files[i];
  if(it.thumb&&it.thumb.indexOf('blob:')===0)URL.revokeObjectURL(it.thumb);
  if(it.doc){try{it.doc.destroy()}catch(e){}}
  state.files.splice(i,1);syncTarget();render();
}
function reset(){
  state.files.slice().forEach(function(f){if(f.thumb&&f.thumb.indexOf('blob:')===0)URL.revokeObjectURL(f.thumb);if(f.doc){try{f.doc.destroy()}catch(e){}}});
  state.files=[];state.results=[];state.view='edit';state.picked=false;state.merge=true;state.noSave=false;render();
}

/* ---------- 형식 선택 ---------- */
function valid(){return state.files.filter(function(f){return !f.err})}
function isVideo(){var v=valid();return v.length>0&&v[0].kind==='webm'}
function allowed(){
  if(isVideo())return ['mp4'];
  var v=valid();var onlyPdf=v.length>0&&v.every(function(f){return f.kind==='pdf'});
  return onlyPdf?['jpg','png','webp']:['pdf','jpg','png','webp'];
}
function suggest(){if(isVideo())return 'mp4';var v=valid();return v.length&&v.every(function(f){return f.kind==='pdf'})?'jpg':'pdf'}
function syncTarget(){
  var a=allowed();
  if(!state.picked||a.indexOf(state.target)<0)state.target=suggest();
}
function counts(){
  var v=valid(),n=0,unknown=false;
  v.forEach(function(f){if(f.kind==='pdf'){if(f.pages==null)unknown=true;else n+=f.pages}else n++});
  return {n:n,unknown:unknown,files:v.length};
}

/* ---------- 화면 ---------- */
function seg(box,items,cur,onPick){
  var ind=box.querySelector('.ind');
  if(!ind){ind=h('span',{class:'ind','aria-hidden':'true'});box.prepend(ind)}
  Array.prototype.slice.call(box.querySelectorAll('button')).forEach(function(b){b.remove()});
  items.forEach(function(o){
    box.append(h('button',{type:'button',role:'radio','aria-checked':String(o.v===cur),onclick:function(){onPick(o.v)}},o.t));
  });
  placeInd(box);
}
function placeInd(box){
  var ind=box.querySelector('.ind'),on=box.querySelector('[aria-checked="true"]');
  if(!ind||!on||!box.offsetWidth)return;
  var first=!ind.dataset.ready;if(first)ind.classList.add('noanim');
  ind.style.width=on.offsetWidth+'px';ind.style.transform='translateX('+on.offsetLeft+'px)';
  if(first){ind.dataset.ready='1';requestAnimationFrame(function(){requestAnimationFrame(function(){ind.classList.remove('noanim')})})}
}
function placeAll(){['#target','#mergeSeg','#dpiSeg','#paperSeg'].forEach(function(s){placeInd($(s))})}
function render(){
  var v=state.view,has=state.files.length>0;
  $('#drop').hidden=!(v==='edit'&&!has);
  $('#edit').hidden=!(v==='edit'&&has);
  $('#prog').hidden=v!=='busy';
  $('#done').hidden=v!=='done';
  if(v==='edit'&&has){
    var list=$('#list');
    list.replaceChildren.apply(list,state.files.map(rowFor));
    seg($('#target'),allowed().map(function(k){return{v:k,t:LABEL[k]}}),state.target,function(k){state.target=k;state.picked=true;render()});
    seg($('#dpiSeg'),[{v:72,t:'72 · 화면'},{v:150,t:'150 · 기본'},{v:300,t:'300 · 인쇄'}],state.dpi,function(d){state.dpi=d;saveOpts();render()});
    seg($('#paperSeg'),[{v:'orig',t:'원본 크기'},{v:'a4',t:'A4에 맞춤'}],state.paper,function(p){state.paper=p;saveOpts();render()});
    $('#paperBox').hidden=state.target!=='pdf';
    $('#q').value=state.q;$('#qv').textContent=state.q;$('#q').disabled=state.target==='png';
    var c=counts(),T=LABEL[state.target];
    var showMerge=state.target==='pdf'&&c.files>1;
    $('#mergeBox').hidden=!showMerge;
    if(showMerge)seg($('#mergeSeg'),[{v:true,t:'하나로 만들기'},{v:false,t:'따로 만들기'}],state.merge,function(m){state.merge=m;render()});
    $('#opts').hidden=state.target==='mp4';
    $('#sum').textContent=!c.files?'변환할 수 있는 파일이 없어요.':
      state.target==='mp4'?'영상 '+c.files+'개 → MP4 '+c.files+'개 · 길면 몇 분 걸려요':
      state.target==='pdf'?(showMerge&&!state.merge?c.files+'개 파일 → PDF '+c.files+'개':c.files+'개 파일 → PDF 1개'+(c.unknown?'':' ('+c.n+'쪽)')):
      ((c.unknown?'…':c.n)+'장 → '+T+' '+(c.unknown?'…':c.n)+'개');
    $('#go').disabled=!c.files;
  }
}
function rowFor(it){
  var ext=it.kind==='pdf'?'PDF':it.kind==='heic'?'HEIC':it.kind.toUpperCase();
  var meta=ext+(it.kind==='pdf'&&it.pages?' · '+it.pages+'쪽':'')+' · '+fmtSize(it.size);
  var th=it.thumb?h('img',{src:it.thumb,alt:'',onerror:function(e){e.target.replaceWith(document.createTextNode(ext))}}):ext;
  var row=h('li',{class:'row','data-id':it.id},
    h('button',{class:'grip',type:'button','aria-label':'끌어서 순서 바꾸기'},gripSvg()),
    h('div',{class:'thumb'},th),
    h('div',{class:'meta'},h('div',{class:'n',title:it.name},it.name),h('div',{class:'m'+(it.err?' err':'')},it.err||meta)),
    h('button',{class:'x',type:'button','aria-label':it.name+' 빼기',onclick:function(){removeItem(it.id)}},xSvg()));
  attachDrag(row.querySelector('.grip'),row);
  return row;
}
function gripSvg(){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 12 18');s.innerHTML='<g fill="currentColor"><circle cx="3.500" cy="3" r="1.500"/><circle cx="8.500" cy="3" r="1.500"/><circle cx="3.500" cy="9" r="1.500"/><circle cx="8.500" cy="9" r="1.500"/><circle cx="3.500" cy="15" r="1.500"/><circle cx="8.500" cy="15" r="1.500"/></g>';return s}
function xSvg(){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 14 14');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','2');s.setAttribute('stroke-linecap','round');s.innerHTML='<path d="M2 2l10 10M12 2 2 12"/>';return s}

/* 끌어서 순서 바꾸기 */
function attachDrag(handle,row){
  handle.addEventListener('pointerdown',function(e){
    e.preventDefault();handle.setPointerCapture(e.pointerId);row.classList.add('drag');
    var list=$('#list');
    function move(ev){
      var el=R.elementFromPoint(ev.clientX,ev.clientY);var over=el&&el.closest&&el.closest('.row');
      if(!over||over===row||over.parentNode!==list)return;
      var r=over.getBoundingClientRect(),after=ev.clientY>r.top+r.height/2;
      if(after)over.after(row);else over.before(row);
    }
    function up(){
      handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',up);handle.removeEventListener('pointercancel',up);
      row.classList.remove('drag');
      var order=Array.prototype.map.call(list.children,function(li){return +li.getAttribute('data-id')});
      state.files.sort(function(a,b){return order.indexOf(a.id)-order.indexOf(b.id)});render();
    }
    handle.addEventListener('pointermove',move);handle.addEventListener('pointerup',up);handle.addEventListener('pointercancel',up);
  });
}

/* ---------- 변환 ---------- */
function bmpCanvas(bmp,white){
  var w=bmp.width,h2=bmp.height,s=Math.min(1,Math.sqrt(MAXPX/(w*h2)));
  var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h2*s));
  var x=c.getContext('2d');if(white){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}
  x.drawImage(bmp,0,0,c.width,c.height);return c;
}
async function loadBitmap(it){
  async function mk(b){try{return await createImageBitmap(b,{imageOrientation:'from-image'})}catch(e){return await createImageBitmap(b)}}
  try{return await mk(it.file)}catch(e){
    if(it.kind!=='heic')throw new Error('이미지를 열 수 없어요: '+it.name);
    await loadLib('heic');
    try{return await window.HeicTo({blob:it.file,type:'bitmap'})}
    catch(e2){throw new Error('이 HEIC 사진은 열 수 없어요: '+it.name)}
  }
}
function smallThumb(c){
  var s=Math.min(1,240/Math.max(c.width,c.height)),t=document.createElement('canvas');
  t.width=Math.max(1,Math.round(c.width*s));t.height=Math.max(1,Math.round(c.height*s));
  t.getContext('2d').drawImage(c,0,0,t.width,t.height);return t.toDataURL("image/jpeg",.72);
}
function prog(done,total,label){
  $('#fill').value=total?Math.round(done/total*100):0;
  $('#progTxt').textContent=label+' · '+done+' / '+total;
}
function chk(){if(state.cancel)throw new Error('cancel')}

async function convert(){
  var items=valid(),target=state.target,errors=[],results=[];
  state.view='busy';state.cancel=false;render();$('#progTxt').textContent='준비하는 중…';$('#fill').value=0;
  try{
    if(target==='mp4')results=await toMp4(items,errors);else if(target==='pdf')results=await toPdf(items,errors);else results=await toImages(items,target,errors);
  }catch(e){
    if(e.message==='cancel'){state.view='edit';render();return}
    errors.push(e.message||String(e));
  }
  state.results=results;state.errors=errors;state.view='done';state.noSave=false;renderDone();render();
}
async function toMp4(items,errors){
  if(typeof VideoEncoder==='undefined'||typeof VideoDecoder==='undefined')throw new Error('이 브라우저에서는 영상 변환이 안 돼요. 최신 Chrome이나 Safari에서 열어 주세요.');
  var M;
  try{M=await import(MB_URL);
    if(!(await M.canEncodeAudio('aac'))){var A=await import(AAC_URL);A.registerAacEncoder()}
  }catch(e){throw new Error('라이브러리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.')}
  var out=[],used={},n=items.length;
  for(var i=0;i<n;i++){var it=items[i];chk();
    var label=n>1?' · '+(i+1)+' / '+n:'';
    $('#fill').value=0;$('#progTxt').textContent='영상을 여는 중'+label;
    try{
      var input=new M.Input({source:new M.BlobSource(it.file),formats:M.ALL_FORMATS});
      var vt=await input.getPrimaryVideoTrack();
      if(!vt)throw new Error('영상이 없는 파일이에요');
      var w=vt.getDisplayWidth?await vt.getDisplayWidth():vt.displayWidth,hh=vt.getDisplayHeight?await vt.getDisplayHeight():vt.displayHeight;
      /* 용량: 원본의 1.5배를 기준으로(H.264 는 WEBM 보다 비트가 더 든다), 해상도에 비해 지나치게 크거나 작지 않게 */
      var dur=await input.computeDuration(),src=dur>0?it.size*8/dur:0;
      var video={codec:'avc',bitrate:Math.round(Math.max(1000000,Math.min(src*1.5||Infinity,w*hh*4.5)))};
      if(w%2||hh%2){video.width=w-w%2;video.height=hh-hh%2;video.fit='fill'} /* H.264 는 가로·세로가 짝수여야 한다 */
      var output=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()});
      var job=await M.Conversion.init({input:input,output:output,video:video,audio:{codec:'aac'}});
      var lost=(job.discardedTracks||[]).filter(function(d){return d.reason!=='discarded_by_user'});
      if(!job.isValid||lost.length){
        var snd=lost.some(function(d){return d.track&&d.track.type==='audio'});
        throw new Error(snd?'소리를 옮길 수 없는 파일이에요':'이 브라우저에서 바꿀 수 없는 영상이에요');
      }
      job.onProgress=function(p){var pc=Math.min(100,Math.round(p*100));$('#fill').value=pc;$('#progTxt').textContent='MP4로 바꾸는 중 '+pc+'%'+label};
      state.job=job;
      try{chk();await job.execute()}finally{state.job=null}
      chk();
      var blob=new Blob([output.target.buffer],{type:'video/mp4'});
      out.push({name:uniq(it.base+'.mp4',used),blob:blob,size:blob.size,thumb:it.thumb});
    }catch(e){
      if(state.cancel)throw new Error('cancel');
      console.warn(e);
      errors.push(it.name+': '+(/[가-힣]/.test(e.message||'')?e.message:'바꾸지 못했어요. 파일이 크면 컴퓨터에서 해 주세요'));
    }
    await tick();
  }
  return out;
}
async function toImages(items,target,errors){
  var total=0,used={},out=[],done=0;
  for(var i=0;i<items.length;i++){var it=items[i];
    if(it.kind==='pdf'){try{var d=await openPdf(it);it.pages=d.numPages}catch(e){it.err='열 수 없는 PDF예요'}}
    total+=it.kind==='pdf'?(it.pages||0):1;
  }
  var mime=MIME[target],q=state.q/100;
  for(var a=0;a<items.length;a++){var it2=items[a];if(it2.err){errors.push(it2.name+': '+it2.err);continue}
    try{
      if(it2.kind==='pdf'){
        var doc=await openPdf(it2),np=doc.numPages,pad=np>=10?String(np).length:1;
        for(var p=1;p<=np;p++){chk();
          var page=await doc.getPage(p),vp1=page.getViewport({scale:1}),sc=state.dpi/72;
          sc=Math.min(sc,Math.sqrt(MAXPX/(vp1.width*vp1.height)));
          var vp=page.getViewport({scale:sc}),c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);
          var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
          await page.render({canvasContext:x,viewport:vp}).promise;
          var blob=await toBlob(c,mime,q),nm=uniq(it2.base+'_'+String(p).padStart(pad,'0')+'.'+target,used);
          out.push({name:nm,blob:blob,size:blob.size,thumb:smallThumb(c)});c.width=c.height=0;
          prog(++done,total,'PDF를 '+LABEL[target]+'로 만드는 중');await tick();
        }
      }else{
        chk();var bmp=await loadBitmap(it2),c2=bmpCanvas(bmp,target==='jpg');
        var b2=await toBlob(c2,mime,q);
        out.push({name:uniq(it2.base+'.'+target,used),blob:b2,size:b2.size,thumb:smallThumb(c2)});
        c2.width=c2.height=0;if(bmp.close)bmp.close();
        prog(++done,total,'이미지를 '+LABEL[target]+'로 바꾸는 중');await tick();
      }
    }catch(e){if(e.message==='cancel')throw e;errors.push(it2.name+': '+(e.message||'변환하지 못했어요'))}
  }
  return out;
}
async function addItem(out,it,opt,onPage){
  /* 이미지나 PDF 한 개를 문서(out)에 쪽으로 붙인다. 붙인 쪽 수와 작은 미리보기를 돌려준다 */
  if(it.kind==='pdf'){
    var src=await window.PDFLib.PDFDocument.load(await it.file.arrayBuffer(),{ignoreEncryption:true});
    var pgs=await out.copyPages(src,src.getPageIndices());
    for(var k=0;k<pgs.length;k++){out.addPage(pgs[k]);onPage()}
    return {pages:pgs.length,thumb:it.thumb&&it.thumb.indexOf('data:')===0?it.thumb:null};
  }
  var bmp=await loadBitmap(it),png=it.kind==='png',c=bmpCanvas(bmp,!png);
  var blob=await toBlob(c,png?'image/png':'image/jpeg',opt.q),bytes=new Uint8Array(await blob.arrayBuffer());
  var img=png?await out.embedPng(bytes):await out.embedJpg(bytes),bw=c.width,bh=c.height,pg;
  if(opt.a4){
    var land=bw>bh,W=land?841.89:595.28,H=land?595.28:841.89,m=24,s=Math.min((W-2*m)/bw,(H-2*m)/bh),w=bw*s,hh=bh*s;
    pg=out.addPage([W,H]);pg.drawImage(img,{x:(W-w)/2,y:(H-hh)/2,width:w,height:hh});
  }else{
    var pw=Math.min(14400,bw*72/opt.dpi),ph=Math.min(14400,bh*72/opt.dpi);
    pg=out.addPage([pw,ph]);pg.drawImage(img,{x:0,y:0,width:pw,height:ph});
  }
  var th=smallThumb(c);c.width=c.height=0;if(bmp.close)bmp.close();onPage();
  return {pages:1,thumb:th};
}
async function toPdf(items,errors){
  await loadLib('pdflib');var PDFDocument=window.PDFLib.PDFDocument;
  var opt={q:state.q/100,dpi:state.dpi,a4:state.paper==='a4'};
  var separate=items.length>1&&state.merge===false,done=0,total=0,out=[],used={};
  if(separate){
    /* 따로 만들기: 파일마다 PDF 하나. 이름은 원본 그대로. PDF는 그대로 담는다 */
    total=items.length;
    for(var i=0;i<items.length;i++){var it=items[i];chk();
      try{
        if(it.kind==='pdf'){
          out.push({name:uniq(it.base+'.pdf',used),blob:it.file,size:it.size,thumb:it.thumb&&it.thumb.indexOf('data:')===0?it.thumb:null,pages:it.pages||0});
          prog(++done,total,'PDF를 만드는 중');
        }else{
          var doc=await PDFDocument.create(),r=await addItem(doc,it,opt,function(){});
          var bytes=await doc.save(),blob=new Blob([bytes],{type:'application/pdf'});
          out.push({name:uniq(it.base+'.pdf',used),blob:blob,size:blob.size,thumb:r.thumb,pages:1});
          prog(++done,total,'PDF를 만드는 중');
        }
      }catch(e){if(e.message==='cancel')throw e;errors.push(it.name+': '+(e.message||'만들지 못했어요'))}
      await tick();
    }
    if(!out.length)throw new Error('PDF로 만들 수 있는 파일이 없어요.');
    return out;
  }
  /* 하나로 만들기: 모든 파일을 한 문서의 여러 쪽으로. 이름은 첫파일_하나로.pdf */
  var merged=await PDFDocument.create(),pageCount=0;
  items.forEach(function(x){total+=x.kind==='pdf'?(x.pages||1):1});
  for(var j=0;j<items.length;j++){var it2=items[j];chk();
    try{
      var res=await addItem(merged,it2,opt,function(){prog(++done,Math.max(total,done),'PDF로 합치는 중')});
      pageCount+=res.pages;
    }catch(e){if(e.message==='cancel')throw e;errors.push(it2.name+': '+(e.message||'합치지 못했어요'))}
    await tick();
  }
  if(!pageCount)throw new Error('PDF에 넣을 수 있는 쪽이 없어요.');
  var bytes2=await merged.save(),blob2=new Blob([bytes2],{type:'application/pdf'});
  var nm=items.length===1?items[0].base+'.pdf':items[0].base+'_하나로.pdf';
  return [{name:nm,blob:blob2,size:blob2.size,thumb:null,pages:pageCount}];
}

/* ---------- 결과와 저장 ---------- */
function renderDone(){
  var r=state.results,e=state.errors||[];
  $('#ok').hidden=!r.length;
  $('#doneH').textContent=r.length?(r.length===1?'변환했어요':r.length+'개를 변환했어요'):'변환하지 못했어요';
  var tot=r.reduce(function(s,x){return s+x.size},0);
  $('#doneS').textContent=r.length?(r.length===1&&r[0].pages?r[0].pages+'쪽 · ':'')+fmtSize(tot):'아래 이유를 확인해 주세요.';
  var res=$('#res');
  res.replaceChildren.apply(res,r.map(function(x){
    return h('div',{class:'card'},
      h('div',{class:'pic'},x.thumb?h('img',{src:x.thumb,alt:x.name}):x.name.split('.').pop().toUpperCase()),
      h('div',{class:'nm',title:x.name},x.name),h('div',{class:'sz'},fmtSize(x.size)),
      h('button',{type:'button',onclick:function(){saveFile(x.name,x.blob)}},'받기'));
  }));
  var er=$('#errs');er.hidden=!e.length;er.textContent=e.join('\n');
  var all=$('#dlAll');all.hidden=!r.length;
  all.textContent=r.length>1?'모두 받기 (zip)':'받기';
  $('#hint').hidden=true;
}
async function getDownloads(){
  if(!window.claude||!window.claude.use)return 'plain';
  try{return await window.claude.use('downloads')}catch(e){return null}
}
async function saveFile(name,blob){
  var dl=await getDownloads();
  if(dl==='plain'){var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);return}
  if(!dl){
    var hint=$('#hint');hint.hidden=false;
    hint.textContent='이 화면에서는 저장 기능이 막혀 있어요. 이미지는 위 미리보기를 길게 눌러 저장하거나, 앱 주소를 브라우저에서 직접 열어 주세요.';
    return;
  }
  try{await dl.save({filename:name,data:blob});note('저장했어요: '+name)}
  catch(e){if(e&&e.code==='declined')return;note('저장하지 못했어요'+(e&&e.code?' ('+e.code+')':''),true)}
}
async function saveAll(){
  var r=state.results;if(!r.length)return;
  if(r.length===1)return saveFile(r[0].name,r[0].blob);
  try{
    await loadLib('jszip');var z=new window.JSZip();
    r.forEach(function(x){z.file(x.name,x.blob)});
    var zb=await z.generateAsync({type:'blob',compression:'STORE'});
    var nm=state.files.length===1?state.files[0].base+'.zip':'변환결과.zip';
    await saveFile(nm,zb);
  }catch(e){note('zip을 만들지 못했어요: '+(e.message||''),true)}
}

/* ---------- 이벤트 ---------- */
var pick=$('#pick');
$('#drop').addEventListener('click',function(){pick.click()});
$('#more').addEventListener('click',function(){pick.click()});
pick.addEventListener('change',function(){addFiles(pick.files);pick.value=''});
$('#go').addEventListener('click',convert);
$('#cancel').addEventListener('click',function(){state.cancel=true;if(state.job)state.job.cancel()});
$('#again').addEventListener('click',reset);
$('#dlAll').addEventListener('click',saveAll);
$('#q').addEventListener('input',function(e){state.q=+e.target.value;$('#qv').textContent=state.q;saveOpts()});
var win=$('#win'),dc=0;
document.addEventListener('dragenter',function(e){if(e.dataTransfer&&Array.prototype.indexOf.call(e.dataTransfer.types,'Files')>=0){dc++;win.classList.add('over')}});
document.addEventListener('dragleave',function(){dc=Math.max(0,dc-1);if(!dc)win.classList.remove('over')});
document.addEventListener('dragover',function(e){e.preventDefault()});
document.addEventListener('drop',function(e){e.preventDefault();dc=0;win.classList.remove('over');if(e.dataTransfer&&e.dataTransfer.files.length)addFiles(e.dataTransfer.files)});
window.addEventListener('beforeunload',function(){state.files.forEach(function(f){if(f.thumb&&f.thumb.indexOf('blob:')===0)URL.revokeObjectURL(f.thumb)})});
$('#opts').addEventListener('toggle',placeAll);
window.addEventListener('resize',placeAll);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(placeAll);
render();
/* ---------- 오디오 추출 ---------- */
// 받기 서버 주소(집 아이맥의 Tailscale Funnel). 비어 있으면 '쉬는 중'으로 보인다. 비밀번호는 서버에만 있다.
var YT_API='https://home-imac.taildf938a.ts.net';
if(/^(127\.0\.0\.1|localhost)$/.test(location.hostname))YT_API=new URLSearchParams(location.search).get('ytapi')||YT_API;
var PWKEY='imgconv-yt-pw',yt={fmt:'mp3',busy:false,seq:0,tab:'file'};
function store(v){try{if(v===null)localStorage.removeItem(PWKEY);else if(v!==undefined)localStorage.setItem(PWKEY,v);return localStorage.getItem(PWKEY)||''}catch(e){return ''}}
function ytShow(id){['#ytRest','#ytForm','#ytProg','#ytDone'].forEach(function(s){$(s).hidden=s!==id});if(id==='#ytForm'){var has=!!store();$('#ytPwBox').hidden=has;$('#ytForget').hidden=!has;placeInd($('#ytFmt'))}}
function ytErr(t){$('#ytErr').textContent=t||'';$('#ytErr').hidden=!t}
function ytRestMsg(head,body,retry){$('#ytRestH').textContent=head;$('#ytRestP').textContent=body;$('#ytRetry').hidden=!retry;ytShow('#ytRest')}
async function ytCall(path,body){
  var o={signal:AbortSignal.timeout(60000)},r,j;
  if(body){o.method='POST';o.headers={'Content-Type':'application/json','X-Password':encodeURIComponent(store()||$('#ytPw').value.trim())};o.body=JSON.stringify(body)}
  try{r=await fetch(YT_API+path,o);j=await r.json()}catch(e){throw new Error('서버 컴퓨터와 연결이 끊겼어요. 잠시 뒤에 다시 해 주세요')}
  if(!r.ok){if(r.status===401){store(null);ytShow('#ytForm')}throw new Error(j.error||'문제가 생겼어요')}
  return j;
}
async function ytWake(){
  if(yt.busy||!$('#ytDone').hidden)return;
  ytRestMsg('확인하는 중…','',false);
  try{
    if(!YT_API)throw 0;
    var r=await fetch(YT_API+'/ping',{signal:AbortSignal.timeout(6000)});if(!r.ok)throw 0;
    ytShow('#ytForm');
  }catch(e){ytRestMsg('지금은 쉬는 중이에요','서버 컴퓨터가 꺼져 있어요. 나중에 다시 들러 주세요.',true)}
}
function ytFmtSeg(){seg($('#ytFmt'),[{v:'mp3',t:'mp3'},{v:'wav',t:'wav'}],yt.fmt,function(v){yt.fmt=v;ytFmtSeg()})}
function ytLen(s){s=Math.round(s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')}
async function ytLook(){
  var url=$('#ytUrl').value.trim(),n=++yt.seq;
  $('#ytVid').hidden=true;ytErr('');
  if(!url||!(store()||$('#ytPw').value.trim()))return;
  try{
    var i=await ytCall('/info',{url:url});
    if(n!==yt.seq)return;
    store($('#ytPw').value.trim()||undefined);$('#ytPw').value='';ytShow('#ytForm');
    $('#ytThumb').src=i.thumbnail||'https://tablegraphy.github.io/imgconv/assets/favicon.png';$('#ytTitle').textContent=i.title;
    $('#ytMeta').textContent=[i.uploader,ytLen(i.duration)].filter(Boolean).join(' · ');$('#ytVid').hidden=false;
  }catch(e){if(n===yt.seq)ytErr(e.message)}
}
async function ytRun(ev){
  ev.preventDefault();
  var url=$('#ytUrl').value.trim(),pw=$('#ytPw').value.trim();
  if(!store()&&!pw)return ytErr('비밀번호를 넣어 주세요');
  if(!url)return ytErr('유튜브 링크를 넣어 주세요');
  if(yt.busy)return;
  yt.busy=true;yt.seq++;ytErr('');$('#ytGo').disabled=true;
  try{
    var id=(await ytCall('/jobs',{url:url,format:yt.fmt})).id;
    store(pw||undefined);$('#ytPw').value='';
    ytShow('#ytProg');$('#ytBar').value=0;$('#ytProgTxt').textContent='준비하는 중…';
    for(;;){
      await new Promise(function(r){setTimeout(r,900)});
      var j=await ytCall('/jobs/'+id);
      if(j.state==='error')throw new Error(j.error);
      if(j.state==='downloading'){$('#ytBar').value=j.percent;$('#ytProgTxt').textContent='가져오는 중 '+j.percent+'%'}
      if(j.state==='converting'){$('#ytBar').removeAttribute('value');$('#ytProgTxt').textContent=yt.fmt+'로 바꾸는 중…'}
      if(j.state==='done'){
        $('#ytDoneS').textContent=j.filename+' · '+(j.size/1048576).toFixed(j.size<10485760?1:0)+'MB';
        $('#ytSave').href=YT_API+'/files/'+id;ytShow('#ytDone');break;
      }
    }
  }catch(e){ytShow('#ytForm');ytErr(e.message)}
  yt.busy=false;$('#ytGo').disabled=false;
}
var HEAD={file:$('.hero h1').innerHTML,lede:$('.lede').innerHTML,foot:$('#footTxt').textContent};
function setTab(t){
  yt.tab=t;var on=t==='yt';
  $('#win').hidden=on;$('#yt').hidden=!on;
  $('.hero h1').innerHTML=on?'<span class="mark">영상에서,</span> 소리만.':HEAD.file;
  $('.lede').innerHTML=on?'유튜브 링크를 넣으면 mp3나 wav로 받아요.<br>비밀번호를 받은 분만 쓸 수 있어요.':HEAD.lede;
  $('#footTxt').textContent=on?'링크는 사이시옷의 컴퓨터로 보내고, 만든 파일은 보낸 뒤 지워요':HEAD.foot;
  menuSeg();history.replaceState(null,'',location.pathname+location.search+(on?'#youtube':''));
  if(on)ytWake();else placeAll();
}
function menuSeg(){seg($('#menu'),[{v:'file',t:'파일 변환'},{v:'yt',t:'오디오 추출'}],yt.tab,setTab)}
$('#ytForm').addEventListener('submit',ytRun);
$('#ytRetry').addEventListener('click',ytWake);
$('#ytAgain').addEventListener('click',function(){$('#ytUrl').value='';$('#ytVid').hidden=true;ytErr('');ytShow('#ytForm')});
$('#ytForget').addEventListener('click',function(){store(null);ytShow('#ytForm')});
var ytT;$('#ytUrl').addEventListener('input',function(){clearTimeout(ytT);ytT=setTimeout(ytLook,500)});
$('#ytPw').addEventListener('change',function(){if($('#ytUrl').value.trim())ytLook()});
document.addEventListener('drop',function(e){if(yt.tab==='yt'&&e.dataTransfer&&e.dataTransfer.files.length)setTab('file')});
window.addEventListener('resize',function(){placeInd($('#menu'));placeInd($('#ytFmt'))});
ytFmtSeg();menuSeg();if(location.hash==='#youtube')setTab('yt');
if(document.fonts)document.fonts.ready.then(function(){placeInd($('#menu'));placeInd($('#ytFmt'))});

window.__imgconv={state:state,addFiles:addFiles,convert:convert};
})();
})();
