/* Warung Amba · core bersama untuk owner.html, kasir.html, karyawan.html, supplier.html */
tailwind.config={darkMode:'class',theme:{extend:{fontFamily:{sans:['Inter','sans-serif'],mono:['JetBrains Mono','monospace']}}}};
(function(){
  document.documentElement.className='dark';
  ['https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css','https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap'].forEach(h=>{const l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.appendChild(l)});
  const s=document.createElement('style');
  s.textContent=`body{background:radial-gradient(900px 420px at 90% -8%,rgba(220,38,38,.30),transparent 60%),radial-gradient(700px 380px at -10% 0%,rgba(244,63,94,.16),transparent 60%),#020617;background-attachment:fixed}
  ::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-thumb{background:rgba(71,85,105,.6);border-radius:9999px}`;
  document.head.appendChild(s);
})();

const sb=supabase.createClient("https://vqpnpjvqvpkgtzxtpiai.supabase.co","sb_publishable_CIEcioCBR86dpspCRiyi5A_SGZA9hCB");
const $=id=>document.getElementById(id);
const rp=n=>'Rp '+Number(n||0).toLocaleString('id-ID');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C={
  inp:'w-full px-3.5 py-2.5 bg-slate-950/90 border border-slate-700/80 rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20',
  btn:'px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-sm font-semibold transition disabled:opacity-50',
  btn2:'px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold transition',
  ok:'px-3 py-1.5 rounded-lg bg-green-600/90 hover:bg-green-500 text-xs font-semibold transition',
  bad:'px-3 py-1.5 rounded-lg bg-red-950 hover:bg-red-900 text-red-300 text-xs font-semibold transition',
  card:'bg-slate-900/90 border border-slate-800 rounded-2xl'
};
const S={me:null,P:[],O:[],D:[],U:[],T:[],A:[],X:[],V:null,cfg:null,tab:null,pq:'',of:'all'};
const ROLE={admin:'Owner',kasir:'Kasir Admin',karyawan:'Karyawan',user:'Karyawan',customer:'Pelanggan',supplier:'Pemasok'};
const stat=s=>s.includes('Lunas')?'bg-green-500/15 text-green-400':s.includes('Ditolak')?'bg-red-500/15 text-red-300':'bg-amber-500/15 text-amber-400';
const pill=(t,c)=>`<span class="inline-block px-2 py-1 rounded-md text-[11px] font-semibold ${c}">${esc(t)}</span>`;

/* ---------- UI dasar ---------- */
function ui(){
  if($('ovl'))return;
  document.body.insertAdjacentHTML('beforeend',`<div id="ovl" class="hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center" onclick="if(event.target===this)closeModal()"><div id="mbox" class="w-full sm:max-w-md bg-slate-900 border border-slate-800 sm:rounded-3xl rounded-t-3xl shadow-2xl max-h-[92dvh] overflow-y-auto"></div></div><div id="toasts" class="fixed top-20 right-4 z-50 flex flex-col gap-2 pointer-events-none"></div>`);
}
function toast(m,ok=true){ui();const t=document.createElement('div');t.className=`px-4 py-3 rounded-xl text-sm font-medium shadow-xl border ${ok?'bg-green-950 border-green-500/40 text-green-200':'bg-red-950 border-red-500/40 text-red-200'}`;t.textContent=m;$('toasts').appendChild(t);setTimeout(()=>t.remove(),2800)}
function modal(h){ui();$('mbox').innerHTML=h;$('ovl').classList.remove('hidden')}
function closeModal(){$('ovl')&&$('ovl').classList.add('hidden')}
const mhead=(t,s='')=>`<div class="flex items-start justify-between p-5 pb-3"><div><h2 class="text-lg font-bold">${t}</h2>${s?`<p class="text-xs text-slate-400 mt-0.5">${s}</p>`:''}</div><button onclick="closeModal()" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button></div>`;
function formModal(title,fields,onSubmit,label='Simpan',sub=''){
  modal(mhead(title,sub)+`<form id="fm" class="px-5 pb-5 space-y-3">${fields.map(f=>`<div><label class="text-xs text-slate-400 block mb-1">${f.l}</label>${
    f.type==='file'?`<input id="f_${f.k}" type="file" accept="image/*" onchange="pickImg(this)" class="${C.inp} file:mr-3 file:rounded-lg file:border-0 file:bg-slate-800 file:px-3 file:py-1.5 file:text-xs file:text-slate-200"><img id="pv_${f.k}" src="${esc(f.v||'')}" alt="Pratinjau" class="${f.v?'':'hidden '}mt-2 h-24 rounded-xl border border-slate-700 object-cover">`:f.type==='select'?`<select id="f_${f.k}" class="${C.inp}">${f.opts.map(([v,t])=>`<option value="${esc(v)}" ${String(v)===String(f.v)?'selected':''}>${esc(t)}</option>`).join('')}</select>`
    :`<input id="f_${f.k}" type="${f.type||'text'}" value="${esc(f.v??'')}" ${f.req===false?'':'required'} ${f.min!==undefined?`min="${f.min}"`:''} placeholder="${esc(f.p||'')}" class="${C.inp}">`}</div>`).join('')}
    <div id="fmsg" class="text-xs text-red-400 min-h-[1rem]"></div><button class="${C.btn} w-full">${label}</button></form>`);
  $('fm').onsubmit=async e=>{e.preventDefault();const o={};fields.forEach(f=>o[f.k]=f.type==='file'?($('f_'+f.k).dataset.url||f.v||''):$('f_'+f.k).value.trim());const err=await onSubmit(o);if(err)$('fmsg').textContent=err;else closeModal()};
}
/* ---------- gambar: dikecilkan di browser (maks 800px) lalu disimpan sebagai teks ---------- */
function pickImg(inp){
  const f=inp.files[0];if(!f)return;
  if(!f.type.startsWith('image/'))return toast('File harus berupa gambar',false);
  if(f.size>8*1024*1024)return toast('Ukuran gambar maksimal 8 MB',false);
  const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{const k=Math.min(1,800/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
    const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);
    inp.dataset.url=cv.toDataURL('image/jpeg',.85);const pv=$('pv_'+inp.id.slice(2));pv.src=inp.dataset.url;pv.classList.remove('hidden');URL.revokeObjectURL(u)};
  im.onerror=()=>toast('Gambar tidak bisa dibaca',false);im.src=u;
}
const thumb=p=>p.gambar?`<img src="${esc(p.gambar)}" alt="" class="inline-block w-9 h-9 rounded-lg object-cover align-middle mr-1">`:`<span class="mr-1">${esc(p.icon||'📦')}</span>`;
const tbl=(heads,rows,empty='Belum ada data.')=>`<div class="${C.card} overflow-x-auto"><table class="w-full text-sm min-w-[560px]"><thead><tr class="text-left text-xs text-slate-400 border-b border-slate-800">${heads.map(h=>`<th class="px-4 py-3 font-semibold">${h}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr class="border-b border-slate-800/60 last:border-0 align-top">${r.map(c=>`<td class="px-4 py-3">${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${heads.length}" class="px-4 py-10 text-center text-slate-500">${empty}</td></tr>`}</tbody></table></div>`;

/* ---------- login & shell ---------- */
async function boot(cfg){
  S.cfg=cfg;document.title=cfg.title+' · Warung Amba';
  let me=null;try{me=JSON.parse(localStorage.getItem('aktif_user')||'null')}catch(e){}
  const ok=u=>u&&(u.role==='admin'||cfg.roles.includes(u.role));
  if(!ok(me))return loginScreen(cfg,me?'Akun ini tidak punya akses ke halaman '+cfg.title+'.':'');
  S.me=me;ui();await loadAll();shell();go(cfg.tabs[0][0]);live();
}
function loginScreen(cfg,msg){
  document.body.innerHTML=`<div class="min-h-screen flex items-center justify-center p-4"><div class="w-full max-w-sm ${C.card} p-6 shadow-2xl">
  <div class="text-center mb-5"><div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-red-900/40"><i class="fa-solid ${cfg.icon||'fa-user-shield'} text-xl text-white"></i></div>
  <h1 class="text-xl font-extrabold tracking-tight">${cfg.title}</h1><p class="text-xs text-slate-400 mt-1">${cfg.sub||''}</p></div>
  <form id="lf" class="space-y-3"><input id="lu" class="${C.inp}" placeholder="Username" required autocomplete="username"><input id="lp" type="password" class="${C.inp}" placeholder="Kata sandi" required autocomplete="current-password">
  <div id="lm" class="text-xs text-red-400 min-h-[1rem]">${esc(msg||'')}</div><button class="${C.btn} w-full">Masuk</button></form>${cfg.extra||''}
  <a href="index.html" class="block text-center text-xs text-slate-500 hover:text-red-400 mt-5">Kembali ke toko</a></div></div>`;
  $('lf').onsubmit=async e=>{e.preventDefault();
    const {data:m}=await sb.from('profiles').select('*').eq('username',$('lu').value.trim().toLowerCase()).eq('password',$('lp').value).maybeSingle();
    if(!m)return $('lm').textContent='Username atau kata sandi salah.';
    if(m.status&&m.status!=='aktif')return $('lm').textContent='Akun belum aktif atau ditolak.';
    if(!(m.role==='admin'||cfg.roles.includes(m.role)))return $('lm').textContent='Peran '+(ROLE[m.role]||m.role)+' tidak punya akses halaman ini.';
    localStorage.setItem('aktif_user',JSON.stringify(m));location.reload()};
}
function logout(){localStorage.removeItem('aktif_user');location.reload()}
function shell(){
  const links=[['owner.html','Owner','fa-crown'],['kasir.html','Kasir','fa-cash-register'],['karyawan.html','Karyawan','fa-boxes-stacked'],['supplier.html','Pemasok','fa-truck'],['rekening.html','Rekening','fa-building-columns']];
  const t=S.cfg.tabs;
  document.body.innerHTML=`<header class="sticky top-0 z-30 bg-slate-900/90 backdrop-blur border-b border-slate-800"><div class="max-w-6xl mx-auto px-4 h-16 flex items-center gap-3">
    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center shadow-lg shadow-red-900/40 shrink-0"><i class="fa-solid ${S.cfg.icon||'fa-user-shield'} text-white"></i></div>
    <div class="leading-tight min-w-0"><div class="font-extrabold tracking-tight truncate">${S.cfg.title}</div><div class="text-[11px] text-red-400 truncate">${esc(S.me.name)} · ${ROLE[S.me.role]||S.me.role}</div></div>
    <div class="flex-1"></div>
    ${S.me.role==='admin'?`<div class="hidden md:flex gap-1">${links.filter(l=>l[0]!==location.pathname.split('/').pop()).map(l=>`<a href="${l[0]}" class="px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-800"><i class="fa-solid ${l[2]} mr-1.5 text-red-400"></i>${l[1]}</a>`).join('')}</div>`:''}
    <a href="index.html" class="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center" aria-label="Ke toko"><i class="fa-solid fa-store"></i></a>
    <button onclick="logout()" class="w-10 h-10 rounded-xl bg-slate-800 hover:text-red-400 flex items-center justify-center" aria-label="Keluar"><i class="fa-solid fa-right-from-bracket"></i></button></div>
    ${t.length>1?`<nav class="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto" id="tabs">${t.map(x=>`<button data-k="${x[0]}" onclick="go('${x[0]}')" class="shrink-0 px-4 py-2.5 text-sm font-semibold border-b-2 border-transparent text-slate-400"><i class="fa-solid ${x[2]} mr-1.5"></i>${x[1]}</button>`).join('')}</nav>`:''}</header>
    <main id="view" class="max-w-6xl mx-auto px-4 py-5"></main>`;
  ui();
}
function go(k){S.tab=k;document.querySelectorAll('#tabs button').forEach(b=>{const a=b.dataset.k===k;b.className=`shrink-0 px-4 py-2.5 text-sm font-semibold border-b-2 ${a?'border-red-500 text-white':'border-transparent text-slate-400'}`});S.cfg.tabs.find(x=>x[0]===k)[3]($('view'))}
async function loadAll(){
  const g=async(t,o)=>(await (o?sb.from(t).select('*').order(o,{ascending:false}):sb.from(t).select('*'))).data||[];
  S.P=(await sb.from('products').select('*').order('id')).data||[];
  [S.O,S.D,S.U]=await Promise.all([g('orders','created_at'),g('supplier_deliveries','created_at'),S.me.role==='admin'?g('profiles'):Promise.resolve([])]);
  if(S.me.role==='admin'||S.me.role==='kasir')[S.T,S.A,S.X]=await Promise.all([g('atm_topups','created_at'),sb.from('atm_accounts').select('username,nama,no_rekening,saldo').then(r=>r.data||[]),sb.from('atm_transactions').select('*').order('created_at',{ascending:false}).limit(20).then(r=>r.data||[])]);
  const {data:v}=await sb.from('vouchers').select('*').eq('is_active',true).limit(1);S.V=v&&v[0]||null;
}
let _t;
function live(){
  const ch=sb.channel('panel-live');['orders','products','supplier_deliveries','profiles','vouchers','atm_topups','atm_accounts'].forEach(t=>ch.on('postgres_changes',{event:'*',schema:'public',table:t},()=>{clearTimeout(_t);_t=setTimeout(async()=>{await loadAll();go(S.tab)},350)}));ch.subscribe();
}

/* ---------- RINGKASAN ---------- */
function viewRingkasan(el){
  const lunas=S.O.filter(o=>o.status.includes('Lunas')),omzet=lunas.reduce((s,o)=>s+Number(o.total),0),
  tunggu=S.O.filter(o=>/Menunggu|Pending/.test(o.status)).length,low=S.P.filter(p=>p.stok<=(p.stok_min??p.stokMin??0)).length,
  beli=S.D.filter(d=>d.status==='Diterima').reduce((s,d)=>s+Number(d.jumlah_stok)*Number(d.harga_beli),0);
  const card=(i,l,v,s)=>`<div class="${C.card} p-4"><i class="fa-solid ${i} text-red-400"></i><div class="text-xs text-slate-400 mt-2">${l}</div><div class="text-xl font-extrabold font-mono tracking-tight">${v}</div><div class="text-[11px] text-slate-500">${s}</div></div>`;
  el.innerHTML=`<div class="grid grid-cols-2 lg:grid-cols-4 gap-3">${card('fa-sack-dollar','Omzet lunas',rp(omzet),lunas.length+' pesanan')}${card('fa-receipt','Pesanan',S.O.length,tunggu+' menunggu')}${card('fa-triangle-exclamation','Stok menipis',low,S.P.length+' produk')}${card('fa-truck-ramp-box','Belanja pasokan',rp(beli),'Laba kotor '+rp(omzet-beli))}</div>
  <h2 class="font-bold mt-6 mb-3">Pesanan terbaru</h2>${tbl(['Order','Pelanggan','Total','Status'],S.O.slice(0,6).map(o=>[`<span class="font-mono font-bold">#${esc(o.order_id)}</span>`,esc(o.customer_name),`<span class="font-mono">${rp(o.total)}</span>`,pill(o.status,stat(o.status))]))}`;
}

/* ---------- PRODUK ---------- */
function viewProduk(el,o){
  S.po=o;
  el.innerHTML=`<div class="flex gap-2 mb-4"><input value="${esc(S.pq)}" oninput="S.pq=this.value;paintProduk()" class="${C.inp}" placeholder="Cari produk">${o.add?`<button onclick="formProduk()" class="${C.btn} whitespace-nowrap"><i class="fa-solid fa-plus mr-1.5"></i>Produk</button>`:''}</div><div id="pt"></div>`;
  paintProduk();
}
function paintProduk(){
  const o=S.po,l=S.P.filter(p=>p.nama.toLowerCase().includes(S.pq.toLowerCase()));
  $('pt').innerHTML=tbl(['Produk','Harga','Stok','Min','Status',''],l.map(p=>{const m=p.stok_min??0,st=p.stok<=0?pill('Habis','bg-red-500/15 text-red-300'):p.stok<=m?pill('Menipis','bg-amber-500/15 text-amber-400'):pill('Aman','bg-green-500/15 text-green-400');
    return [`${thumb(p)} <strong>${esc(p.nama)}</strong>`,`<span class="font-mono">${rp(p.harga)}</span>`,`<strong class="font-mono">${p.stok}</strong>`,m,st,
    `<div class="flex gap-1.5 flex-wrap"><button onclick="addStok(${p.id})" class="${C.ok}">+ Stok</button>${o.edit||o.stock?`<button onclick="formProduk(${p.id})" class="${C.btn2}">Edit</button>`:''}${o.del?`<button onclick="delProduk(${p.id})" class="${C.bad}">Hapus</button>`:''}</div>`]}),'Produk tidak ditemukan.');
}
function formProduk(id){
  const p=id?S.P.find(x=>x.id===id):{},full=!S.po.stock;
  formModal(id?'Edit produk':'Tambah produk',[...(full?[{k:'nama',l:'Nama produk',v:p.nama},{k:'harga',l:'Harga jual (Rp)',type:'number',min:0,v:p.harga},{k:'icon',l:'Ikon (emoji)',v:p.icon||'📦',req:false}]:[]),{k:'gambar',l:'Foto / sample produk (opsional)',type:'file',v:p.gambar,req:false},{k:'stok',l:'Stok',type:'number',min:0,v:p.stok??0},{k:'stok_min',l:'Batas stok minimum',type:'number',min:0,v:p.stok_min??5}],async v=>{
    const d={stok:+v.stok,stok_min:+v.stok_min};if(v.gambar)d.gambar=v.gambar;if(full){d.nama=v.nama;d.harga=+v.harga;d.icon=v.icon||'📦'}
    const {error}=id?await sb.from('products').update(d).eq('id',id):await sb.from('products').insert([d]);
    if(error)return error.message;toast('Produk tersimpan');await loadAll();go(S.tab)});
}
function addStok(id){const p=S.P.find(x=>x.id===id);formModal('Tambah stok',[{k:'n',l:p.nama+' · stok saat ini '+p.stok,type:'number',min:1,v:10},{k:'gambar',l:'Foto barang masuk (opsional)',type:'file',v:p.gambar,req:false}],async v=>{const {error}=await sb.from('products').update({stok:p.stok+ +v.n,...(v.gambar?{gambar:v.gambar}:{})}).eq('id',id);if(error)return error.message;toast('Stok ditambah');await loadAll();go(S.tab)})}
function delProduk(id){const p=S.P.find(x=>x.id===id);modal(mhead('Hapus produk?')+`<div class="px-5 pb-5"><p class="text-sm text-slate-300">${esc(p.nama)} akan dihapus dari katalog toko.</p><div class="grid grid-cols-2 gap-2 mt-4"><button onclick="closeModal()" class="${C.btn2} py-2.5">Batal</button><button onclick="doDel('products',${id})" class="${C.bad} py-2.5">Hapus</button></div></div>`)}
async function doDel(t,id,col='id'){const {error}=await sb.from(t).delete().eq(col,id);closeModal();if(error)return toast(error.message,false);toast('Terhapus');await loadAll();go(S.tab)}

/* ---------- PESANAN ---------- */
function viewPesanan(el,o){
  S.oo=o;
  el.innerHTML=`<div class="flex gap-2 mb-4 overflow-x-auto">${[['all','Semua'],['wait','Menunggu'],['paid','Lunas'],['rej','Ditolak']].map(([k,l])=>`<button onclick="S.of='${k}';viewPesanan($('view'),S.oo)" class="shrink-0 px-4 py-2 rounded-full text-xs font-semibold border ${S.of===k?'bg-red-600 border-red-500':'bg-slate-900 border-slate-700 text-slate-300'}">${l}</button>`).join('')}${o.del?`<button onclick="bersihLunas()" class="${C.bad} ml-auto shrink-0">Bersihkan yang lunas</button>`:''}</div><div id="ot"></div>`;
  const f={all:()=>true,wait:s=>/Menunggu|Pending/.test(s),paid:s=>s.includes('Lunas'),rej:s=>s.includes('Ditolak')}[S.of];
  $('ot').innerHTML=tbl(['Order','Pelanggan','Barang','Total','Status',''],S.O.filter(x=>f(x.status)).slice(0,60).map(x=>{
    const pend=/Menunggu|Pending/.test(x.status);
    return [`<span class="font-mono font-bold">#${esc(x.order_id)}</span>`,esc(x.customer_name),`<span class="text-xs text-slate-400">${(x.items||[]).map(i=>esc(i.nama)+' ×'+i.qty).join(', ')}</span>`,
    `<span class="font-mono font-bold">${rp(x.total)}</span>${x.diskon>0?`<div class="text-[11px] text-red-300">Diskon ${rp(x.diskon)}</div>`:''}`,
    pill(x.status,stat(x.status))+`<div class="text-[11px] text-slate-500 mt-1">${esc(x.metode_bayar||'Belum bayar')}</div>`,
    o.act&&pend?`<div class="flex gap-1.5"><button onclick="accOrder('${x.order_id}')" class="${C.ok}">Acc lunas</button><button onclick="tolakOrder('${x.order_id}')" class="${C.bad}">Tolak</button></div>`:(x.disetujui_oleh?`<span class="text-[11px] text-slate-500">${esc(x.disetujui_oleh)}</span>`:'')]}),'Tidak ada pesanan di kategori ini.');
}
async function accOrder(id){const {error}=await sb.from('orders').update({status:'Sudah Lunas (Diverifikasi Kasir/Juragan)',disetujui_oleh:ROLE[S.me.role]+' @'+S.me.username}).eq('order_id',id);if(error)return toast(error.message,false);toast('Pesanan #'+id+' lunas');await loadAll();go(S.tab)}
function tolakOrder(id){formModal('Tolak pesanan',[{k:'r',l:'Alasan penolakan',v:'Pembayaran tunai tidak jadi'}],async v=>{
  const o=S.O.find(x=>x.order_id===id);for(const it of o.items){const p=S.P.find(b=>b.id===it.id);if(p)await sb.from('products').update({stok:p.stok+it.qty}).eq('id',it.id)}
  const {error}=await sb.from('orders').update({status:'Ditolak ('+v.r+')',disetujui_oleh:ROLE[S.me.role]+' @'+S.me.username}).eq('order_id',id);if(error)return error.message;toast('Pesanan ditolak, stok dikembalikan');await loadAll();go(S.tab)},'Tolak pesanan','Stok barang akan dikembalikan otomatis.')}
async function bersihLunas(){if(!confirm('Hapus semua pesanan lunas dari database?'))return;const {error}=await sb.from('orders').delete().ilike('status','%Lunas%');if(error)return toast(error.message,false);toast('Dibersihkan');await loadAll();go(S.tab)}

/* ---------- PASOKAN ---------- */
function viewPasokan(el){
  el.innerHTML=tbl(['Resi','Pemasok','Barang','Nilai','Status',''],S.D.map(d=>[`<span class="font-mono">#${esc(d.resi)}</span>`,`<strong>${esc(d.nama_supplier)}</strong><div class="text-[11px] text-slate-500">${esc(d.sales_hp||'')}</div>`,`${thumb(d)} ${esc(d.nama_barang)} <strong>+${d.jumlah_stok}</strong>`,`<span class="font-mono">${rp(d.jumlah_stok*d.harga_beli)}</span>`,pill(d.status,d.status==='Diterima'?'bg-green-500/15 text-green-400':'bg-amber-500/15 text-amber-400'),
    d.status==='Dikirim'?`<button onclick="terimaPasokan(${d.id})" class="${C.ok}">Terima barang</button>`:'']),'Belum ada kiriman dari pemasok.');
}
async function terimaPasokan(id){
  const d=S.D.find(x=>x.id===id),p=S.P.find(x=>x.nama.toLowerCase()===d.nama_barang.toLowerCase());
  const r=p?await sb.from('products').update({stok:p.stok+ +d.jumlah_stok,...(d.gambar&&!p.gambar?{gambar:d.gambar}:{})}).eq('id',p.id):await sb.from('products').insert([{nama:d.nama_barang,harga:Math.round(d.harga_beli*1.2),stok:+d.jumlah_stok,stok_min:5,icon:'📦',gambar:d.gambar||null}]);
  if(r.error)return toast(r.error.message,false);
  await sb.from('supplier_deliveries').update({status:'Diterima'}).eq('id',id);toast('Stok '+d.nama_barang+' bertambah');await loadAll();go(S.tab)}

/* ---------- AKUN (owner) ---------- */
function viewAkun(el){
  el.innerHTML=`<div class="flex justify-between items-center mb-4"><p class="text-sm text-slate-400">Kelola akun karyawan, kasir, pemasok, dan pelanggan.</p><button onclick="formAkun()" class="${C.btn} whitespace-nowrap"><i class="fa-solid fa-user-plus mr-1.5"></i>Akun staf</button></div>`+
  tbl(['Nama','Username','Peran','Status',''],S.U.map(u=>[`<strong>${esc(u.name)}</strong>`,`<span class="font-mono text-xs">@${esc(u.username)}</span>`,pill(ROLE[u.role]||u.role,u.role==='admin'?'bg-red-500/20 text-red-300':'bg-slate-800 text-slate-300'),pill(u.status||'aktif',(u.status||'aktif')==='aktif'?'bg-green-500/15 text-green-400':'bg-amber-500/15 text-amber-400'),
    u.role==='admin'?'':`<div class="flex gap-1.5">${u.status==='pending'?`<button onclick="setStatus('${u.username}','aktif')" class="${C.ok}">Setujui</button>`:''}<button onclick="formAkun('${u.username}')" class="${C.btn2}">Edit</button><button onclick="delAkun('${u.username}')" class="${C.bad}">Hapus</button></div>`]));
}
function formAkun(un){
  const u=un?S.U.find(x=>x.username===un):{role:'kasir',status:'aktif'};
  formModal(un?'Edit akun':'Tambah akun staf',[{k:'name',l:'Nama lengkap',v:u.name},...(un?[]:[{k:'username',l:'Username',p:'huruf kecil, tanpa spasi'}]),{k:'password',l:un?'Kata sandi baru (kosongkan jika tetap)':'Kata sandi',type:'password',req:!un},
    {k:'role',l:'Peran',type:'select',v:u.role,opts:[['kasir','Kasir Admin'],['karyawan','Karyawan'],['supplier','Pemasok'],['customer','Pelanggan']]},{k:'status',l:'Status',type:'select',v:u.status||'aktif',opts:[['aktif','Aktif'],['pending','Menunggu'],['ditolak','Ditolak']]}],async v=>{
    if(un){const d={name:v.name,role:v.role,status:v.status};if(v.password)d.password=v.password;const {error}=await sb.from('profiles').update(d).eq('username',un);if(error)return error.message}
    else{const k=v.username.toLowerCase();if(!/^[a-z0-9_]{3,20}$/.test(k))return 'Username 3–20 karakter: huruf kecil, angka, garis bawah.';if(S.U.some(x=>x.username===k))return 'Username sudah dipakai.';
      const {error}=await sb.from('profiles').insert([{name:v.name,username:k,password:v.password,role:v.role,status:v.status}]);if(error)return error.message}
    toast('Akun tersimpan');await loadAll();go(S.tab)});
}
async function setStatus(u,s){await sb.from('profiles').update({status:s}).eq('username',u);await loadAll();go(S.tab)}
function delAkun(u){if(!confirm('Hapus akun @'+u+'?'))return;doDel('profiles',u,'username')}

/* ---------- VOUCHER (owner) ---------- */
function viewVoucher(el){
  el.innerHTML=`<div class="${C.card} p-5 max-w-md"><h2 class="font-bold mb-1">Voucher aktif</h2><p class="text-xs text-slate-400 mb-4">Pelanggan memasukkan kode ini di keranjang untuk potongan harga.</p>
  <form onsubmit="saveVoc(event)" class="space-y-3"><input id="vk" class="${C.inp} font-mono uppercase" value="${esc(S.V?S.V.kode:'')}" placeholder="Kode voucher" required><input id="vd" type="number" min="1" max="100" class="${C.inp}" value="${S.V?S.V.diskon:''}" placeholder="Diskon (%)" required><button class="${C.btn} w-full">Simpan voucher</button></form></div>`;
}
async function saveVoc(e){e.preventDefault();const k=$('vk').value.trim().toUpperCase(),d=+$('vd').value;await sb.from('vouchers').update({is_active:false}).neq('kode',k);const {error}=await sb.from('vouchers').upsert({kode:k,diskon:d,is_active:true});if(error)return toast(error.message,false);toast('Voucher '+k+' aktif ('+d+'%)');await loadAll();go(S.tab)}

/* ---------- ATM: saldo, top up, transfer ---------- */
async function kreditSaldo(u,n,judul,sub){
  for(let i=0;i<3;i++){
    const {data:a}=await sb.from('atm_accounts').select('saldo').eq('username',u).maybeSingle();if(!a)return 'Rekening ATM @'+u+' tidak ditemukan.';
    const {data:r}=await sb.from('atm_accounts').update({saldo:a.saldo+n}).eq('username',u).eq('saldo',a.saldo).select();
    if(r&&r.length){await sb.from('atm_transactions').insert([{username:u,tipe:'masuk',judul,sub,nominal:n,saldo_akhir:r[0].saldo}]);return ''}}
  return 'Saldo sedang berubah, coba lagi.';
}
async function debitSaldo(u,n,judul,sub){
  const {data:a}=await sb.from('atm_accounts').select('saldo').eq('username',u).maybeSingle();
  if(!a)return 'Rekening ATM @'+u+' belum ada.';if(a.saldo<n)return 'Saldo @'+u+' tidak cukup ('+rp(a.saldo)+').';
  const {data:r}=await sb.from('atm_accounts').update({saldo:a.saldo-n}).eq('username',u).eq('saldo',a.saldo).select();
  if(!r||!r.length)return 'Saldo berubah, coba lagi.';
  await sb.from('atm_transactions').insert([{username:u,tipe:'keluar',judul,sub,nominal:n,saldo_akhir:r[0].saldo}]);return '';
}
const who=()=>ROLE[S.me.role]+' @'+S.me.username;
const tpPill=s=>pill(s,s==='Disetujui'?'bg-green-500/15 text-green-400':s==='Ditolak'?'bg-red-500/15 text-red-300':'bg-amber-500/15 text-amber-400');

/* Top up: kasir & owner */
function viewTopup(el){
  el.innerHTML=`<div class="flex justify-between items-center mb-4 gap-3"><p class="text-sm text-slate-400">Pengajuan top up dari pelanggan dan isi saldo langsung untuk setoran tunai.</p><button onclick="formIsiSaldo()" class="${C.btn} whitespace-nowrap"><i class="fa-solid fa-wallet mr-1.5"></i>Isi saldo</button></div>`+
  tbl(['Kode','Pengguna','Nominal','Status',''],S.T.slice(0,50).map(t=>[`<span class="font-mono text-xs">TOPUP-${t.id}</span><div class="text-[11px] text-slate-500">${new Date(t.created_at).toLocaleString('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</div>`,`<strong>${esc(t.nama||'')}</strong><div class="text-[11px] text-slate-500">@${esc(t.username)}</div>`,`<span class="font-mono font-bold">${rp(t.nominal)}</span>`,tpPill(t.status)+(t.diproses_oleh?`<div class="text-[11px] text-slate-500 mt-1">${esc(t.diproses_oleh)}</div>`:''),
    t.status==='Menunggu'?`<div class="flex gap-1.5"><button onclick="accTopup(${t.id})" class="${C.ok}">Terima tunai</button><button onclick="tolakTopup(${t.id})" class="${C.bad}">Tolak</button></div>`:'']),'Belum ada pengajuan top up.');
}
async function accTopup(id){
  const t=S.T.find(x=>x.id===id);
  const {data:cl}=await sb.from('atm_topups').update({status:'Disetujui',diproses_oleh:who()}).eq('id',id).eq('status','Menunggu').select();
  if(!cl||!cl.length)return toast('Pengajuan sudah diproses',false);
  const e=await kreditSaldo(t.username,+t.nominal,'Top up saldo','Setor tunai · '+ROLE[S.me.role]);
  if(e){await sb.from('atm_topups').update({status:'Menunggu',diproses_oleh:null}).eq('id',id);return toast(e,false)}
  toast('Saldo @'+t.username+' bertambah '+rp(t.nominal));await loadAll();go(S.tab);
}
async function tolakTopup(id){const {error}=await sb.from('atm_topups').update({status:'Ditolak',diproses_oleh:who()}).eq('id',id).eq('status','Menunggu');if(error)return toast(error.message,false);toast('Pengajuan ditolak');await loadAll();go(S.tab)}
function formIsiSaldo(un){
  formModal('Isi saldo pengguna',[{k:'u',l:'Username pengguna',v:un||'',p:'contoh: yupi'},{k:'n',l:'Nominal (Rp)',type:'number',min:1000,v:25000}],async v=>{
    const u=v.u.toLowerCase(),n=+v.n,a=S.A.find(x=>x.username===u);if(!a)return 'Rekening ATM @'+u+' tidak ditemukan.';
    const e=await kreditSaldo(u,n,'Top up saldo','Setor tunai · '+ROLE[S.me.role]);if(e)return e;
    await sb.from('atm_topups').insert([{username:u,nama:a.nama,nominal:n,metode:'Setor tunai ke kasir (langsung)',status:'Disetujui',diproses_oleh:who()}]);
    toast('Saldo @'+u+' bertambah '+rp(n));await loadAll();go(S.tab)},'Isi saldo','Gunakan setelah menerima uang tunai dari pelanggan.');
}

/* ATM owner: rekening, kirim saldo (transfer), mutasi */
function viewAtmOwner(el){
  const total=S.A.reduce((s,a)=>s+Number(a.saldo),0),mine=S.A.find(a=>a.username===S.me.username);
  el.innerHTML=`<div class="grid grid-cols-2 gap-3 mb-5"><div class="${C.card} p-4"><i class="fa-solid fa-users text-red-400"></i><div class="text-xs text-slate-400 mt-2">Rekening ATM</div><div class="text-xl font-extrabold font-mono">${S.A.length}</div></div><div class="${C.card} p-4"><i class="fa-solid fa-coins text-red-400"></i><div class="text-xs text-slate-400 mt-2">Saldo beredar</div><div class="text-xl font-extrabold font-mono">${rp(total)}</div></div></div>
  <div class="rounded-3xl p-5 mb-5 bg-gradient-to-br from-red-900 via-red-600 to-rose-700 shadow-xl shadow-red-950/40">${mine?`<div class="text-xs text-red-100/80">Rekening ATM Owner · ${esc(mine.no_rekening)}</div><div class="text-3xl font-extrabold font-mono">${rp(mine.saldo)}</div><div class="flex gap-2 mt-4"><button onclick="formIsiSaldo('${S.me.username}')" class="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-sm font-semibold">Isi saldo owner</button><a href="atm.html" class="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-sm font-semibold">Buka ATM</a></div>`
   :`<div class="font-bold">Buat rekening ATM Owner</div><p class="text-xs text-red-100/80 mt-1 mb-3">Dipakai untuk mengirim saldo ke pelanggan dan masuk ke atm.html.</p><button onclick="buatAtmOwner()" class="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-sm font-semibold">Buat rekening</button>`}</div>
  <h2 class="font-bold mb-3">Rekening pengguna</h2>`+
  tbl(['Pemilik','Rekening','Saldo',''],S.A.map(a=>[`<strong>${esc(a.nama)}</strong><div class="text-[11px] text-slate-500">@${esc(a.username)}</div>`,`<span class="font-mono text-xs">${esc(a.no_rekening)}</span>`,`<span class="font-mono font-bold">${rp(a.saldo)}</span>`,a.username===S.me.username?'':`<button onclick="formKirimOwner('${a.username}')" class="${C.btn2}"><i class="fa-solid fa-paper-plane mr-1"></i>Transfer</button>`]),'Belum ada rekening ATM.')+
  `<h2 class="font-bold mt-6 mb-3">Mutasi terbaru</h2>`+tbl(['Waktu','Pengguna','Keterangan','Nominal'],S.X.map(t=>[`<span class="text-xs text-slate-400">${new Date(t.created_at).toLocaleString('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</span>`,`@${esc(t.username)}`,`${esc(t.judul)}<div class="text-[11px] text-slate-500">${esc(t.sub||'')}</div>`,`<span class="font-mono font-bold ${t.tipe==='masuk'?'text-green-400':''}">${t.tipe==='masuk'?'+':'−'}${Number(t.nominal).toLocaleString('id-ID')}</span>`]));
}
function buatAtmOwner(){
  formModal('Rekening ATM Owner',[{k:'pin',l:'PIN 6 angka',type:'password',p:'••••••'}],async v=>{
    if(!/^\d{6}$/.test(v.pin))return 'PIN harus 6 angka.';const r=n=>Array.from({length:n},()=>Math.floor(Math.random()*10)).join('');
    const {error}=await sb.from('atm_accounts').insert([{username:S.me.username,nama:S.me.name,no_kartu:'5241'+r(12),no_rekening:'88'+r(8),pin:v.pin,saldo:0}]);
    if(error)return error.message;toast('Rekening ATM owner dibuat');await loadAll();go(S.tab)});
}
function formKirimOwner(to){
  const mine=S.A.find(a=>a.username===S.me.username);if(!mine)return toast('Buat rekening ATM owner dulu',false);
  formModal('Transfer ke @'+to,[{k:'n',l:'Nominal (Rp)',type:'number',min:1000,v:10000},{k:'c',l:'Catatan (opsional)',req:false,p:'mis. bonus pelanggan'}],async v=>{
    const n=+v.n,e=await debitSaldo(S.me.username,n,'Transfer ke @'+to,v.c||'Dari Owner');if(e)return e;
    const e2=await kreditSaldo(to,n,'Transfer dari Owner',v.c||'Kiriman Owner');if(e2){await kreditSaldo(S.me.username,n,'Pengembalian transfer','Transfer gagal');return e2}
    toast('Transfer '+rp(n)+' ke @'+to+' berhasil');await loadAll();go(S.tab)},'Kirim',`Saldo dipotong dari rekening ATM Owner (${rp(mine.saldo)}).`);
}
