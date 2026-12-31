// Lobby logic: menu scroll, server search/select, role/vehicle pick, settings (device-local).
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('lh_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('lh_'+k,JSON.stringify(v))}catch(e){}}};
let selectedServer=store.get('server',null), role=store.get('role','owner'), vehicle=store.get('vehicle','lh-sleeper');
$$('[data-go]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.go)?.scrollIntoView({behavior:'smooth'}));
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function renderServers(){
 const q=($('#search').value||'').toLowerCase(), f=$('#filter').value;
 const list=LH.servers.filter(s=>(!f||s.mode===f)&&(!q||(s.name+s.route+s.region+s.mode).toLowerCase().includes(q)));
 $('#serverList').innerHTML=list.length?list.map(s=>`<article class="card ${s.id===selectedServer?'sel':''}"><h3>${esc(s.name)}</h3><p>${s.mode} · ${s.region} · ${s.route}</p><p>${s.players}/${s.max} drivers · ${s.ping} ms</p><button data-server="${s.id}">${s.id===selectedServer?'✓ Selected':'Select server'}</button></article>`).join(''):'<p>No servers match. Try another search.</p>';
 $$('[data-server]').forEach(b=>b.onclick=()=>{selectedServer=b.dataset.server;store.set('server',selectedServer);renderServers();$('#serverMsg').textContent='Selected (preview — live multiplayer comes with the future backend).';});
}
$('#search').addEventListener('input',renderServers);$('#filter').addEventListener('change',renderServers);
function renderRoles(){$('#roles').innerHTML=LH.roles.map(r=>`<article class="card ${r.id===role?'sel':''}"><div class="icon">${r.icon}</div><h3>${r.name}</h3><p>${r.desc}</p><button data-role="${r.id}">${r.id===role?'✓ Selected':'Choose role'}</button></article>`).join('');
 $$('[data-role]').forEach(b=>b.onclick=()=>{role=b.dataset.role;store.set('role',role);renderRoles();chip();});}
function renderVehicles(){const c=$('#cabFilter').value,t=$('#trailerFilter').value;
 const list=LH.vehicles.filter(v=>(!c||v.cab===c)&&(!t||v.trailer===t));
 $('#vehicles').innerHTML=list.length?list.map(v=>`<article class="card ${v.id===vehicle?'sel':''}"><div class="icon">${v.icon}</div><h3>${v.name}</h3><p>${v.cab} · ${v.trailer} · ${v.hp} hp</p><p>${v.desc}</p><button data-veh="${v.id}">${v.id===vehicle?'✓ Selected':'Select truck'}</button></article>`).join(''):'<p>No trucks match those filters.</p>';
 $$('[data-veh]').forEach(b=>b.onclick=()=>{vehicle=b.dataset.veh;store.set('vehicle',vehicle);renderVehicles();chip();});}
$('#cabFilter').addEventListener('change',renderVehicles);$('#trailerFilter').addEventListener('change',renderVehicles);
function chip(){const r=LH.roles.find(x=>x.id===role),v=LH.vehicles.find(x=>x.id===vehicle);$('#driverChip').textContent=`${r?r.name:'Driver'} · ${v?v.name:''} · Level 1`;}
const settings=store.get('settings',{gfx:'Balanced',bigText:false,reduceMotion:false,sound:true});
$('#gfx').value=settings.gfx;$('#bigText').checked=settings.bigText;$('#reduceMotion').checked=settings.reduceMotion;$('#sound').checked=settings.sound;
function applySettings(){document.body.classList.toggle('big',settings.bigText);document.body.classList.toggle('still',settings.reduceMotion);}
$('#saveSettings').onclick=()=>{Object.assign(settings,{gfx:$('#gfx').value,bigText:$('#bigText').checked,reduceMotion:$('#reduceMotion').checked,sound:$('#sound').checked});store.set('settings',settings);applySettings();$('#settingsMsg').textContent='Settings saved on this device.';};
renderServers();renderRoles();renderVehicles();chip();applySettings();
