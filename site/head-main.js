/* 가설파트너 홈페이지 head 의 <script id="gp-main-js"> 내용 그대로 (11-02 이동). 고치면 github에 올리면 10분 안에 반영. 원본 백업: 08 폴더 gp-head-footer-backup.json */
(function(){
if(location.pathname!=='/'&&location.pathname!=='')return;
var KAKAO='https://pf.kakao.com/_xovuVG/chat';
var CSS=''
+'.gp-wrap{max-width:1180px;margin:0 auto;padding:0 24px;box-sizing:border-box}'
+'.gp-hero{position:relative;overflow:hidden;background:linear-gradient(180deg,#fff 0%,#f5f5f2 100%);padding:76px 0 64px;text-align:center}'
+'.gp-hero:before{content:"";position:absolute;inset:0;background-image:linear-gradient(#e8e8e8 1px,transparent 1px),linear-gradient(90deg,#e8e8e8 1px,transparent 1px);background-size:34px 34px;opacity:.6;-webkit-mask-image:radial-gradient(ellipse at 50% 30%,#000 0%,transparent 70%);mask-image:radial-gradient(ellipse at 50% 30%,#000 0%,transparent 70%)}'
+'.gp-hero .gp-wrap{position:relative}.gp-hero,.gp-c,.gp-end{word-break:keep-all}.gp-m{display:none}'
+'.gp-eye{display:inline-block;font-size:15px;font-weight:700;color:#8a6a00;background:#fff4cc;border:1px solid #f2d36b;padding:6px 14px;border-radius:999px}'
+'.gp-h1{font-size:52px;line-height:1.25;font-weight:800;color:#1b1b1b;letter-spacing:-1.8px;margin:22px 0 18px}'
+'.gp-mark{position:relative;white-space:nowrap;z-index:0}'
+'.gp-mark:after{content:"";position:absolute;left:-6px;right:-6px;bottom:6px;height:20px;background:#F2B705;opacity:.55;z-index:-1;transform:scaleX(0);transform-origin:left;animation:gpMark .9s .6s cubic-bezier(.2,.8,.2,1) forwards}'
+'@keyframes gpMark{to{transform:scaleX(1)}}'
+'.gp-sub{font-size:21px;line-height:1.65;color:#555;margin:0 auto 30px;max-width:640px}'
+'.gp-btns{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}'
+'.gp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:15px 26px;border-radius:10px;font-size:17px;font-weight:800;text-decoration:none!important;transition:transform .15s,box-shadow .15s;box-sizing:border-box}'
+'.gp-btn:hover{transform:translateY(-2px)}'
+'.gp-btn-y{background:#F2B705;color:#1b1b1b!important;box-shadow:0 8px 20px rgba(242,183,5,.35)}'
+'.gp-btn-d{background:#1b1b1b;color:#fff!important}'
+'.gp-btn-w{background:#fff;color:#1b1b1b!important;border:1.5px solid #e8e8e8}'
+'.gp-svc{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:56px;text-align:left}'
+'.gp-c{position:relative;display:flex;flex-direction:column;background:#fff;border:1px solid #e8e8e8;border-radius:18px;padding:28px 24px 24px;text-decoration:none!important;color:inherit;transition:transform .2s,box-shadow .2s,border-color .2s}'
+'.gp-c:hover{transform:translateY(-6px);box-shadow:0 18px 36px rgba(0,0,0,.09);border-color:#F2B705}'
+'.gp-c .gp-ic{width:52px;height:52px;border-radius:14px;background:#1b1b1b;display:flex;align-items:center;justify-content:center}'
+'.gp-c .gp-ic svg{width:28px;height:28px;stroke:#F2B705;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
+'.gp-tag{position:absolute;top:26px;right:22px;font-size:13px;font-weight:700;padding:4px 10px;border-radius:999px;background:#f5f5f2;color:#555}'
+'.gp-tag.free{background:#e7f6ec;color:#1b8a4a}'
+'.gp-c h3{font-size:21px;font-weight:800;color:#1b1b1b;margin:20px 0 8px;letter-spacing:-.5px;line-height:1.35}'
+'.gp-c p{font-size:15px;line-height:1.6;color:#555;margin:0 0 14px}'
+'.gp-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}'
+'.gp-chips span{font-size:13px;font-weight:600;color:#555;background:#f5f5f2;border-radius:6px;padding:4px 8px}'
+'.gp-chips .gp-chip-go{background:#1B1B1B;color:#F2B705;cursor:pointer}.gp-chips .gp-chip-go:hover{background:#000;text-decoration:underline}'
+'.gp-go{margin-top:auto;font-size:15px;font-weight:800;color:#1b1b1b;display:flex;align-items:center;gap:6px}'
+'.gp-go i{font-style:normal;transition:transform .2s}.gp-c:hover .gp-go i{transform:translateX(4px)}'
+'.gp-end{text-align:center;background:#F2B705;padding:60px 0}'
+'.gp-end h2{font-size:32px;font-weight:800;color:#1b1b1b;margin:0 0 10px;letter-spacing:-1px}.gp-end p{font-size:17px;color:#1b1b1b;margin:0 0 26px}'
+'.gp-end .gp-btn-w{border-color:#1b1b1b;background:transparent}'
+'.gp-card-desc{display:block;font-size:15px!important;font-weight:500!important;color:#555!important;margin-top:6px;line-height:1.45}'
+'.gp-up{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s ease}.gp-up.gp-in{opacity:1;transform:none}'
+'.gp-svc .gp-up:nth-child(2){transition-delay:.08s}.gp-svc .gp-up:nth-child(3){transition-delay:.16s}.gp-svc .gp-up:nth-child(4){transition-delay:.24s}'
+'#skinMainSection>.skin_block.gp-hide,#skinMainSection>div.skin_block:nth-of-type(1),#skinMainSection>div.skin_block:nth-of-type(3){display:none!important}'
+'.gp-hero .gp-up{opacity:1;transform:none;animation:gpIn .7s ease both}.gp-svc .gp-c.gp-up{animation-delay:.15s}@keyframes gpIn{from{opacity:0;transform:translateY(20px)}}'
+'#skinMainSection>div.skin_block:nth-of-type(2) .module_wrap{max-width:1228px!important;width:100%!important}'
+'#skinMainSection>div.skin_block:nth-of-type(2) ul.profile_introduce_content{max-width:none!important}'
+'#skinMainSection>div.skin_block:nth-of-type(2) ul.profile_info_content{max-width:1180px!important;width:100%!important;gap:16px!important;align-items:stretch!important}'
+'#skinMainSection>div.skin_block:nth-of-type(2) li.profile_link{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:16px;text-align:left!important;min-height:0!important;padding:22px!important;border-radius:16px!important;word-break:keep-all}'
+'#skinMainSection>div.skin_block:nth-of-type(2) li.profile_link .image{display:none!important}'
+'#skinMainSection>div.skin_block:nth-of-type(2) li.profile_link .subject{flex:1;margin:0!important;font-size:17px!important;font-weight:800!important;color:#1b1b1b!important;text-align:left!important;line-height:1.35}'
+'#skinMainSection>div.skin_block:nth-of-type(2) li.profile_link:after{content:"→";margin-left:auto;font-weight:800;color:#bbb;transition:transform .2s,color .2s}'
+'#skinMainSection>div.skin_block:nth-of-type(2) li.profile_link:hover:after{color:#1b1b1b;transform:translateX(4px)}'
+'.gp-qi{flex:none!important;width:48px!important;height:48px!important;border-radius:13px;background:#1b1b1b;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;margin:0!important}'
+'.gp-qi svg{display:block;width:26px!important;height:26px!important;stroke:#F2B705;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
+'.gp-yt-cap{display:block;text-align:center;font-size:15px;font-weight:600;color:#1b1b1b;margin-top:10px;word-break:keep-all}'
+'.gp-h2{text-align:center;font-size:32px;font-weight:800;color:#1b1b1b;letter-spacing:-1px;margin:16px 0 10px}.gp-h2s{text-align:center;font-size:17px;color:#555;margin:0 0 36px;word-break:keep-all}'
+'.gp-sim2{background:#1b1b1b;padding:72px 0}.gp-sim2 .gp-wrap{display:block;text-align:left}.gp-sim2 .gp-h2{color:#fff!important}.gp-sim2 .gp-h2s{color:#bbb!important}.gp-sim2 .gp-btns{justify-content:flex-start;margin-top:22px}.gp-s2v{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:14px;margin-top:32px}.gp-s2v .gp-shn{color:#fff;font-size:13px}@media (max-width:900px){.gp-s2v{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.gp-s2v .gp-shc{flex:0 0 42%;scroll-snap-align:start}}'
+'.gp-sh{background:#fff;padding:80px 0;text-align:center}'
+'.gp-shl{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;text-align:left}'
+'.gp-shc{display:block;text-decoration:none!important;color:inherit}'
+'.gp-sht{position:relative;display:block;aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:#1b1b1b;box-shadow:0 10px 24px rgba(0,0,0,.12)}'
+'.gp-sht img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s}.gp-shc:hover .gp-sht img{transform:scale(1.04)}'
+'.gp-sht i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-style:normal;font-size:21px;display:flex;align-items:center;justify-content:center}'
+'.gp-shc b{display:inline-block;margin-top:12px;font-size:13px;font-weight:800;color:#8a6a00;background:#fff4cc;border-radius:6px;padding:2px 8px}'
+'.gp-shn{display:block;margin-top:6px;font-size:15px;font-weight:700;color:#1b1b1b;line-height:1.4;word-break:keep-all}'
+'.gp-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:24px;align-items:center;text-align:left}.gp-top .gp-btns{justify-content:flex-start}.gp-top .gp-sub{margin-left:0}'
+'.gp-stage{position:relative;aspect-ratio:1/0.86;touch-action:pan-y}.gp-stage svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;transition:transform .25s ease-out;will-change:transform}'
+'.gp-stage .gp-stag{position:absolute;font-size:13px;font-weight:700;color:#1b1b1b;background:#fff;border:1.5px solid #1b1b1b;border-radius:6px;padding:3px 8px;transition:transform .25s ease-out;white-space:nowrap}.gp-stage .gp-stag.y{background:#F2B705}'
+'@media (max-width:860px){.gp-top{grid-template-columns:1fr;text-align:center}.gp-top .gp-btns{justify-content:center}.gp-top .gp-sub{margin-left:auto}.gp-stage{order:-1;max-width:420px;width:100%;margin:0 auto}}'
+'@media (prefers-reduced-motion:reduce){.gp-stage svg,.gp-stage .gp-stag{transition:none;transform:none!important}}'
+'@media (max-width:1000px){.gp-svc{grid-template-columns:1fr 1fr}}'
+'@media (max-width:640px){.gp-sh{padding:52px 0}.gp-sim2{padding:52px 0}.gp-sim2 .gp-wrap{grid-template-columns:1fr;gap:26px}.gp-h2{font-size:21px}.gp-shl{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 24px;gap:12px;margin:0 -24px;padding:0 24px 6px}.gp-shc{flex:0 0 44%;scroll-snap-align:start}.gp-shn{font-size:15px}#skinMainSection>div.skin_block:nth-of-type(2) li.profile_link{padding:16px 18px!important}#skinMainSection>div.skin_block:nth-of-type(2) li.profile_link .subject{font-size:17px!important}}'
+'@media (max-width:640px){.gp-m{display:inline}.gp-sub br{display:none}.gp-hero{padding:44px 0 44px}.gp-h1{font-size:32px;letter-spacing:-1px}.gp-mark:after{height:13px;bottom:4px}.gp-sub{font-size:15px}.gp-btn{flex:1;padding:14px 12px;font-size:15px}.gp-svc{grid-template-columns:1fr;gap:12px;margin-top:36px}.gp-c{padding:22px 20px 20px}.gp-c h3{font-size:21px;margin-top:14px}.gp-tag{top:22px}.gp-end{padding:46px 0}.gp-end h2{font-size:21px}}'
+'@media (prefers-reduced-motion:reduce){.gp-up{opacity:1;transform:none;transition:none}.gp-mark:after{animation:none;transform:none}}';
var IC={
cad:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12V8M11 12V8M15 12V8M6 8h12"/></svg>',
str:'<svg viewBox="0 0 24 24"><path d="M3 6h18M3 18h18M6 6v12M18 6v12M6 6l12 12M18 6L6 18"/></svg>',
quo:'<svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>',
sup:'<svg viewBox="0 0 24 24"><path d="M4 11h16v9H4zM2 7h20v4H2zM12 7v13M12 7c-2-4-6-4-6-1.5S10 7 12 7zM12 7c2-4 6-4 6-1.5S14 7 12 7z"/></svg>'};
function card(href,ic,tag,free,title,desc,chips,go){
 return '<a class="gp-c gp-up" href="'+href+'"><span class="gp-ic">'+IC[ic]+'</span><span class="gp-tag'+(free?' free':'')+'">'+tag+'</span><h3>'+title+'</h3><p>'+desc+'</p>'
 +(chips?'<div class="gp-chips">'+chips.map(function(c){return typeof c==='string'?'<span>'+c+'</span>':'<span class="gp-chip-go" role="link" tabindex="0" data-href="'+c[1]+'">'+c[0]+'</span>';}).join('')+'</div>':'')
 +'<span class="gp-go">'+go+' <i>→</i></span></a>';}
var CH='https://www.youtube.com/@%EA%B0%80%EC%84%A4%ED%8C%8C%ED%8A%B8%EB%84%88';
var SHORTS=[['HKBu94u6MBk','#64','널빤지 끝을 밟았을 뿐인데 솟구쳤다?'],['3SnY_29XoE4','#63','옥상 위 아찔한 계단, 몇 개나 설치해야 할까?'],['1xxtvCpzXZY','#62','통로가 너무 넓어지면 벌어지는 아찔한 일?'],['spOnQBDIp34','#61','발판에 적어 붙이는 숫자의 비밀']];
var SIMS=[['Ra-hVrZeflw','#01','태풍이 오면 비계는 몇 m/s에서 넘어갈까?','2026-10-30'],['M4kqpxK1Ts4','#02','동바리 하나 빠지면 어떻게 될까?','2026-10-30'],['n6T27Nxbudk','#03','깔목 하나 안 깔면 비계가 넘어진다?','2026-10-31'],['YXc45cpLtHU','#04','벽이음부터 떼면 비계가 어떻게 될까?','2026-10-31'],['QfZeAQIvPAY','#05','이동식 비계, 19kg 힘에 넘어진다?','2026-10-31'],['aZPiIAzsTwM','#06','콘크리트를 한 곳에 몰아 부으면?','2026-10-31'],['tWwOpNq-pKs','#07','빨리 부으면 거푸집이 터진다?','2026-10-31'],['z84b4Q-qzOw','#08','와이어를 벌리면 왜 끊어질까?','2026-10-31'],
 ['E77qaPkVzqo','#09','방음패널 달면 비계가 넘어간다?','2026-11-02'],['suvS1gqjRRo','#10','슬래브 위에 철근 다발 쌓아 두면?','2026-11-02'],['v7Un9qVjPII','#11','폼타이 간격 넓히면 거푸집이 터진다?','2026-11-04'],['N3X2cPDauxE','#12','4줄로 걸었으니 안전할까?','2026-11-04'],['DcS5NThGb_A','#13','벽이음 3개가 빠져 있으면?','2026-11-05'],['cY0By5FCwzQ','#14','두꺼운 슬래브에 파이프서포트를 쓰면?','2026-11-05'],['35KlOzyN6M8','#15','고유동 콘크리트는 천천히 부어도 위험?','2026-11-06'],['ZmuO2AH0V7s','#16','수평재 하나 빼면 동바리가 버틸까?','2026-11-06'],['QSigMg4IFu4','#17','3.5m 넘는 파이프서포트, 수평연결재 없이 쓰면?','2026-11-09'],
 ['L9cIFpj2Sfg','#18','중간난간대 하나 없으면 어떻게 될까?','2026-11-07'],['zmjLghHZzAI','#19','벽이음 간격을 넓히면 어떻게 될까?','2026-11-08'],['-nvy2i64W5k','#20','발끝막이판이 없으면 어떻게 될까?','2026-11-08'],['6XmhZpiU0ig','#21','잠깐 뗀 안전난간, 안 달아 두면?','2026-11-09'],
 ['JswhEZN8_iQ','#22','동바리 간격을 넓히면 어떻게 될까?','2026-11-10'],['cZDxqD4L0WY','#23','같은 속도로 부어도 추운 날은 위험?','2026-11-11'],['on-UgdPScKE','#24','갱폼 고정볼트를 먼저 풀면 어떻게 될까?','2026-11-12'],['ntX9fPLLo-c','#25','비계를 더 높이 세우면 어떻게 될까?','2026-11-13'],['xIZv0WIUbA8','#26','슬래브가 두꺼운 곳도 같은 간격으로 받치면?','2026-11-14'],
 ['dRpJlodSqQ4','#27','발판을 고정 안 하면 끝을 밟을 때 어떻게 될까?','2026-11-15'],['XhnGdUOYGAw','#28','개구부 덮개를 고정 안 하면 어떻게 될까?','2026-11-16'],['nHZf7lHp7l8','#29','낙하물방지망을 짧게 내밀면 어떻게 될까?','2026-11-17'],['7zVZmTJymiA','#30','갱폼 케이지에 탄 채로 인양하면?','2026-11-18'],
 ['ag-2oFOyH4M','#31','발판 틈이 넓으면 놓친 공구는 어디로 갈까?','2026-11-19'],
 ['X1POWBzi-vI','#32','낙하물방지망을 한 단 건너뛰면 어떻게 될까?','2026-11-20'],
 ['NyPqBAvYzsc','#33','개구부 덮개를 치워 두면 어떻게 될까?','2026-11-21'],
 ['-TLTSyXrhXA','#34','낙하물방지망을 세워서 달면 어떻게 될까?','2026-11-22'],
 ['faj68SfZT_o','#35','빨리 붓기만 해도 거푸집이 터질까?','2026-11-23'],
 ['fcTGxaUEmmI','#36','작업만 바꿨는데 비계가 넘어진다?','2026-11-24'],
 ['UTGLpF4zLfw','#37','갱폼 훅을 먼저 풀면 어떻게 될까?','2026-11-25'],
 ['LsVXnIMMNB8','#38','발판 틈 3cm면 다 막을 수 있을까?','2026-11-26'],
 ['cV74rJecNpk','#39','말비계 끝에 서면 어떻게 될까?','2026-11-27'],
 ['qEgq9Wx3Eio','#40','훅 해지장치를 떼어 내면 어떻게 될까?','2026-11-28'],
 ['oEomd07QIao','#41','말비계 보조부재, 빼도 될까?','2026-11-29'],
 ['YQMrFEQ5RZo','#42','폼타이 하나 빠뜨리면 어떻게 될까?','2026-11-30'],
 ['uivj9NxeJXQ','#43','낙하물방지망을 비계에서 띄워 달면?','2026-12-01'],
 ['bIa23RJXioM','#44','개구부를 얇은 판으로 덮어 두면?','2026-12-02'],
 ['JzivObpRobk','#45','발판 폭이 좁으면 자재 들고 건널 수 있을까?','2026-12-03'],
 ['HAnuAGJ5qcI','#46','낙하물방지망 이음을 안 겹치면?','2026-12-04'],
 ['n5OpsFoeZmA','#47','비 온 다음 날 14m 비계, 점검 없이 쓰면 넘어간다','2026-12-05'],
 ['PA9_pfHEZQc','#48','시간당 4m 타설, 감시자 없으면 거푸집이 터진다','2026-12-06'],
 ['jfhxsj3oGj4','#49','방호 선반과 방지망, 출입구 위에 무엇을 달까','2026-12-07'],
 ['U7UA2pZ9-9M','#50','A형 사다리에서 옆으로 손 뻗다 추락하는 이유','2026-12-08'],
 ['JYeMjkfgwFo','#51','표시 없는 개구부 덮개, 치워 가면 3m 추락','2026-12-09'],
 ['gjGJw14Efwg','#52','경사 24도 가설통로, 미끄럼막이 있고 없고','2026-12-10'],
 ['IcJDDPAhWBI','#53','말비계 60도로 벌리면 고무 받침도 미끄러진다','2026-12-11'],
 ['e0znnAJ-mqQ','#54','2톤 자재 비스듬히 끌어 올리면 옆 작업자를 친다','2026-12-12'],
 ['w3FhUNShcuI','#55','철근 6m 한 줄 걸이, 들어 올리면 생기는 일','2026-12-13'],
 ['Mm6gHEFfLf8','#56','작업발판에 자재 둘 때는 60cm 이상인 이유','2026-12-14'],
 ['Qacmx5Jnblc','#57','10도 기운 바닥, 말비계 안쪽에 서도 넘어진다','2026-12-15'],
 ['YaUNdr0BT9g','#58','5m 위로 던진 망치, 놓치면 시속 35km','2026-12-16'],
 ['pCHobQEOyNA','#59','받침 없는 사다리 발, 2.9m 높이에서 미끄러짐','2026-12-17'],
 ['jb2XgqY9Ef0','#60','버팀목 없는 거푸집, 초속 3.6m 바람에 넘어진다','2026-12-18'],
 ['doAbt0ZvUwc','#61','30도 경사로는 마른 날에도 미끄러진다','2026-12-19'],
 ['X6YsvTQMMIY','#62','사람용 개구부 덮개, 대차 800kg에 부러진다','2026-12-20'],['F2Awa4nuG7c','#63','30m에서 던진 각재, 방지망 밖 7.4m로','2026-12-21'],['vIzvPsMM6k8','#64','발판 20cm 지켰는데 5m 추락한 이유','2026-12-22'],['3eacPkkVGwo','#65','가스통 4개를 줄 하나로 매달면 생기는 일','2026-12-23'],['fvnYre-ffcM','#66','1.8m 말비계 위 말통, 2.25m에서 추락','2026-12-24'],['u0rEprQIf24','#67','타워크레인은 처음부터 그 높이로 세우지 않습니다','2026-12-25'],['kin4P7SpmmU','#68','공사장 울타리 높이는 아무렇게나 정하지 않습니다','2026-12-26'],['Ue-jikzK_As','#69','땅을 판 벽은 똑바로 세우지 않습니다','2026-12-27']];
// (12-22) 공개 시각이 저녁으로 바뀜: 안전 20시(-396e5 = 한국시간-20시간), 이야기 19시(-36e6), 건축이야기 18시(-324e5). 공개 전 편이 '비공개 동영상'으로 뜨지 않게 그 시각 뒤에만 보여 줌
// 가설안전이야기: 공개일(넷째 값)이 지난 것 중 최신 8편만 보여 줌 (11-09). 새 편은 이 목록 끝에 [ID,'#번호','제목','공개일'] 한 줄
SIMS=(function(){var td=new Date(Date.now()-396e5).toISOString().slice(0,10);return SIMS.filter(function(s){return s[3]<=td;}).slice(-8).reverse();})();
var NXT=[['sDR1dm130ds','#65','비계 밑동은 바닥에 묶여있지 않다?','2026-11-01'],['cpMkqqEbS84','#66','튼튼해 보이는 파이프가 한순간에 꺾이는 이유?','2026-11-02'],['Mu22V982_To','#67','비계 사이에 난 좁은 틈새, 무시하면 안 되는 이유?','2026-11-03'],['c2jaabxIhF0','#68','비계 기둥을 빼고 출입구를 만들 때 벌어지는 아찔한 일?','2026-11-04'],['FR7uA2QiSiY','#69','거꾸로 꽂힌 쇠기둥 하나가 불러올 대형 참사?','2026-11-05'],['TCq0xubi5jk','#70','콘크리트를 붓기도 전에 기름부터 바르는 이유?','2026-11-06'],['3mDfr7AS8AE','#71','거대한 거푸집을 모서리에 걸어 들어 올리면 벌어지는 일?','2026-11-07'],['_V96p7HxMbU','#72','도면과 100% 똑같은 건물은 없다?','2026-11-08'],['K8_OrELid3M','#73','거푸집을 다 뜯어냈는데 바닥이 무너진다?','2026-11-09'],['7OuLrdWgWLg','#74','기둥 하나 없이 허공을 가로지르는 보 형식 동바리, 무너지지 않는 비결은?','2026-11-10'],['CVwoGVbIAnU','#75','위쪽에만 사선을 걸면 벌어지는 아찔한 일?','2026-11-11'],['h5bg5a8Vdrg','#76','절대 빼면 안 된다던 가새, 유일하게 생략할 수 있는 조건은?','2026-11-12'],['C7qNEn7pq-E','#77','거푸집을 떼어낸 벽 구멍에서 물이 콸콸 쏟아지는 이유?','2026-11-13'],['Jy57H1cIxuU','#78','비계 발판 아래 삐죽 튀어나온 파이프, 깔끔하게 잘라내면 안 되는 이유!','2026-11-14'],['56k8Z-cbu5U','#79','비계 가새가 어떤 칸엔 있고 옆 칸엔 없는 이유?','2026-11-15'],['ps-BiyWeCTA','#80','발판 아래 숨겨진 사선 하나가 비계 전체의 뒤틀림을 막는다?','2026-11-16'],['UK-JLtE304I','#81','개수와 간격 다 맞췄는데 비계 꼭대기가 벌어진 이유?','2026-11-17'],['lbFu8NL1usg','#82','허공을 건너가는 이동 동바리, 어제 만든 다리 상판이 무너질 수 있다?','2026-11-18'],['yF-GakFKQ4U','#83','처음부터 일부러 가운데를 불룩하게 높여 짓는 이유?','2026-11-19'],['acvwR1uBOF0','#84','허공에 뜬 초대형 거푸집, 아래층 구멍 두 줄에 목숨을 거는 이유!','2026-11-20'],
 ['DVgsH-Ax_Ho','#85','초고층 승강기가 멈췄는데도 작업자들이 안전하게 내려올 수 있는 비밀!','2026-11-21'],
 ['0RTk6i85o9M','#86','바닥 위를 굴러가는 거대 거푸집, 크레인에 매달기도 전에 바닥이 울리는 이유!','2026-11-22'],
 ['7RqXUxcLxs4','#87','발판을 빈틈없이 꽁꽁 묶었는데도 작업자가 밟자마자 무너진 이유!','2026-11-23'],
 ['m6hva58td9I','#88','깨끗하게 정리된 발판 위, 공구 하나가 불러온 아찔한 낙하 사고!','2026-11-24'],
 ['OSs5c5keCuY','#89','경사로를 오르던 손수레가 평지 앞에서 덜컥 뒤집힐 뻔한 이유!','2026-11-25'],
 ['udhPDYCfHNA','#90','사람 지나갈 틈은 남겨뒀는데? 통로에 자재를 잠깐이라도 세워두면 안 되는 이유!','2026-11-26'],
 ['VC78dCAK9yE','#91','발판 아래 장선 파이프, 한쪽만 묶고 반대쪽은 얹어두면 벌어지는 일!','2026-11-27'],
 ['f2YBHWdR3iE','#92','턱 안 생기게 발판 끝을 맞대어 깔았더니, 밟자마자 반대로 들썩인 이유!','2026-11-28'],
 ['8P1xKi6f_nk','#93','직각 클램프를 억지로 비틀어 대각선 가새를 물리면 벌어지는 아찔한 일!','2026-11-29'],
 ['W1du_GmUWIk','#94','양쪽 벽면 다 튼튼하게 세웠는데, 바람 불자 비계 모서리가 쩍 벌어진 이유!','2026-11-30'],
 ['1sifygRsQjg','#95','콘크리트를 붓자마자 둥근 거푸집이 한쪽으로 비틀린 이유! ’타설 전 가새’','2026-12-01'],
 ['ngq2vJXcN2I','#96','층마다 발판을 빈틈없이 깔았는데, 정작 아래층으로 내려갈 수 없는 이유!','2026-12-02'],
 ['peGvdncoqf0','#97','초고층 승강기가 멈췄는데도 작업자들이 안전하게 내려올 수 있는 비밀!','2026-12-03'],
 ['qu7-eLWcijw','#98','똑같은 파이프로 똑같이 짰는데 당기면 흔들리는 이유? ’조립 순서’의 비밀','2026-12-04'],
 ['QDohu_D_Ees','#99','작업등이 대낮처럼 밝은데도 발판 위 사고가 나는 이유? ’빛의 자리’','2026-12-05'],
 ['1rRHp6olagU','#100','간판에 걸린 비계 한 칸만 살짝 치웠더니 옆 칸이 무너진 이유!','2026-12-06'],
 ['KZ2bhrvenX0','#101','최대 적재하중을 다 계산해 뒀는데도 발판이 내려앉는 진짜 이유!','2026-12-07'],
 ['iiZxRPuWAu8','#102','핀도 꽂고 가새도 다 넣었는데 비계 중간이 통째로 휜 이유! ’대나무 마디’의 원리','2026-12-09'],
 ['SjuptfbC2Us','#103','사람 다니라고 한 칸만 넓게 비운 비계 통로, 위쪽이 내려앉은 이유!','2026-12-08'],
 ['3vohCc6ItSU','#104','똑같이 세운 비계인데 끝 기둥 하나만 땅속으로 푹 꺼진 이유! ’깔목’의 진짜 역할','2026-12-10'],
 ['N09-Gn1-ZIc','#105','기둥은 수직인데 비계가 비탈길로 스르르 미끄러지는 이유! ’경사지 받침’','2026-12-11'],
 ['tR_hYPS9HsM','#106','큰 판은 위에서, 작은 조각은 땅에서 뜯는 이유? ’슬립폼 해체’','2026-12-12'],
 ['r2lRKQx-4b8','#107','벽 한 점을 세 가지가 노린다? 긴결재·앵커·플레이트 ’같은 자리’','2026-12-13'],
 ['S_r9vz4IwBk','#108','스스로 올라가던 거푸집이 한 층 중간에 멈춘 이유? ’올리는 힘’','2026-12-14'],
 ['M1qndimfnF8','#109','같은 판으로 몇 층까지? 클라이밍폼 두께를 정하는 ’전용 횟수’','2026-12-15'],
 ['IdeIfUTHtCM','#110','갱폼 떼는 날을 달력이 못 정하는 이유? ’충분한 양생기간’','2026-12-16'],
 ['qJ8-H64nmFo','#111','갱폼은 왜 같은 판을 층마다 다시 쓸 수 있을까?','2026-12-17'],
 ['oFTY-4EmUYk','#112','갱폼 해체, 철물을 먼저 풀면 안 되는 이유?','2026-12-18'],
 ['-q173XNmX88','#113','갱폼을 떼는 동안, 왜 아래 바닥을 비울까?','2026-12-19'],
 ['2JZOgQRpXWk','#114','스스로 오르는 거푸집은 무엇에 기대어 올라갈까?','2026-12-20'],
 ['g67wgkrg8pM','#115','휜 거푸집은 왜 콘크리트를 부으면 위로 들릴까?','2026-12-21'],
 ['TLrO4Gu9Z3I','#116','동바리 머리와 멍에, 왜 못을 두 군데 이상 박을까?','2026-12-22'],
 ['CHZz78iSQ5w','#117','보 옆판은 옆을 막는 판인데, 왜 위에서 눌릴까?','2026-12-23'],
 ['LgZWTyV8hBU','#118','진동기를 오래 떨면 왜 거푸집 이음이 벌어질까?','2026-12-24'],['VDacVr8u1yQ','#119','꽂혀 있는 핀이 왜 부재를 붙잡지 못할까?','2026-12-25'],['6WpH8minOto','#120','바닥에 깐 판이 왜 옆으로 밀릴까?','2026-12-26'],['toaexV7Wn14','#121','두 기둥을 이으면 왜 한 기둥이 되지 않을까?','2026-12-27'],['FZGaYIQQDtw','#122','조립을 끝낸 뒤에 왜 발 하나가 바닥에 닿지 않을까?','2026-12-28'],['HSPPbZk9kic','#123','꼭대기에 판 하나 없을 뿐인데, 멍에가 기울고 빠지는 이유!','2026-12-29'],['AnOo8V27x2g','#124','한 대씩은 똑바론데 왜 다 짜 올리면 기울까?','2026-12-30'],['03A1FT11Ows','#125','조립도보다 먼저 읽어야 하는 종이가 있다고?','2026-12-31'],['ZDEMKb0E_34','#126','같은 사람 수인데 왜 한곳에 모이면 다를까?','2027-01-01'],['NMZygCizKls','#127','빠지지도 않았는데 왜 그 자리가 각이 질까?','2027-01-02'],['9G82UjexoiI','#128','같은 사다리인데 왜 발을 바꿔 끼울까요?','2027-01-03'],['bfVLIvQpWEI','#129','사다리 끝은 왜 올라설 자리보다 더 올라가 있을까요?','2027-01-04'],['HebhA7poftY','#130','문 옆의 사다리에는 왜 사람이 한 명 더 붙을까요?','2027-01-05'],['CrPLfJqEI5w','#131','사다리를 눕혀 건너면 무엇이 달라질까요?','2027-01-06']];
// 건축이야기(18시 공개): 새 편은 끝에 [ID,'건축 #번호','짧은 제목','공개일']
var ARC=[['HaovuWCXyZE','건축 #01','타워크레인은 처음부터 그 높이가 아닙니다','2026-12-15'],['gzIoBL5HpQY','건축 #02','공사장 초록 그물은 가림막이 아닙니다','2026-12-16'],['XHq81kTxHa0','건축 #03','아파트 벽의 노란 판은 칠한 벽이 아닙니다','2026-12-17'],['fyRXhS8A5mg','건축 #04','천장 아래 쇠기둥 숲은 덜 끝난 공사가 아닙니다','2026-12-18'],['gev4RI0FCfU','건축 #05','수평으로 친 그물은 팽팽하지 않습니다','2026-12-19'],['LWQUjoHex9Q','건축 #06','레미콘 트럭의 드럼은 섞는 중이 아닙니다','2026-12-20'],['XeFAGMi-itg','건축 #07','겨울 공사장의 흰 천막은 바람막이가 아닙니다','2026-12-21'],['hxoLLpx_7k0','건축 #08','비계는 벽에 기대 세운 게 아닙니다','2026-12-22'],['RH0PzOBBs2Q','건축 #09','공사장 난간은 그냥 막대가 아닙니다','2026-12-23'],['_XyFGIB98g4','건축 #10','공사장 가림막은 광고판이 아닙니다','2026-12-24'],['H_5jU8y-baQ','건축 #11','공사장 출입구 위 지붕은 비 가리개가 아닙니다','2026-12-25'],['hvnmTjb5v2I','건축 #12','공사장 철제 계단은 대충 놓은 사다리가 아닙니다','2026-12-26'],['ZHtxEt19uhk','건축 #13','건물을 감싼 파란 망은 포장지가 아닙니다','2026-12-27'],['BB1crRGe3Kw','건축 #14','아파트 외벽에 매달린 나무 의자는 그네가 아닙니다','2026-12-28'],['Cm-snaGiheo','건축 #15','공사장 바닥의 줄무늬 합판은 깔아 둔 판자가 아닙니다','2026-12-29'],['n7KxZxPJEg0','건축 #16','3층에서 떨어진 볼트는 작은 쇠붙이가 아닙니다','2026-12-30'],['2XbnS-62R4k','건축 #17','크레인 줄은 넓게 벌릴수록 편한 게 아닙니다','2026-12-31'],['Urh8wTCSB14','건축 #18','공사장 쇠파이프 비계는 한 겹 울타리가 아닙니다','2027-01-01'],['sXSe5RLWmD0','건축 #19','비계와 건물 사이 틈은 대충 남긴 자리가 아닙니다','2027-01-02'],['jYuQowwxKCo','건축 #20','홍콩은 왜 대나무 비계를 줄이기 시작했을까','2027-01-03'],['BRFQPUKfAFc','건축 #21','공사장 출구 물웅덩이, 왜 트럭 길이의 2배일까','2027-01-04'],['3-xw1K4xW5Y','건축 #22','타워크레인 바람 기준, 초속 몇 m면 멈출까','2027-01-05'],['Q5Akq7C1Gqg','건축 #23','거푸집 해체 시기, 벽은 4일인데 천장은 왜 더 걸릴까','2027-01-06'],['0oAcmhM7-Dc','건축 #24','안전모 안쪽 끈, 왜 머리와 껍질 사이를 띄울까','2027-01-07']];
function gpShUp(){var L=document.querySelector('.gp-shl');if(!L)return;var t1=new Date(Date.now()-36e6).toISOString().slice(0,10),t2=new Date(Date.now()-324e5).toISOString().slice(0,10);var a=NXT.filter(function(s){return s[3]<=t1}).reverse().slice(0,3),b=ARC.filter(function(s){return s[3]<=t2}).reverse().slice(0,3),c=[];for(var i=0;i<3;i++){if(b[i])c.push(b[i]);if(a[i])c.push(a[i]);}var n=c.length,ok=[];if(!n)return;function fin(){if(--n)return;var A=ok.filter(Boolean).concat(SHORTS).slice(0,4);[].forEach.call(L.querySelectorAll('.gp-shc'),function(a,j){var s=A[j];if(!s)return;a.href='https://www.youtube.com/shorts/'+s[0];a.querySelector('img').src='https://i.ytimg.com/vi/'+s[0]+'/oar2.jpg';a.querySelector('b').textContent=s[1];a.querySelector('.gp-shn').textContent=s[2];});}c.forEach(function(s,k){var i=new Image();i.onload=function(){ok[k]=i.naturalWidth>200?s:0;fin();};i.onerror=function(){ok[k]=0;fin();};i.src='https://i.ytimg.com/vi/'+s[0]+'/oar2.jpg';});}
(function w(t){if(document.querySelector('.gp-shl'))gpShUp();else if(t<60)setTimeout(function(){w(t+1)},250);})(0);
if(location.pathname==='/')document.title='가설파트너 | 가설 설계 프로그램 CATS · HJ구조 구조검토 · 가설재 견적 비교';
function shortsHTML(){
 return '<section class="gp-sh"><div class="gp-wrap"><div class="gp-up"><span class="gp-eye">YouTube 쇼츠 · 가설파트너 이야기 · 건축이야기</span><h2 class="gp-h2">가설재, 궁금했던 이야기</h2><p class="gp-h2s">쉬는 시간에 하나씩, 1분이면 끝나는 비계·동바리 이야기</p></div>'
 +'<div class="gp-shl">'+SHORTS.map(function(s){return '<a class="gp-shc gp-up" href="https://www.youtube.com/shorts/'+s[0]+'" target="_blank" rel="noopener"><span class="gp-sht"><img src="https://i.ytimg.com/vi/'+s[0]+'/oar2.jpg" alt="" loading="lazy"><i>▶</i></span><b>'+s[1]+'</b><span class="gp-shn">'+s[2]+'</span></a>';}).join('')+'</div>'
 +'<div class="gp-btns" style="margin-top:28px"><a class="gp-btn gp-btn-w" href="'+CH+'/shorts" target="_blank" rel="noopener">쇼츠 전체 보기 →</a></div></div></section>'
 +'<section class="gp-sim2"><div class="gp-wrap"><div><span class="gp-eye">NEW · 가설안전이야기 최신 8편</span><h2 class="gp-h2">기준을 넘으면 어떻게 무너질까?</h2><p class="gp-h2s">바람·지반·해체 순서·타설·줄걸이까지, 기준을 넘으면 무너지는 과정을 3D로 직접 확인하는 무료 안전교육 3D 시뮬레이터입니다.</p><div class="gp-btns"><a class="gp-btn gp-btn-y" href="/pages/simulater">시뮬레이터 보기 →</a></div></div>'
 +'<div class="gp-s2v">'+SIMS.map(function(s){return '<a class="gp-shc" href="https://www.youtube.com/shorts/'+s[0]+'" target="_blank" rel="noopener"><span class="gp-sht"><img src="https://i.ytimg.com/vi/'+s[0]+'/oar2.jpg" alt="" loading="lazy"><i>▶</i></span><b>'+s[1]+'</b><span class="gp-shn">'+s[2]+'</span></a>';}).join('')+'</div></div></section>';}
var QI={cad:IC.cad,quo:IC.quo,str:IC.str,
calc:'<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h2M12 18h2M16 15v3"/></svg>',
sim:'<svg viewBox="0 0 24 24"><path d="M4 13a8 8 0 0 1 16 0v2H4z"/><path d="M12 5v3M2 15h20"/><path d="M10 18l4 2-4 2z"/></svg>',
lab:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2"/><circle cx="10" cy="10" r="2"/><path d="M7.5 15c.7-2 4.3-2 5 0M14 9h3M14 12h3M8 18h9"/></svg>'};
var QL=[['가설 설계 프로그램','cad','CAD 자동 배치 · 3D · 수량 엑셀'],['견적 비교','quo','여러 업체 견적을 한 번에 비교'],['HJ구조','str','비계·동바리 구조계산 (구조검토 참고용)'],['물량','calc','가설재 물량·견적 자동 계산 · 무료'],['안전','sim','설치 교육 · 위험 체험 · 무료'],['노무','lab','현장 노무 관리 · 무료']];
var CAPS={'65qOgpIZTio':'가설재 견적 비교 플랫폼 소개','9re6RpVrG50':'수작업 vs CATS, 시스템 비계 평면·입면 그리기 속도 비교','xKOEumR3I7k':'수작업 vs CATS, 같은 비계 도면 5분 48초 vs 1분 40초'};
var SWAP={'9re6RpVrG50':'xKOEumR3I7k','PyCjDDJdzeo':'시스템 비계·동바리 자동 툴 (입면 유틸·샘플)'};
function deco(){
 var b=document.querySelectorAll('#skinMainSection>div.skin_block')[1];if(!b)return false;
 var lis=b.querySelectorAll('li.profile_link');if(lis.length<5)return false;
 var subj=b.querySelector('li.profile_subject');if(subj){(subj.querySelector('p,span,div')||subj).textContent='바로가기 · 영상';}
 var pd=b.querySelector('li.profile_description');if(pd){pd.style.display='none';}
 if(!b.querySelector('.gp-labor')){var last=lis[lis.length-1];var nw=last.cloneNode(true);nw.classList.add('gp-labor');var s0=nw.querySelector('.subject');if(s0)s0.textContent='노무 관리 프로그램';nw.addEventListener('click',function(){location.href='/pages/labor-management';});last.parentNode.insertBefore(nw,last.nextSibling);}
 [].forEach.call(b.querySelectorAll('li.profile_link'),function(li){if(li.querySelector('.gp-qi'))return;var s=li.querySelector('.subject');if(!s)return;for(var i=0;i<QL.length;i++){if(s.textContent.indexOf(QL[i][0])>-1){var sp=document.createElement('span');sp.className='gp-card-desc';sp.textContent=QL[i][2];s.appendChild(sp);li.insertAdjacentHTML('afterbegin','<span class="gp-qi">'+QI[QL[i][1]]+'</span>');break;}}});
 [].forEach.call(b.querySelectorAll('li.profile_youtube'),function(li){var f=li.querySelector('iframe');if(!f||li.querySelector('.gp-yt-cap'))return;var m=f.src.match(/embed\/([\w-]+)/);if(m&&SWAP[m[1]]){var nid=SWAP[m[1]];f.src=f.src.replace(m[1],nid);m=[0,nid];}var c=m&&CAPS[m[1]];if(c){var e=document.createElement('span');e.className='gp-yt-cap';e.textContent=c;li.appendChild(e);}});
 return true;}
function addStyle(){if(document.getElementById('gp-main-style'))return;var st=document.createElement('style');st.id='gp-main-style';st.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(st);}
addStyle();
/* 첫 화면 오른쪽 움직이는 선 그림(건물·비계·동바리 3겹). 나중에 CATS 3D 화면으로 바꿀 땐 이 함수만 교체 */
function gpStage(st){
 if(!st)return;
 var LN='#1b1b1b',FA='#e8e8e8',BG2='#f5f5f2',Y='#F2B705';
 function L(x1,y1,x2,y2,w,c,o){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||LN)+'" stroke-width="'+(w||2)+'" stroke-linecap="round" '+(o||'')+'/>';}
 function svg(d,inner){return '<svg data-d="'+d+'" viewBox="0 0 600 520">'+inner+'</svg>';}
 var a='',x,y,i;
 for(x=0;x<=600;x+=30)a+=L(x,0,x,520,1,FA);
 for(y=0;y<=520;y+=30)a+=L(0,y,600,y,1,FA);
 a+='<rect x="150" y="70" width="330" height="400" fill="'+BG2+'" stroke="'+LN+'" stroke-width="2.5"/>';
 [150,230,310,390].forEach(function(y){a+=L(150,y,480,y,2.5);});
 for(x=190;x<470;x+=70)[95,175,255,335].forEach(function(y){a+='<rect x="'+x+'" y="'+y+'" width="36" height="40" fill="none" stroke="'+LN+'" stroke-width="1.5" opacity=".5"/>';});
 var b='',ys=[];for(y=470;y>=50;y-=40)ys.push(y);
 [70,110].forEach(function(x){b+=L(x,470,x,50,3);});
 ys.forEach(function(y){b+=L(70,y,110,y,2.5)+L(110,y,150,y,1.5,LN,'stroke-dasharray="3 4"');});
 ys.forEach(function(y,i){if(i%2==0&&i<ys.length-1)b+=L(70,y,110,ys[i+1],1.8);});
 ys.forEach(function(y,i){if(i%2==1)b+='<rect x="64" y="'+(y-6)+'" width="52" height="6" fill="'+Y+'" stroke="'+LN+'" stroke-width="1.5"/>';});
 b+='<rect x="58" y="470" width="64" height="8" fill="'+LN+'"/>';
 [500,540].forEach(function(x){b+=L(x,470,x,90,3);});
 for(y=470;y>=90;y-=40)b+=L(500,y,540,y,2.5);
 for(y=470;y>130;y-=80)b+=L(500,y,540,y-40,1.8);
 var c='<rect x="200" y="300" width="250" height="12" fill="'+Y+'" stroke="'+LN+'" stroke-width="2"/>';
 [220,270,320,370,420].forEach(function(x){c+=L(x,312,x,470,4)+'<rect x="'+(x-9)+'" y="466" width="18" height="6" fill="'+LN+'"/><rect x="'+(x-9)+'" y="312" width="18" height="5" fill="'+LN+'"/>';});
 [360,410].forEach(function(y){c+=L(220,y,420,y,2.5);});
 [[220,360,270,410],[320,410,370,360],[370,410,420,360]].forEach(function(p){c+=L(p[0],p[1],p[2],p[3],1.8);});
 c+=L(470,300,470,470,1.5)+L(462,300,478,300,1.5)+L(462,470,478,470,1.5);
 c+='<text x="482" y="390" font-size="15" font-weight="700" fill="'+LN+'" font-family="Pretendard,sans-serif">3.6 m</text>';
 st.innerHTML=svg(6,a)+svg(16,b)+svg(30,c)
  +'<div class="gp-stag" data-d="38" style="left:4%;top:8%">시스템 비계 자동 배치</div>'
  +'<div class="gp-stag" data-d="44" style="right:2%;top:46%">동바리 수량 엑셀</div>'
  +'<div class="gp-stag y" data-d="50" style="left:30%;bottom:3%">구조기술사 검토</div>';
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 var items=[].slice.call(st.querySelectorAll('[data-d]')),px=0,py=0,sy=0,vis=true;
 function draw(){items.forEach(function(e){var d=+e.getAttribute('data-d');e.style.transform='translate('+(px*d).toFixed(1)+'px,'+((py+sy)*d).toFixed(1)+'px)';});}
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;}).observe(st);
 window.addEventListener('scroll',function(){if(!vis)return;sy=Math.min(window.scrollY||0,500)/-500;draw();},{passive:true});
 if(window.matchMedia&&matchMedia('(hover:none)').matches){var t=0;(function f(){if(vis&&!document.hidden){t+=.012;px=Math.sin(t)*.35;py=Math.cos(t*.8)*.2;draw();}requestAnimationFrame(f);})();}
 else window.addEventListener('pointermove',function(e){if(!vis)return;px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;draw();});
}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild;}
function run(){
 if(document.getElementById('gp-hero'))return;
 var main=document.getElementById('skinMainSection');if(!main)return;
 var blocks=main.querySelectorAll(':scope>.skin_block');if(blocks.length<3)return;
 var hero=el('<section id="gp-hero" class="gp-hero"><div class="gp-wrap"><div class="gp-top"><div class="gp-up">'
 +'<span class="gp-eye">시스템 비계 · 동바리 · 가설재</span>'
 +'<h1 class="gp-h1">가설 설계부터<br class="gp-m"> 구조검토, 자재 견적까지<br><span class="gp-mark">가설파트너 한 곳에서</span></h1>'
 +'<p class="gp-sub">가설 현장에 필요한 프로그램과 서비스를 모았습니다. <br>필요한 것을 골라 바로 시작하세요.</p>'
 +'<div class="gp-btns"><a class="gp-btn gp-btn-y" href="https://gaseolpartner.github.io/calculators/structural-review-request.html?src=home">구조검토 맡기기</a><a class="gp-btn gp-btn-d" href="/pages/introduction">CATS 써 보기</a></div>'
 +'<p class="gp-sub" style="margin-top:14px;font-size:15px">구조기술사가 직접 검토 · 평균 2~3일 &nbsp;|&nbsp; <a href="'+KAKAO+'" target="_blank" rel="noopener" style="color:inherit;font-weight:800;text-decoration:underline">카톡으로 먼저 물어보기</a> &nbsp;|&nbsp; <a href="#gp-svc" style="color:inherit;text-decoration:underline">전체 서비스 보기 ↓</a></p>'
 +'</div><div class="gp-stage" id="gp-stage" aria-hidden="true"></div></div><div id="gp-svc" class="gp-svc">'
 +card('/pages/introduction','cad','프로그램',0,'가설 설계 프로그램<br>CATS','CAD에서 시스템 비계·서포트를 자동 배치하고 수량까지 뽑아 줍니다.',['3D 확인','수량 엑셀','CAD 5종','체험판','CATS Pro 무료'],'프로그램 보기')
 +card('/pages/structureatuntroduction','str','비용 협의',0,'HJ구조<br>구조검토','비계·동바리·거푸집·인양·태양광 등 가설 구조검토를 구조 사무실에서 직접 맡아 드립니다.',['구조검토 의뢰','진행 조회','간편 구조계산'],'검토 의뢰하기')
 +card('/pages/precio','quo','견적 요청',0,'가설재<br>견적 비교','여러 업체 견적을 한 번에 받아 비교합니다. 업체는 승인 후 신규 현장 정보도 받아 봅니다.',['업체별 견적','한 번에 비교',['업체라면 → 현장 정보 받기','/pages/precio#sales'],'신규 수주 브리핑','현장관리 시스템'],'견적 비교하기')
 +card('/pages/calculators','sup','무료',1,'현장 지원<br>무료 도구','현장 업무를 돕는 도구를 무료로 쓸 수 있습니다.',['외부 비계·안전망','가수량·견적서','중량·차량','견적 시세','작업 전 점검표','작업계획서 (비계·동바리)','강풍·폭우 알림','3D 안전교육','노무 관리'],'무료로 쓰기')
 +'</div></div></section>');
 var end=el('<section class="gp-end"><div class="gp-wrap gp-up"><h2>어떤 서비스가 맞는지 모르겠다면</h2><p>카톡으로 물어보세요. 현장에 맞는 방법을 바로 안내해 드립니다.</p><div class="gp-btns"><a class="gp-btn gp-btn-d" href="'+KAKAO+'" target="_blank" rel="noopener">카톡으로 문의하기</a><a class="gp-btn gp-btn-w" href="/pages/support">게시판에 남기기</a></div></div></section>');
 try{gpStage(hero.querySelector('#gp-stage'));}catch(e){}
 blocks[0].classList.add('gp-hide');blocks[2].classList.add('gp-hide');
 main.insertBefore(hero,blocks[0]);
 main.appendChild(end);
 var _sh=document.createElement('div');_sh.innerHTML=shortsHTML();var _r=hero.nextSibling;while(_sh.firstChild)main.insertBefore(_sh.firstChild,_r);
 var ups=document.querySelectorAll('.gp-up');
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('gp-in');io.unobserve(e.target);}});},{threshold:.12});[].forEach.call(ups,function(x){io.observe(x);});setTimeout(function(){[].forEach.call(ups,function(x){x.classList.add('gp-in');});},1500);}
 else{[].forEach.call(ups,function(x){x.classList.add('gp-in');});}
 var sl=document.querySelector('a[href="#gp-svc"]');if(sl){sl.addEventListener('click',function(e){e.preventDefault();document.getElementById('gp-svc').scrollIntoView({behavior:'smooth',block:'start'});});}
}
document.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('.gp-chip-go');if(!g)return;e.preventDefault();e.stopPropagation();location.href=g.getAttribute('data-href');},true);
document.addEventListener('keydown',function(e){if(e.key!=='Enter')return;var g=e.target.closest&&e.target.closest('.gp-chip-go');if(!g)return;e.preventDefault();e.stopPropagation();location.href=g.getAttribute('data-href');},true);
var n=0,iv=setInterval(function(){addStyle();run();if(document.getElementById('gp-hero')||++n>150)clearInterval(iv);},80);
var n2=0,iv2=setInterval(function(){var ok=false;try{ok=deco();}catch(e){}if(ok||++n2>200)clearInterval(iv2);},100);
window.addEventListener('load',function(){run();setTimeout(run,1000);setTimeout(run,2500);setTimeout(deco,1500);setTimeout(deco,4000);});
})();