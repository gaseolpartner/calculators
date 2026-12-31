/* 가설파트너 홈페이지 추가 기능 (gaseolpartner.com) — 관리자 > 검색엔진최적화 > body 입력란에서 이 파일을 불러온다.
 * 이 파일이 원본. 고친 뒤 github에 올리면 10분 안에 사이트에 반영(캐시).
 * 기록: 프로젝트 문서 16번, 17번.
 */

/* 가설파트너 추가 기능 (2026-10-31) — body 입력란. head/footer 입력란은 용량이 차서 여기에 둔다.
 * 1) 구조검토 페이지: 구조검토 대상 자가진단 (건설기술 진흥법 시행령 제101조의2 제1항)
 * 2) 안전교육 시뮬레이터 페이지: 유튜브 재생목록 '직접 해보는 가설 안전' + 채널 구독 버튼
 * 클래스 이름은 gpck- / gpyt- 만 쓴다 (다른 스크립트와 겹치지 않게). */
(function(){
'use strict';
var P=location.pathname.replace(/\/+$/,'');
function wait(test,fn,n){n=n||0;var el=test();if(el)return fn(el);if(n<60)setTimeout(function(){wait(test,fn,n+1)},250);}
var CSS={};function css(id,t){CSS[id]=t;}
/* 스타일은 넣는 구역 안에 같이 넣는다 (휴대폰 화면에서 head에 넣은 style이 지워지는 경우가 있어서) */
function st(id){var e=document.createElement('style');e.className=id;e.textContent=CSS[id];return e;}
function ga(n,p){try{if(typeof window.gtag==='function')window.gtag('event',n,p||{});}catch(e){}}

/* ---------- 0. 모든 페이지: 마지막 내용이 푸터에 붙으면 띄우기 (10-31, 견적 비교·S/W 지원 영상/그림이 푸터에 붙어 있었음) ---------- */
(function(){
  function fix(){var ft=document.getElementById('skinFooterSection');if(!ft)return;
    /* 푸터는 table-cell이라 margin이 안 먹음 → 마지막 내용 묶음(module_wrap)의 아래 여백을 늘린다 */
    var top=ft.getBoundingClientRect().top,maxB=0,last=null;
    var els=document.querySelectorAll('img,iframe,video,p,h1,h2,h3,h4,a,li,button,table');
    for(var i=0;i<els.length;i++){var e=els[i];if(ft.contains(e)||!e.offsetParent)continue;var b=e.getBoundingClientRect();if(b.height<2||b.width<2)continue;if(b.bottom<=top+1&&b.bottom>maxB){maxB=b.bottom;last=e;}}
    if(!last)return;var gap=top-maxB;if(gap>=40)return;
    var box=last.closest('.module_wrap')||last.parentElement;if(box.getAttribute('data-gp-gap'))return;
    var pb=parseFloat(getComputedStyle(box).paddingBottom)||0;box.style.paddingBottom=(pb+56-Math.max(gap,0))+'px';box.setAttribute('data-gp-gap','1');}
  if(document.readyState==='complete')setTimeout(fix,1500);else window.addEventListener('load',function(){setTimeout(fix,1500)});
})();

/* ---------- 1. 구조검토 대상 자가진단 ---------- */
if(P==='/pages/structureatuntroduction'){
  var T=[
    {v:'sc',t:'비계 (시스템·강관 비계 등)',h:31,no:1,law:'높이가 31미터 이상인 비계'},
    {v:'br',t:'브라켓(bracket) 비계',no:2,law:'브라켓(bracket) 비계'},
    {v:'fs',t:'거푸집 · 동바리',h:5,no:3,law:'높이가 5미터 이상인 거푸집 및 동바리'},
    {v:'gf',t:'작업발판 일체형 거푸집 (갱폼 등)',no:3,law:'작업발판 일체형 거푸집'},
    {v:'tn',t:'터널 지보공',no:4,law:'터널의 지보공'},
    {v:'em',t:'흙막이 지보공',h:2,no:4,law:'높이가 2미터 이상인 흙막이 지보공'},
    {v:'pw',t:'동력으로 움직이는 가설구조물 (자동상승 거푸집 등)',no:5,law:'동력을 이용하여 움직이는 가설구조물'},
    {v:'ex',t:'외부 작업용 작업발판·안전시설물 일체형 가설구조물',h:10,hl:'작업 높이',no:6,law:'높이 10미터 이상에서 외부작업을 하기 위하여 작업발판 및 안전시설물을 일체화하여 설치하는 가설구조물'},
    {v:'cx',t:'현장에서 제작해 조립·설치하는 복합형 가설구조물',no:7,law:'공사현장에서 제작하여 조립·설치하는 복합형 가설구조물'},
    {v:'et',t:'그 밖의 가설구조물',no:0}
  ];
  css('gpck-css',
  '.gpck-box{background:#1B1B1B;color:#fff;border-radius:18px;padding:30px;display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:26px}'+
  '.gpck-box label{display:block;font-size:14px;font-weight:700;color:#cfcfcf;margin:0 0 8px}'+
  '#gpck .gpck-box select,#gpck .gpck-box input[type=number]{display:block;width:100%!important;box-sizing:border-box!important;height:54px!important;min-height:54px!important;line-height:1.4!important;font:inherit;font-size:16.5px!important;font-weight:600;padding:0 16px!important;margin:0!important;border-radius:10px!important;border:1px solid #4a4a4a!important;box-shadow:none!important;outline:0;background-color:#262626!important;color:#fff!important}'+
  '#gpck .gpck-box select{-webkit-appearance:none;appearance:none;padding-right:44px!important;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2714%27 height=%279%27%3E%3Cpath d=%27M1 1l6 6 6-6%27 fill=%27none%27 stroke=%27%23F2B705%27 stroke-width=%272.2%27/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:right 16px center!important;background-size:14px 9px!important}'+
  '#gpck .gpck-box select option{background:#262626;color:#fff;font-weight:500}'+
  '#gpck .gpck-box select:focus,#gpck .gpck-box input:focus{border-color:#F2B705!important}'+
  '.gpck-box select:focus,.gpck-box input:focus{outline:none;border-color:#F2B705}'+
  '.gpck-f{margin:0 0 16px}.gpck-chk{display:flex!important;gap:10px;align-items:flex-start;font-weight:600!important;color:#e6e6e6!important;line-height:1.5;cursor:pointer}'+
  '.gpck-chk input{accent-color:#F2B705;width:18px;height:18px;margin-top:2px;flex:none}'+
  '.gpck-r{background:#262626;border-radius:14px;padding:22px;display:flex;flex-direction:column;justify-content:center;min-height:200px}'+
  '.gpck-r .tg{display:inline-block;align-self:flex-start;font-size:13px;font-weight:800;border-radius:8px;padding:4px 10px;margin:0 0 10px;background:#444;color:#fff}'+
  '.gpck-r.yes .tg{background:#F2B705;color:#1B1B1B}.gpck-r.no .tg{background:#3a3a3a;color:#F2B705}'+
  '.gpck-r b{display:block;font-size:21px;line-height:1.45;margin:0 0 8px}.gpck-r p{margin:0 0 6px;color:#cfcfcf;font-size:14.5px;line-height:1.7}'+
  '.gpck-r .bt{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}'+
  '.gpck-src{font-size:12.5px;color:#888;margin:14px 0 0;line-height:1.7}.gpck-src a{color:#888}'+
  '@media(max-width:900px){.gpck-box{grid-template-columns:1fr;padding:20px;gap:18px}.gpck-r{min-height:0}.gpck-r b{font-size:19px}}');
  wait(function(){var h=[].slice.call(document.querySelectorAll('.sx h2')).filter(function(x){return x.textContent.indexOf('이런 구조물을 검토')>-1})[0];return h&&h.closest('section');},function(sec){
    if(document.getElementById('gpck'))return;
    var o=T.map(function(x){return '<option value="'+x.v+'">'+x.t+'</option>'}).join('');
    var s=document.createElement('section');s.className='s';s.id='gpck';
    s.innerHTML='<div class="w"><h2>우리 현장, 구조검토 대상일까요?</h2><p class="sub">가설 구조물 종류와 높이를 넣으면 법정 구조검토(구조적 안전성 확인) 대상인지 바로 알려 드려요.</p>'+
      '<div class="gpck-box"><div>'+
      '<div class="gpck-f"><label for="gpck-t">가설 구조물 종류</label><select id="gpck-t"><option value="">선택하세요</option>'+o+'</select></div>'+
      '<div class="gpck-f" id="gpck-hw" style="display:none"><label for="gpck-h" id="gpck-hl">높이 (m)</label><input id="gpck-h" type="number" inputmode="decimal" min="0" step="0.1" placeholder="예: 6.5"></div>'+
      '<div class="gpck-f"><label class="gpck-chk"><input type="checkbox" id="gpck-o">발주자 또는 인·허가기관이 구조검토를 요구했어요</label></div>'+
      '</div><div class="gpck-r" id="gpck-r"><span class="tg">결과</span><b>종류를 고르면 결과가 나와요</b><p>높이 기준이 있는 구조물은 높이도 넣어 주세요.</p></div></div>'+
      '<p class="gpck-src">기준: 「건설기술 진흥법 시행령」 제101조의2 제1항 (가설구조물의 구조적 안전성 확인 대상). 참고용 안내이며, 공사 조건·발주처 기준에 따라 달라질 수 있으니 최종 판단은 발주처·감리와 확인하세요. '+
      '<a href="https://www.law.go.kr/법령/건설기술진흥법시행령" target="_blank" rel="noopener">법령 원문 보기 ↗</a></p></div>';
    s.appendChild(st('gpck-css'));
    sec.parentNode.insertBefore(s,sec.nextSibling);
    if(location.hash==='#gpck')setTimeout(function(){s.scrollIntoView({block:'start'})},300);
    var REQ='https://gaseolpartner.github.io/calculators/structural-review-request.html',KK='https://pf.kakao.com/_xovuVG/chat';
    var btns='<div class="bt"><a class="b b1" href="'+REQ+'" target="_blank" rel="noopener">구조검토 의뢰하기 →</a><a class="b b2" href="'+KK+'" target="_blank" rel="noopener">카톡으로 상담</a></div>';
    var $=function(id){return document.getElementById(id)};
    function run(){
      var v=$('gpck-t').value,x=T.filter(function(i){return i.v===v})[0],r=$('gpck-r'),o=$('gpck-o').checked;
      $('gpck-hw').style.display=x&&x.h?'block':'none';
      if(x&&x.h)$('gpck-hl').textContent=(x.hl||'높이')+' (m) · 기준 '+x.h+'m 이상';
      if(!x){r.className='gpck-r';r.innerHTML='<span class="tg">결과</span><b>종류를 고르면 결과가 나와요</b><p>높이 기준이 있는 구조물은 높이도 넣어 주세요.</p>';return;}
      var hv=parseFloat($('gpck-h').value),need=null,why='';
      if(x.no&&!x.h){need=true;why='제'+x.no+'호 — '+x.law;}
      else if(x.h){ if(isNaN(hv)){ if(!o){r.className='gpck-r';r.innerHTML='<span class="tg">높이 필요</span><b>'+(x.hl||'높이')+'를 넣어 주세요</b><p>'+x.law+'이면 법정 대상이에요.</p>';return;} }
        else if(hv>=x.h){need=true;why='제'+x.no+'호 — '+x.law+' (입력 '+hv+'m)';} else need=false; }
      else need=false;
      if(o){need=true;why=(why?why+'<br>':'')+'제8호 — 발주자 또는 인·허가기관의 장이 필요하다고 인정하는 가설구조물';}
      if(need){r.className='gpck-r yes';r.innerHTML='<span class="tg">법정 대상</span><b>구조검토(구조적 안전성 확인) 대상입니다</b><p>'+why+'</p><p>설치 전에 관계전문가의 구조 안전성 확인을 받아야 해요. HJ구조기술사사무소가 구조기술사 직접 검토로 평균 2~3일 안에 처리합니다.</p>'+btns;}
      else{r.className='gpck-r no';r.innerHTML='<span class="tg">법정 대상 아님</span><b>법정 구조검토 대상에는 해당하지 않아요</b><p>단, 발주자·인허가기관이 요구하면 대상이 됩니다(제8호). 하중이 크거나 특수한 조건이면 법정 대상이 아니어도 검토를 권해요.</p>'+btns;}
      ga('selfcheck_result',{result:need?'need':'no',type:x.v});
    }
    $('gpck-t').addEventListener('change',function(){$('gpck-h').value='';run();});$('gpck-h').addEventListener('input',run);$('gpck-o').addEventListener('change',run);
  });
}

/* ---------- 2. 안전교육 페이지: 유튜브 재생목록·구독 ---------- */
if(P==='/pages/simulater'){
  css('gpyt-css',
  '.gpyt{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;background:#1B1B1B;color:#fff;border-radius:14px;padding:18px 22px;margin:18px 0 6px;border-left:6px solid #F2B705;font-family:Pretendard,"Malgun Gothic",sans-serif}'+
  '.gpyt b{display:block;font-size:17px;font-weight:800}.gpyt span{display:block;color:#cfcfcf;font-size:14px;margin-top:3px;line-height:1.5}'+
  '.gpyt .gpyt-b{display:flex;gap:8px;flex-wrap:wrap}.gpyt a{display:inline-block;font-weight:800;font-size:14.5px;padding:11px 16px;border-radius:10px;text-decoration:none;white-space:nowrap}'+
  '.gpyt a.y1{background:#F2B705;color:#1B1B1B}.gpyt a.y1:hover{background:#D9A300}.gpyt a.y2{border:1px solid #555;color:#fff}.gpyt a.y2:hover{border-color:#F2B705;color:#F2B705}'+
  '@media(max-width:700px){.gpyt{padding:16px}.gpyt .gpyt-b,.gpyt a{width:100%;text-align:center;box-sizing:border-box}}');
  wait(function(){return document.querySelector('.gx-shv')},function(sh){
    if(document.querySelector('.gpyt'))return;
    var d=document.createElement('div');d.className='gpyt';
    d.innerHTML='<div><b>가설 안전 쇼츠, 유튜브에서 더 보기</b><span>시뮬레이터로 만든 위험 체험 영상을 재생목록으로 모아 두었어요. 새 영상이 나오면 여기에 추가됩니다.</span></div>'+
      '<div class="gpyt-b"><a class="y1" href="https://www.youtube.com/playlist?list=PLMHEFU3HSMfk" target="_blank" rel="noopener">▶ 직접 해보는 가설 안전 전체 보기</a>'+
      '<a class="y2" href="https://www.youtube.com/@%EA%B0%80%EC%84%A4%ED%8C%8C%ED%8A%B8%EB%84%88?sub_confirmation=1" target="_blank" rel="noopener">유튜브 구독</a></div>';
    var rn=sh.nextElementSibling&&/gx-rn/.test(sh.nextElementSibling.className)?sh.nextElementSibling:sh;
    d.appendChild(st('gpyt-css'));
    rn.parentNode.insertBefore(d,rn.nextSibling);
  });
}

/* ---------- 3. 3D 페이지 정리 (10-31 사용자 결정) ----------
 * V3d = CATS 안의 기능 → CATS 소개 페이지로 옮김.
 * 3D 자동화 설계 페이지 = 스케치업 3D (CATS 연계, 시험 중, 판매 안 함)만.
 * footer gp-str3d-js가 만든 위쪽 묶음(.sx: V3d 첫 화면·속도 비교·V3d·구분선)은 지우지 않고 숨기기만 한다. */
var IMG='/storage/common_attachfiles/';
if(P==='/pages/temporarysoftware3d'){
  css('gpsk-css',
  '#gpsk{background:#1B1B1B;color:#fff;padding:64px 0;font-family:Pretendard,"Malgun Gothic",sans-serif}'+
  '#gpsk .gpsk-in{max-width:1140px;margin:0 auto;padding:0 20px;box-sizing:border-box}'+
  '#gpsk .gpsk-lb{display:inline-block;background:#F2B705;color:#1B1B1B;font-weight:800;font-size:13px;border-radius:8px;padding:5px 11px;margin:0 0 16px}'+
  '#gpsk h1{font-size:40px;line-height:1.3;font-weight:800;margin:0 0 14px;color:#fff}#gpsk h1 em{font-style:normal;color:#F2B705}'+
  '#gpsk p{font-size:17px;line-height:1.7;color:#cfcfcf;margin:0 0 26px}'+
  '#gpsk .gpsk-note{display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;background:#262626;border-left:5px solid #F2B705;border-radius:12px;padding:18px 20px}'+
  '#gpsk .gpsk-note b{flex:1 1 100%;font-size:16px}#gpsk .gpsk-note span{flex:1 1 420px;color:#cfcfcf;font-size:14.5px;line-height:1.6}'+
  '#gpsk .gpsk-note a{flex:none;background:#F2B705;color:#1B1B1B;font-weight:800;font-size:15px;padding:11px 18px;border-radius:10px;text-decoration:none}'+
  '@media(max-width:700px){#gpsk{padding:44px 0}#gpsk .gpsk-in{padding:0 16px}#gpsk h1{font-size:28px}#gpsk p{font-size:15.5px}#gpsk .gpsk-note a{flex:1 1 100%;text-align:center}}');
  wait(function(){return document.querySelector('.sx .hero')&&document.querySelector('.sx')},function(sx){
    if(document.getElementById('gpsk'))return;
    sx.style.setProperty('display','none','important');
    var d=document.createElement('section');d.id='gpsk';
    d.innerHTML='<div class="gpsk-in"><span class="gpsk-lb">CATS 연계 · 시험 중</span>'+
      '<h1>스케치업 3D 모델<br><em>발주처·현장 설명용</em></h1>'+
      '<p>CATS와 연계해서 쓰도록 시험하고 있는 스케치업 3D 모델링이에요. 지금은 따로 판매하지 않아요.</p>'+
      '<div class="gpsk-note"><b>CAD 안에서 바로 보는 3D 검토(V3d)는 CATS에 들어 있어요.</b><span>평면에 그린 동바리를 3D로 세워 보고, 경사 구간을 고치고, 수량까지 — CATS 소개 페이지에서 볼 수 있어요.</span>'+
      '<a href="/pages/introduction#gpv">V3d 3D 검토 보기 →</a></div></div>';
    d.appendChild(st('gpsk-css'));
    sx.parentNode.insertBefore(d,sx);
  });
  // 아래쪽 옛 광고 문구("1초 만에 이해합니다"…)는 "시험 중·판매 안 함" 안내와 맞지 않아 숨김 (11-24)
  wait(function(){var m=document.getElementById('skinMainSection');return m&&/1초 만에 이해|3D라면 미리 찾아내/.test(m.textContent)&&m},function(m){
    var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT),n,hit=[];
    while((n=w.nextNode())){if(/1초 만에 이해|3D라면 미리 찾아내|3D 자동화 설계/.test(n.textContent))hit.push(n);}
    hit.forEach(function(t){
      var e=t.parentElement,len=t.textContent.trim().length;
      // 문구만 들어 있는 가장 큰 상자까지 올라가서 숨김 (다른 내용이 함께 있는 상자는 건드리지 않음)
      while(e.parentElement&&e.parentElement!==m&&e.parentElement.textContent.trim().length<len*1.6&&!e.parentElement.querySelector('img,video,iframe,#gpsk'))e=e.parentElement;
      e.style.setProperty('display','none','important');
    });
  });
}
if(P==='/pages/introduction'){
  css('gpv-css',
  '#gpv{background:#F6F6F4;padding:72px 0;font-family:Pretendard,"Malgun Gothic",sans-serif;color:#2B2B2B;scroll-margin-top:80px}'+
  '#gpv .gpv-in{max-width:1180px;margin:0 auto;padding:0 20px;box-sizing:border-box}'+
  '#gpv .gpv-lb{display:inline-block;background:#1B1B1B;color:#F2B705;font-weight:800;font-size:13px;border-radius:8px;padding:5px 11px;margin:0 0 14px}'+
  '#gpv h2{font-size:32px;line-height:1.35;font-weight:800;margin:0 0 12px;color:#1F1F1F}'+
  '#gpv .gpv-sub{font-size:16.5px;line-height:1.7;color:#555;margin:0 0 28px;max-width:860px}'+
  '#gpv figure{margin:0}#gpv .gpv-main img{display:block;width:100%;max-width:1100px;height:auto;border-radius:14px;border:1px solid #E3E3E3}'+
  '#gpv figcaption{font-size:13.5px;color:#777;margin:10px 0 0}'+
  '#gpv .gpv-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:30px 0 0}'+
  '#gpv .gpv-c{background:#fff;border:1px solid #E3E3E3;border-radius:14px;padding:20px;display:flex;flex-direction:column}'+
  '#gpv .gpv-c img{display:block;width:100%;height:auto;border-radius:10px;border:1px solid #EEE;margin:0 0 14px}'+
  '#gpv .gpv-n{font-weight:800;color:#F2B705;background:#1B1B1B;border-radius:6px;padding:2px 8px;font-size:12.5px;align-self:flex-start;margin:0 0 8px}'+
  '#gpv h3{font-size:19px;margin:0 0 8px;color:#1B1B1B}#gpv .gpv-c p{font-size:14.5px;line-height:1.7;color:#555;margin:0 0 10px}'+
  '#gpv ul{margin:0;padding:0 0 0 18px;font-size:14px;line-height:1.75;color:#444}'+
  '#gpv .gpv-more{margin:24px 0 0;font-size:14px;color:#666}#gpv .gpv-more a{color:#1B1B1B;font-weight:700}'+
  '#gpv .gpv-tg{display:inline-block;font-size:14px;font-weight:800;color:#1B1B1B;border-left:4px solid #F2B705;padding:2px 0 2px 10px;margin:0 0 12px}'+
  '#gpv .gpv-ds{display:grid;grid-template-columns:1.25fr 1fr;gap:28px;align-items:center;background:#fff;border:1px solid #E3E3E3;border-radius:14px;padding:24px;margin:34px 0 0}'+
  '#gpv .gpv-ds img{display:block;width:100%;height:auto;border-radius:10px;border:1px solid #EEE}#gpv .gpv-ds .gpv-tg{margin:0 0 8px}#gpv .gpv-ds h3{font-size:21px}'+
  '#gpv .gpv-ds a{display:inline-block;margin:12px 0 0;color:#1B1B1B;font-weight:800;font-size:14.5px;text-decoration:underline;text-decoration-color:#F2B705;text-underline-offset:3px}'+
  '@media(max-width:900px){#gpv{padding:52px 0}#gpv .gpv-in{padding:0 16px}#gpv h2{font-size:25px}#gpv .gpv-cards{grid-template-columns:1fr}#gpv .gpv-ds{grid-template-columns:1fr;gap:16px;padding:18px}}');
  wait(function(){var h=[].slice.call(document.querySelectorAll('h3')).filter(function(x){return x.textContent.trim()==='3D 확인'})[0];return h&&h.closest('section');},function(sec){
    if(document.getElementById('gpv'))return;
    var C=[
      {n:'01',t:'그린 평면 그대로 3D로',img:'xLBYgDL0PNeannkRgpHMGpze3Zr1jfPfhv10ySzy.jpg',alt:'일반 동바리 3D',p:'층고, 슬래브 두께, 보 깊이만 넣으면 평면의 수직재·수평재·멍에·자키·헤드가 높이에 맞게 세워집니다.',li:['등각·평면·정면·측면 시점 전환','부재별로 켜고 끄며 확인','문제가 없으면 "문제를 찾지 못했습니다"로 바로 확인']},
      {n:'02',t:'경사 구간, 찾고 고치는 것까지',img:'DUEsDCz1FsBldvumfE74aVIY4Z3ZHCgSmFO4OreS.jpg',alt:'경사 동바리 3D 문제 표시',p:'상부 경사를 넣으면 부재 조합이 바뀌는 구간을 찾아 3D 위에 표시합니다. 체크한 항목은 버튼 하나로 도면에 반영됩니다.',li:['주의·참고로 나눠 이유까지 설명','항목을 누르면 3D에서 강조, 두 번 누르면 도면에서 위치 표시','"체크한 항목 수정" 한 번, 되돌리기도 한 번']},
      {n:'03',t:'수량은 3D 기준으로 바로',img:'7hZTjJLrRIhjI8SIyTYMHg77cLJzZKmsTrF0s8Bc.jpg',alt:'3D 기준 수량',p:'경사 때문에 높이가 달라져도 규격별 수량이 자동으로 다시 계산됩니다. 수직재 규격별, 자키, 수평재, 멍에까지 한 번에 복사됩니다.',li:['행에 마우스를 올리면 계산 근거 표시','"수량 복사"로 엑셀에 바로 붙여넣기']}
    ];
    var s=document.createElement('section');s.id='gpv';
    s.innerHTML='<div class="gpv-in"><span class="gpv-lb">CATS 기능 · V3d / V3ds</span><h2>가설재 3D, CAD 안에서 바로 봅니다</h2>'+
      '<p class="gpv-sub">CAD 프로그램을 바꾸지 않습니다. 평면에서 부재를 선택하면 바로 3D 창이 열립니다. 시스템 동바리는 <b>V3d</b>로 층고 기준으로 세워 경사 슬래브 문제 구간을 찾아 고치고, 시스템 비계는 <b>V3ds</b>로 세워 입면·단면도까지 그립니다. 수량은 둘 다 3D 기준으로 바로 나옵니다.</p>'+
      '<span class="gpv-tg">V3d · 시스템 동바리</span>'+
      '<figure class="gpv-main"><img src="'+IMG+'PRSgefHk2OhcE6Q75ZOKQZkXxztNPUQMggOetnly.jpg" alt="V3d 실행 화면" loading="lazy"><figcaption>실제 V3d 화면 · 상부 경사 20%를 넣은 시스템 동바리</figcaption></figure>'+
      '<div class="gpv-cards">'+C.map(function(c){return '<div class="gpv-c"><img src="'+IMG+c.img+'" alt="'+c.alt+'" loading="lazy"><span class="gpv-n">'+c.n+'</span><h3>'+c.t+'</h3><p>'+c.p+'</p><ul><li>'+c.li.join('</li><li>')+'</li></ul></div>'}).join('')+'</div>'+
      '<div class="gpv-ds"><figure><img src="https://gaseolpartner.github.io/calculators/site/img/v3ds.jpg" alt="V3ds 비계 3D 검토 화면" loading="lazy"><figcaption>실제 V3ds 화면 · 시스템 비계</figcaption></figure>'+
      '<div><span class="gpv-tg">V3ds · 시스템 비계</span><h3>비계도 평면 그대로 3D로, 입면도까지</h3><p>선택한 비계 평면을 기준점 높이와 상부 조합으로 세워 보고, 기준선을 찍어 입면·단면을 그립니다. 창을 띄운 채 CAD 작업을 계속할 수 있습니다.</p>'+
      '<ul><li>그리기 유형 4가지 — 입면 1·2, 단면 1·2</li><li>수직재·수평재·자키·발판 수량 바로 계산</li><li>발판 표시, 수평재 규격별 색 구분</li></ul>'+
      '<a href="https://youtube.com/shorts/eUR0d1gqquY" target="_blank" rel="noopener">▶ 비계 평면 → 3D → 입면도 영상 (39초)</a></div></div>'+
      '<p class="gpv-more">발주처·현장 설명용 스케치업 3D 모델은 CATS와 연계해 시험 중이에요 → <a href="/pages/temporarysoftware3d">3D 자동화 설계</a></p></div>';
    s.appendChild(st('gpv-css'));
    sec.parentNode.insertBefore(s,sec.nextSibling);
    if(location.hash==='#gpv')setTimeout(function(){s.scrollIntoView()},300);
  });
}

/* ---------- 4. 안전교육 페이지: 큰 시뮬레이터 그림 구역 → 날씬한 띠 (10-31 사용자 결정) ----------
 * 빌더 모듈(그림 + "그림을 누르면 시뮬레이터가 열립니다")은 지우지 않고 숨기기만 한다. 그림은 원래 그림을 작게 다시 쓴다. */
if(P==='/pages/simulater'){
  css('gpsb-css',
  '#gpsb{max-width:1140px;margin:28px auto;padding:0 20px;box-sizing:border-box;font-family:Pretendard,"Malgun Gothic",sans-serif}'+
  '#gpsb .gpsb-in{display:flex;align-items:center;gap:20px;background:#fff;border:1px solid #E3E3E3;border-radius:16px;padding:16px 22px}'+
  '#gpsb .gpsb-th{flex:none;width:96px;height:80px;border-radius:10px;background:#F6F6F4 center/contain no-repeat;border:1px solid #EEE}'+
  '#gpsb .gpsb-tx{flex:1;min-width:0}#gpsb b{display:block;font-size:18px;color:#1B1B1B;margin:0 0 4px}'+
  '#gpsb span{display:block;font-size:14.5px;color:#666;line-height:1.6}'+
  '#gpsb a{flex:none;background:#F2B705;color:#1B1B1B;font-weight:800;font-size:15px;padding:13px 20px;border-radius:10px;text-decoration:none;white-space:nowrap}#gpsb a:hover{background:#D9A300}'+
  '@media(max-width:700px){#gpsb{padding:0 16px}#gpsb .gpsb-in{flex-wrap:wrap;gap:12px 14px;padding:16px}#gpsb .gpsb-th{width:72px;height:60px}#gpsb .gpsb-tx{flex:1 1 180px}#gpsb a{flex:1 1 100%;text-align:center}}');
  wait(function(){var e=[].slice.call(document.querySelectorAll('.module_wrap')).filter(function(m){return /그림을 누르면 시뮬레이터가 열립니다/.test(m.textContent)})[0];return e&&e.querySelector('img')&&e;},function(m){
    if(document.getElementById('gpsb'))return;
    var blk=m.closest('.skin_block')||m,img=m.querySelector('img'),a=img.closest('a'),href=(a&&a.href)||'https://gaseolpartner.github.io/gaseol-simulator/';
    var d=document.createElement('div');d.id='gpsb';
    d.innerHTML='<div class="gpsb-in"><i class="gpsb-th" role="img" aria-label="시스템비계·동바리·워킹타워 시뮬레이터"></i><div class="gpsb-tx"><b>3D 시뮬레이터 전체 보기</b><span>설치 교육 시뮬레이터와 위험 체험(풍하중·동바리 붕괴 등), 체험 확인 퀴즈까지 한곳에 모았어요.</span></div>'+
      '<a href="'+href+'" target="_blank" rel="noopener">▶ 시뮬레이터 열기</a></div>';
    d.querySelector('.gpsb-th').style.backgroundImage='url("'+img.src+'")';
    d.appendChild(st('gpsb-css'));
    blk.parentNode.insertBefore(d,blk);blk.style.setProperty('display','none','important');
  });
}

/* ---------- 5. 모든 페이지: 체험판 받기 클릭 집계 (11-02) ----------
 * autocats.co.kr 로 가는 링크(체험판 받기·다운로드)를 누르면 GA 이벤트 trial_click.
 * 기존 head의 gp-ga는 카톡·전화·유튜브만 세고 있었음. */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href*="autocats.co.kr"]');if(!a)return;
  ga('trial_click',{link_url:a.href,link_text:(a.textContent||'').trim().slice(0,40),page_path:P||'/'});
},true);

/* ---------- 6. 첫 화면: '가설재, 궁금했던 이야기' 아래 글 모음 링크 (11-02) ---------- */
if(P===''){
  wait(function(){return document.querySelector('section.gp-sh .gp-shl')},function(shl){
    if(document.getElementById('gpst'))return;
    var d=document.createElement('p');d.id='gpst';
    d.style.cssText='text-align:center;margin:18px 0 0;font-family:Pretendard,"Malgun Gothic",sans-serif';
    d.innerHTML='<a href="https://gaseolpartner.github.io/gaseol-simulator/story/" target="_blank" rel="noopener" style="display:inline-block;border:1px solid #1B1B1B;color:#1B1B1B;font-weight:800;font-size:15px;padding:11px 18px;border-radius:10px;text-decoration:none">글로 읽기 · 지난 이야기 모두 보기 →</a>';
    shl.parentNode.insertBefore(d,shl.nextSibling);
  });
}

/* ---------- 7. CATS 자주 묻는 질문 (11-02) — S/W 지원(support2) 첫 화면 아래 + CATS 소개에서 링크 ----------
 * 내용은 CATS 소개 페이지·autocats.co.kr/seouldream 에 나온 사실만. 바뀌면 여기 FAQ 배열만 고치면 됨. */
var FAQ=[
  ['체험판은 어떻게 받나요? 기간은요?','체험판 받기 버튼(autocats.co.kr/seouldream)에서 사용하는 CAD를 골라 최신 설치 파일을 받으세요. <b>첫 사용일부터 20일</b> 동안 모든 기능을 쓸 수 있고, 그 뒤에는 업체 네트워크별로 CAD 작업 명령을 <b>하루 5회</b>까지 쓸 수 있어요(온라인 확인, 한국 시간 자정에 초기화).'],
  ['어떤 CAD에서 쓸 수 있나요?','<b>AutoCAD 2013 이상, ZWCAD 2019 이상, BricsCAD V16 이상, GstarCAD 2021 이상, CADian 2020 이상</b>에서 쓸 수 있어요. 라이선스는 CAD 종류와 상관없이 같아요.'],
  ['가격은 얼마인가요?','<b>월 200,000원</b>, 연간 2,160,000원(10% 할인)이에요. VAT 별도. <a href="/pages/sale01">가격·라이선스 자세히 →</a>'],
  ['PC 몇 대에 설치할 수 있나요?','라이선스 코드 하나로 <b>PC 2대</b>까지 등록할 수 있어요. 두 대에서 동시에 쓰는 것은 안 돼요. PC를 바꾸거나 등록을 풀 때는 카톡·전화로 연락 주시면 안내해 드려요.'],
  ['구매 후 코드는 어디에 넣나요?','CAD 명령창에 <b>CATSDR_CODE11</b> (또는 <b>CODE11</b>)을 입력하고 받은 코드를 넣으면 돼요.'],
  ['처음에는 무엇부터 하면 되나요?','추천 순서는 ① 원도 정리·레이어 확인(PREP, DS11) → ② 도곽·층 문자·높이값 인식(DS13, DS22, DS23) → ③ 써포트/비계 규격·간격 설정(SS11) → ④ 평면·입면 배치(S11, B11, F11, AE31) → ⑤ 물량 산출(CAV)이에요. 처음이면 <a href="https://www.youtube.com/watch?v=WAHK4hAjn0E" target="_blank" rel="noopener">설치 영상(57초)</a>과 연습 #1 영상을 먼저 보세요.'],
  ['사용 설명서는 어디 있나요?','CAD에서 <b>CATSDR_WEBMANUAL</b> 명령으로 바로 열려요. 웹에서는 <a href="https://www.autocats.co.kr/seouldream/manual" target="_blank" rel="noopener">CATS 매뉴얼</a>에서 명령어를 이름·설명으로 찾을 수 있어요. 도곽 인식 테스트용 기본 도면(SHEET)도 거기서 받을 수 있어요.'],
  ['업데이트는 어떻게 받나요?','CATS는 매주 새 기능이 추가돼요. 이제 <b>사이트에 들어가지 않고 CAD 안에서</b> 업데이트할 수 있어요. ① 패치노트(<b>CATSDR_NOTES</b>)를 열고 ② 아래쪽 <b>「CAD 종료 후 업데이트」</b> 버튼을 누른 뒤 ③ 작업을 저장하고 CAD를 닫으면 설치 파일을 내려받아 설치 창이 열려요. <a href="https://youtu.be/C_Kg0wLyJS0" target="_blank" rel="noopener">▶ 업데이트 영상 (46초)</a><br>버튼이 보이지 않는 버전이면 <a href="https://autocats.co.kr/seouldream#download" target="_blank" rel="noopener">다운로드 영역</a>에서 최신 설치 파일을 받으면 돼요. 이전 버전 파일도 패치노트에서 고를 수 있어요.'],
  ['구조계산까지 해 주나요?','CATS는 배치·도면·수량을 만드는 설계 프로그램이에요. 구조검토서는 <b>HJ구조기술사사무소</b>에서 따로 받을 수 있어요(평균 2~3일). <a href="/pages/structureatuntroduction">구조검토 안내 →</a>'],
  ['설치나 명령이 잘 안 될 때는요?','CAD 종류·버전과 화면(오류 메시지)을 캡처해서 <a href="https://pf.kakao.com/_xovuVG/chat" target="_blank" rel="noopener">카톡</a>으로 보내 주시면 가장 빨라요. 전화 010-7970-2108.']
];
if(P==='/pages/support2'){
  css('gpfq-css',
  '#gpfq{max-width:1140px;margin:40px auto 10px;padding:0 20px;box-sizing:border-box;font-family:Pretendard,"Malgun Gothic",sans-serif;color:#2B2B2B;scroll-margin-top:80px}'+
  '#gpfq h2{font-size:28px;font-weight:800;margin:0 0 6px;color:#1F1F1F}#gpfq .gpfq-s{color:#666;margin:0 0 18px;font-size:15.5px}'+
  '#gpfq details{background:#fff;border:1px solid #E3E3E3;border-radius:12px;margin:0 0 10px;overflow:hidden}'+
  '#gpfq summary{cursor:pointer;list-style:none;padding:16px 48px 16px 18px;font-weight:700;font-size:16.5px;position:relative;color:#1B1B1B}'+
  '#gpfq summary::-webkit-details-marker{display:none}#gpfq summary:after{content:"+";position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:22px;color:#B88A00}'+
  '#gpfq details[open] summary:after{content:"−"}#gpfq details[open]{border-color:#F2B705}'+
  '#gpfq .gpfq-a{padding:0 18px 16px;font-size:15px;line-height:1.75;color:#444}#gpfq .gpfq-a a{color:#1B1B1B;font-weight:700}'+
  '#gpfq .gpfq-more{margin:16px 0 0;font-size:14.5px;color:#666}#gpfq .gpfq-more a{color:#1B1B1B;font-weight:800}'+
  '@media(max-width:700px){#gpfq{padding:0 16px;margin-top:28px}#gpfq h2{font-size:23px}#gpfq summary{font-size:15.5px}}');
  wait(function(){return document.getElementById('gx-hero')},function(hero){
    if(document.getElementById('gpfq'))return;
    var s=document.createElement('section');s.id='gpfq';
    s.innerHTML='<h2>CATS 자주 묻는 질문</h2><p class="gpfq-s">체험판·설치·라이선스, 많이 물어보시는 것부터 모았어요.</p>'+
      FAQ.map(function(q,i){return '<details'+(i===0?' open':'')+'><summary>'+q[0]+'</summary><div class="gpfq-a">'+q[1]+'</div></details>'}).join('')+
      '<p class="gpfq-more">여기 없는 질문은 <a href="https://pf.kakao.com/_xovuVG/chat" target="_blank" rel="noopener">카톡으로 물어보기 →</a></p>';
    s.appendChild(st('gpfq-css'));
    var blk=hero.closest('.skin_block')||hero;blk.parentNode.insertBefore(s,blk.nextSibling);
    s.querySelectorAll('details').forEach(function(dt){dt.addEventListener('toggle',function(){if(dt.open)ga('faq_open',{q:dt.querySelector('summary').textContent.slice(0,40)})})});
    if(location.hash==='#gpfq')setTimeout(function(){s.scrollIntoView({block:'start'})},300);
  });
}
if(P==='/pages/introduction'){
  wait(function(){return document.querySelector('.gpp-stn')},function(stn){
    if(stn.querySelector('.gpfq-link'))return;
    var a=document.createElement('a');a.className='gpfq-link';a.href='/pages/support2#gpfq';a.textContent='자주 묻는 질문';
    stn.appendChild(document.createTextNode(' · '));stn.appendChild(a);
  });
}

/* ---------- 7-2. 구매 전 자주 묻는 질문 (11-10) — 가격·라이선스(sale01), 구매 요청(purchase) 맨 아래 `#gpbq` ----------
 * 내용은 가격 페이지·구매 요청 페이지·위 FAQ에 이미 적혀 있는 사실만. 가격·환불 조건이 바뀌면 여기 BUYQ도 같이 고칠 것. */
var BUYQ=[
  ['사기 전에 먼저 써 볼 수 있나요?','네. 체험판을 받으면 <b>첫 사용일부터 20일</b> 동안 모든 기능을 무료로 쓸 수 있어요. <a href="https://www.autocats.co.kr/seouldream#download" target="_blank" rel="noopener">체험판 받기 →</a>'],
  ['구매는 어떤 순서로 진행되나요?','<a href="/pages/purchase">구매 요청서</a>를 남기거나 카톡으로 연락 주시면, 확인 후 <b>견적서와 함께 연락</b>드려요. 구매가 끝나면 <b>라이선스 코드</b>를 보내 드리고, CAD 명령창에 <b>CODE11</b>을 입력해 코드를 넣으면 바로 쓸 수 있어요.'],
  ['월 구매와 연 구매는 무엇이 다른가요?','<b>월 200,000원</b>, <b>연 2,160,000원</b>(10% 할인)이에요. 둘 다 VAT 별도이고, 쓸 수 있는 기능은 같아요.'],
  ['환불이 되나요?','<b>월 구매는 7일 이내, 연 구매는 15일 이내</b>에 100% 환불돼요. 그 뒤에는 환불되지 않아요.'],
  ['PC 몇 대에서 쓸 수 있나요? PC를 바꾸면요?','라이선스 코드 하나로 <b>PC 2대</b>까지 등록할 수 있어요(동시에 쓰는 것은 안 돼요). PC를 바꾸거나 등록을 풀 때는 카톡·전화로 연락 주시면 안내해 드려요.'],
  ['CAD를 다른 종류로 바꿔도 되나요?','네. AutoCAD·ZWCAD·BricsCAD·GstarCAD·CADian 어느 것을 써도 <b>가격이 같고</b>, CAD 종류를 바꿔도 같은 라이선스로 쓸 수 있어요.']
];
if(P==='/pages/sale01'||P==='/pages/purchase'){
  css('gpbq-css',
  '#gpbq{max-width:1140px;margin:48px auto 10px;padding:0 20px;box-sizing:border-box;font-family:Pretendard,"Malgun Gothic",sans-serif;color:#2B2B2B;scroll-margin-top:80px}'+
  '#gpbq h2{font-size:28px;font-weight:800;margin:0 0 6px;color:#1F1F1F}#gpbq .gpbq-s{color:#666;margin:0 0 18px;font-size:15.5px}'+
  '#gpbq details{background:#fff;border:1px solid #E3E3E3;border-radius:12px;margin:0 0 10px;overflow:hidden}'+
  '#gpbq summary{cursor:pointer;list-style:none;padding:16px 48px 16px 18px;font-weight:700;font-size:16.5px;position:relative;color:#1B1B1B}'+
  '#gpbq summary::-webkit-details-marker{display:none}#gpbq summary:after{content:"+";position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:22px;color:#B88A00}'+
  '#gpbq details[open] summary:after{content:"−"}#gpbq details[open]{border-color:#F2B705}'+
  '#gpbq .gpbq-a{padding:0 18px 16px;font-size:15px;line-height:1.75;color:#444}#gpbq .gpbq-a a{color:#1B1B1B;font-weight:700}'+
  '#gpbq .gpbq-more{margin:16px 0 0;font-size:14.5px;color:#666}#gpbq .gpbq-more a{color:#1B1B1B;font-weight:800}'+
  '@media(max-width:700px){#gpbq{padding:0 16px;margin-top:32px}#gpbq h2{font-size:23px}#gpbq summary{font-size:15.5px}}');
  wait(function(){return document.getElementById('gx-hero')&&document.getElementById('skinMainSection')},function(main){
    if(document.getElementById('gpbq'))return;
    var s=document.createElement('section');s.id='gpbq';
    s.innerHTML='<h2>구매 전 자주 묻는 질문</h2><p class="gpbq-s">체험판·구매 순서·환불·PC 대수, 결정하기 전에 많이 물어보시는 것만 모았어요.</p>'+
      BUYQ.map(function(q,i){return '<details'+(i===0?' open':'')+'><summary>'+q[0]+'</summary><div class="gpbq-a">'+q[1]+'</div></details>'}).join('')+
      '<p class="gpbq-more">설치·사용법 질문은 <a href="/pages/support2#gpfq">CATS 자주 묻는 질문 →</a> · 여기 없는 질문은 <a href="https://pf.kakao.com/_xovuVG/chat" target="_blank" rel="noopener">카톡으로 물어보기 →</a></p>';
    s.appendChild(st('gpbq-css'));
    main.appendChild(s);
    s.querySelectorAll('details').forEach(function(dt){dt.addEventListener('toggle',function(){if(dt.open)ga('faq_open',{q:dt.querySelector('summary').textContent.slice(0,40),where:'buy'})})});
  });
}

/* ---------- 8. 처음 온 방문자 기준 정리 (11-02 사용자 결정) ----------
 * ① 첫 화면 서비스 카드 아래 신뢰 숫자 띠 (숫자는 사용자가 확인해 준 값만: 정기 구독 13곳·50여 대 사용 중·상위 5개사 중 3곳·구조기술사 직접·월 약 100건·평균 2~3일)
 * ② 첫 화면 아래쪽 '바로가기' 6칸(서비스 카드와 중복)만 숨김 — 같은 묶음의 영상 2개는 그대로 + 제목
 * ③ 메뉴: '구조 문의 게시판'(글 0개) 숨김, 무료 도구 7개는 모두 두고 설계·견적 / 현장 안전 · 작업자용 / 현장 관리로 묶음 + '무료 도구 전체 보기 →'
 * ④ 휴대폰: 서비스 카드 2칸 */
var TRUST=[['13곳','정기 구독 업체'],['50여 대','CATS 사용 중'],['상위 5개사 중 3곳','업계 대형사 도입'],['구조기술사','직접 검토'],['월 약 100건','구조검토 수행'],['평균 2~3일','검토서 회신']];
if(P===''){
  css('gptr-css',
  '#gptr{display:grid;grid-template-columns:repeat(6,1fr);gap:0;margin:26px 0 0;background:#1B1B1B;border-radius:14px;overflow:hidden;font-family:Pretendard,"Malgun Gothic",sans-serif}'+
  '#gptr div{padding:16px 10px;text-align:center;border-left:1px solid #333}#gptr div:first-child{border-left:0}'+
  '#gptr b{display:block;color:#F2B705;font-size:19px;font-weight:800;line-height:1.3;word-break:keep-all}#gptr span{display:block;color:#cfcfcf;font-size:13px;margin-top:3px}'+
  '@media(max-width:700px){#gptr{grid-template-columns:1fr 1fr;margin-top:16px}#gptr div{border-left:0;border-top:1px solid #333;padding:12px 8px}#gptr div:nth-child(-n+2){border-top:0}#gptr b{font-size:16px}#gptr span{font-size:12px}}'+
  '@media(max-width:700px){#gp-svc{grid-template-columns:1fr 1fr!important;gap:10px!important}#gp-svc .gp-c{padding:14px 12px!important;min-height:0!important}#gp-svc .gp-c p{display:none!important}#gp-svc .gp-c h3{font-size:16px!important;line-height:1.35!important;margin:6px 0 8px!important}#gp-svc .gp-ic{transform:scale(.8);transform-origin:left top}#gp-svc .gp-chips{gap:4px!important}#gp-svc .gp-chips span{font-size:11px!important;padding:3px 6px!important}#gp-svc .gp-go{font-size:13px!important}}');
  wait(function(){return document.getElementById('gp-svc')},function(svc){
    if(document.getElementById('gptr'))return;
    var d=document.createElement('div');d.id='gptr';d.setAttribute('aria-label','가설파트너 실적');
    d.innerHTML=TRUST.map(function(t){return '<div><b>'+t[0]+'</b><span>'+t[1]+'</span></div>'}).join('');
    d.appendChild(st('gptr-css'));
    svc.parentNode.insertBefore(d,svc.nextSibling);
  });
  /* 가설재 업체 가입 안내 한 줄 (12-31): 업체에게 드리는 것(새 현장 정보·견적 요청 알림)이 카드 안 작은 글씨로만 있어 실적 띠 아래에 따로 보이게. 문구는 /pages/precio#sales 와 같은 내용만 */
  css('gpvd-css',
  '#gpvd{display:flex;align-items:center;justify-content:space-between;gap:18px;margin:14px 0 0;padding:20px 24px;background:#fff;border:1px solid #E3E3E3;border-left:6px solid #F2B705;border-radius:14px;font-family:Pretendard,"Malgun Gothic",sans-serif;text-align:left}'+
  '#gpvd small{display:block;font-size:13px;font-weight:800;color:#8A6800}#gpvd b{display:block;font-size:19px;font-weight:800;color:#1B1B1B;line-height:1.4;margin:2px 0 0;word-break:keep-all}#gpvd span{display:block;font-size:14.5px;color:#555;line-height:1.6;margin-top:3px;word-break:keep-all}'+
  '#gpvd .gpvd-b{display:flex;gap:8px;flex:none}#gpvd a{display:inline-block;font-size:15px;font-weight:800;line-height:1.3;padding:13px 18px;border-radius:10px;text-decoration:none;white-space:nowrap;text-align:center}'+
  '#gpvd a.v1{background:#F2B705;color:#1B1B1B}#gpvd a.v1:hover{background:#D9A300}#gpvd a.v2{border:1px solid #bbb;color:#1B1B1B}#gpvd a.v2:hover{border-color:#1B1B1B}'+
  '@media(max-width:900px){#gpvd{display:block;padding:18px}#gpvd .gpvd-b{margin-top:14px}#gpvd a{flex:1 1 0;padding:13px 8px}#gpvd b{font-size:17px}}');
  wait(function(){return document.getElementById('gptr')},function(tr){
    if(document.getElementById('gpvd'))return;
    var d=document.createElement('div');d.id='gpvd';
    d.innerHTML='<div><small>가설재 업체 · 영업 담당자</small><b>매일 아침 신규 수주 현장을 받아 보세요</b><span>업체로 가입하고 승인을 받으면 현장 목록과 내 지역 견적 요청 알림도 볼 수 있습니다.</span></div>'+
      '<div class="gpvd-b"><a class="v1" href="https://gaseolpartner.vercel.app/signup?role=admin&from=home">업체로 가입하기</a><a class="v2" href="/pages/precio#sales">어떤 정보인지 보기</a></div>';
    d.querySelector('.v1').addEventListener('click',function(){ga('vendor_join_click',{where:'home'});});
    d.appendChild(st('gpvd-css'));
    tr.parentNode.insertBefore(d,tr.nextSibling);
  });
  wait(function(){return document.querySelector('ul.profile_info_content li.profile_link')&&document.querySelector('ul.profile_info_content')},function(ul){
    if(ul.getAttribute('data-gp-trim'))return;ul.setAttribute('data-gp-trim','1');
    ul.querySelectorAll('li.profile_link').forEach(function(li){li.style.setProperty('display','none','important')});
    if(ul.querySelector('li.profile_youtube')){
      var h=document.createElement('h2');h.textContent='영상으로 먼저 보기';
      h.style.cssText='font-family:Pretendard,"Malgun Gothic",sans-serif;font-size:26px;font-weight:800;color:#1F1F1F;margin:0 0 16px;text-align:left';
      ul.parentNode.insertBefore(h,ul);
    }
  });
}
(function(){ // 모든 페이지 메뉴 (PC·휴대폰 메뉴 둘 다) — 11-02 사용자 결정: 무료 도구 7개 모두 두고 쓰는 사람 기준으로 묶기
  var HIDE=['구조 문의 게시판']; // 글 0개
  var GROUPS=[['수량·견적',['안전망 롤 수 계산기','물량·견적 계산기','중량·차량 대수 계산기','공수·작업일수 계산기','받은 견적 비교']],
              ['현장 안전 · 서류',['작업 전 점검표','시스템 설치 작업계획서','강풍·폭우 현장 알림','안전교육 3D 시뮬레이터']],
              ['현장 관리',['노무 관리 프로그램']]];
  var KEEP=['물량·견적 계산기','안전망 롤 수 계산기','작업 전 점검표','시스템 설치 작업계획서','안전교육 3D 시뮬레이터','노무 관리 프로그램'];
  var css0=document.createElement('style');css0.id='gp-menu-css';
  css0.textContent='ul.navi_depth2 li.gp-mh{pointer-events:none;padding:0!important}ul.navi_depth2 li.gp-mh span{display:block;padding:10px 16px 4px;font-size:12px;font-weight:800;color:#B88A00;letter-spacing:.02em;font-family:Pretendard,"Malgun Gothic",sans-serif}'+
    'ul.navi_depth2 li.gp-mh:first-child span{padding-top:6px}ul.navi_depth2 li.gp-allfree{border-top:1px solid #eee;margin-top:6px}ul.navi_depth2 li.gp-allfree a{font-weight:800!important}';
  document.head.appendChild(css0);
  function txt(li){var a=li.querySelector('a');return a?a.textContent.trim():''}
  function fix(){
    var found=false;
    document.querySelectorAll('ul.navi_depth2').forEach(function(ul){
      [].slice.call(ul.children).forEach(function(li){if(HIDE.indexOf(txt(li))>-1)li.style.setProperty('display','none','important')});
      if(ul.getAttribute('data-gp-grp'))return;
      var lis=[].slice.call(ul.children),by={};
      lis.forEach(function(li){by[txt(li)]=li});
      if(!by['물량·견적 계산기']||!by['노무 관리 프로그램'])return; // 무료 도구 메뉴만
      // CATS Pro는 CATS와 같이 받는 애드인 → 프로그램 메뉴로 옮김 (11-07)
      var pro=by['CATS Pro 무료 CAD 애드인'];
      if(pro){delete by['CATS Pro 무료 CAD 애드인'];var pul=null;
        var all2=[].slice.call(document.querySelectorAll('ul.navi_depth2')),k=all2.indexOf(ul); // 같은 메뉴 묶음(PC·휴대폰 각각)에서 바로 앞쪽의 프로그램 메뉴
        for(var j=k-1;j>=0&&!pul;j--){if([].some.call(all2[j].children,function(x){return txt(x)==='프로그램 소개'}))pul=all2[j];}
        if(pul){var pa=pro.querySelector('a');pa.textContent='CATS Pro (무료 CAD 애드인)';pa.setAttribute('target','_blank');pa.setAttribute('rel','noopener');pul.appendChild(pro);}
        else pro.style.setProperty('display','none','important');}
      ul.setAttribute('data-gp-grp','1');found=true;
      var tpl=by['물량·견적 계산기'];
      // 무료 도구 이름 정리 (11-07, 무료 도구 페이지와 같은 이름) — 메뉴 원래 이름은 위 by[] 찾기용으로 그대로 씀
      var ren=function(li,t,h){var a=li&&li.querySelector('a');if(!a)return;a.textContent=t;if(h){a.setAttribute('href',h);if(/^http/.test(h)){a.setAttribute('target','_blank');a.setAttribute('rel','noopener');}}};
      ren(by['안전망 롤 수 계산기'],'외부 비계·안전망 계산기','https://gaseolpartner.github.io/calculators/scaffold-area-calculator.html');
      ren(by['물량·견적 계산기'],'가수량·견적서 작성','https://gaseolpartner.github.io/calculators/');
      [['중량·차량 대수 계산기','truck-load-calculator'],['공수·작업일수 계산기','scaffold-labor-calculator'],['받은 견적 비교','quote-check']].forEach(function(x){if(by[x[0]])return;var c=tpl.cloneNode(true);ren(c,x[0],'https://gaseolpartner.github.io/calculators/'+x[1]+'.html');by[x[0]]=c;}); // 메뉴에 없던 도구 (12-26)
      if(!by['시스템 설치 작업계획서']&&by['작업 전 점검표']){var wp=by['작업 전 점검표'].cloneNode(true);ren(wp,'시스템 설치 작업계획서','https://gaseolpartner.github.io/calculators/work-plan.html');by['시스템 설치 작업계획서']=wp;}
      // 12-28 성훈: 메뉴가 너저분해 눈에 안 들어옴 → 묶음 제목 없이 6개만, 나머지는 '무료 도구 전체 보기' 안에서
      KEEP.forEach(function(name){if(by[name]){ul.appendChild(by[name]);delete by[name]}});
      GROUPS.forEach(function(g){g[1].forEach(function(name){if(by[name]){by[name].style.setProperty('display','none','important');ul.appendChild(by[name]);delete by[name]}});});
      Object.keys(by).forEach(function(k){if(k)ul.appendChild(by[k])}); // 새로 생긴 메뉴는 맨 아래에 그대로
      var all=tpl.cloneNode(true);all.classList.add('gp-allfree');var a=all.querySelector('a');
      a.textContent='무료 도구 전체 보기 →';a.setAttribute('href','/pages/calculators');a.removeAttribute('target');ul.appendChild(all);
    });
    return found;
  }
  if(!fix())wait(function(){return document.querySelector('ul.navi_depth2')},fix);
  var fn=0,fv=setInterval(function(){fix();if(++fn>24)clearInterval(fv);},500); // 메뉴를 나중에 다시 그리는 경우 대비 (12초 동안)
})();
})();

/* 주소의 #구역 이동 (11-06): 구역을 스크립트가 늦게 만들어서 브라우저가 처음에 못 찾는 경우,
 * 구역이 생기면 그 자리로 이동한다. 모든 페이지·모든 #id 공통 (#sales, #req 등). */
(function(){
  var h=decodeURIComponent((location.hash||'').slice(1));
  if(!h||!/^[\w-]+$/.test(h))return;
  var n=0,moved=false;
  function go(){var t=document.getElementById(h);if(!t)return false;t.scrollIntoView({block:'start'});moved=true;return true;}
  var iv=setInterval(function(){if(go()||++n>80)clearInterval(iv);},100);
  window.addEventListener('load',function(){setTimeout(function(){if(moved)go();},800);});
})();

/* 하단 사업자 표기 (2027-01-01, 성훈님 승인): 홈페이지 빌더에 든 대표자·주소를 견적서와 같게 바꿔 보여 줌.
   빌더가 하단을 다시 그리면 되돌아가므로 20초 동안 다시 확인함. 빌더의 회사 정보를 고치면 이 묶음은 지워도 됨. */
(function(){
  var B=[[/^\s*대표자\s*:/,'대표자 : 이성훈'],[/^\s*주소\s*:/,'주소 : 안양시 만안구 경수대로 1166번길 10']];
  function put(){[].forEach.call(document.querySelectorAll('#skinFooterSection li'),function(e){if(e.querySelector('li'))return;
    B.forEach(function(x){if(x[0].test(e.textContent)&&e.textContent.trim()!==x[1]){
      var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),a=[],m;while(m=w.nextNode())if(m.nodeValue.trim())a.push(m);
      a.forEach(function(m,i){m.nodeValue=i?'':x[1];});}});});}
  put();var n=0,iv=setInterval(function(){put();if(++n>50)clearInterval(iv);},400);
})();

/* 이용 안내·저작권 링크 + 프로그램 페이지 상표 고지 (11-10): 하단 ⓒ 줄 아래에 덧붙이기만 한다. */
(function(){
  var URL='https://gaseolpartner.github.io/calculators/legal.html';
  var PROG=/^\/pages\/(introduction|sale01|purchase|temporarysoftware3d)\/?$/.test(location.pathname);
  function add(){
    var p=document.querySelector('#skinFooterSection .footer_section.copyright p')||[].filter.call(document.querySelectorAll('#skinFooterSection p'),function(e){return /rights? reserved/i.test(e.textContent);})[0];
    if(!p)return false;
    if(document.querySelector('.gp-legal'))return true;
    // 오타 고침(12-07): 홈페이지 빌더 하단 문구 'all right reserved' → 'All rights reserved.'
    p.innerHTML=p.innerHTML.replace(/all right reserved\.?/i,'All rights reserved.');
    var d=document.createElement('p');d.className='gp-legal';
    d.style.cssText='margin-top:6px;font-size:13px;line-height:1.7;color:#444';
    d.innerHTML='<a href="'+URL+'" target="_blank" rel="noopener" style="color:inherit;font-weight:700;text-decoration:underline">이용 안내 · 저작권</a>'+
      ' · <a href="'+URL+'#privacy" target="_blank" rel="noopener" style="color:inherit;font-weight:700;text-decoration:underline">개인정보 안내</a>'+
      (PROG?'<br>AutoCAD, ZWCAD, BricsCAD, GstarCAD, CADian은 각 회사의 상표 또는 등록상표입니다.':'');
    p.parentNode.insertBefore(d,p.nextSibling);
    return true;
  }
  // 빌더가 하단을 다시 그리면 링크 줄이 지워지므로, 한 번 넣고 멈추지 않고 20초 동안 다시 확인함 (12-31)
  add();var n=0,iv=setInterval(function(){add();if(++n>50)clearInterval(iv);},400);
})();

/* 체험판 받기 버튼 아래 안내 (11-15): 버튼을 누르면 모양이 다른 CATS 다운로드 페이지(autocats.co.kr)로 넘어가므로,
   넘어가기 전에 "새 창으로 열림 · CAD만 고르면 됨"과 카톡 채널 추가를 알려 줌. 체험판 버튼이 있는 모든 페이지 공통 */
(function(){
  var DL='autocats.co.kr/seouldream#download',FR='https://pf.kakao.com/_xovuVG';   // 채널 홈(여기서 '채널 추가'). /friend 는 PC에서 로그인 화면으로 바로 넘어가서 쓰지 않음
  var done=false;
  function add(){
    var as=document.querySelectorAll('a.gpp-btn[href*="'+DL+'"],a.gx-b1[href*="'+DL+'"],a.gx-b2[href*="'+DL+'"]'),n=0;
    for(var i=0;i<as.length;i++){
      var row=as[i].parentNode;if(!row||row.getAttribute('data-gpdl')||!as[i].offsetParent)continue;   // 숨겨진 버튼은 건너뜀
      row.setAttribute('data-gpdl','1');
      // 한 페이지에 한 번(첫 버튼) + 맨 아래 마무리 구역에만 — 버튼마다 붙이면 같은 말이 반복됨
      var inEnd=!!(as[i].closest&&as[i].closest('.gpp-end'));if(done&&!inEnd)continue;if(!inEnd)done=true;n++;
      var dark=!!(as[i].closest&&as[i].closest('#gx-hero'));   // 맨 아래 마무리 구역(.gpp-end)은 노란 바탕이라 어두운 글자 (12-31)
      var p=document.createElement('p');p.className='gp-dln';
      p.style.cssText='margin:12px 0 0;font-size:14px;line-height:1.7;color:'+(dark?'#bdbdbd':inEnd?'#3a3a3a':'#666')+';font-family:Pretendard,"Malgun Gothic",sans-serif;word-break:keep-all';
      var lc=dark?'#F2B705':inEnd?'#1b1b1b':'#8a6500';
      p.innerHTML='↗ CATS 다운로드 페이지(autocats.co.kr)가 <b style="color:'+(dark?'#fff':'#1b1b1b')+'">새 창</b>으로 열려요. 쓰는 CAD만 고르면 됩니다.<br>'+
        '<a href="'+FR+'" target="_blank" rel="noopener" style="color:'+lc+';font-weight:800;text-decoration:none;border-bottom:1.5px solid '+lc+'">카톡 채널 추가</a> 해 두면 설치·사용 질문에 바로 답해 드려요.';
      row.parentNode.insertBefore(p,row.nextSibling);
      var a=p.querySelector('a');if(a)a.addEventListener('click',function(){try{window.gtag('event','kakao_friend_click',{where:'trial_note'})}catch(e){}});
      as[i].addEventListener('click',function(){try{window.gtag('event','trial_download_click',{page:location.pathname})}catch(e){}});
    }
    return n;
  }
  var t=0,iv=setInterval(function(){add();if(++t>40)clearInterval(iv);},300);add();
})();

/* 푸터: 통신판매업 신고번호가 비어 있으면 "[통신판매업신고]" 빈 칸 숨김 */
(function(){
  function hide(){
    var ls=document.querySelectorAll('li.co_regist_link'),n=0;
    for(var i=0;i<ls.length;i++){
      var t=(ls[i].textContent||'').replace(/[\s\[\]]/g,'');
      if(t==='통신판매업신고'||t===''){ls[i].style.setProperty('display','none','important');n++;}
    }
    return n;
  }
  var t=0,iv=setInterval(function(){hide();if(++t>20)clearInterval(iv);},500);hide();
})();

/* 체험판 받기를 누른 뒤 안내 창 (11-23): 다운로드 페이지는 새 창으로 열리고, 이 페이지로 돌아오면
   "설치 막히면 카톡으로 화면만 보내 주세요" 안내가 떠 있게 함. 한 번 닫으면 같은 창(세션)에서는 다시 안 뜸 */
(function(){
  var KC='https://pf.kakao.com/_xovuVG/chat',K='gp-dlhelp';
  function seen(){try{return sessionStorage.getItem(K)==='1'}catch(e){return false}}
  function mark(){try{sessionStorage.setItem(K,'1')}catch(e){}}
  function ev(n,p){try{window.gtag('event',n,p||{})}catch(e){}}
  function show(){
    if(seen()||document.getElementById('gp-dlh'))return;mark();
    var st=document.createElement('style');
    st.textContent='#gp-dlh{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45);font-family:Pretendard,"Malgun Gothic",sans-serif}'
    +'#gp-dlh .b{background:#fff;width:100%;max-width:520px;border-radius:20px 20px 0 0;padding:26px 22px 22px;box-shadow:0 -10px 40px rgba(0,0,0,.2);word-break:keep-all}'
    +'@media (min-width:700px){#gp-dlh{align-items:center}#gp-dlh .b{border-radius:20px}}'
    +'#gp-dlh h3{margin:0 0 8px;padding-right:26px;font-size:21px;font-weight:800;color:#1b1b1b;line-height:1.4}#gp-dlh p{margin:0 0 18px;font-size:15px;line-height:1.7;color:#555}'
    +'#gp-dlh .s{display:flex;gap:8px;margin:0 0 18px;padding:0;list-style:none}#gp-dlh .s li{flex:1;background:#F6F6F4;border-radius:12px;padding:10px 8px;font-size:13px;line-height:1.45;color:#333;text-align:center}#gp-dlh .s b{display:block;color:#1b1b1b;font-size:14px}'
    +'#gp-dlh a{display:block;text-align:center;text-decoration:none!important;border-radius:12px;padding:14px;font-size:16px;font-weight:800;margin-top:8px}'
    +'#gp-dlh .k{background:#FEE500;color:#1b1b1b!important}#gp-dlh .v{background:#1b1b1b;color:#fff!important}'
    +'#gp-dlh .x{position:absolute;right:14px;top:10px;background:none;border:0;font-size:26px;color:#999;cursor:pointer;line-height:1}#gp-dlh .b{position:relative}'
    +'#gp-dlh .c{display:block;margin:12px auto 0;background:none;border:0;color:#888;font-size:14px;cursor:pointer;font-family:inherit}';
    document.head.appendChild(st);
    var d=document.createElement('div');d.id='gp-dlh';d.setAttribute('role','dialog');d.setAttribute('aria-label','체험판 설치 안내');
    d.innerHTML='<div class="b"><button type="button" class="x" aria-label="닫기">×</button>'
     +'<h3>체험판 설치, 막히면 바로 도와드려요</h3>'
     +'<p>새 창에서 쓰는 CAD에 맞는 파일을 받아 설치하면 됩니다. 설치나 코드 입력이 안 되면 <b>카톡으로 화면 사진만</b> 보내 주세요.</p>'
     +'<ul class="s"><li><b>① 설치</b>CAD별 파일 받기</li><li><b>② 20일 무료</b>그 뒤엔 하루 5회</li><li><b>③ 연습 #1</b>10분 따라 하기</li></ul>'
     +'<a class="k" href="'+KC+'" target="_blank" rel="noopener">카톡으로 설치 도움 받기</a>'
     +'<a class="v" href="https://youtube.com/shorts/WAHK4hAjn0E" target="_blank" rel="noopener">▶ 설치 영상 보기 (57초)</a>'
     +'<a class="v" style="background:#F2B705;color:#1b1b1b!important" href="https://www.youtube.com/watch?v=ncQcwocUdTE" target="_blank" rel="noopener">▶ 설치 후 연습 #1 따라 하기</a>'
     +'<button type="button" class="c">닫기</button></div>';
    document.body.appendChild(d);ev('trial_help_show',{page:location.pathname});
    function close(){d.remove();}
    d.addEventListener('click',function(e){if(e.target===d)close();});
    d.querySelector('.x').addEventListener('click',close);d.querySelector('.c').addEventListener('click',close);
    d.querySelector('.k').addEventListener('click',function(){ev('kakao_click',{where:'trial_help'});});
    [].forEach.call(d.querySelectorAll('.v'),function(a,i){a.addEventListener('click',function(){ev('youtube_click',{where:'trial_help',video:i?'practice1':'install'});});});
    document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k);}});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="autocats.co.kr/seouldream"]');if(!a)return;
    if(!/download/.test(a.href))return;   // 매뉴얼 링크 등은 제외
    setTimeout(show,400);
  },true);
})();

/* 고객지원(자료·공지): 공지 목록이 2024~2025년 글뿐이라 멈춘 것처럼 보임 → 목록 바로 위에 최신 소식 줄 (11-24)
   새 버전·영상이 나오면 아래 NEWS 에 한 줄 추가 (최신이 위, 3줄까지 보임) */
(function(){ // 12-07: 이 묶음이 바깥에 있어서 P·wait·css 가 없다는 오류로 멈추고, 그 아래(견적 요청 버튼 등)까지 안 돌던 것 → 따로 감쌈
var P=location.pathname.replace(/\/+$/,'');
function wait(test,fn,n){n=n||0;var el=test();if(el)return fn(el);if(n<60)setTimeout(function(){wait(test,fn,n+1)},250);}
var CSS={};function css(id,t){CSS[id]=t;}
function st(id){var e=document.createElement('style');e.className=id;e.textContent=CSS[id];return e;}
if(P==='/pages/support2'){
  var NEWS=[
    ['2026-12-24','CATS 가설재 1.6.3 업데이트 · 평면만 그리면 제출 도면 세트까지','https://www.youtube.com/watch?v=1d6esJf7M3c'],
    ['2026-11-18','연습 #7 시스템 트러스 배치 영상','https://www.youtube.com/watch?v=MXKmnAN_UgA'],
    ['2026-11-16','CATS 가설재 1.5.9 업데이트 · 막히면 이유와 해결 방법까지','https://www.youtube.com/watch?v=Lj7FXrdEmSQ']
  ];
  css('gpnw-css','#gpnw{max-width:1140px;margin:0 auto 18px;padding:16px 20px;box-sizing:border-box;background:#FFF8E1;border:1px solid #F2D27A;border-radius:12px;font-family:Pretendard,"Malgun Gothic",sans-serif}'+
    '#gpnw b.t{display:block;font-size:15px;color:#1B1B1B;margin:0 0 8px}#gpnw a{display:flex;gap:12px;padding:6px 0;color:#2B2B2B;text-decoration:none;font-size:15px;line-height:1.5}#gpnw a:hover span{text-decoration:underline}'+
    '#gpnw time{flex:none;color:#8A6D00;font-weight:700;font-size:14px}#gpnw .all{display:inline-block;margin-top:6px;font-weight:800;color:#1B1B1B}'+
    '@media(max-width:700px){#gpnw{margin:0 16px 16px}#gpnw a{flex-direction:column;gap:0}}');
  wait(function(){var t=[].filter.call(document.querySelectorAll('table'),function(x){return /작성자/.test(x.textContent)&&/작성일/.test(x.textContent)})[0];return t},function(t){
    if(document.getElementById('gpnw'))return;
    var box=t.closest('.module_container')||t.closest('div')||t;
    var d=document.createElement('div');d.id='gpnw';
    d.innerHTML='<b class="t">최신 소식</b>'+NEWS.slice(0,3).map(function(n){return '<a href="'+n[2]+'" target="_blank" rel="noopener"><time>'+n[0].slice(5).replace('-','/')+'</time><span>'+n[1]+'</span></a>'}).join('')+
      '<a class="all" href="https://www.autocats.co.kr/seouldream#download" target="_blank" rel="noopener">버전별 업데이트 내역·패치노트 전체 보기 →</a>';
    d.appendChild(st('gpnw-css'));
    box.parentNode.insertBefore(d,box);
  });
}
})();


/* 12-06: '견적 요청' 버튼은 앱 소개(/welcome)를 한 번 더 거치지 않고 요청서(/new-request)로 바로.
   요청서는 로그인 없이 먼저 쓰고, 제출할 때 카카오 로그인. (홈페이지 빌더 글의 링크도 누를 때 바꿈) */
(function(){
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="gaseolpartner.vercel.app/welcome"]');if(!a)return;
    if(!/요청/.test(a.textContent||''))return;
    a.href='https://gaseolpartner.vercel.app/new-request?from=site';
  },true);
})();

/* 휴대폰에서 화면이 좌우로 5px 흔들리던 것 (12-07): 하단 메뉴 줄(.fnb_area)이 음수 여백 때문에 화면보다 넓었음. 넘친 부분만 잘라낸다. 모든 페이지 공통 */
(function(){
  function fix(){var f=document.getElementById('skinFooterSection');if(!f)return false;f.style.overflowX='hidden';f.style.overflowX='clip';return true;}
  if(!fix()){var n=0,iv=setInterval(function(){if(fix()||++n>50)clearInterval(iv);},200);}
})();

/* 12-15: 클릭엔 SNS·푸터 카카오 링크가 http:// 로 저장돼 있어 보안 경고가 남음 → https 로 바꿔 줌 */
(function(){function fx(){[].forEach.call(document.querySelectorAll('a[href^="http://pf.kakao.com"]'),function(a){a.href=a.href.replace(/^http:/,'https:');});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fx);else fx();window.addEventListener('load',function(){fx();setTimeout(fx,2000);});})();
/* 왼쪽 아래 카톡 버튼(#gp-fabx, 클릭엔 직접 코드)의 이모지 빼기 — 디자인 정리(12-23) */
(function(){function f(){var a=document.getElementById('gp-fabx');if(!a)return;var w=document.createTreeWalker(a,4),n;while(n=w.nextNode()){var t=n.nodeValue.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?\s*/gu,'');if(t!==n.nodeValue)n.nodeValue=t;}}
document.addEventListener('DOMContentLoaded',f);window.addEventListener('load',function(){f();setTimeout(f,2000);});})();


/* 사이트 전체 정리 (2026-12-26 점검) */
(function(){
  var P=location.pathname.replace(/\/+$/,'');
  // 1) 맨 아래: 회색 바탕·흰 글씨 → 흰 바탕·진한 글씨 (비교견적 앱·무료 도구와 같게)  2) 휴대폰: 떠 있는 버튼이 글자를 가리지 않게
  var s=document.createElement('style');s.id='gp-tidy-css';
  s.textContent='#skinFooterSection,#skinFooterSection .footer_module{background:#fff!important}#skinFooterSection .footer_module{border-top:1px solid #e3e3e3}'+
    '#skinFooterSection a,#skinFooterSection p,#skinFooterSection span,#skinFooterSection li{color:#444!important}#skinFooterSection .fnb>li>a{color:#222!important;font-weight:700}'+
    '#skinFooterSection .copyright p{color:#666!important}'+
    '@media(max-width:900px){.level1_bnr_wrap{display:none!important}#gp-fabx{left:auto!important;right:14px!important;transition:opacity .2s,transform .2s}#gp-fabx.gp-away{opacity:0!important;pointer-events:none!important;transform:translateY(16px)}}';
  document.head.appendChild(s);
  // 카톡 버튼: 첫 화면에 같은 버튼이 이미 보이면 숨기고, 아래로 읽는 중에는 비켜 있다가 위로 올리면 다시 나온다
  var y0=window.pageYOffset;
  function fab(){var a=document.getElementById('gp-fabx');if(!a)return;var y=window.pageYOffset;
    if(y<300)a.classList.toggle('gp-away',twin(a));else if(y>y0+4)a.classList.add('gp-away');else if(y<y0-4)a.classList.remove('gp-away');y0=y;}
  function twin(a){return [].some.call(document.querySelectorAll('a[href*="pf.kakao.com"]'),function(x){if(x===a||a.contains(x))return false;var r=x.getBoundingClientRect();return r.width>40&&r.height>20&&r.top>=60&&r.bottom<=innerHeight;})||over(a);}
  function over(a){var w=a.offsetWidth,h=a.offsetHeight,R=innerWidth-14,B=innerHeight-(parseFloat(getComputedStyle(a).bottom)||14); // 버튼 자리에 글자·버튼이 있으면 비켜 있음
    return [].some.call(document.querySelectorAll('#skinMainSection a,#skinMainSection button,#skinMainSection p,#skinMainSection h1,#skinMainSection h2,#skinMainSection h3'),function(x){if(x===a||a.contains(x)||!x.textContent.trim())return false;var r=x.getBoundingClientRect();return r.width>0&&r.height>0&&r.right>R-w&&r.left<R&&r.bottom>B-h&&r.top<B;});}
  window.addEventListener('scroll',fab,{passive:true});
  // 3) 게시글에 'http://https://…' 로 두 번 붙은 주소 고침 (연습 #1 자료받기)
  var LEGAL='https://gaseolpartner.github.io/calculators/legal.html';
  function links(){[].forEach.call(document.querySelectorAll('a[href^="http"]'),function(a){
    var h=a.getAttribute('href'),n=h.replace(/^https?:\/\/[\u200b\s]*(?:%E2%80%8B)*(https?):?\/\//i,'$1://');if(n!==h)a.setAttribute('href',n);
    // 지워진 원드라이브 폴더(이용약관·사용 설명서·148번 글) → 지금 열리는 주소로 (12-31). CATS 이용약관 전문이 올라오면 LEGAL 을 그 주소로 바꿀 것
    if(n.indexOf('EqwLJUw1wZtEqXd9bLf2v98BUX8G_uoXIu3KdcUyY1VReg')>-1){var t=a.textContent;if(!t.trim())return;   // 그림만 있는 원래 링크는 그대로 두고, 화면에 보이는 '바로가기' 칸만
      if(/약관/.test(t)){a.setAttribute('href',LEGAL);word(a,'이용약관','이용 안내 · 저작권');}
      else if(/설명서/.test(t)){a.setAttribute('href','https://www.autocats.co.kr/seouldream/manual');word(a,'프로그램 샘플 & 사용 설명서','프로그램 사용 설명서');}
      else{a.setAttribute('href','https://www.autocats.co.kr/seouldream#download');if(/1drv\.ms/.test(t))a.textContent='CATS 다운로드·사용 설명서 페이지 열기 →';}
      a.setAttribute('target','_blank');a.setAttribute('rel','noopener');}});}
  // 4) 3D 자동화 설계: 시험 중·판매 안 함 → 받기 버튼 대신 '카톡으로 문의' (12-26 성훈 결정). 써 보고 싶은 사람은 관리자에게 문의
  function word(root,from,to){if(!root)return;var w=document.createTreeWalker(root,4),n;while(n=w.nextNode()){if(n.nodeValue.indexOf(from)>-1)n.nodeValue=n.nodeValue.replace(from,to);}}
  function dl(){if(P==='/pages/temporarysoftware3d')[].forEach.call(document.querySelectorAll('#skinMainSection a[href*="1drv.ms"],#skinMainSection a[href*="onedrive"]'),function(a){
      a.setAttribute('href','https://pf.kakao.com/_xovuVG/chat');a.setAttribute('target','_blank');a.setAttribute('rel','noopener');
      word(a,'다운로드','써 보고 싶다면 카톡 문의');word(a,'\u2B07\uFE0F','');});
    // 구조검토 페이지: 떠 있는 카톡 버튼 글자를 '도면 보내기'로 (이사회 12-26, 작게 시험)
    if(P==='/pages/structureatuntroduction')word(document.getElementById('gp-fabx'),'카톡 문의','도면 보내기');}
  // 5) 저작권 문구
  function copy(){[].forEach.call(document.querySelectorAll('#skinFooterSection .copyright p,#skinFooterSection .copyright,#skinFooterSection p,#skinFooterSection span'),function(e){if(e.children.length)return;var t=e.textContent.replace(/all rights? reserved/i,'All rights reserved');if(t!==e.textContent)e.textContent=t;});}
  function run(){links();dl();copy();fab();}
  var n=0,iv=setInterval(function(){run();if(++n>50)clearInterval(iv);},300);run();
})();
