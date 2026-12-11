
const st=document.querySelector('.stage');
new ResizeObserver(()=>document.querySelector('.desk').style.transform=`scale(${st.clientWidth/640})`).observe(st);
document.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{for(const id of ['panel','tray']){const el=document.getElementById(id);
el.hidden=id===x.dataset.t?!el.hidden:true}});
const tick=()=>{const d=new Date();
document.getElementById("hora").textContent=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
document.getElementById("data").textContent=d.toLocaleDateString('pt-BR')};
tick();
setInterval(tick,1000);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelector('video').pause();
document.querySelector('#downloadButton').addEventListener('click',async e=>{e.preventDefault();
const a=e.currentTarget,s=document.querySelector('#downloadStatus');
try{const r=await fetch(a.href,{method:'HEAD'});
if(!r.ok||r.headers.get('content-type')?.includes('text/html'))throw Error();
const link=document.createElement('a');
link.href=a.href;
link.download='LucentObsidian_3.0.0_x64-setup.exe';
link.click();
s.textContent='Download solicitado.'}catch{s.textContent='Instalador ainda não publicado. Volte em breve.'}});

