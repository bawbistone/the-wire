// 人物-剧集双向关联（原创中文，单数据源）
// 单一数据源 EPISODE_CHARS_IDX：每集的主要人物（按《火线》公开播出顺序的实际出场整理）。
// 1) 剧集卡：从本表生成「本集人物」芯片 → 点击进入人物详情
// 2) 人物卡：由同一表逆推生成「出现季集」芯片 → 点击进入剧集详情
// 两边一致，不会人物标了 A 集但 A 集没有该人物。
var EPISODE_CHARS_IDX = {
"1-1":[0,1,6,2,3,43,5,17,18,21,52],
"1-2":[0,1,2,6,3,5,17,18,15,16,22],
"1-3":[0,1,6,2,3,5,17,18,43,23,42],
"1-4":[0,1,2,3,18,17,15,16,22,20,21],
"1-5":[0,1,18,2,3,43,5,17,21,23,42],
"1-6":[0,1,18,2,6,43,5,23,17,15],
"1-7":[0,1,17,18,2,3,43,5,23,15,16],
"1-8":[0,1,18,2,3,43,5,21,23,20,17],
"1-9":[0,1,2,3,6,43,5,17,23,42,19],
"1-10":[0,1,17,18,2,6,3,43,5,23,19],
"1-11":[0,1,17,18,2,6,3,5,23,19,20],
"1-12":[0,1,17,18,2,3,43,5,23,19,21],
"1-13":[0,1,17,18,2,3,5,23,19,20,21],
"2-1":[11,12,46,45,0,1,18,2,13,23],
"2-2":[11,12,46,45,0,1,18,2,13,3],
"2-3":[11,12,46,0,1,18,45,2,13,14],
"2-4":[11,12,0,1,18,45,2,13,3,6],
"2-5":[11,12,46,0,1,18,2,6,3,13],
"2-6":[11,12,46,0,1,18,45,13,2,14],
"2-7":[11,12,0,1,18,45,37,38,13,2],
"2-8":[11,12,0,1,45,37,38,39,2,13],
"2-9":[11,12,0,1,18,45,37,38,2,19],
"2-10":[11,12,0,1,18,45,37,38,2,13],
"2-11":[11,12,0,1,45,37,39,2,3,13],
"2-12":[11,12,46,0,1,45,37,38,39,2],
"3-1":[36,21,0,18,17,2,13,3,8,9],
"3-2":[36,21,0,1,17,18,2,13,3,5],
"3-3":[36,0,1,17,18,2,13,3,5,8],
"3-4":[36,0,1,17,2,13,3,8,10,44],
"3-5":[36,0,1,18,17,2,13,3,5],
"3-6":[36,0,1,17,2,13,3,7,8,9],
"3-7":[36,7,0,1,17,2,13,8,5,14],
"3-8":[36,7,0,1,2,13,3,4,25,24],
"3-9":[36,7,0,1,17,2,3,4,25,24],
"3-10":[7,0,1,17,2,3,4,25,24,13],
"3-11":[7,0,1,17,4,25,24,2,3,5],
"3-12":[7,0,1,17,4,25,24,3,2,5],
"4-1":[26,27,29,28,44,7,17,0,1,4,25,24],
"4-2":[26,27,29,28,44,7,17,1,18,4,25,24],
"4-3":[26,27,29,28,44,7,17,0,1,4,24,23],
"4-4":[26,27,29,28,44,7,17,0,1,4,25,24],
"4-5":[26,27,29,28,44,7,17,1,18,4,25,24],
"4-6":[26,27,29,28,44,7,17,0,1,4,25,24],
"4-7":[26,27,29,28,44,7,17,1,18,4,24,23],
"4-8":[26,27,29,28,44,7,17,0,1,4,25,24],
"4-9":[26,27,29,28,44,7,17,1,18,4,25,23],
"4-10":[26,27,29,28,44,7,17,0,1,4,24,23],
"4-11":[26,27,29,28,44,7,17,1,18,4,25,24],
"4-12":[26,27,29,28,44,7,17,0,1,4,19,24],
"4-13":[26,27,29,28,44,7,17,0,1,4,25,24],
"5-1":[0,1,18,30,31,32,33,8,10,20],
"5-2":[0,1,18,30,31,32,33,8,20,5],
"5-3":[0,1,18,30,31,32,8,10,20,4],
"5-4":[0,1,18,30,31,32,33,8,20,5],
"5-5":[0,1,18,30,31,32,33,8,10,4],
"5-6":[0,1,18,30,31,32,33,8,20,5],
"5-7":[0,1,18,30,31,32,8,10,20,4],
"5-8":[0,1,18,30,31,32,33,8,20,4],
"5-9":[0,1,18,30,31,32,33,8,10,20],
"5-10":[0,1,18,30,31,32,33,8,20,5]
};
// 由单源逆推：人物 -> 出现季集
var CHAR_EPS_IDX = {};
(function(){
  for(var k in EPISODE_CHARS_IDX){
    var arr = EPISODE_CHARS_IDX[k];
    for(var i=0;i<arr.length;i++){
      var ci = arr[i];
      if(!CHAR_EPS_IDX[ci]) CHAR_EPS_IDX[ci]=[];
      CHAR_EPS_IDX[ci].push(k);
    }
  }
  for(var c in CHAR_EPS_IDX){
    CHAR_EPS_IDX[c].sort(function(a,b){
      var pa=a.split('-'), pb=b.split('-');
      return (Number(pa[0])!==Number(pb[0])) ? Number(pa[0])-Number(pb[0]) : Number(pa[1])-Number(pb[1]);
    });
  }
})();
function escL(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function charLabel(ci){ var c=CHARACTERS[ci]; return (c && (c.trans||c.name)) || ci; }
function epLabel(k){ var p=k.split('-'); var n=Number(p[1]); return 'S'+p[0]+'E'+String(n).padStart(2,'0'); }
(function(){
  if(document.getElementById('linkStyles'))return;
  var st=document.createElement('style'); st.id='linkStyles';
  st.textContent='.link-chips{margin-top:10px;border-top:1px dashed #2a3348;padding-top:8px}.link-title{color:#8ea0c2;font-size:13px;margin-bottom:4px}.link-chips .chip{display:inline-block;background:#232e45;border:1px solid #33466a;color:#a8c8ff;padding:2px 10px;border-radius:999px;margin:2px 4px 2px 0;font-size:13px;text-decoration:none}.link-chips a.chip:hover{background:#3b82f6;color:#fff}.link-season{margin:2px 0}.link-season .sl{color:#8ea0c2;font-size:12px;margin-right:4px}.flash{outline:2px solid #3b82f6;outline-offset:2px}';
  document.head.appendChild(st);
})();
function injectLinks(){
  var epCards=document.querySelectorAll('#episodes .card');
  epCards.forEach(function(card){
    if(card.dataset && card.dataset.linked==='1')return;
    if(card.dataset)card.dataset.linked='1';
    var key=null;
    var btn=card.querySelector('button[data-target^="ep-"]');
    if(btn){ var m=btn.dataset.target.match(/^ep-(\d+)-(\d+)$/); if(m)key=m[1]+'-'+m[2]; }
    if(!key){ var tm=card.querySelector('.meta'); var mm=tm&&tm.textContent.match(/S(\d+)E(\d+)/); if(mm)key=mm[1]+'-'+mm[2]; }
    if(!key)return;
    var idxs=EPISODE_CHARS_IDX[key]||[];
    if(!idxs.length)return;
    var div=document.createElement('div'); div.className='link-chips';
    var html='<div class="link-title">本集人物（点人物进入其详情）</div>';
    html+=idxs.map(function(ci){
      return '<a class="chip" href="#/character/'+ci+'">'+escL(charLabel(ci))+'</a>';
    }).join('');
    div.innerHTML=html;
    card.appendChild(div);
  });
  var chCards=document.querySelectorAll('#charGrid .p-card');
  chCards.forEach(function(card){
    if(card.dataset && card.dataset.linked==='1')return;
    if(card.dataset)card.dataset.linked='1';
    var h4=card.querySelector('h4'); if(!h4)return;
    var nm=h4.textContent.trim().replace(/\s*\([^)]*\)\s*$/,'').trim();
    var ci=-1;
    for(var j=0;j<CHARACTERS.length;j++){ if(CHARACTERS[j].name===nm){ci=j;break;} }
    if(ci<0)return;
    var eps=CHAR_EPS_IDX[ci]||[];
    var div=document.createElement('div'); div.className='link-chips';
    var html='<div class="link-title">出现季集（点集号进入剧集详情）</div>';
    if(!eps.length){ html+='<span style="color:#9aa3b2;font-size:13px">暂无标注</span>'; }
    else {
      var bySeason={};
      eps.forEach(function(k){ var s=k.split('-')[0]; if(!bySeason[s])bySeason[s]=[]; bySeason[s].push(k); });
      for(var s in bySeason){
        html+='<div class="link-season"><span class="sl">S'+s+':</span>';
        html+=bySeason[s].map(function(k){ return '<a class="chip" href="#/episode/'+k+'">'+escL(epLabel(k))+'</a>'; }).join('');
        html+='</div>';
      }
    }
    div.innerHTML=html;
    card.appendChild(div);
  });
}
var _inHash=false;
function scrollToEp(s,n){
  var el=document.getElementById('ep-'+s+'-'+n);
  if(!el)return;
  var card=el.closest?el.closest('.card'):el.parentNode;
  if(card){ card.scrollIntoView({behavior:'smooth',block:'start'}); card.classList.add('flash'); setTimeout(function(){card.classList.remove('flash');},1500); }
}
function scrollToChar(ci){
  var nm=CHARACTERS[ci]&&CHARACTERS[ci].name;
  if(!nm)return;
  var cards=document.querySelectorAll('#charGrid .p-card');
  for(var i=0;i<cards.length;i++){
    var h4=cards[i].querySelector('h4');
    var t=h4?h4.textContent.trim().replace(/\s*\([^)]*\)\s*$/,'').trim():'';
    if(t===nm){ cards[i].scrollIntoView({behavior:'smooth',block:'start'}); cards[i].classList.add('flash'); (function(el){setTimeout(function(){el.classList.remove('flash');},1500);})(cards[i]); return; }
  }
}
function handleHash(){
  if(_inHash)return;
  var h=location.hash||''; var m;
  if(m=h.match(/^#\/episode\/(\d+)-(\d+)/)){
    var s=+m[1], n=+m[2];
    if(typeof curView!=='undefined' && curView!=='eps'){ _inHash=true; try{showView('eps');}finally{_inHash=false;} }
    var q=document.getElementById('q'); if(q&&q.value){ q.value=''; }
    var nb=document.querySelector('#seasonNav button[data-season="'+s+'"]');
    if(nb && !nb.classList.contains('active')){ _inHash=true; try{nb.click();}finally{_inHash=false;} }
    render();
    setTimeout(function(){scrollToEp(s,n);},80);
  } else if(m=h.match(/^#\/character\/(\d+)/)){
    var ci=+m[1];
    if(typeof curView!=='undefined' && curView!=='chars'){ _inHash=true; try{showView('chars');}finally{_inHash=false;} }
    var q2=document.getElementById('q'); if(q2&&q2.value){ q2.value=''; }
    var cb=document.querySelector('#charFilterNav button[data-cf="all"]');
    if(cb && !cb.classList.contains('active')){ _inHash=true; try{cb.click();}finally{_inHash=false;} }
    render();
    setTimeout(function(){scrollToChar(ci);},80);
  }
}
var _origRenderL=render;
var _rendering=false;
render=function(){ if(_rendering){_origRenderL(); injectLinks(); return;} _rendering=true; try{_origRenderL(); injectLinks();}finally{_rendering=false;} };
window.addEventListener('hashchange',handleHash);
var _qEl=document.getElementById('q');
if(_qEl){ _qEl.addEventListener('input',function(){ setTimeout(injectLinks,0); }); }
injectLinks();
handleHash();
