const $=s=>document.querySelector(s);
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.remove('hide');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.add('hide'),2600)};

/* ---------- storage (localStorage with in-memory fallback) ---------- */
const mem={};
const store={
 get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]??null}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){mem[k]=v}}
};

/* ---------- Supabase config: paste YOUR values (Project Settings > API) ---------- */
const SUPABASE_URL='https://qzsiepmvslkwusdxumcr.supabase.co';
const SUPABASE_KEY='sb_publishable_A9ReX5fWYnwXjIjj8BzBoQ_FyHNSdwZ'; // the anon/public key is safe in frontend code
const sb=(window.supabase&&!SUPABASE_URL.startsWith('PASTE'))?supabase.createClient(SUPABASE_URL,SUPABASE_KEY):null;

/* ---------- auth (email link login) ---------- */
let email='',tm;
const showForm=w=>{$('#fEmail').classList.toggle('hide',w!=='email');$('#fOtp').classList.toggle('hide',w!=='otp')};

function buildBoxes(){
 const b=$('#otpBox');b.innerHTML='';
 for(let i=0;i<6;i++){
  const x=document.createElement('input');x.maxLength=1;x.inputMode='numeric';
  x.oninput=()=>{x.value=x.value.replace(/\D/g,'');if(x.value&&x.nextSibling)x.nextSibling.focus()};
  x.onkeydown=ev=>{if(ev.key==='Backspace'&&!x.value&&x.previousSibling)x.previousSibling.focus()};
  x.onpaste=ev=>{
   const d=(ev.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,6);
   if(d){ev.preventDefault();[...b.children].forEach((c,j)=>c.value=d[j]||'')}
  };
  b.appendChild(x);
 }
 b.firstChild.focus();$('#oErr').textContent='';
}
function startTimer(){
 let s=30;$('#resend').classList.add('hide');clearInterval(tm);
 const tick=()=>{$('#timer').textContent=s>0?'Resend in '+s+'s':'';if(s--<=0){clearInterval(tm);$('#resend').classList.remove('hide')}};
 tick();tm=setInterval(tick,1000);
}
async function sendCode(){
 if(!sb)return 'Login is not configured yet. Add your Supabase URL and key in script.js.';
 const {error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:true,emailRedirectTo:location.origin+location.pathname}});
 return error?error.message:'';
}
$('#fEmail').onsubmit=async e=>{
 e.preventDefault();const btn=$('#sendBtn'),err=$('#lErr');err.textContent='';
 email=$('#lEmail').value.trim().toLowerCase();
 btn.disabled=true;btn.textContent='Sending...';
 const m=await sendCode();
 btn.disabled=false;btn.textContent='Send code';
 if(m)return err.textContent=m;
 $('#otpTo').textContent=email;buildBoxes();startTimer();showForm('otp');
};
$('#resend').onclick=async()=>{const m=await sendCode();if(m)return $('#oErr').textContent=m;buildBoxes();startTimer();toast('New email sent')};
$('#change').onclick=()=>{clearInterval(tm);showForm('email')};
$('#fOtp').onsubmit=async e=>{
 e.preventDefault();
 const token=[...$('#otpBox').children].map(i=>i.value).join('');
 if(token.length<6)return $('#oErr').textContent='Enter all 6 digits.';
 const {data,error}=await sb.auth.verifyOtp({email,token,type:'email'});
 if(error)return $('#oErr').textContent='Wrong or expired code. Please try again.';
 clearInterval(tm);toast('Login successful!');enter(data.user);
};

function enter(u){
 $('#uName').textContent=(u.email||'').split('@')[0];
 $('#auth').classList.add('hide');$('#app').classList.remove('hide');window.scrollTo(0,0);
 setTimeout(()=>{try{map.invalidateSize();drawMap()}catch(e){}},200);
}
$('#logout').onclick=async()=>{
 if(sb)await sb.auth.signOut();
 $('#app').classList.add('hide');$('#auth').classList.remove('hide');
 showForm('email');$('#fEmail').reset();
};
if(sb){sb.auth.getSession().then(({data})=>{if(data.session)enter(data.session.user)});sb.auth.onAuthStateChange((ev,ses)=>{if(ev==='SIGNED_IN'&&ses)enter(ses.user)})}

/* ---------- data ---------- */
const C={ // [lat, lon]
 'Delhi':[28.61,77.21],'Mumbai':[19.07,72.88],'Lucknow':[26.85,80.95],'Jaipur':[26.91,75.79],'Goa':[15.5,73.83],
 'Kolkata':[22.57,88.36],'Chennai':[13.08,80.27],'Bengaluru':[12.97,77.59],'Varanasi':[25.32,83.0],'Shimla':[31.1,77.17],
 'Kochi':[9.93,76.27],'Agra':[27.18,78.02],'Udaipur':[24.58,73.68],'Manali':[32.24,77.19]};
const D=[
 ['Goa','🏖','Beaches, nightlife, Portuguese heritage','#ffb347,#ff7a3d'],
 ['Jaipur','🏰','Forts, palaces and bazaars','#f78fb3,#e15f8b'],
 ['Manali','🏔','Snow, adventure, mountain roads','#74b9ff,#0984e3'],
 ['Kochi','🌴','Backwaters and spice-coast charm','#55efc4,#00b894'],
 ['Varanasi','🛕','Ghats, Ganga aarti, spiritual vibe','#fdcb6e,#e17055'],
 ['Agra','🕌','Home of the Taj Mahal','#dfe6e9,#b2bec3'],
 ['Udaipur','🌅','City of lakes and royal stays','#a29bfe,#6c5ce7'],
 ['Shimla','🌲','Colonial hill station, cool weather','#81ecec,#00cec9']];
const H=[ // name, city, price per night, rating, amenities
 ['Sea Breeze Inn','Goa',1800,4.1,'WiFi · Pool'],['Palm Beach Resort','Goa',5200,4.6,'Beach · Spa · Pool'],
 ['Pink City Haveli','Jaipur',2200,4.3,'Heritage · Breakfast'],['Amber Palace Stay','Jaipur',6800,4.8,'Palace · Pool · Spa'],
 ['Snow Peak Lodge','Manali',2400,4.2,'Heater · Mountain view'],['Beas Riverside','Manali',4300,4.5,'River view · Bonfire'],
 ['Backwater Homestay','Kochi',1500,4.4,'Kitchen · Boat ride'],['Lake Kerala Resort','Kochi',5600,4.7,'Houseboat · Spa'],
 ['Ganga View Guesthouse','Varanasi',1200,4.0,'Ghat view · WiFi'],['Taj Vista Rooms','Agra',2900,4.3,'Taj view · Breakfast'],
 ['Lake Pichola Haveli','Udaipur',3800,4.6,'Lake view · Rooftop'],['Mall Road Retreat','Shimla',2100,4.1,'Heater · Breakfast'],
 ['City Comfort','Delhi',2000,4.0,'Metro near · WiFi'],['Marine Drive Suites','Mumbai',4800,4.4,'Sea view · Gym']];
const cities=Object.keys(C).sort();

/* ---------- fill selects ---------- */
const opt=(sel,arr,first)=>{sel.innerHTML=(first?`<option value="">${first}</option>`:'')+arr.map(c=>`<option>${c}</option>`).join('')};
opt($('#hDest'),D.map(d=>d[0]));
opt($('#fCity'),[...new Set(H.map(h=>h[1]))].sort(),'All cities');
opt($('#rFrom'),cities);opt($('#rTo'),cities);
$('#rFrom').value='Lucknow';$('#rTo').value='Goa';
$('#hIn').value=new Date().toISOString().slice(0,10);

/* ---------- destinations ---------- */
$('#destGrid').innerHTML=D.map(d=>`<div class="card"><div class="pic" style="background:linear-gradient(135deg,${d[3]})">${d[1]}</div><div class="in"><h3>${d[0]}</h3><div style="color:var(--mut);font-size:.9rem">${d[2]}</div><div class="row"><span class="tag">From ₹${Math.min(...H.filter(h=>h[1]===d[0]).map(h=>h[2]))}/night</span><button class="btn sm" data-d="${d[0]}">Hotels</button><button class="btn sm" data-p="${d[0]}" style="background:var(--pri)">Plan trip</button></div></div></div>`).join('');
$('#destGrid').onclick=e=>{if(e.target.dataset.p){planTrip(e.target.dataset.p);return}const c=e.target.dataset.d;if(c){$('#fCity').value=c;renderHotels();$('#hotels').scrollIntoView()}};
$('#hPlan').onclick=()=>planTrip($('#hDest').value);
$('#hGo').onclick=()=>{$('#fCity').value=$('#hDest').value;renderHotels();$('#hotels').scrollIntoView()};

/* ---------- hotels ---------- */
function renderHotels(){
 const c=$('#fCity').value,mx=+$('#fMax').value,s=$('#fSort').value;
 let l=H.filter(h=>(!c||h[1]===c)&&h[2]<=mx);
 l.sort((a,b)=>s==='p'?a[2]-b[2]:s==='ph'?b[2]-a[2]:b[3]-a[3]);
 const low=l.length?Math.min(...l.map(h=>h[2])):0;
 $('#hotelGrid').innerHTML=l.length?l.map(h=>`<div class="card" style="position:relative"><div class="pic" style="background:linear-gradient(135deg,#0e7c86,#1b4965);color:#fff">🏨</div>${h[2]===low?'<span class="best">Best price</span>':''}<div class="in"><h3>${h[0]}</h3><div style="color:var(--mut);font-size:.88rem">📍 ${h[1]} · ⭐ ${h[3]}</div><div>${h[4].split(' · ').map(a=>`<span class="tag">${a}</span>`).join('')}</div><div class="row"><div><span class="price">₹${h[2].toLocaleString('en-IN')}</span><small style="color:var(--mut)"> /night</small></div><button class="btn sm" data-h="${h[0]}">Book</button></div></div></div>`).join(''):'<p>No hotels match your filters.</p>';
}
['fCity','fSort','fMax'].forEach(i=>$('#'+i).onchange=renderHotels);
$('#hotelGrid').onclick=e=>{if(e.target.dataset.h)toast('Booking request sent for '+e.target.dataset.h)};
renderHotels();

/* ---------- route map (Leaflet + OpenStreetMap + OSRM routing) ---------- */
const map=L.map('map').setView([22.5,79],5);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap contributors'}).addTo(map);
const layer=L.layerGroup().addTo(map);
const km=(a,b)=>{const r=x=>x*Math.PI/180,R=6371,dl=r(b[0]-a[0]),dn=r(b[1]-a[1]);const h=Math.sin(dl/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
let drawId=0;
async function drawMap(){
 const id=++drawId,f=$('#rFrom').value,t=$('#rTo').value,m=$('#rMode').value;
 layer.clearLayers();
 for(const c in C)L.circleMarker(C[c],{radius:4,color:'#0e7c86',fillOpacity:1}).bindTooltip(c).addTo(layer);
 if(f===t){
  $('#rTitle').textContent='Choose different cities';
  ['rDist','rTime','rCost'].forEach(i=>$('#'+i).textContent='–');
  return;
 }
 L.marker(C[f]).bindPopup('Start: '+f).addTo(layer);
 L.marker(C[t]).bindPopup('Destination: '+t).addTo(layer);
 const d=km(C[f],C[t]);
 let line=[C[f],C[t]],dist=m==='flight'?d:d*1.25,sp={car:55,train:60,flight:700}[m],h=dist/sp+(m==='flight'?2.5:0);
 if(m==='car'){
  try{
   const r=await fetch(`https://router.project-osrm.org/route/v1/driving/${C[f][1]},${C[f][0]};${C[t][1]},${C[t][0]}?overview=full&geometries=geojson`);
   const j=await r.json();
   if(id!==drawId)return;
   const rt=j.routes[0];
   line=rt.geometry.coordinates.map(c=>[c[1],c[0]]);dist=rt.distance/1000;h=rt.duration/3600;
  }catch(e){toast('Live road route unavailable, showing estimate')}
 }
 if(id!==drawId)return;
 L.polyline(line,{color:'#ff7a3d',weight:4,dashArray:m==='flight'?'2 8':null}).addTo(layer);
 map.fitBounds(L.latLngBounds(line),{padding:[30,30]});
 const cost={car:dist*8,train:dist*1.6+150,flight:dist*5.5+1800}[m];
 $('#rTitle').textContent=f+' → '+t;
 $('#rDist').textContent=Math.round(dist).toLocaleString('en-IN')+' km';
 $('#rTime').textContent=Math.floor(h)+' h '+Math.round((h%1)*60)+' min';
 $('#rCost').textContent='≈ ₹'+(Math.round(cost/50)*50).toLocaleString('en-IN');
}
['rFrom','rTo','rMode'].forEach(i=>$('#'+i).onchange=drawMap);
drawMap();

/* ---------- checklist ---------- */
const items=['ID & tickets','Phone charger / power bank','Medicines','Light jacket','Sunscreen','Water bottle'];
const done=store.get('wy_ck')||[];
$('#ck').innerHTML=items.map((t,i)=>`<li><label style="margin:0;display:flex;gap:8px;color:var(--tx)"><input type="checkbox" style="width:auto" data-i="${i}" ${done.includes(i)?'checked':''}>${t}</label></li>`).join('');
$('#ck').onchange=()=>{
 const d=[...$('#ck').querySelectorAll('input')].map((c,i)=>c.checked?i:-1).filter(i=>i>=0);
 store.set('wy_ck',d);
};