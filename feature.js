/* STYLE - live chair board: see today's free slots per barber (linked to the shop's CRM) and grab one. */
window.FEATURE = (() => {
 const B = [{ id: 'ibrahim', ar: 'أ. إبراهيم', en: 'Mr. Ibrahim' }, { id: 'b2', ar: 'الحلاق الثاني', en: 'Second barber' }];
 const st = { day: new Date().getHours() >= 20 ? 1 : 0, barber: 'ibrahim', svc: 'cut', slot: '' };
 const L = {
  ar: { kick: 'احجز دورك', title: 'شوف الكرسي فاضي إمتى، <em>واحجز في ثانية.</em>', sub: 'المواعيد هنا مربوطة بجدول الصالون، فاللي تشوفه فاضي هو فاضي فعلًا.', today: 'النهارده', tmr: 'بكرة', after: 'بعد بكرة', svc: 'الخدمة', barber: 'الحلاق', name: 'الاسم', phone: 'واتساب', book: 'احجز الساعة', pick: 'اختر ساعة فاضية', need: 'اختر ساعة واكتب الاسم والرقم', ok: 'اتحجز! رقم الموعد', taken: 'محجوز', free: 'فاضي', fri: 'الجمعة إجازة', now: 'في الكرسي الآن', wa: 'تأكيد على واتساب' },
  en: { kick: 'Book your slot', title: 'See when the chair is free, <em>book in a second.</em>', sub: 'These slots are linked to the shop\'s schedule, so what you see as free is really free.', today: 'Today', tmr: 'Tomorrow', after: 'Day after', svc: 'Service', barber: 'Barber', name: 'Name', phone: 'WhatsApp', book: 'Book', pick: 'Pick a free time', need: 'Pick a time and add name and number', ok: 'Booked! Appointment no.', taken: 'Taken', free: 'Free', fri: 'Friday off', now: 'In the chair now', wa: 'Confirm on WhatsApp' }
 };
 const SL = []; for (let h = 10; h < 24; h++) for (const m of ['00', '30']) SL.push(String(h).padStart(2, '0') + ':' + m);
 const toM = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
 function busy(ctx) {
  const d = ctx.DB.off(st.day), I = ctx.DB.items().filter(j => j.date === d && j.status !== 'noshow' && j.time && (j.barber === st.barber || j.barber === 'any'));
  const set = new Set();
  I.forEach(j => { const dur = Math.max(30, (j.services || []).reduce((a, s) => a + ((ctx.C.services.find(x => x.id === s) || {}).min || 30), 0)); for (let k = 0; k < dur; k += 30) set.add(toM(j.time) + k - (toM(j.time) % 30)); });
  return set;
 }
 function draw(ctx) {
  const l = L[ctx.lang], d = new Date(ctx.DB.off(st.day) + 'T12:00'), now = new Date(), nowM = now.getHours() * 60 + now.getMinutes();
  if (d.getDay() === 5) { ctx.$('#slGrid').innerHTML = `<p class="sl-off">${l.fri}</p>`; return; }
  const bz = busy(ctx), need = (ctx.C.services.find(s => s.id === st.svc) || {}).min || 30;
  ctx.$('#slGrid').innerHTML = SL.map(t => { const m = toM(t), past = st.day === 0 && m < nowM; let ok = !past; for (let k = 0; k < need; k += 30) if (bz.has(m + k)) ok = false; return `<button type="button" class="sl ${ok ? '' : 'x'} ${st.slot === t ? 'on' : ''}" ${ok ? `data-sl="${t}"` : 'disabled'}><b dir="ltr">${t}</b><small>${ok ? l.free : past ? '—' : l.taken}</small></button>`; }).join('');
  ctx.$$('[data-sl]').forEach(b => b.onclick = () => { st.slot = b.dataset.sl; ctx.$$('[data-sl]').forEach(x => x.classList.toggle('on', x === b)); ctx.$('#slBook').textContent = l.book + ' ' + st.slot; });
  const inChair = ctx.DB.items().filter(j => j.status === 'chair' && j.date === ctx.DB.off(0));
  ctx.$('#slNow').innerHTML = B.map(b => { const c = inChair.find(j => j.barber === b.id); return `<div class="ch ${c ? 'busy' : ''}"><i></i><span><b>${ctx.nm(b)}</b><small>${c ? l.now : l.free}</small></span></div>`; }).join('');
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat sl-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="sl-grid-w"><div class="sl-ctl">
    <div class="sl-now" id="slNow"></div>
    <div class="seg">${[l.today, l.tmr, l.after].map((x, i) => `<button type="button" data-day="${i}" class="${st.day === i ? 'on' : ''}">${x}</button>`).join('')}</div>
    <label><span>${l.svc}</span><select id="slSvc">${ctx.C.services.map(s => `<option value="${s.id}" ${s.id === st.svc ? 'selected' : ''}>${ctx.nm(s)} · ${s.min}′</option>`).join('')}</select></label>
    <label><span>${l.barber}</span><select id="slBar">${B.map(b => `<option value="${b.id}" ${b.id === st.barber ? 'selected' : ''}>${ctx.nm(b)}</option>`).join('')}</select></label>
    <label><span>${l.name}</span><input id="slName"></label><label><span>${l.phone}</span><input id="slPhone" dir="ltr" inputmode="tel"></label>
    <button type="button" class="btn pri wide" id="slBook">${l.pick}</button><p class="err" id="slErr" hidden>${l.need}</p><div class="sl-ok" id="slOk" hidden></div>
   </div><div class="sl-grid" id="slGrid"></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-day]').forEach(b => b.onclick = () => { st.day = +b.dataset.day; st.slot = ''; ctx.$$('[data-day]').forEach(x => x.classList.toggle('on', x === b)); draw(ctx); });
   $('#slSvc').onchange = e => { st.svc = e.target.value; st.slot = ''; draw(ctx); };
   $('#slBar').onchange = e => { st.barber = e.target.value; st.slot = ''; draw(ctx); };
   $('#slBook').onclick = () => {
    const l = L[ctx.lang], n = $('#slName').value.trim(), ph = $('#slPhone').value.replace(/\D/g, '');
    if (!st.slot || n.length < 2 || ph.length < 8) { $('#slErr').hidden = false; return; }
    $('#slErr').hidden = true;
    const it = ctx.DB.add({ name: n, phone: ph, services: [st.svc], date: ctx.DB.off(st.day), time: st.slot, barber: st.barber, status: 'confirmed', source: 'website' });
    const s = ctx.C.services.find(x => x.id === st.svc);
    $('#slOk').hidden = false; $('#slOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa('STYLE booking ' + it.id + ': ' + s.en + ', ' + it.date + ' ' + it.time + ', ' + n)}">${l.wa}</a>`;
    st.slot = ''; draw(ctx); $('#slBook').textContent = l.pick;
   };
   clearInterval(window._slT); window._slT = setInterval(() => draw(ctx), 15000);
  }
 };
})();
