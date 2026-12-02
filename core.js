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
const S={promo:{banner:'',on:true},Vs:[],Kt:[],Sp:[],OB:[],pk:'',K:[],mg:20,per:'minggu',me:null,P:[],O:[],D:[],U:[],T:[],A:[],X:[],V:null,cfg:null,tab:null,pq:'',of:'all'};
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
    :`<input id="f_${f.k}" type="${f.type||'text'}" value="${esc(f.v??'')}" ${f.req===false?'':'required'} ${f.min!==undefined?`min="${f.min}"`:''} ${f.step?`step="${f.step}"`:''} placeholder="${esc(f.p||'')}" class="${C.inp}">`}</div>`).join('')}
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
const thumb=p=>p.gambar?`<img src="${esc(p.gambar)}" alt="" class="inline-block w-9 h-9 rounded-lg object-cover align-middle mr-1">`:`<span class="inline-flex w-9 h-9 rounded-lg bg-slate-800 items-center justify-center align-middle mr-1 text-slate-500"><i class="fa-solid fa-box text-xs"></i></span>`;
/* ukuran produk: gram, mililiter, kilogram, liter, atau satuan custom */
const SATUAN=[['g','Gram (g)'],['ml','Mililiter (ml)'],['kg','Kilogram (kg)'],['L','Liter (L)'],['custom','Custom (ketik sendiri)']];
const ukr=p=>p&&+p.berat>0?Number(p.berat).toLocaleString('id-ID')+' '+(p.satuan||'g'):'';
const gr=p=>ukr(p)?` <span class="text-xs text-slate-500 font-normal">· ${esc(ukr(p))}</span>`:'';
function ukuranFields(p){
  const cur=p.satuan||'g',std=['g','ml','kg','L'].includes(cur);
  return [{k:'berat',l:'Ukuran / isi bersih',type:'number',min:0,step:'any',v:p.berat??0},{k:'sat',l:'Satuan',type:'select',v:std?cur:'custom',opts:SATUAN},{k:'sc',l:'Satuan custom (isi bila memilih Custom)',req:false,v:std?'':cur,p:'mis. pcs, butir, lembar, pack'}];
}
function ukuranVal(v){const sat=v.sat==='custom'?(v.sc||'').trim().slice(0,12):v.sat;return sat?{berat:+v.berat||0,satuan:sat}:null}
const itemTxt=i=>esc(i.nama)+(ukr(i)?' '+esc(ukr(i)):'')+' ×'+i.qty;
const poCls=s=>s==='Selesai'?'bg-green-500/15 text-green-400':s==='Ditolak'?'bg-red-500/15 text-red-300':s==='Dikirim'?'bg-sky-500/15 text-sky-300':'bg-amber-500/15 text-amber-400';
const fmtTgl=d=>new Date(d).toLocaleString('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
/* simpan data; bila kolom baru belum ada di database, kolom itu dilewati (tidak gagal total) */
async function saveRow(run,data){
  const d={...data},dropped=[];
  for(let i=0;i<10;i++){const r=await run(d);if(!r.error)return{error:null,dropped};
    const m=/'([a-z_0-9]+)' column/i.exec(r.error.message||'');
    if(m&&m[1] in d){dropped.push(m[1]);delete d[m[1]];continue}
    return{error:r.error,dropped}}
  return{error:{message:'Gagal menyimpan'},dropped};
}
const warnDrop=x=>x.length&&toast('Kolom '+x.join(', ')+' belum ada di database. Jalankan setup_semua.sql.',false);
const diskonAktif=p=>+p.diskon>0&&(!p.diskon_sampai||new Date(p.diskon_sampai)>new Date());
const hEf=p=>diskonAktif(p)?Math.max(0,Math.round(Number(p.harga)*(1-p.diskon/100)/100)*100):Number(p.harga);
const hargaJual=(beli,mg)=>Math.ceil(Number(beli)*(1+Number(mg)/100)/100)*100;   // dibulatkan ke atas Rp 100
const canPrice=()=>['admin','kasir'].includes(S.me.role);

const tbl=(heads,rows,empty='Belum ada data.')=>{
  const table=`<div class="${C.card} overflow-x-auto"><table class="w-full text-sm"><thead><tr class="text-left text-xs text-slate-400 border-b border-slate-800">${heads.map(h=>`<th class="px-4 py-3 font-semibold">${h}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr class="border-b border-slate-800/60 last:border-0 align-top">${r.map(c=>`<td class="px-4 py-3">${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${heads.length}" class="px-4 py-10 text-center text-slate-500">${empty}</td></tr>`}</tbody></table></div>`;
  const cards=rows.length?rows.map(r=>`<div class="${C.card} p-3.5 space-y-2">${r.map((c,i)=>i===0?`<div class="font-semibold">${c}</div>`:(heads[i]===''?(c?`<div class="pt-1">${c}</div>`:''):`<div class="flex justify-between gap-3 text-sm"><span class="text-xs text-slate-500 shrink-0 pt-0.5">${heads[i]}</span><span class="text-right min-w-0">${c}</span></div>`)).join('')}</div>`).join(''):`<div class="${C.card} p-8 text-center text-slate-500 text-sm">${empty}</div>`;
  return `<div class="hidden md:block">${table}</div><div class="md:hidden space-y-2.5">${cards}</div>`;
};

/* ---------- login & shell ---------- */
async function boot(cfg){
  S.cfg=cfg;document.title=cfg.title+' · Toko Jief';
  let me=null;try{me=JSON.parse(localStorage.getItem('aktif_user')||'null')}catch(e){}
  const ok=u=>u&&(u.role==='admin'||cfg.roles.includes(u.role));
  if(!ok(me)){
    if(cfg.local)return loginScreen(cfg,me&&me.role!=='admin'?'Halaman ini khusus Owner.':'');
    return location.replace('login.html?next='+encodeURIComponent(location.pathname.split('/').pop())+(me?'&msg=noaccess':''));
  }
  S.me=me;ui();await loadAll();shell();go(cfg.tabs[0][0]);live();
}
function loginScreen(cfg,msg){
  document.body.innerHTML=`<div class="absolute top-4 right-4">${themeBtn('w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700')}</div><div class="min-h-screen flex items-center justify-center p-4"><div class="w-full max-w-sm ${C.card} p-6 shadow-2xl">
  <div class="text-center mb-5"><div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-red-900/40"><i class="fa-solid ${cfg.icon||'fa-user-shield'} text-xl text-white"></i></div>
  <h1 class="text-xl font-extrabold tracking-tight">${cfg.title}</h1><p class="text-xs text-slate-400 mt-1">${cfg.sub||''}</p></div>
  <form id="lf" class="space-y-3"><input id="lu" class="${C.inp}" placeholder="Username owner" required autocomplete="username" autocapitalize="none"><input id="lp" type="password" class="${C.inp}" placeholder="Kata sandi" required autocomplete="current-password">
  <div id="lm" class="text-xs text-red-400 min-h-[1rem]">${esc(msg||'')}</div><button class="${C.btn} w-full">Masuk</button></form>
  <p class="text-center text-xs text-slate-500 mt-5">Pelanggan, kasir, karyawan, dan pemasok masuk lewat <a href="login.html" class="text-red-400 font-semibold">halaman Login</a>.</p></div></div>`;
  $('lf').onsubmit=async e=>{e.preventDefault();
    const {data:m}=await sb.from('profiles').select('*').eq('username',$('lu').value.trim().toLowerCase()).eq('password',$('lp').value).maybeSingle();
    if(!m)return $('lm').textContent='Username atau kata sandi salah.';
    if(m.role!=='admin')return $('lm').textContent='Halaman ini khusus Owner. Gunakan halaman Login.';
    localStorage.setItem('aktif_user',JSON.stringify(m));location.reload()};
}
function logout(){localStorage.removeItem('aktif_user');location.reload()}
function shell(){
  const links=[['owner.html','Owner','fa-crown'],['kasir.html','Kasir','fa-cash-register'],['karyawan.html','Karyawan','fa-boxes-stacked'],['supplier.html','Pemasok','fa-truck'],['rekening.html','Rekening','fa-building-columns'],['atm.html','ATM','fa-credit-card'],['index.html','Toko','fa-store']].filter(l=>l[0]!==location.pathname.split('/').pop());
  const adm=S.me.role==='admin',t=S.cfg.tabs;
  document.body.innerHTML=`<header class="sticky top-0 z-30 bg-slate-900/90 backdrop-blur border-b border-slate-800"><div class="max-w-6xl mx-auto px-4 h-16 flex items-center gap-3">
    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center shadow-lg shadow-red-900/40 shrink-0"><i class="fa-solid ${S.cfg.icon||'fa-user-shield'} text-white"></i></div>
    <div class="leading-tight min-w-0"><div class="font-extrabold tracking-tight truncate">${S.cfg.title}</div><div class="text-[11px] text-red-400 truncate">${esc(S.me.name)} · ${ROLE[S.me.role]||S.me.role}</div></div>
    <div class="flex-1"></div>
    ${adm?`<div class="hidden md:flex gap-1">${links.filter(l=>l[0]!=='index.html').map(l=>`<a href="${l[0]}" class="px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-800"><i class="fa-solid ${l[2]} mr-1.5 text-red-400"></i>${l[1]}</a>`).join('')}</div>`:''}
    <a href="index.html" class="hidden sm:flex w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 items-center justify-center" aria-label="Ke toko"><i class="fa-solid fa-store"></i></a>
    ${adm?`<button onclick="$('mmenu').classList.toggle('hidden')" class="md:hidden w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700" aria-label="Menu halaman"><i class="fa-solid fa-bars"></i></button>`:`<a href="index.html" class="sm:hidden w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center" aria-label="Ke toko"><i class="fa-solid fa-store"></i></a>`}
    ${themeBtn('w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700')}
    <button onclick="logout()" class="w-10 h-10 rounded-xl bg-slate-800 hover:text-red-400 flex items-center justify-center" aria-label="Keluar"><i class="fa-solid fa-right-from-bracket"></i></button></div>
    ${adm?`<div id="mmenu" class="hidden md:hidden border-t border-slate-800 px-4 py-3 grid grid-cols-2 gap-2">${links.map(l=>`<a href="${l[0]}" class="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-slate-800 text-sm font-semibold"><i class="fa-solid ${l[2]} text-red-400 w-4"></i>${l[1]}</a>`).join('')}</div>`:''}
    ${t.length>1?`<nav class="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto" id="tabs">${t.map(x=>`<button data-k="${x[0]}" onclick="go('${x[0]}')" class="shrink-0 px-4 py-2.5 text-sm font-semibold border-b-2 border-transparent text-slate-400"><i class="fa-solid ${x[2]} mr-1.5"></i>${x[1]}</button>`).join('')}</nav>`:''}</header>
    <main id="view" class="max-w-6xl mx-auto px-4 py-5 pb-16"></main>`;
  ui();
}
function go(k){if(!k)return;S.tab=k;document.querySelectorAll('#tabs button').forEach(b=>{const a=b.dataset.k===k;b.className=`shrink-0 px-4 py-2.5 text-sm font-semibold border-b-2 ${a?'border-red-500 text-white':'border-transparent text-slate-400'}`});S.cfg.tabs.find(x=>x[0]===k)[3]($('view'))}
async function loadAll(){
  const g=async(t,o)=>(await (o?sb.from(t).select('*').order(o,{ascending:false}):sb.from(t).select('*'))).data||[];
  const adm=S.me.role==='admin';
  S.P=(await sb.from('products').select('*').order('id',{ascending:false})).data||[];   // terbaru di atas
  S.Kt=((await sb.from('kategori').select('nama').order('nama')).data||[]).map(x=>x.nama);
  S.Sp=(await sb.from('profiles').select('username,name').eq('role','supplier')).data||[];
  {let q=sb.from('order_barang').select('*').order('created_at',{ascending:false});if(S.me.role==='supplier')q=q.eq('supplier_user',S.me.username);S.OB=(await q).data||[]}
  [S.O,S.D,S.U,S.K]=await Promise.all([g('orders','created_at'),g('supplier_deliveries','created_at'),adm?g('profiles'):Promise.resolve([]),adm?g('kerugian','created_at'):Promise.resolve([])]);
  if(adm||S.me.role==='kasir')[S.T,S.A,S.X]=await Promise.all([g('atm_topups','created_at'),sb.from('atm_accounts').select('username,nama,no_rekening,saldo').then(r=>r.data||[]),sb.from('atm_transactions').select('*').order('created_at',{ascending:false}).limit(20).then(r=>r.data||[])]);
  S.Vs=(await sb.from('vouchers').select('*')).data||[];
  const pg=(await sb.from('pengaturan').select('*')).data||[],m=pg.find(x=>x.key==='margin_default');S.mg=m&&isFinite(+m.value)?+m.value:20;
  S.promo={banner:(pg.find(x=>x.key==='promo_banner')||{}).value||'',on:(pg.find(x=>x.key==='promo_popup')||{}).value!=='0'};
}
let _t;
function live(){
  const ch=sb.channel('panel-live');['orders','products','supplier_deliveries','profiles','vouchers','atm_topups','atm_accounts','kerugian','pengaturan','order_barang','kategori'].forEach(t=>ch.on('postgres_changes',{event:'*',schema:'public',table:t},()=>{clearTimeout(_t);_t=setTimeout(async()=>{await loadAll();go(S.tab)},350)}));ch.subscribe();
}

/* ---------- RINGKASAN ---------- */
const PERIODE={hari:'Hari ini',minggu:'7 hari',bulan:'30 hari'};
const itemHpp=it=>{const p=S.P.find(x=>x.id===it.id),hb=+it.hb>0?+it.hb:(p&&+p.harga_beli>0?+p.harga_beli:Math.round(it.harga/(1+S.mg/100)));return hb*it.qty};
function bucketer(per){
  const n=new Date(),t0=+new Date(n.getFullYear(),n.getMonth(),n.getDate());
  if(per==='hari')return{n:24,start:t0,idx:d=>d.getHours(),lbl:i=>String(i).padStart(2,'0'),step:3};
  const days=per==='minggu'?7:30,st=t0-(days-1)*864e5;
  return{n:days,start:st,idx:d=>Math.round((+new Date(d.getFullYear(),d.getMonth(),d.getDate())-st)/864e5),lbl:i=>{const d=new Date(st+i*864e5);return d.getDate()+'/'+(d.getMonth()+1)},step:days>7?3:1};
}
const short=v=>v>=1e6?(v/1e6).toFixed(1).replace('.0','')+' jt':v>=1e3?Math.round(v/1e3)+' rb':String(Math.round(v));
function chartPR(prof,rug,b){
  const n=prof.length,max=Math.max(1,...prof,...rug),e=10**Math.floor(Math.log10(max)),f=max/e,top=(f<=1?1:f<=2?2:f<=5?5:10)*e;
  const bw=n>12?8:16,gap=n>12?6:16,W=Math.max(320,48+n*(2*bw+gap)),H=230,pt=12,pb=28,ph=H-pt-pb,y=v=>pt+ph-(v/top)*ph;
  let s=`<svg viewBox="0 0 ${W} ${H}" style="min-width:${W}px;width:100%" role="img" aria-label="Grafik profit dan rugi">`;
  for(let k=0;k<=4;k++){const v=top*k/4;s+=`<line x1="42" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="#1e293b"/><text x="38" y="${y(v)+3}" text-anchor="end" font-size="9" fill="#64748b">${short(v)}</text>`}
  for(let i=0;i<n;i++){const x=48+i*(2*bw+gap);
    s+=`<rect x="${x}" y="${y(prof[i])}" width="${bw}" height="${ph+pt-y(prof[i])}" rx="2" fill="#22c55e"><title>Profit ${rp(prof[i])}</title></rect><rect x="${x+bw+1}" y="${y(rug[i])}" width="${bw}" height="${ph+pt-y(rug[i])}" rx="2" fill="#ef4444"><title>Rugi ${rp(rug[i])}</title></rect>`;
    if(i%b.step===0)s+=`<text x="${x+bw}" y="${H-10}" text-anchor="middle" font-size="9" fill="#64748b">${b.lbl(i)}</text>`}
  return s+'</svg>';
}
function viewRingkasan(el){
  const b=bucketer(S.per),inR=d=>+new Date(d)>=b.start,prof=Array(b.n).fill(0),rug=Array(b.n).fill(0);
  let omzet=0,hppT=0,rusak=0;
  const lunas=S.O.filter(o=>o.status.includes('Lunas')&&inR(o.created_at));
  lunas.forEach(o=>{const i=b.idx(new Date(o.created_at)),h=(o.items||[]).reduce((s,x)=>s+itemHpp(x),0),l=Number(o.total)-h;omzet+=+o.total;hppT+=h;if(i>=0&&i<b.n){if(l>=0)prof[i]+=l;else rug[i]+=-l}});
  S.K.filter(k=>inR(k.created_at)).forEach(k=>{const i=b.idx(new Date(k.created_at));rusak+=+k.nilai;if(i>=0&&i<b.n)rug[i]+=+k.nilai});
  const P=prof.reduce((a,x)=>a+x,0),R=rug.reduce((a,x)=>a+x,0),net=P-R;
  const tunggu=S.O.filter(o=>/Menunggu|Pending/.test(o.status)).length,low=S.P.filter(p=>p.stok<=(p.stok_min??0)).length;
  const card=(i,l,v,s,cl='')=>`<div class="${C.card} p-4"><i class="fa-solid ${i} ${cl||'text-red-400'}"></i><div class="text-xs text-slate-400 mt-2">${l}</div><div class="text-lg sm:text-xl font-extrabold font-mono tracking-tight ${cl}">${v}</div><div class="text-[11px] text-slate-500">${s}</div></div>`;
  const mm={};S.O.filter(o=>o.metode_bayar&&!o.status.includes('Ditolak')&&inR(o.created_at)).forEach(o=>{const k=o.metode_bayar.split(' - ')[0];(mm[k]=mm[k]||{n:0,t:0});mm[k].n++;mm[k].t+=+o.total});
  const ml=Object.entries(mm).sort((a,b)=>b[1].n-a[1].n),tot=ml.reduce((s,x)=>s+x[1].n,0);
  el.innerHTML=`<div class="flex items-center gap-2 mb-4 overflow-x-auto">${Object.entries(PERIODE).map(([k,l])=>`<button onclick="S.per='${k}';viewRingkasan($('view'))" class="shrink-0 px-4 py-2 rounded-full text-xs font-semibold border ${S.per===k?'bg-red-600 border-red-500':'bg-slate-900 border-slate-700 text-slate-300'}">${l}</button>`).join('')}<button onclick="formKerugian()" class="${C.bad} ml-auto shrink-0"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Catat kerugian</button></div>
  <div class="grid grid-cols-2 lg:grid-cols-5 gap-3">${card('fa-sack-dollar','Omzet',rp(omzet),lunas.length+' pesanan lunas')}${card('fa-boxes-packing','Modal barang (HPP)',rp(hppT),'harga beli barang terjual')}${card('fa-arrow-trend-up','Profit',rp(P),'dari pesanan untung','text-green-400')}${card('fa-arrow-trend-down','Rugi',rp(R),'jual rugi + barang rusak '+rp(rusak),'text-red-400')}${card('fa-scale-balanced','Laba bersih',(net<0?'− ':'')+rp(Math.abs(net)),net>=0?'untung bersih':'merugi',net>=0?'text-green-400':'text-red-400')}</div>
  <div class="${C.card} p-4 mt-4"><div class="flex flex-wrap items-center justify-between gap-2 mb-3"><h2 class="font-bold">Profit dan rugi · ${PERIODE[S.per]}${S.per==='hari'?' (per jam)':' (per hari)'}</h2><div class="flex gap-3 text-xs text-slate-400"><span><i class="fa-solid fa-square text-green-500 mr-1"></i>Profit</span><span><i class="fa-solid fa-square text-red-500 mr-1"></i>Rugi</span></div></div><div class="overflow-x-auto">${chartPR(prof,rug,b)}</div></div>
  <div class="grid lg:grid-cols-2 gap-4 mt-4">
   <div class="${C.card} p-4"><h2 class="font-bold">Metode pembayaran</h2><p class="text-xs text-slate-400 mb-3">${ml.length?`Paling banyak dipakai: <strong class="text-red-300">${esc(ml[0][0])}</strong> (${Math.round(ml[0][1].n/tot*100)}%)`:'Belum ada transaksi pada periode ini.'}</p>
    ${ml.map(([k,v])=>`<div class="mb-3"><div class="flex justify-between text-sm"><span class="font-semibold">${esc(k)}</span><span class="text-xs text-slate-400">${v.n} transaksi · ${rp(v.t)}</span></div><div class="h-2 rounded-full bg-slate-800 mt-1.5 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r from-red-600 to-rose-500" style="width:${Math.max(4,Math.round(v.n/tot*100))}%"></div></div></div>`).join('')}</div>
   <div class="${C.card} p-4"><h2 class="font-bold mb-3">Kerugian barang terbaru</h2>${S.K.slice(0,5).map(k=>`<div class="flex justify-between text-sm py-2 border-b border-slate-800/60 last:border-0"><span>${esc(k.nama)} ×${k.jumlah}<span class="block text-[11px] text-slate-500">${esc(k.alasan)} · ${new Date(k.created_at).toLocaleDateString('id-ID',{day:'2-digit',month:'short'})}</span></span><span class="font-mono text-red-300">− ${rp(k.nilai)}</span></div>`).join('')||'<p class="text-sm text-slate-500 py-4 text-center">Belum ada kerugian tercatat.</p>'}
    <p class="text-[11px] text-slate-500 mt-3">${low} produk stok menipis · ${tunggu} pesanan menunggu</p></div></div>`;
}
function formKerugian(){
  formModal('Catat kerugian barang',[{k:'p',l:'Produk',type:'select',opts:S.P.map(p=>[p.id,p.nama+' (stok '+p.stok+')'])},{k:'j',l:'Jumlah',type:'number',min:1,v:1},{k:'a',l:'Alasan',type:'select',opts:['Rusak','Kedaluwarsa','Hilang','Lainnya'].map(x=>[x,x])}],async v=>{
    const p=S.P.find(x=>String(x.id)===v.p),j=+v.j;if(!p)return 'Pilih produk.';if(j>p.stok)return 'Jumlah melebihi stok ('+p.stok+').';
    const {error}=await sb.from('kerugian').insert([{produk_id:p.id,nama:p.nama,jumlah:j,nilai:j*(+p.harga_beli||0),alasan:v.a,dicatat_oleh:who()}]);if(error)return error.message+' (jalankan setup_harga.sql)';
    await sb.from('products').update({stok:p.stok-j}).eq('id',p.id);toast('Kerugian dicatat, stok dikurangi');await loadAll();go(S.tab)},'Catat','Nilai kerugian = harga beli × jumlah. Stok produk otomatis berkurang.');
}

/* ---------- PRODUK ---------- */
function viewProduk(el,o){
  S.po=o;const cp=canPrice();
  el.innerHTML=`<div class="flex flex-wrap gap-2 mb-4"><input value="${esc(S.pq)}" oninput="S.pq=this.value;paintProduk()" class="${C.inp} flex-1 min-w-[140px]" placeholder="Cari produk">
   <select onchange="S.pk=this.value;paintProduk()" class="${C.inp} !w-auto" aria-label="Filter kategori"><option value="">Semua kategori</option>${S.Kt.map(k=>`<option ${S.pk===k?'selected':''}>${esc(k)}</option>`).join('')}</select>
   ${cp?`<button onclick="kelolaKategori()" class="${C.btn2} !py-2.5 whitespace-nowrap"><i class="fa-solid fa-tags mr-1"></i>Kategori</button>`:''}
   ${o.add?`<button onclick="formProduk()" class="${C.btn} whitespace-nowrap"><i class="fa-solid fa-plus mr-1.5"></i>Produk</button>`:''}</div><div id="pt"></div>`;
  paintProduk();
}
function paintProduk(){
  const o=S.po,cp=canPrice(),l=S.P.filter(p=>p.nama.toLowerCase().includes(S.pq.toLowerCase())&&(!S.pk||p.kategori===S.pk));
  const heads=cp?['Produk','Harga beli','Margin','Harga jual','Stok','Status','']:['Produk','Harga jual','Stok','Status',''];
  $('pt').innerHTML=tbl(heads,l.map(p=>{const m=p.stok_min??0,st=p.stok<=0?pill('Habis','bg-red-500/15 text-red-300'):p.stok<=m?pill('Menipis','bg-amber-500/15 text-amber-400'):pill('Aman','bg-green-500/15 text-green-400');
    const act=`<div class="flex gap-1.5 flex-wrap"><button onclick="addStok(${p.id})" class="${C.ok}">+ Stok</button><button onclick="formDiskon(${p.id})" class="${C.btn2}"><i class="fa-solid fa-percent mr-1"></i>Diskon</button>${o.edit||o.stock?`<button onclick="formProduk(${p.id})" class="${C.btn2}">Edit</button>`:''}${o.del?`<button onclick="delProduk(${p.id})" class="${C.bad}"><i class="fa-solid fa-trash mr-1"></i>Hapus</button>`:''}</div>`;
    const nm=`${thumb(p)} <strong>${esc(p.nama)}</strong>${gr(p)}<div class="text-[11px] text-slate-500 mt-0.5 ${p.gambar?'ml-10':'ml-10'}">${esc(p.kategori||'Tanpa kategori')}</div>`,hj=diskonAktif(p)?`<span class="font-mono font-bold text-red-400">${rp(hEf(p))}</span> <s class="text-[11px] text-slate-500 font-mono">${rp(p.harga)}</s> <span class="text-[11px] px-1.5 py-0.5 rounded bg-red-600 text-white font-bold">-${Math.round(p.diskon)}%</span>${p.diskon_sampai?`<div class="text-[11px] text-slate-500">s/d ${new Date(p.diskon_sampai).toLocaleDateString('id-ID',{day:'2-digit',month:'short'})}</div>`:''}`:`<span class="font-mono">${rp(p.harga)}</span>`,sk=`<strong class="font-mono">${p.stok}</strong>`;
    return cp?[nm,`<span class="font-mono">${rp(p.harga_beli||0)}</span>`,`${p.margin??S.mg}%${p.harga_auto===false?' <span class="text-[11px] text-amber-400">manual</span>':''}`,hj,sk,st,act]:[nm,hj,sk,st,act]}),'Produk tidak ditemukan.');
}
function formDiskon(id){
  const p=S.P.find(x=>x.id===id);
  formModal('Diskon · '+p.nama,[{k:'d',l:'Diskon (%) · isi 0 untuk menghapus diskon',type:'number',min:0,v:p.diskon||0},{k:'s',l:'Berlaku sampai (opsional)',type:'date',req:false,v:p.diskon_sampai?String(p.diskon_sampai).slice(0,10):''}],async v=>{
    const d=+v.d;if(!(d>=0&&d<=90))return 'Diskon 0 sampai 90 persen.';
    const row={diskon:d,diskon_sampai:d>0&&v.s?new Date(v.s+'T23:59:59').toISOString():null};
    const r=await saveRow(x=>sb.from('products').update(x).eq('id',id),row);if(r.error)return r.error.message;warnDrop(r.dropped);
    const eff=hEf({...p,...row});
    if(d>0&&+p.harga_beli>0&&eff<+p.harga_beli)toast('Diskon aktif, tetapi harga '+rp(eff)+' di bawah harga beli '+rp(p.harga_beli)+' (rugi)',false);else toast(d>0?'Diskon '+d+'% aktif: '+rp(eff):'Diskon dihapus');
    await loadAll();go(S.tab)},'Simpan diskon','Harga normal '+rp(p.harga)+'. Diskon tampil di toko dengan harga coret.');
}
function kelolaKategori(){
  modal(mhead('Kategori produk','Kasir dan Owner bisa menambah kategori baru')+`<div class="px-5 pb-5"><form onsubmit="addKategori(event)" class="flex gap-2 mb-3"><input id="katBaru" class="${C.inp}" placeholder="Nama kategori baru" required><button class="${C.btn} whitespace-nowrap">Tambah</button></form>
  <div class="space-y-1.5">${S.Kt.map(k=>`<div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 text-sm"><span>${esc(k)} <span class="text-[11px] text-slate-500">· ${S.P.filter(p=>p.kategori===k).length} produk</span></span><button onclick="delKategori('${esc(k).replace(/'/g,'&#39;')}')" class="${C.bad}" aria-label="Hapus kategori ${esc(k)}"><i class="fa-solid fa-trash"></i></button></div>`).join('')||'<p class="text-sm text-slate-500 text-center py-4">Belum ada kategori.</p>'}</div></div>`);
}
async function addKategori(e){e.preventDefault();const n=$('katBaru').value.trim();if(!n)return;if(S.Kt.some(k=>k.toLowerCase()===n.toLowerCase()))return toast('Kategori sudah ada',false);
  const {error}=await sb.from('kategori').insert([{nama:n}]);if(error)return toast(error.message+' (jalankan setup_semua.sql)',false);toast('Kategori '+n+' ditambahkan');await loadAll();kelolaKategori();if(S.tab)go(S.tab,true)}
async function delKategori(n){if(!confirm('Hapus kategori "'+n+'"? Produknya menjadi tanpa kategori.'))return;await sb.from('products').update({kategori:null}).eq('kategori',n);await sb.from('kategori').delete().eq('nama',n);toast('Kategori dihapus');await loadAll();kelolaKategori()}
function formProduk(id){
  const p=id?S.P.find(x=>x.id===id):{},cp=canPrice(),lim=S.po.stock&&!!id,F=[];
  if(!lim){
    F.push({k:'nama',l:'Nama produk',v:p.nama},...ukuranFields(p),{k:'hb',l:'Harga beli dari pemasok (Rp)',type:'number',min:0,v:p.harga_beli??0});
    if(cp)F.push({k:'mg',l:'Margin untung (%)',type:'number',min:0,v:p.margin??S.mg},{k:'mode',l:'Cara menentukan harga jual',type:'select',v:p.harga_auto===false?'manual':'auto',opts:[['auto','Otomatis (harga beli + margin)'],['manual','Manual']]},{k:'hj',l:'Harga jual manual (Rp), hanya dipakai bila Manual',type:'number',min:0,v:p.harga??0,req:false});
  }else F.push(...ukuranFields(p));
  F.push({k:'kat',l:'Kategori',type:'select',v:p.kategori||'',opts:[['','Tanpa kategori'],...S.Kt.map(k=>[k,k])]});
  if(cp&&!lim)F.push({k:'kb',l:'Atau buat kategori baru (opsional)',req:false,p:'mis. Frozen Food'});
  F.push({k:'gambar',l:'Foto / sample produk (opsional)',type:'file',v:p.gambar,req:false},{k:'stok',l:'Stok',type:'number',min:0,v:p.stok??0},{k:'stok_min',l:'Batas stok minimum',type:'number',min:0,v:p.stok_min??5});
  formModal(id?'Edit produk':'Tambah produk',F,async v=>{
    const uk=ukuranVal(v);if(!uk)return 'Isi satuan custom.';const d={stok:+v.stok,stok_min:+v.stok_min,...uk};if(v.gambar)d.gambar=v.gambar;
    if(!lim){const hb=+v.hb,mg=cp?+v.mg:(p.margin??S.mg),auto=cp?v.mode==='auto':p.harga_auto!==false;
      if(!auto&&!(+v.hj>0))return 'Isi harga jual manual.';
      Object.assign(d,{nama:v.nama,harga_beli:hb,margin:mg,harga_auto:auto,harga:auto?hargaJual(hb,mg):+v.hj})}
    if(!id)d.icon='';
    const kn=(v.kb||'').trim();
    if(kn&&cp&&!lim){if(!S.Kt.some(k=>k.toLowerCase()===kn.toLowerCase()))await sb.from('kategori').insert([{nama:kn}]);d.kategori=kn}else d.kategori=v.kat||null;
    const r=await saveRow(x=>id?sb.from('products').update(x).eq('id',id):sb.from('products').insert([x]),d);
    if(r.error)return r.error.message;
    warnDrop(r.dropped);toast(id?'Produk diperbarui':'Produk ditambahkan di urutan paling atas');await loadAll();go(S.tab)},'Simpan',lim?'':'Harga jual otomatis = harga beli + margin, dibulatkan ke atas Rp 100.');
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
    return [`<span class="font-mono font-bold">#${esc(x.order_id)}</span>`,esc(x.customer_name),`<span class="text-xs text-slate-400">${(x.items||[]).map(itemTxt).join(', ')}</span>`,
    `<span class="font-mono font-bold">${rp(x.total)}</span>${x.diskon>0?`<div class="text-[11px] text-red-300">Diskon ${rp(x.diskon)}</div>`:''}`,
    pill(x.status,stat(x.status))+`<div class="text-[11px] text-slate-500 mt-1">${esc(x.metode_bayar||'Belum bayar')}</div>`,
    o.act&&pend?`<div class="flex gap-1.5"><button onclick="accOrder('${x.order_id}')" class="${C.ok}">Acc lunas</button><button onclick="tolakOrder('${x.order_id}')" class="${C.bad}">Tolak</button></div>`:(x.disetujui_oleh?`<span class="text-[11px] text-slate-500">${esc(x.disetujui_oleh)}</span>`:'')]}),'Tidak ada pesanan di kategori ini.');
}
async function accOrder(id){const {error}=await sb.from('orders').update({status:'Sudah Lunas (Diverifikasi Kasir/Juragan)',disetujui_oleh:ROLE[S.me.role]+' @'+S.me.username}).eq('order_id',id);if(error)return toast(error.message,false);toast('Pesanan #'+id+' lunas');await loadAll();go(S.tab)}
async function kembalikanVoucher(k){
  const v=S.Vs.find(x=>x.kode===k);if(!v||!((v.terpakai||0)>0))return;const habis=v.kuota!=null&&v.terpakai>=v.kuota;
  await sb.from('vouchers').update({terpakai:v.terpakai-1,...(habis?{is_active:true}:{})}).eq('kode',k).eq('terpakai',v.terpakai);
}
function tolakOrder(id){formModal('Tolak pesanan',[{k:'r',l:'Alasan penolakan',v:'Pembayaran tunai tidak jadi'}],async v=>{
  const o=S.O.find(x=>x.order_id===id);for(const it of o.items){const p=S.P.find(b=>b.id===it.id);if(p)await sb.from('products').update({stok:p.stok+it.qty}).eq('id',it.id)}
  if(o.voucher_kode)await kembalikanVoucher(o.voucher_kode);
  const {error}=await sb.from('orders').update({status:'Ditolak ('+v.r+')',disetujui_oleh:ROLE[S.me.role]+' @'+S.me.username}).eq('order_id',id);if(error)return error.message;toast('Pesanan ditolak, stok dikembalikan');await loadAll();go(S.tab)},'Tolak pesanan','Stok barang akan dikembalikan otomatis.')}
async function bersihLunas(){if(!confirm('Hapus semua pesanan lunas dari database?'))return;const {error}=await sb.from('orders').delete().ilike('status','%Lunas%');if(error)return toast(error.message,false);toast('Dibersihkan');await loadAll();go(S.tab)}

/* ---------- PASOKAN ---------- */
function viewPasokan(el){
  el.innerHTML=tbl(['Resi','Pemasok','Barang','Harga asli','Nilai','Status',''],S.D.map(d=>{
    const p=S.P.find(x=>x.nama.toLowerCase()===d.nama_barang.toLowerCase()),ob=p&&+p.harga_beli>0?+p.harga_beli:0,ch=ob?(d.harga_beli-ob)/ob*100:0;
    const tr=d.status!=='Dikirim'?'':!p?'<div class="text-[11px] text-sky-300">Produk baru · jual '+rp(hargaJual(d.harga_beli,S.mg))+'</div>':(Math.abs(ch)>=0.1?`<div class="text-[11px] ${ch>0?'text-red-300':'text-green-400'}">${ch>0?'▲ naik':'▼ turun'} ${Math.abs(ch).toFixed(1)}% → jual ${rp(p.harga_auto===false?p.harga:hargaJual(d.harga_beli,p.margin??S.mg))}</div>`:'');
    return [`<span class="font-mono">#${esc(d.resi)}</span>`,`<strong>${esc(d.nama_supplier)}</strong><div class="text-[11px] text-slate-500">${esc(d.sales_hp||'')}</div>${d.kurir||d.plat_kendaraan?`<div class="text-[11px] text-slate-500 mt-0.5"><i class="fa-solid fa-truck-fast mr-1"></i>${esc(d.kurir||'-')}${d.plat_kendaraan?' · <span class="font-mono">'+esc(d.plat_kendaraan)+'</span>':''}</div>`:''}`,`${thumb(d)} ${esc(d.nama_barang)}${gr(d)} <strong>+${d.jumlah_stok}</strong>`,`<span class="font-mono">${rp(d.harga_beli)}</span>${tr}`,`<span class="font-mono">${rp(d.jumlah_stok*d.harga_beli)}</span>`,pill(d.status,d.status==='Diterima'?'bg-green-500/15 text-green-400':'bg-amber-500/15 text-amber-400'),
    d.status==='Dikirim'?`<button onclick="terimaPasokan(${d.id})" class="${C.ok}">Terima barang</button>`:'']}),'Belum ada kiriman dari pemasok.');
}
async function terimaPasokan(id){
  const d=S.D.find(x=>x.id===id),p=S.P.find(x=>x.nama.toLowerCase()===d.nama_barang.toLowerCase()),hb=+d.harga_beli;let info='';
  let r;
  if(p){
    const mg=p.margin??S.mg,auto=p.harga_auto!==false,u={stok:p.stok+ +d.jumlah_stok,harga_beli:hb};
    if(auto)u.harga=hargaJual(hb,mg);if(d.gambar&&!p.gambar)u.gambar=d.gambar;if(+d.berat>0&&!(+p.berat>0)){u.berat=+d.berat;u.satuan=d.satuan||'g'}
    const ob=+p.harga_beli;if(auto&&ob>0&&hb!==ob){const ch=(hb-ob)/ob*100;info=` · harga beli ${ch>0?'naik':'turun'} ${Math.abs(ch).toFixed(1)}%, harga jual jadi ${rp(u.harga)}`}
    r=await saveRow(x=>sb.from('products').update(x).eq('id',p.id),u);
  }else r=await saveRow(x=>sb.from('products').insert([x]),{nama:d.nama_barang,harga_beli:hb,margin:S.mg,harga_auto:true,harga:hargaJual(hb,S.mg),berat:+d.berat||0,satuan:d.satuan||'g',stok:+d.jumlah_stok,stok_min:5,icon:'',gambar:d.gambar||null});
  if(r.error)return toast(r.error.message,false);warnDrop(r.dropped);
  await sb.from('supplier_deliveries').update({status:'Diterima'}).eq('id',id);
  if(d.po_no)await sb.from('order_barang').update({status:'Selesai'}).eq('no_po',d.po_no);toast('Stok '+d.nama_barang+' bertambah'+info);await loadAll();go(S.tab)}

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

/* ---------- VOUCHER (owner & kasir): kuota pemakaian, hangus otomatis ---------- */
const vStatus=v=>v.kuota!=null&&(v.terpakai||0)>=v.kuota?['Hangus','bg-red-500/15 text-red-300']:v.is_active===false?['Nonaktif','bg-slate-800 text-slate-400']:['Aktif','bg-green-500/15 text-green-400'];
function viewVoucher(el){
  el.innerHTML=`<div class="flex justify-between items-center mb-4 gap-3"><p class="text-sm text-slate-400">Voucher hangus otomatis saat kuota pemakaian habis. Satu pelanggan hanya bisa memakai satu kali.</p><button onclick="formVoucher()" class="${C.btn} whitespace-nowrap"><i class="fa-solid fa-ticket mr-1.5"></i>Voucher baru</button></div>`+
  tbl(['Kode','Diskon','Pemakaian','Status',''],S.Vs.map(v=>{const st=vStatus(v),u=v.terpakai||0,pct=v.kuota?Math.min(100,Math.round(u/v.kuota*100)):0;
    return [`<span class="font-mono font-bold">${esc(v.kode)}</span>`,`<strong>${v.diskon}%</strong>`,
      v.kuota!=null?`<span class="font-mono">${u} / ${v.kuota}</span> <span class="text-[11px] text-slate-500">sisa ${Math.max(0,v.kuota-u)}</span><div class="h-1.5 rounded-full bg-slate-800 mt-1.5 overflow-hidden w-32 max-w-full"><div class="h-full bg-gradient-to-r from-red-600 to-rose-500" style="width:${pct}%"></div></div>`:`<span class="font-mono">${u}</span> <span class="text-[11px] text-slate-500">tanpa batas</span>`,
      pill(st[0],st[1]),`<div class="flex gap-1.5 flex-wrap">${st[0]!=='Hangus'?`<button onclick="toggleVoucher('${esc(v.kode)}',${v.is_active===false})" class="${C.btn2}">${v.is_active===false?'Aktifkan':'Nonaktifkan'}</button>`:''}<button onclick="formVoucher('${esc(v.kode)}')" class="${C.btn2}">Edit</button><button onclick="hapusVoucher('${esc(v.kode)}')" class="${C.bad}">Hapus</button></div>`]}),'Belum ada voucher. Buat voucher pertama.');
}
function formVoucher(kode){
  const v=kode?S.Vs.find(x=>x.kode===kode):{};
  formModal(kode?'Edit voucher '+kode:'Voucher baru',[...(kode?[]:[{k:'kode',l:'Kode voucher',p:'mis. HEMAT10'}]),{k:'diskon',l:'Diskon (%)',type:'number',min:1,v:v.diskon??10},{k:'kuota',l:'Kuota pemakaian (jumlah orang). Kosongkan = tanpa batas',type:'number',min:1,req:false,v:v.kuota??3}],async x=>{
    const d=+x.diskon;if(!(d>=1&&d<=100))return 'Diskon 1 sampai 100 persen.';const kq=x.kuota?+x.kuota:null;
    if(kode){const habis=v.kuota!=null&&(v.terpakai||0)>=v.kuota,ok=kq==null||kq>(v.terpakai||0);
      const r=await saveRow(y=>sb.from('vouchers').update(y).eq('kode',kode),{diskon:d,kuota:kq,...(habis&&ok?{is_active:true}:{})});if(r.error)return r.error.message;warnDrop(r.dropped)}
    else{const k=x.kode.toUpperCase().replace(/\s+/g,'');if(!k)return 'Isi kode voucher.';if(S.Vs.some(y=>y.kode===k))return 'Kode sudah ada.';
      const r=await saveRow(y=>sb.from('vouchers').insert([y]),{kode:k,diskon:d,kuota:kq,terpakai:0,is_active:true});if(r.error)return r.error.message;warnDrop(r.dropped)}
    toast('Voucher tersimpan');await loadAll();go(S.tab)},'Simpan voucher');
}
async function toggleVoucher(k,on){await sb.from('vouchers').update({is_active:on}).eq('kode',k);toast(on?'Voucher diaktifkan':'Voucher dinonaktifkan');await loadAll();go(S.tab)}
function hapusVoucher(k){if(!confirm('Hapus voucher '+k+'?'))return;doDel('vouchers',k,'kode')}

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

/* ---------- HARGA & UNTUNG (owner) ---------- */
function viewHarga(el){
  el.innerHTML=`<div class="grid md:grid-cols-2 gap-4 mb-5">
  <div class="${C.card} p-5"><h2 class="font-bold">Margin untung bawaan</h2><p class="text-xs text-slate-400 mb-3">Dipakai untuk produk baru. Harga jual = harga beli + margin.</p>
   <div class="flex gap-2"><input id="mgIn" type="number" min="0" step="0.5" value="${S.mg}" class="${C.inp}"><span class="self-center text-slate-400">%</span></div>
   <div class="grid grid-cols-2 gap-2 mt-3"><button onclick="saveMargin(false)" class="${C.btn2} py-2.5">Simpan saja</button><button onclick="saveMargin(true)" class="${C.btn}">Simpan dan terapkan ke semua</button></div></div>
  <div class="${C.card} p-5"><h2 class="font-bold">Harga beli naik / turun</h2><p class="text-xs text-slate-400 mb-3">Ubah harga beli semua produk sekaligus. Harga jual produk otomatis ikut menyesuaikan.</p>
   <div class="flex gap-2"><input id="naikIn" type="number" step="0.5" placeholder="mis. 5 atau -3" class="${C.inp}"><span class="self-center text-slate-400">%</span></div>
   <button onclick="naikBeli()" class="${C.btn} w-full mt-3">Terapkan ke semua produk</button></div></div>`+
  tbl(['Produk','Harga beli','Margin','Harga jual','Untung / unit',''],S.P.map(p=>{const u=p.harga-(p.harga_beli||0);return [`${thumb(p)} <strong>${esc(p.nama)}</strong>${gr(p)}`,`<span class="font-mono">${rp(p.harga_beli||0)}</span>`,`${p.margin??S.mg}%${p.harga_auto===false?' <span class="text-[11px] text-amber-400">manual</span>':' <span class="text-[11px] text-green-400">otomatis</span>'}`,`<span class="font-mono font-bold">${rp(p.harga)}</span>`,`<span class="font-mono ${u<0?'text-red-300':'text-green-400'}">${u<0?'− ':'+'}${rp(Math.abs(u))}</span>`,`<button onclick="S.po={add:1,edit:1};formProduk(${p.id})" class="${C.btn2}">Atur</button>`]}),'Belum ada produk.');
}
async function saveMargin(apply){
  const m=+$('mgIn').value;if(!(m>=0))return toast('Margin tidak valid',false);
  const {error}=await sb.from('pengaturan').upsert({key:'margin_default',value:String(m)});if(error)return toast(error.message+' (jalankan setup_harga.sql)',false);
  if(apply){for(const p of S.P.filter(x=>x.harga_auto!==false))await sb.from('products').update({margin:m,harga:hargaJual(p.harga_beli||0,m)}).eq('id',p.id)}
  toast('Margin '+m+'%'+(apply?' diterapkan ke produk otomatis':' disimpan'));await loadAll();go(S.tab);
}
async function naikBeli(){
  const x=parseFloat($('naikIn').value);if(!isFinite(x)||x===0)return toast('Isi persen kenaikan atau penurunan',false);
  if(!confirm((x>0?'Naikkan':'Turunkan')+' harga beli semua produk '+Math.abs(x)+'%?'))return;
  for(const p of S.P){const nb=Math.max(0,Math.round((p.harga_beli||0)*(1+x/100))),u={harga_beli:nb};if(p.harga_auto!==false)u.harga=hargaJual(nb,p.margin??S.mg);await sb.from('products').update(u).eq('id',p.id)}
  toast('Harga beli '+(x>0?'naik ':'turun ')+Math.abs(x)+'%, harga jual disesuaikan');await loadAll();go(S.tab);
}

/* ---------- ORDER BARANG KE PEMASOK (staf) ---------- */
function viewOrderBarang(el){
  el.innerHTML=`<div class="flex justify-between items-center mb-4 gap-3"><p class="text-sm text-slate-400">Pesan barang ke pemasok. Pemasok membuat surat jalan dari order ini, lalu barang diterima di tab Pasokan.</p><button onclick="formOrderBarang()" class="${C.btn} whitespace-nowrap"><i class="fa-solid fa-cart-flatbed mr-1.5"></i>Order barang</button></div>`+
  tbl(['Order','Pemasok','Barang','Status',''],S.OB.map(o=>[`<span class="font-mono font-bold">${esc(o.no_po)}</span><div class="text-[11px] text-slate-500">${fmtTgl(o.created_at)}${o.dibuat_oleh?' · '+esc(o.dibuat_oleh):''}</div>`,`<strong>${esc(o.supplier_nama||o.supplier_user)}</strong>`,`${esc(o.nama_barang)} <strong class="font-mono">×${o.jumlah}</strong>${o.catatan?`<div class="text-[11px] text-slate-500">${esc(o.catatan)}</div>`:''}`,pill(o.status,poCls(o.status)),
    o.status==='Dipesan'?`<button onclick="batalPO(${o.id})" class="${C.bad}">Batalkan</button>`:'']),'Belum ada order barang.');
}
function formOrderBarang(){
  if(!S.Sp.length)return toast('Belum ada pemasok terdaftar. Pemasok mendaftar lewat halaman Login.',false);
  formModal('Order barang ke pemasok',[{k:'sp',l:'Pemasok',type:'select',opts:S.Sp.map(x=>[x.username,x.name])},{k:'p',l:'Barang yang sudah ada',type:'select',opts:[['','— Barang baru (ketik di bawah) —'],...S.P.map(p=>[p.id,p.nama])]},{k:'n',l:'Nama barang baru',req:false,p:'diisi bila barang baru'},{k:'j',l:'Jumlah (unit)',type:'number',min:1,v:10},{k:'c',l:'Catatan (opsional)',req:false}],async v=>{
    const pr=S.P.find(x=>String(x.id)===v.p),nama=pr?pr.nama:v.n;if(!nama)return 'Pilih barang atau isi nama barang baru.';
    const sp=S.Sp.find(x=>x.username===v.sp);
    const r=await saveRow(x=>sb.from('order_barang').insert([x]),{no_po:'PO-'+Math.floor(100000+Math.random()*900000),supplier_user:v.sp,supplier_nama:sp?sp.name:v.sp,nama_barang:nama,jumlah:+v.j,catatan:v.c||null,status:'Dipesan',dibuat_oleh:who()});
    if(r.error)return r.error.message+' (jalankan setup_semua.sql)';toast('Order terkirim ke pemasok');await loadAll();go(S.tab)},'Kirim order');
}
async function batalPO(id){if(!confirm('Batalkan order ini?'))return;await sb.from('order_barang').delete().eq('id',id).eq('status','Dipesan');toast('Order dibatalkan');await loadAll();go(S.tab)}

/* ---------- PROMO POPUP: ganti banner kapan saja (owner, kasir, karyawan) ---------- */
function imgToData(f,max=1200,q=.85){
  return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(f);
    im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
      const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);ok(cv.toDataURL('image/jpeg',q))};
    im.onerror=()=>no(new Error('Gambar tidak bisa dibaca'));im.src=u});
}
function viewPromo(el){
  const b=S.promo.banner,aktif=S.Vs.filter(v=>v.is_active!==false&&(v.kuota==null||(v.terpakai||0)<v.kuota)).sort((a,b)=>b.diskon-a.diskon);
  el.innerHTML=`<div class="grid lg:grid-cols-2 gap-4">
   <div class="${C.card} p-4"><h2 class="font-bold mb-3">Gambar popup promo</h2>
    <div class="rounded-xl overflow-hidden bg-slate-950"><img src="${esc(b||'promo.jpg')}" alt="Banner promo saat ini" class="w-full block" onerror="this.alt='Gambar bawaan promo.jpg belum diunggah ke GitHub'"></div>
    <div class="flex gap-2 mt-3"><label class="${C.btn} flex-1 text-center cursor-pointer"><i class="fa-solid fa-upload mr-1.5"></i>Ganti gambar<input type="file" accept="image/*" class="hidden" onchange="gantiBanner(this)"></label>${b?`<button onclick="resetBanner()" class="${C.btn2} !px-4">Pakai bawaan</button>`:''}</div>
    <p class="text-[11px] text-slate-500 mt-2">${b?'Memakai gambar yang diunggah.':'Memakai gambar bawaan (promo.jpg).'} Pakai gambar lebar (sekitar 16:9). Perubahan langsung terlihat oleh pelanggan.</p></div>
   <div class="${C.card} p-4"><h2 class="font-bold">Popup di toko</h2>
    <label class="flex items-center justify-between gap-3 p-3 mt-3 rounded-xl bg-slate-950 cursor-pointer"><span class="text-sm">Tampilkan popup promo ke pelanggan<span class="block text-[11px] text-slate-500">Maksimal 2 kali sehari per perangkat, jeda 30 menit.</span></span><input type="checkbox" ${S.promo.on?'checked':''} onchange="setPromoOn(this.checked)" class="w-5 h-5 accent-red-600"></label>
    <h3 class="font-semibold text-sm mt-4 mb-2">Voucher yang akan ditampilkan</h3>
    ${aktif.length?aktif.slice(0,3).map((v,i)=>`<div class="flex justify-between items-center text-sm p-2.5 rounded-xl ${i===0?'bg-red-500/10 border border-red-500/30':'bg-slate-950'}"><span><span class="font-mono font-bold">${esc(v.kode)}</span> <span class="text-xs text-slate-400">${v.diskon}%${v.kuota!=null?' · sisa '+(v.kuota-(v.terpakai||0)):''}</span></span>${i===0?pill('Dipopup','bg-red-500/15 text-red-300'):''}</div>`).join('<div class="h-1.5"></div>'):`<p class="text-sm text-amber-400">Belum ada voucher aktif yang masih punya kuota, jadi popup tidak muncul.</p>`}
    <p class="text-[11px] text-slate-500 mt-3">Yang dipopup adalah voucher aktif dengan diskon terbesar. Kelola voucher di tab Voucher.</p></div></div>`;
}
async function simpanPengaturan(key,value){const {error}=value===null?await sb.from('pengaturan').delete().eq('key',key):await sb.from('pengaturan').upsert({key,value});if(error){toast(error.message+' (jalankan setup_semua.sql)',false);return false}await loadAll();go(S.tab);return true}
async function gantiBanner(inp){
  const f=inp.files[0];if(!f)return;
  if(!f.type.startsWith('image/'))return toast('File harus berupa gambar',false);
  if(f.size>10*1024*1024)return toast('Ukuran gambar maksimal 10 MB',false);
  try{const d=await imgToData(f,1200,.85);if(await simpanPengaturan('promo_banner',d))toast('Gambar promo diganti')}catch(e){toast(e.message,false)}
}
async function resetBanner(){if(await simpanPengaturan('promo_banner',null))toast('Kembali ke gambar bawaan')}
async function setPromoOn(on){if(await simpanPengaturan('promo_popup',on?'1':'0'))toast(on?'Popup promo diaktifkan':'Popup promo dimatikan')}
