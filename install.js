// Offers to put the page on the phone's home screen. Android: one tap. iPhone: Apple allows no button, so the steps in Safari's own bar.
(() => {
  const touch = matchMedia('(pointer: coarse)').matches, ios = 'standalone' in navigator; // only Apple's browsers have that property
  if (!touch || navigator.standalone || matchMedia('(display-mode: standalone)').matches) return;
  try { if (sessionStorage.getItem('later')) return; } catch {}
  let lang = 'en'; try { lang = JSON.parse(localStorage.getItem('barber-demo-en')).lang || 'en'; } catch {}
  const T = {
    en: ['Put it on your phone', 'Free, no account.', 'Install', 'Not now', 'In Safari’s bar, below this page, tap', 'or', 'Tap Share', 'Tap View More, then Add to Home Screen', 'Tap the ⋮ menu at the top', 'Tap Install app or Add to Home screen'],
    ar: ['نزّله على تلفونك', 'مجاني وبلا حساب.', 'تنزيل', 'ليس الآن', 'في شريط Safari تحت هذه الصفحة، اضغط', 'أو', 'اضغط Share (مشاركة)', 'اضغط View More (عرض المزيد)، ثم Add to Home Screen (إضافة إلى الشاشة الرئيسية)', 'اضغط قائمة ⋮ في الأعلى', 'اضغط Install app (تثبيت) أو Add to Home screen'],
    ckb: ['بیخە سەر مۆبایلەکەت', 'بەخۆڕایی، بێ هەژمار.', 'دابەزاندن', 'ئێستا نا', 'لە شریتی Safari لەژێر ئەم پەڕەیە، دابگرە', 'یان', 'Share دابگرە', 'View More دابگرە، پاشان Add to Home Screen', 'لیستی ⋮ لە سەرەوە دابگرە', 'Install app یان Add to Home screen دابگرە'],
    kmr: ['Li ser telefona xwe deyne', 'Belaş, bê hesab.', 'Saz bike', 'Niha na', 'Di şerîta Safari ya li binê vê rûpelê de, li vê bixe:', 'an', 'Li Share bixe', 'Li View More bixe, paşê li Add to Home Screen', 'Li menuya ⋮ ya jor bixe', 'Li Install app an Add to Home screen bixe'],
  }[lang];
  const pic = (d) => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const MENU = pic('M5 7h14M5 12h14M5 17h9'), MORE = pic('M6 12h.01M12 12h.01M18 12h.01'), SHARE = pic('M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2'), ADD = pic('M4 4h16v16H4zM12 8v8M8 12h8');
  const steps = `<ol>${(ios ? [`${T[4]} ${MENU} ${T[5]} ${MORE}`, `${T[6]} ${SHARE}`, `${T[7]} ${ADD}`] : [T[8], T[9]]).map((t) => `<li><span>${t}</span></li>`).join('')}</ol>`;
  const el = document.createElement('div'); let ready = null;
  el.id = 'install'; el.dir = lang === 'ar' || lang === 'ckb' ? 'rtl' : 'ltr';
  el.innerHTML = `<style>
#install{position:fixed;inset:0;z-index:99;display:flex;align-items:flex-end;background:rgba(0,0,0,.6);font:16px/1.4 'Mona Sans','Noto Sans Arabic',system-ui,sans-serif;color:#14201A}
#install>section{width:100%;box-sizing:border-box;padding:24px 24px calc(20px + env(safe-area-inset-bottom));background:#F4F0E6;border-radius:28px 28px 0 0}
#install .top{display:flex;gap:14px;align-items:center;margin:0 0 18px}#install img{width:60px;height:60px;border-radius:14px}
#install h2{margin:0;font-size:21px;line-height:1.2;font-weight:650;color:inherit}#install p{margin:4px 0 0;font-size:15px;color:#46534C}
#install ol{margin:0 0 6px;padding-inline-start:26px;font-size:17px;line-height:1.5}#install li{margin-bottom:12px;padding-inline-start:6px}#install li::marker{font-weight:700}
#install ol svg{width:24px;height:24px;vertical-align:-6px}#install .down{height:30px;text-align:center;animation:in-d 1.1s ease-in-out infinite alternate}@keyframes in-d{to{transform:translateY(8px)}}@media(prefers-reduced-motion:reduce){#install .down{animation:none}}
#install button{display:block;width:100%;min-height:54px;border:0;border-radius:27px;font:650 17px 'Mona Sans','Noto Sans Arabic',system-ui,sans-serif;background:#14241C;color:#F4F0E6}#install button.no{min-height:48px;margin-top:4px;background:none;color:#14201A;font-weight:550;font-size:16px}</style>
<section role="dialog" aria-modal="true" aria-labelledby="in-t"><div class="top"><img src="icon-192.png" alt=""><div><h2 id="in-t">${T[0]}</h2><p>${T[1]}</p></div></div>
<div class="s">${ios ? steps : ''}</div>${ios ? '' : `<button class="go">${T[2]}</button>`}<button class="no">${T[3]}</button>${ios ? '<div class="down" aria-hidden="true">' + pic('M12 4v16M5 13l7 7 7-7') + '</div>' : ''}</section>`;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ready = e; });
  addEventListener('appinstalled', () => el.remove());
  el.querySelector('.no').onclick = () => { try { sessionStorage.setItem('later', '1'); } catch {} el.remove(); };
  const go = el.querySelector('.go');
  if (go) go.onclick = async () => {
    // Chrome sometimes holds its own install window back; then the two steps do the same job
    if (!ready) { el.querySelector('.s').innerHTML = steps; go.remove(); return; }
    const e = ready; ready = null; e.prompt(); if ((await e.userChoice).outcome === 'accepted') el.remove();
  };
  document.body.append(el);
})();
