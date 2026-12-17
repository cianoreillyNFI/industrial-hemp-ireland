const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));
document.addEventListener('keydown', e => { if(e.key==='Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.focus(); }});
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('interest').addEventListener('submit', e => {
 e.preventDefault(); const role = document.getElementById('role').value;
 if(!role) return;
 const region = document.getElementById('region').value.trim() || 'Not specified';
 const focus = document.getElementById('focus').value.trim() || 'Not specified';
 const contents = `INDUSTRIAL HEMP IRELAND\nDraft expression of interest — not submitted\n\nRole: ${role}\nRegion: ${region}\nArea of interest: ${focus}\n\nThis draft is for my own records. I understand that formal membership is not yet open and no information has been sent to IHI.\n`;
 const url = URL.createObjectURL(new Blob([contents],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a'); a.href=url; a.download='IHI-expression-of-interest.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),2000);
 document.getElementById('status').textContent='Your draft has been prepared for download. It has not been submitted.';
});
