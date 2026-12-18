/* K-DRIVE · BẢN DÙNG THỬ TRÊN WEB. Không gửi gì lên máy chủ thật (địa chỉ máy chủ đã đổi trong kd_sync.js), dữ liệu chỉ ở trình duyệt người thử. */
(function () {
  if (window.KD_DEMO) return; window.KD_DEMO = true;
  /* Mỗi lần vào mới (mở tab mới, hoặc đóng rồi mở lại) là chơi lại từ đầu: không giữ vết lần trước. window.name sống trong cùng một tab nên đi qua các trang vẫn giữ dữ liệu. */
  var inFrame = false; try { inFrame = window.top !== window; } catch (e0) { inFrame = true; }
  try { if (!inFrame && window.name !== 'kd_demo_visit') { localStorage.clear(); try { sessionStorage.clear(); } catch (e2) {} window.name = 'kd_demo_visit'; } } catch (e) {}
  var P = (location.pathname.split('/').pop() || 'index.html');
  function $(i) { return document.getElementById(i); }
  function css(t) { var s = document.createElement('style'); s.textContent = t; document.head.appendChild(s); }
  /* dải nhỏ "bản dùng thử" ở mọi trang */
  /* thông báo nhỏ: trang Trạm không nạp kiểu của nó nên chữ nằm ngoài màn hình; thêm kiểu riêng */
  css('#kd-toast{position:fixed!important;left:50%;bottom:calc(90px + env(safe-area-inset-bottom,0px));transform:translate(-50%,16px);background:#3B2A44;color:#fff;padding:11px 18px;border-radius:18px;font:600 13px "Be Vietnam Pro",system-ui,sans-serif;z-index:99995!important;opacity:0;pointer-events:none;transition:.25s;max-width:86vw;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.45);border:1px solid rgba(255,212,90,.5);text-wrap:balance}#kd-toast.on{opacity:1;transform:translate(-50%,0)}');
  function band() {
    if ($('kd-demo-band')) return; var b = document.createElement('div'); b.id = 'kd-demo-band';
    b.textContent = 'Bản dùng thử · tải app để dùng đầy đủ';
    b.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 3px);width:max-content;max-width:94vw;transform:translateX(-50%);z-index:99990;padding:3px 12px;border-radius:999px;background:rgba(20,12,50,.78);border:1px solid rgba(255,212,90,.7);color:#ffe9a8;font:600 11px/1.4 "Be Vietnam Pro",system-ui,sans-serif;pointer-events:none;white-space:nowrap;text-wrap:balance';
    document.body.appendChild(b);
  }
  function setT(el, t) { if (el && el.textContent !== t) el.textContent = t; }
  function tune() {
    if (P === 'index.html' || P === '') {
      var o = $('g-other'); if (o) o.style.display = 'none';
      var g = $('t-google'); setT(g, 'Đăng nhập');
      var ic = document.querySelector('#g-btn svg'); if (ic) ic.style.display = 'none';
    }
    if (P === 'gioi_thieu_thiet_bi.html') {
      var d = $('dvs'); if (d) { d.style.pointerEvents = 'none'; d.style.opacity = '.7'; d.setAttribute('aria-disabled', 'true'); }
      var c = $('conn'); if (c) c.style.display = 'none';
      var a = $('again'); if (a) a.style.display = 'none';
      var n = $('nodev'); if (n) { n.className = 'btn'; setT(n, 'Tiếp tục'); n.style.display = 'block'; if (c) { var cs = getComputedStyle(c); n.style.background = cs.backgroundImage !== 'none' ? cs.backgroundImage : cs.backgroundColor; n.style.color = cs.color; n.style.boxShadow = cs.boxShadow; } }
      var nl = $('n2'); if (nl && nl.lastElementChild) setT(nl.lastElementChild, 'Bản dùng thử: chưa kết nối đồng hồ hay cân. Bạn tự ghi số đo.');
    }
  }
  function boot() { band(); tune(); var n = 0, iv = setInterval(function () { tune(); if (++n > 40) clearInterval(iv); }, 400); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
