/* Mode terang / gelap untuk semua halaman. Pilihan disimpan di browser. */
(function(){
  const K='tema',root=document.documentElement;
  let light=false;try{light=localStorage.getItem(K)==='light'}catch(e){}
  const CSS=`
html.light{color-scheme:light}
html.light body{color:#0f172a}
html.light body,html.light .bg-dots{background:radial-gradient(900px 420px at 90% -8%,rgba(220,38,38,.13),transparent 60%),radial-gradient(700px 380px at -10% 0%,rgba(244,63,94,.09),transparent 60%),#fff7f7!important;background-attachment:fixed!important}
html.light .bg-slate-950{background-color:#f1f5f9}
html.light .bg-slate-950\\/90{background-color:#f8fafc}
html.light .bg-slate-900,html.light .bg-slate-900\\/90,html.light .bg-slate-900\\/95{background-color:rgba(255,255,255,.96)}
html.light .bg-slate-800{background-color:#e2e8f0}
html.light .bg-slate-700{background-color:#cbd5e1}
html.light .hover\\:bg-slate-800:hover{background-color:#e2e8f0}
html.light .hover\\:bg-slate-700:hover{background-color:#cbd5e1}
html.light .border-slate-800,html.light .border-slate-800\\/60,html.light .border-slate-800\\/70{border-color:#e2e8f0}
html.light .border-slate-700,html.light .border-slate-700\\/80{border-color:#cbd5e1}
html.light .text-slate-100{color:#0f172a}
html.light .text-slate-200{color:#1e293b}
html.light .text-slate-300{color:#334155}
html.light .text-slate-400,html.light .text-slate-500{color:#64748b}
html.light .text-slate-600,html.light .text-slate-700{color:#94a3b8}
html.light .text-red-300{color:#b91c1c}
html.light .text-red-400{color:#dc2626}
html.light .text-red-200{color:#991b1b}
html.light .text-green-200{color:#166534}
html.light .text-green-400{color:#15803d}
html.light .text-amber-400{color:#b45309}
html.light .text-sky-300{color:#0369a1}
html.light .bg-red-950,html.light .bg-red-950\\/50{background-color:#fee2e2}
html.light .hover\\:bg-red-950:hover,html.light .hover\\:bg-red-900:hover{background-color:#fecaca}
html.light .bg-green-950{background-color:#dcfce7}
html.light .bg-green-600\\/90{background-color:#16a34a}
html.light .card,html.light [class*="from-red-600 to-"],html.light [class*="from-red-900"],html.light .bg-red-600,html.light .bg-green-600\\/90{color:#fff}
html.light svg line[stroke="#1e293b"]{stroke:#e2e8f0}
html.light .shadow-2xl{--tw-shadow-color:rgba(15,23,42,.15)}
.theme-btn{display:inline-flex;align-items:center;justify-content:center}
`;
  const st=document.createElement('style');st.id='theme-css';st.textContent=CSS;(document.head||root).appendChild(st);
  const icon=()=>`<i class="fa-solid ${light?'fa-moon':'fa-sun'}"></i>`;
  function apply(){
    root.classList.toggle('dark',!light);root.classList.toggle('light',light);
    const rk=document.getElementById('tema-merah');if(rk)rk.disabled=light;   // rekening.html punya tema gelap sendiri
    document.querySelectorAll('.theme-btn').forEach(b=>b.innerHTML=icon());
  }
  window.toggleTheme=()=>{light=!light;try{localStorage.setItem(K,light?'light':'dark')}catch(e){}apply()};
  window.themeBtn=(cls='')=>`<button type="button" class="theme-btn ${cls}" onclick="toggleTheme()" aria-label="Ganti mode terang atau gelap" title="Mode terang / gelap">${icon()}</button>`;
  apply();document.addEventListener('DOMContentLoaded',apply);
})();
