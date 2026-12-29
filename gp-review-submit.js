/* 12-06: 간편 구조계산에서 넘어온 입력값 채우기 (?from=calc&type=비계|동바리&h=높이 #m=입력값·결과 글)
 * 검토구분 체크 · 최대 높이 · 추가 요청사항에 넣고, 맨 위에 "넘어온 내용" 안내를 띄운다. 의뢰자가 지우거나 고칠 수 있다. */
(function () {
  'use strict';
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('from') !== 'calc') return;
    var memo = '';
    var hm = /[#&]m=([^&]*)/.exec(location.hash || '');
    if (hm) { try { memo = decodeURIComponent(hm[1]); } catch (e) { memo = ''; } }
    var type = q.get('type') || '', h = q.get('h') || '';
    var run = function () {
      var cb = document.getElementById(type === '동바리' ? 'dongbari' : (type === '비계' ? 'bigye' : ''));
      if (cb && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
      var mh = document.querySelector('input[name="maxHeight"]');
      if (mh && h && !mh.value) mh.value = h;
      var ta = document.getElementById('extraRequest');
      if (ta && memo && ta.value.indexOf(memo.slice(0, 20)) < 0) {
        ta.value = (ta.value ? ta.value + '\n\n' : '') + memo;
        ta.style.minHeight = '220px';
      }
      if (!document.getElementById('gp-prefill-note')) {
        var n = document.createElement('div');
        n.id = 'gp-prefill-note';
        n.style.cssText = 'margin:0 0 16px;padding:12px 16px;border:2px solid #F2B705;background:#FFFBEA;border-radius:10px;font:600 14px/1.6 Pretendard,"Malgun Gothic",sans-serif;color:#1B1B1B';
        n.innerHTML = '✅ 간편 구조계산에서 넣은 <b>' + (type || '') + ' 조건과 결과</b>가 아래 "검토구분"과 "추가 요청사항"에 들어갔어요.<br>' +
          '<span style="font-weight:500;color:#555">회사·담당자·연락처·현장명만 채우면 접수돼요. 모르는 칸은 비워 두셔도 연락드려 확인합니다.</span>';
        var h1 = document.querySelector('.container h1');
        if (h1) h1.parentNode.insertBefore(n, h1.nextSibling);
        else document.body.insertBefore(n, document.body.firstChild);
      }
      try { if (typeof window.gtag === 'function') window.gtag('event', 'review_prefill', { item: type }); } catch (e) {}
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  } catch (e) {}
})();

/* 구조검토 의뢰서 '사이트에서 바로 접수' (덧붙이기만 — 기존 이메일·카카오톡·파일 저장 방법은 그대로)
 * 제출 방법 고르는 창에 4번째 버튼을 추가한다. 누르면 의뢰서 내용이 운영자 메일로 바로 전달된다.
 * 12-04: 고른 첨부파일도 함께 올린다 (저장소에 직접 올림 → 운영자 메일 첨부 + 관리자 화면에서 내려받기).
 * 12-29: 파일마다 따로 올린다. 기준을 넘거나 실패한 파일만 빠지고, 빠진 파일은 이름까지 완료 창과 운영자 메일에 적는다.
 *        (10MB 가 넘는 파일은 운영자 메일에 내려받기 주소로 간다)
 */
(function () {
  'use strict';
  var API = 'https://gaseolpartner.vercel.app/api/review-request';
  if (typeof window.showSubmitModal !== 'function' || typeof window.generateEmailBody !== 'function') return;
  var orig = window.showSubmitModal;

  function track(name) { try { if (typeof window.gtag === 'function') window.gtag('event', name, { event_category: '구조검토' }); } catch (e) {} }

  // 첨부파일 기준 (화면 안내용). 실제로 받을지는 서버(api/review-request)가 파일마다 정한다 → 값을 바꿀 때 서버와 함께
  var ACCEPT = '.pdf,.dwg,.dxf,.jpg,.jpeg,.png,.zip,.rar,.xls,.xlsx,.hwp,.hwpx,.doc,.docx';
  var MAX_FILE_MB = 50, MAX_TOTAL_MB = 100;
  var WHY = { size: '파일 하나에 ' + MAX_FILE_MB + 'MB를 넘어요', total: '합계 ' + MAX_TOTAL_MB + 'MB를 넘어요', type: '받지 않는 형식이에요', empty: '빈 파일이에요', count: '10개를 넘어요', fail: '올리는 중에 끊겼어요' };

  function pickedFiles() {
    var fi = document.getElementById('attachments');
    return fi && fi.files ? Array.prototype.slice.call(fi.files) : [];
  }
  function postJson(body) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok, j: j, status: r.status }; }); });
  }
  // 파일 하나를 저장소로 직접 올림 (supabase 라이브러리의 uploadToSignedUrl 과 같은 방식). 실패하면 한 번 더
  function putFile(url, key, file, again) {
    var fdt = new FormData();
    fdt.append('cacheControl', '3600');
    fdt.append('', file);
    var h = { 'x-upsert': 'false' };
    if (key) { h.apikey = key; h.Authorization = 'Bearer ' + key; }
    return fetch(url, { method: 'PUT', headers: h, body: fdt })
      .then(function (r) {
        if (r.ok) return;
        // 다시 올릴 때 '이미 있음'이면 첫 시도가 실제로는 올라간 것
        if (again) return r.text().then(function (t) { if (r.status === 409 || /Duplicate|already exists/i.test(t)) return; throw new Error('upload ' + r.status); });
        throw new Error('upload ' + r.status);
      })
      .catch(function (e) { if (again) throw e; return putFile(url, key, file, true); });
  }
  // 고른 파일을 하나씩 올린다. 안 되는 파일은 miss 에 적고 나머지는 계속 올린다 → { id, miss:[{name,size,why}] }
  function uploadAll(files, btn) {
    var miss = [], sent = 0;
    var lose = function (f, why) { miss.push({ name: f.name, size: f.size, why: why }); };
    return postJson({ action: 'prepare', website: '', files: files.map(function (f) { return { name: f.name, size: f.size }; }) })
      .then(function (res) {
        var ups = res.j && res.j.uploads;
        if (!res.ok || !ups || ups.length !== files.length) { files.forEach(function (f) { lose(f, 'fail'); }); return { id: '', miss: miss }; }
        var chain = Promise.resolve();
        files.forEach(function (f, i) {
          if (!ups[i].url) { lose(f, ups[i].skip || 'fail'); return; }
          chain = chain.then(function () {
            btn.innerHTML = '<div style="font-size:30px;margin-bottom:10px">⏳</div>파일 올리는 중… ' + (i + 1) + '/' + files.length +
              '<div style="font-size:14px;margin-top:10px;color:#F2B705">' + (f.size / 1024 / 1024).toFixed(1) + 'MB · 창을 닫지 마세요</div>';
            return putFile(ups[i].url, res.j.key || '', f, false).then(function () { sent++; }, function () { lose(f, 'fail'); });
          });
        });
        return chain.then(function () { return { id: sent ? res.j.uploadId : '', miss: miss }; });
      })
      .catch(function () { return { id: '', miss: files.map(function (f) { return { name: f.name, size: f.size, why: 'fail' }; }) }; });
  }
  // 의뢰서 본문에 붙는 '10MB 초과 → 이메일로 별도 전송' 두 줄은 바로 접수에는 맞지 않으므로 뺀다 (이메일로 보내기에는 그대로)
  function directText(fd) {
    return String(window.generateEmailBody(fd)).replace(/\n※ 파일 용량이 10MB를 초과[^\n]*\n(※ 원도 도면[^\n]*\n?)?/, '\n');
  }

  function send(fd, btn) {
    var phone = (fd && fd.발신정보 && fd.발신정보.연락처) || '';
    if (!String(phone).trim()) { alert('휴대폰 번호를 입력해 주세요. 접수 후 이 번호로 연락드립니다.'); return; }
    track('구조검토바로접수');
    btn.disabled = true; var old = btn.innerHTML;
    btn.innerHTML = '<div style="font-size:30px;margin-bottom:10px">⏳</div>보내는 중…';
    var files = pickedFiles();
    var up = files.length ? uploadAll(files, btn) : Promise.resolve({ id: '', miss: [] });
    var upRes = { id: '', miss: [] };
    up.then(function (u) {
      upRes = u;
      btn.innerHTML = '<div style="font-size:30px;margin-bottom:10px">⏳</div>보내는 중…';
      return postJson({
        text: directText(fd),
        company: (fd.프로젝트정보 && fd.프로젝트정보.업체명) || (fd.발신정보 && fd.발신정보.회사) || '',
        site: (fd.프로젝트정보 && fd.프로젝트정보.현장명) || '',
        phone: phone, website: '',
        uploadId: u.id, fileCount: files.length, missing: u.miss
      });
    })
      .then(function (res) {
        if (res.status === 429) {
          btn.disabled = false; btn.innerHTML = old;
          alert('짧은 시간에 여러 번 보내셨어요.\n10분쯤 뒤에 다시 시도하시거나, 다른 방법(이메일·카카오톡·파일 저장)으로 보내 주세요.');
          return;
        }
        if (res.ok) {
          track('구조검토바로접수완료');
          var m = document.querySelector('div[style*="position: fixed"]'); if (m) m.remove();
          // 서버가 실제로 받은 파일 수(res.j.files)를 기준으로 안내한다
          var got = upRes.id ? (Number(res.j.files) || 0) : 0;
          done(res.j.receipt || '', phone, { picked: files.length, got: got, miss: upRes.miss });
        } else { throw new Error((res.j && res.j.error) || '접수 실패'); }
      })
      .catch(function () {
        btn.disabled = false; btn.innerHTML = old;
        alert('지금은 바로 접수가 되지 않았어요.\n다른 방법(이메일·카카오톡·파일 저장)으로 보내 주세요.');
      });
  }

  // 접수 완료 창: 접수번호 + 진행 상황 조회 링크 (접수번호가 없으면 예전처럼 안내만)
  var STATUS = 'https://gaseolpartner.github.io/calculators/review-status.html';
  function done(receipt, phone, fl) {
    fl = fl || { picked: 0, got: 0, miss: [] };
    var notSent = fl.picked - fl.got; // 함께 가지 못한 파일 수
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var w = document.createElement('div');
    w.className = 'gprs-done';
    w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', '구조검토 의뢰 접수 완료');
    w.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px';
    var link = receipt ? STATUS + '?r=' + encodeURIComponent(receipt) : STATUS;
    w.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:420px;width:100%;padding:28px 24px;text-align:center;font-family:Pretendard,-apple-system,sans-serif;color:#1B1B1B;box-shadow:0 20px 50px rgba(0,0,0,.3)">' +
      '<div style="width:56px;height:56px;border-radius:50%;background:#F2B705;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900">✓</div>' +
      '<div style="font-size:21px;font-weight:800">의뢰서가 접수됐어요</div>' +
      '<div style="margin-top:8px;font-size:15px;color:#555;line-height:1.55">영업일 기준 <b style="color:#1B1B1B">하루 안에</b> 견적을 안내해 드려요.<br>연락처 ' + esc(phone) + ' 로 연락드립니다.</div>' +
      (fl.got ? '<div style="margin-top:12px;background:#FFF6D6;border:1px solid #F2B705;border-radius:10px;padding:10px 12px;font-size:14px;line-height:1.55;text-align:left"><b>📎 파일 ' + fl.got + '개도 함께 접수됐어요.</b></div>' : '') +
      (notSent > 0 ? '<div style="margin-top:12px;background:#FFF6D6;border:1px solid #F2B705;border-radius:10px;padding:10px 12px;font-size:14px;line-height:1.55;text-align:left"><b>📎 고른 파일 ' + (fl.got ? '중 ' : '') + notSent + '개는 함께 가지 않았어요.</b>' + fl.miss.map(function (m) { return '<br>· <span style="word-break:break-all">' + esc(m.name) + '</span>: ' + esc(WHY[m.why] || WHY.fail); }).join('') + '<br>도면·사진은 <a href="https://pf.kakao.com/_xovuVG/chat" target="_blank" rel="noopener" style="color:#1B1B1B;font-weight:800">카톡</a> 또는 메일(hj_str@naver.com)로 보내 주세요. 접수번호를 같이 적어 주시면 바로 찾습니다.</div>' : '') +
      (receipt ? '<div style="margin:18px 0 6px;font-size:13px;color:#777">접수번호</div>' +
        '<div style="display:flex;gap:8px;justify-content:center;align-items:center"><span class="gprs-no" style="font-size:24px;font-weight:900;letter-spacing:.5px">' + esc(receipt) + '</span>' +
        '<button type="button" class="gprs-copy" style="border:1px solid #ccc;background:#fff;border-radius:8px;padding:6px 10px;font-size:13px;font-weight:700;cursor:pointer">복사</button></div>' +
        '<div style="font-size:12.5px;color:#777;margin-top:6px">접수번호와 연락처 끝 4자리로 진행 상황을 볼 수 있어요</div>' : '') +
      '<a href="' + esc(link) + '" target="_blank" rel="noopener" style="display:block;margin-top:18px;background:#F2B705;color:#1B1B1B;font-weight:800;padding:13px;border-radius:10px;text-decoration:none">진행 상황 보기</a>' +
      '<button type="button" class="gprs-close" style="display:block;width:100%;margin-top:8px;background:none;border:none;color:#555;font-size:15px;padding:10px;cursor:pointer">닫기</button></div>';
    document.body.appendChild(w);
    var close = function () { w.remove(); };
    w.querySelector('.gprs-close').onclick = close;
    w.addEventListener('click', function (e) { if (e.target === w) close(); });
    var c = w.querySelector('.gprs-copy');
    if (c) c.onclick = function () { try { navigator.clipboard.writeText(receipt); c.textContent = '복사됨'; } catch (e) {} };
    try { localStorage.setItem('gp_review_last', JSON.stringify({ r: receipt, t: Date.now() })); } catch (e) {}
    setTimeout(function () { try { w.querySelector('a').focus(); } catch (e) {} }, 50);
  }

  // 파일 칸 안내를 새 기준에 맞춘다. 의뢰서(html)는 빌드도구가 다시 만들 수 있어 여기서 바꾼다
  function fileGuide() {
    var fi = document.getElementById('attachments');
    if (!fi) return;
    fi.setAttribute('accept', ACCEPT);
    document.querySelectorAll('.info-text').forEach(function (p) {
      if (p.innerHTML.indexOf('모두 합쳐 10MB까지') < 0) return;
      p.innerHTML = p.innerHTML.replace('모두 합쳐 10MB까지', '파일 하나에 ' + MAX_FILE_MB + 'MB, 모두 합쳐 ' + MAX_TOTAL_MB + 'MB까지');
    });
    // 화면의 원래 목록이 그려진 다음에 '10MB 초과' 경고만 새 기준으로 바꾼다
    fi.addEventListener('change', function () {
      var list = document.getElementById('fileList');
      if (!list) return;
      list.querySelectorAll('span').forEach(function (sp) {
        if (sp.textContent.indexOf('10MB를 초과') < 0) return;
        var big = pickedFiles().filter(function (f) { return f.size > MAX_FILE_MB * 1024 * 1024; }).length;
        var sum = pickedFiles().reduce(function (a, f) { return a + f.size; }, 0) > MAX_TOTAL_MB * 1024 * 1024;
        if (big) sp.textContent = '⚠️ ' + MAX_FILE_MB + 'MB가 넘는 파일 ' + big + '개는 함께 가지 않아요. 접수한 뒤 따로 보내 주세요.';
        else if (sum) sp.textContent = '⚠️ 합계 ' + MAX_TOTAL_MB + 'MB를 넘는 파일은 함께 가지 않아요. 접수한 뒤 따로 보내 주세요.';
        else { if (sp.parentNode) sp.parentNode.style.color = '#27ae60'; sp.style.color = '#27ae60'; sp.textContent = '「바로 접수」로 함께 보낼 수 있어요.'; }
      });
    });
  }
  if (document.readyState === 'complete') fileGuide(); else window.addEventListener('load', fileGuide);

  window.showSubmitModal = function (formData) {
    orig.apply(this, arguments);
    try {
      var modals = document.querySelectorAll('div[style*="position: fixed"]');
      var modal = modals[modals.length - 1];
      var row = modal && modal.querySelector('div[style*="display: flex"]');
      if (!row || row.querySelector('.gprs-btn')) return;
      var b = document.createElement('button');
      b.className = 'gprs-btn'; b.type = 'button';
      b.style.cssText = 'background:#1B1B1B;color:#fff;border:none;padding:30px 40px;border-radius:10px;cursor:pointer;font-size:18px;transition:all .3s';
      b.innerHTML = '<div style="font-size:30px;margin-bottom:10px">📨</div>바로 접수<div style="font-size:14px;margin-top:10px;color:#F2B705">영업일 하루 안에 견적 회신</div>';
      b.onclick = function () { send(formData, b); };
      row.insertBefore(b, row.firstChild);
      // 개인정보 안내 (11-10): 바로 접수하면 무엇이 누구에게 가는지 버튼 아래에 한 줄로 알려 준다
      if (row.parentNode && !modal.querySelector('.gprs-pi')) {
        var pi = document.createElement('div');
        pi.className = 'gprs-pi';
        pi.style.cssText = 'margin-top:14px;font-size:13px;line-height:1.6;color:#666;text-align:center';
        pi.innerHTML = '「바로 접수」를 누르면 입력하신 업체명·현장명·연락처·의뢰 내용과 첨부파일이 가설파트너(HJ구조기술사사무소)에 전달되며, 견적 안내와 진행 연락에만 사용합니다. <a href="https://gaseolpartner.github.io/calculators/legal.html#privacy" target="_blank" rel="noopener" style="color:#1B1B1B;font-weight:700">개인정보 안내</a>';
        row.parentNode.insertBefore(pi, row.nextSibling);
      }
    } catch (e) { /* 추가 버튼이 실패해도 기존 방법은 그대로 */ }
  };
})();

/* 12-11: "어떻게 알게 되셨나요?" (문의 출처 기록 — 가상 이사회 2순위)
 * 제출 버튼 위에 고르는 칸 하나를 넣고, 고른 값을 의뢰 내용 맨 끝에 한 줄로 붙인다(메일·바로 접수 모두).
 * 주소에 ?src=youtube|blog|home 등이 있으면 미리 골라 둔다. 고르지 않아도 제출은 그대로 된다. */
(function () {
  'use strict';
  try {
    var OPTS = [['', '선택 안 함'], ['유튜브', '유튜브 (가설파트너 쇼츠)'], ['네이버 블로그', '네이버 블로그'], ['검색', '네이버·구글 검색'], ['홈페이지', '가설파트너 홈페이지'], ['지인 소개', '지인·업체 소개'], ['기존 고객', '이전에 맡겨 본 적 있음'], ['CATS 사용', 'CATS 프로그램 사용 중'], ['기타', '기타']];
    var MAP = { youtube: '유튜브', yt: '유튜브', blog: '네이버 블로그', naver: '검색', google: '검색', home: '홈페이지', site: '홈페이지', calc: '홈페이지', cats: 'CATS 사용' };
    var pre = '';
    try { var s = (new URLSearchParams(location.search).get('src') || '').toLowerCase(); pre = MAP[s] || ''; if (!pre && new URLSearchParams(location.search).get('from') === 'calc') pre = '홈페이지'; } catch (e) {}
    var run = function () {
      if (document.getElementById('gp-src')) return;
      var sec = document.querySelector('.submit-section');
      if (!sec) return;
      var box = document.createElement('div');
      box.className = 'section';
      box.innerHTML = '<div class="section-title">가설파트너를 어떻게 알게 되셨나요? <span style="font-weight:400;font-size:13px;color:#777">(선택)</span></div>' +
        '<select id="gp-src" style="width:100%;max-width:420px;padding:10px;border:1px solid #ccc;border-radius:6px;font-size:15px">' +
        OPTS.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === pre ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
      sec.parentNode.insertBefore(box, sec);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
    if (typeof window.generateEmailBody === 'function') {
      var g = window.generateEmailBody;
      window.generateEmailBody = function () {
        var t = g.apply(this, arguments);
        var el = document.getElementById('gp-src');
        var v = el && el.value;
        return v ? t + '\n\n알게 된 경로: ' + v : t;
      };
    }
  } catch (e) { /* 실패해도 의뢰서는 그대로 */ }
})();
