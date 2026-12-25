// Offers to put the page on the phone's home screen. Android: one tap. iPhone: Apple allows no button, so two pictured steps.
(() => {
  const touch = matchMedia('(pointer: coarse)').matches, ios = 'standalone' in navigator; // only Apple's browsers have that property
  if (!touch || navigator.standalone || matchMedia('(display-mode: standalone)').matches) return;
  try { if (sessionStorage.getItem('later')) return; } catch {}
  let lang = 'en'; try { lang = JSON.parse(localStorage.getItem('barber-demo-en')).lang || 'en'; } catch {}
  const T = {
    en: ['Put it on your phone', 'Opens like any app. Free, no account.', 'Install', 'Not now', 'Tap Share', 'If you don’t see it, tap ••• first', 'Choose “Add to Home Screen”', 'Tap the ⋮ menu at the top', 'Choose “Install app” or “Add to Home screen”'],
    ar: ['نزّله على تلفونك', 'يفتح مثل أي تطبيق. مجاني وبلا حساب.', 'تنزيل', 'ليس الآن', 'اضغط زر المشاركة', 'إذا لم يظهر، اضغط ••• أولاً', 'اختر «إضافة إلى الشاشة الرئيسية»', 'اضغط قائمة ⋮ في الأعلى', 'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»'],
    ckb: ['بیخە سەر مۆبایلەکەت', 'وەک هەر ئەپێک دەکرێتەوە. بەخۆڕایی، بێ هەژمار.', 'دابەزاندن', 'ئێستا نا', 'دوگمەی Share دابگرە', 'ئەگەر دیار نەبوو، سەرەتا ••• دابگرە', '«Add to Home Screen» هەڵبژێرە', 'لیستی ⋮ لە سەرەوە دابگرە', '«Install app» یان «Add to Home screen» هەڵبژێرە'],
    kmr: ['Li ser telefona xwe deyne', 'Wek her sepanê vedibe. Belaş, bê hesab.', 'Saz bike', 'Niha na', 'Li Share bixe', 'Heke xuya nebe, pêşî li ••• bixe', '“Add to Home Screen” hilbijêre', 'Li menuya ⋮ ya jor bixe', '“Install app” an “Add to Home screen” hilbijêre'],
  }[lang];
  const pic = (d) => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const SHARE = pic('M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2'), ADD = pic('M4 4h16v16H4zM12 8v8M8 12h8'), DOTS = pic('M12 5v.01M12 12v.01M12 19v.01');
  const step = (icon, text, small) => `<li>${icon}<span>${text}${small ? `<small>${small}</small>` : ''}</span></li>`;
  const steps = `<ol>${ios ? step(SHARE, T[4], T[5]) + step(ADD, T[6]) : step(DOTS, T[7]) + step(ADD, T[8])}</ol>`;
  const el = document.createElement('div'); let ready = null;
  el.id = 'install'; el.dir = lang === 'ar' || lang === 'ckb' ? 'rtl' : 'ltr';
  el.innerHTML = `<style>
#install{position:fixed;inset:0;z-index:99;display:flex;align-items:flex-end;background:rgba(0,0,0,.6);font:16px/1.4 'Mona Sans','Noto Sans Arabic',system-ui,sans-serif;color:#14201A}
#install>section{width:100%;box-sizing:border-box;padding:24px 24px calc(20px + env(safe-area-inset-bottom));background:#F4F0E6;border-radius:28px 28px 0 0}
#install .top{display:flex;gap:14px;align-items:center;margin:0 0 18px}#install img{width:60px;height:60px;border-radius:14px}
#install h2{margin:0;font-size:21px;line-height:1.2;font-weight:650;color:inherit}#install p{margin:4px 0 0;font-size:15px;color:#46534C}
#install ol{list-style:none;margin:0 0 8px;padding:0}#install li{display:flex;gap:14px;align-items:center;min-height:60px;padding:8px 14px;margin-bottom:8px;border-radius:16px;background:#E4E6DB;font-weight:600}#install li svg{flex:none}
#install small{display:block;font-weight:450;font-size:14px;color:#46534C}
#install button{display:block;width:100%;min-height:54px;border:0;border-radius:27px;font:650 17px 'Mona Sans','Noto Sans Arabic',system-ui,sans-serif;background:#14241C;color:#F4F0E6}#install button.no{min-height:48px;margin-top:4px;background:none;color:#14201A;font-weight:550;font-size:16px}</style>
<section role="dialog" aria-modal="true" aria-labelledby="in-t"><div class="top"><img src="icon-192.png" alt=""><div><h2 id="in-t">${T[0]}</h2><p>${T[1]}</p></div></div>
<div class="s">${ios ? steps : ''}</div>${ios ? '' : `<button class="go">${T[2]}</button>`}<button class="no">${T[3]}</button></section>`;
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
