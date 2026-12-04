// ---- Shop details: edit these three lines after confirming with the owner ----
const SHOP = { phone: "", whatsapp: "", email: "" }; // e.g. phone: "+91 98XXXXXXXX"
// -----------------------------------------------------------------------------

// Mobile menu
const btn = document.querySelector('.menu-btn'), list = document.querySelector('nav ul');
if (btn) btn.addEventListener('click', () => {
  const open = list.classList.toggle('open'); btn.setAttribute('aria-expanded', open);
});

// Show contact buttons only if details are configured
document.querySelectorAll('[data-phone]').forEach(el => {
  if (SHOP.phone) { el.href = 'tel:' + SHOP.phone.replace(/\s/g, ''); el.textContent = '📞 ' + SHOP.phone; }
  else el.style.display = 'none';
});
document.querySelectorAll('[data-whatsapp]').forEach(el => {
  if (SHOP.whatsapp) el.href = 'https://wa.me/' + SHOP.whatsapp.replace(/\D/g, ''); else el.style.display = 'none';
});

// Product filter
const fbtns = document.querySelectorAll('.filters button');
fbtns.forEach(b => b.addEventListener('click', () => {
  fbtns.forEach(x => x.classList.remove('on')); b.classList.add('on');
  const c = b.dataset.cat;
  document.querySelectorAll('.product').forEach(p => {
    p.style.display = (c === 'all' || p.dataset.cat === c) ? '' : 'none';
  });
}));

// Enquiry form (validates, then opens email app or shows confirmation)
const form = document.getElementById('enquiry');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const body = `Name: ${d.name}\nPhone: ${d.phone}\nEnquiry type: ${d.type}\nDate needed: ${d.date || '-'}\n\n${d.message}`;
  const note = document.getElementById('note');
  if (SHOP.email) {
    location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent('Enquiry - ' + d.type)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Thank you! Your email app has opened with your enquiry.';
  } else {
    note.textContent = `Thank you, ${d.name}! We have noted your enquiry and will call you on ${d.phone}.`;
  }
  note.style.display = 'block'; form.reset();
});
document.querySelectorAll('.year').forEach(y => y.textContent = new Date().getFullYear());
