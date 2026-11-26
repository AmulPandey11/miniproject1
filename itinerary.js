/* ---------- Itinerary data ----------
 stops: one array per day. Each stop = [time, type, place, what to do / tip]
 type: sight | gem | food | photo
 Always check opening hours and entry rules locally before you go. */
const ITIN={
'Goa':{best:'November to February',stayArea:'North Goa (Calangute/Baga/Anjuna) for nightlife, South Goa (Palolem/Agonda) for peace',
 food:[['Goan fish curry rice','Local "thali" restaurants in Panaji and Assagao'],['Sausage pulao & vindaloo','Any traditional Goan eatery'],['Bebinca','Dessert shops in Panaji and Old Goa'],['Fresh seafood on the beach','Beach shacks at Palolem and Agonda']],
 famous:['Basilica of Bom Jesus','Fort Aguada','Anjuna Wednesday flea market','Baga & Calangute beaches'],
 gems:['Butterfly Beach (reach by boat or trek)','Divar Island ferry ride','Cabo de Rama Fort','Agonda Beach'],
 photo:['Fontainhas Latin Quarter (colourful houses)','Chapora Fort sunset','Fort Aguada lighthouse'],
 tips:['Rent a scooter for easy travel (carry a licence)','Swim only in lifeguard-marked zones','Book Anjuna/Vagator nightlife places on weekdays to avoid crowds'],
 stops:[
 [['8:00 AM','sight','Basilica of Bom Jesus & Se Cathedral (Old Goa)','Start early before the crowds. Both are UNESCO heritage churches within walking distance.'],['11:00 AM','photo','Fontainhas, Panaji','Walk the narrow lanes of the Latin Quarter. Best light for photos.'],['1:00 PM','food','Goan fish thali in Panaji','Try fish curry rice, prawn fry and bebinca for dessert.'],['4:30 PM','sight','Miramar Beach & Panaji riverfront','Relaxed evening walk, then a sunset river cruise if you like.']],
 [['9:00 AM','sight','Fort Aguada & lighthouse','Sea views over the Arabian Sea.'],['11:30 AM','sight','Calangute & Baga beach','Water sports (parasailing, jet ski) are available here.'],['2:00 PM','food','Beach shack lunch','Grilled fish or prawns with a cold drink.'],['5:30 PM','photo','Chapora Fort & Vagator Beach','Reach by 5:30 PM for sunset, the famous "Dil Chahta Hai" fort.']],
 [['8:30 AM','gem','Divar Island','Take the short ferry from Old Goa. Quiet villages, old Portuguese houses, almost no tourists.'],['12:30 PM','food','Village lunch on Divar','Simple Goan home-style food.'],['3:00 PM','gem','Butterfly or Agonda Beach (South Goa)','Calm, clean, crowd-free beaches. Stay till sunset.'],['7:00 PM','food','Seafood dinner at Palolem or Agonda','Sit on the sand and enjoy a candle-lit dinner.']]]},

'Jaipur':{best:'October to March',stayArea:'Near MI Road / C-Scheme for comfort, near Hawa Mahal for heritage stays',
 food:[['Pyaaz kachori','Rawat Mishthan Bhandar'],['Dal baati churma','Traditional Rajasthani restaurants'],['Laal maas (spicy mutton curry)','Local Rajasthani places'],['Lassi & ghewar','Lassiwala (MI Road) and Johari Bazaar sweet shops']],
 famous:['Amber Fort','Hawa Mahal','City Palace','Jantar Mantar','Nahargarh Fort'],
 gems:['Panna Meena ka Kund stepwell','Galtaji (Monkey) Temple','Chand Baori, Abhaneri (about 90 km away)','Sanganer block-printing workshops'],
 photo:['Hawa Mahal from a rooftop cafe opposite','Jal Mahal (lake palace)','Nahargarh Fort at sunset','Amber Fort courtyard'],
 tips:['Buy a composite ticket for monuments if you plan to visit many','Bargain politely in Johari and Bapu bazaars','Carry water and a hat, it gets hot'],
 stops:[
 [['8:30 AM','sight','Amber Fort','Go early to avoid the heat and queues. Explore Sheesh Mahal.'],['11:30 AM','gem','Panna Meena ka Kund','A beautiful stepwell close to Amber. Great for photos.'],['1:30 PM','food','Rajasthani thali','Dal baati churma and gatte ki sabzi.'],['4:30 PM','photo','Jal Mahal viewpoint','Photograph the palace floating on Man Sagar Lake.']],
 [['9:30 AM','sight','City Palace & Jantar Mantar','Both are next to each other. Jantar Mantar is a UNESCO site.'],['12:30 PM','photo','Hawa Mahal','Take photos from a cafe across the road with a cup of tea.'],['2:00 PM','food','Pyaaz kachori at Rawat','Then walk to Johari Bazaar.'],['3:30 PM','sight','Johari & Bapu Bazaar shopping','Jewellery, juttis, block prints and lac bangles.']],
 [['8:00 AM','gem','Chand Baori, Abhaneri','Dramatic 13-level stepwell, a lesser-known wonder (about 90 km; take a cab).'],['1:00 PM','food','Lunch on the way back','Try local dhaba food.'],['4:00 PM','gem','Galtaji Temple','Hilltop temple complex with natural springs.'],['6:00 PM','photo','Nahargarh Fort sunset','Best city skyline view. Dinner at the rooftop restaurant.']]]},

'Manali':{best:'March to June for pleasant weather, December to February for snow',stayArea:'Old Manali for cafes and backpackers, Mall Road for convenience, Vashisht for hot springs',
 food:[['Siddu with ghee','Local Himachali eateries'],['Fresh trout fish','Riverside restaurants near Beas'],['Himachali dham thali','Traditional restaurants'],['Tibetan momos & thukpa','Mall Road and Old Manali']],
 famous:['Hadimba Temple','Solang Valley','Atal Tunnel to Sissu','Rohtang Pass (permit and season dependent)'],
 gems:['Naggar Castle','Jana Waterfall','Sethan village','Sissu (Lahaul valley)'],
 photo:['Deodar forest near Hadimba','Beas river from Old Manali bridge','Snow views at Solang'],
 tips:['Rohtang needs a permit and is closed in winter, check status','Carry warm layers even in summer','Book the Atal Tunnel / Solang taxis through a registered union'],
 stops:[
 [['9:00 AM','sight','Hadimba Temple','Wooden temple in a cedar forest.'],['11:00 AM','sight','Manu Temple & Old Manali','Cross the bridge and walk the cafe lanes.'],['1:30 PM','food','Lunch at a riverside cafe in Old Manali','Try trout or momos.'],['4:30 PM','sight','Mall Road stroll','Shopping for woollens and snacks.']],
 [['8:30 AM','sight','Solang Valley','Paragliding, zorbing and snow activities (season dependent).'],['12:00 PM','sight','Atal Tunnel & Sissu','Drive through the world-class tunnel to Lahaul.'],['2:30 PM','food','Lunch in Sissu','Hot thukpa or dal rice.'],['5:00 PM','photo','Sissu waterfall & valley views','Return to Manali by evening.']],
 [['9:00 AM','gem','Naggar Castle & Roerich Art Gallery','Quiet village with Himalayan views.'],['12:30 PM','food','Lunch in Naggar','Himachali dham or simple dal chawal.'],['3:00 PM','gem','Jana Waterfall','Short trek to a peaceful waterfall.'],['6:00 PM','sight','Vashisht hot springs','Relax in natural hot water baths.']]]},

'Kochi':{best:'October to March',stayArea:'Fort Kochi for heritage and cafes, Ernakulam for business and transport',
 food:[['Appam with stew','Kerala restaurants in Fort Kochi'],['Karimeen pollichathu','Backwater restaurants'],['Kayees biryani','Kayees Rahmathulla Cafe, Mattancherry'],['Puttu and kadala curry','Breakfast stalls']],
 famous:['Chinese fishing nets','Mattancherry (Dutch) Palace','Jew Town & Paradesi Synagogue','St. Francis Church'],
 gems:['Kumbalangi model fishing village','Cherai Beach','Mulavukad island ferry','Kathakali show at Fort Kochi'],
 photo:['Chinese fishing nets at sunset','Jew Town colourful lanes','Marine Drive at evening'],
 tips:['Use ferries between islands, cheap and scenic','Book Kathakali shows in advance','Day trip to Alleppey backwaters is easy from here'],
 stops:[
 [['9:00 AM','sight','Mattancherry Palace & Jew Town','Murals, spice markets and antiques.'],['12:00 PM','food','Kayees biryani','Famous local biryani spot.'],['2:30 PM','sight','St. Francis Church & Santa Cruz Basilica','Old colonial churches nearby.'],['5:30 PM','photo','Chinese fishing nets at sunset','Watch the nets being lowered. Buy fresh fish and have it grilled.']],
 [['8:30 AM','gem','Kumbalangi village','Backwater village, canoe rides and local life.'],['12:30 PM','food','Home-cooked Kerala meal','Fish curry meal is a must.'],['3:00 PM','gem','Cherai Beach','Quiet, clean beach with dolphins sometimes spotted.'],['6:30 PM','sight','Kathakali show','Traditional dance-drama with makeup demonstration.']],
 [['8:00 AM','sight','Alleppey houseboat day cruise','About 1.5 hours by road. Cruise the backwaters.'],['1:00 PM','food','Lunch on the houseboat','Fresh Kerala meal cooked onboard.'],['5:00 PM','photo','Alleppey sunset','Return to Kochi by evening.'],['8:00 PM','sight','Marine Drive walk','Relax by the harbour.']]]},

'Varanasi':{best:'October to March',stayArea:'Near Assi Ghat or Dashashwamedh Ghat for ghat access',
 food:[['Kachori sabzi & jalebi','Breakfast stalls near Kashi Vishwanath'],['Tamatar chaat','Kashi Chaat Bhandar'],['Malaiyo (winter only)','Old city lanes'],['Banarasi paan & thandai','Godowlia / Dashashwamedh area']],
 famous:['Ganga Aarti at Dashashwamedh Ghat','Kashi Vishwanath Temple','Sarnath','Sunrise boat ride'],
 gems:['Ramnagar Fort','Tulsi Ghat','Assi Ghat morning music','BHU New Vishwanath Temple'],
 photo:['Sunrise from the boat','Ghats in morning light','Evening aarti lamps'],
 tips:['Be respectful at Manikarnika Ghat, no photos','Fix boat prices before sitting','Reach the temple early to avoid queues'],
 stops:[
 [['5:30 AM','sight','Sunrise boat ride from Assi Ghat','See all the ghats in golden light.'],['8:30 AM','food','Kachori sabzi breakfast','Then jalebi and lassi.'],['10:30 AM','sight','Kashi Vishwanath Temple','Go early. Mobile phones are not allowed inside.'],['6:00 PM','sight','Ganga Aarti at Dashashwamedh Ghat','Arrive an hour early for a good spot.']],
 [['8:00 AM','sight','Sarnath','Dhamek Stupa and museum where Buddha gave his first sermon.'],['12:30 PM','food','Local lunch in Sarnath','Simple veg meal.'],['3:00 PM','gem','Tulsi Ghat & old city walk','Narrow lanes and silk shops.'],['6:30 PM','food','Tamatar chaat and thandai','Evening street food crawl.']],
 [['9:00 AM','gem','Ramnagar Fort','Across the river. Old royal museum.'],['1:00 PM','food','Baati chokha lunch','Local speciality.'],['3:30 PM','sight','BHU campus & Bharat Kala Bhavan','Beautiful campus and art museum.'],['6:00 PM','sight','Banarasi saree shopping','Visit trusted weavers near Lahurabir or Chowk.']]]},

'Agra':{best:'October to March',stayArea:'Near Taj Ganj for sunrise Taj views, Fatehabad Road for comfort',
 food:[['Petha','Panchhi Petha'],['Bedai & jalebi','Breakfast stalls near Sadar Bazaar'],['Mughlai kebabs & biryani','Local restaurants'],['Dalmoth','Kinari Bazaar']],
 famous:['Taj Mahal (closed on Fridays)','Agra Fort','Itimad-ud-Daulah','Fatehpur Sikri'],
 gems:['Mehtab Bagh','Akbar\'s Tomb at Sikandra','Sheroes Hangout cafe','Kinari Bazaar'],
 photo:['Taj Mahal at sunrise','Mehtab Bagh sunset view of Taj','Agra Fort walls'],
 tips:['The Taj is closed on Fridays, plan around that','Buy tickets online to skip queues','Beware of touts and unofficial guides'],
 stops:[
 [['6:00 AM','sight','Taj Mahal at sunrise','Soft light and fewer people. Closed Fridays.'],['9:30 AM','food','Bedai and jalebi breakfast','A classic Agra morning.'],['11:00 AM','sight','Agra Fort','Red sandstone fort with Taj views.'],['5:00 PM','photo','Mehtab Bagh','Sunset view of the Taj from across the Yamuna.']],
 [['8:30 AM','sight','Fatehpur Sikri','Abandoned Mughal city, about 40 km away.'],['12:30 PM','food','Lunch near Fatehpur Sikri','Mughlai thali.'],['3:00 PM','gem','Akbar\'s Tomb, Sikandra','Beautiful and rarely crowded.'],['6:00 PM','food','Sheroes Hangout cafe','Run by acid attack survivors. Good coffee and a meaningful visit.']],
 [['9:00 AM','sight','Itimad-ud-Daulah','Called the Baby Taj. Fine marble inlay.'],['11:30 AM','sight','Kinari Bazaar','Shop for marble crafts and leather.'],['1:30 PM','food','Petha and dalmoth','Buy gifts to carry home.'],['4:00 PM','photo','Taj view from a rooftop cafe','Relax and see the Taj one last time.']]]},

'Udaipur':{best:'October to March',stayArea:'Near Lake Pichola (Gangaur Ghat / Lal Ghat) for views',
 food:[['Dal baati churma','Traditional restaurants'],['Laal maas','Rajasthani eateries'],['Mirchi vada & kachori','Street stalls near Bapu Bazaar'],['Rooftop thali with lake views','Ambrai Ghat area']],
 famous:['City Palace','Lake Pichola boat ride','Jagdish Temple','Saheliyon ki Bari'],
 gems:['Bagore ki Haveli evening dance show','Shilpgram crafts village','Kumbhalgarh Fort (about 85 km)','Ranakpur Jain temples'],
 photo:['Ambrai Ghat for City Palace views','Monsoon Palace sunset','Fateh Sagar Lake'],
 tips:['Take a lake boat ride at sunset','Book rooftop dinners in advance','Day trip to Kumbhalgarh and Ranakpur is worth it'],
 stops:[
 [['9:30 AM','sight','City Palace','Museums, courtyards and lake views.'],['12:30 PM','food','Rooftop thali near Jagdish Temple','Lake-facing views.'],['2:30 PM','sight','Jagdish Temple','Intricate carvings, short visit.'],['5:30 PM','photo','Lake Pichola boat ride','Golden-hour views of palaces.']],
 [['9:00 AM','sight','Saheliyon ki Bari','Garden with fountains.'],['11:30 AM','photo','Fateh Sagar Lake','Calm lakeside walk.'],['2:00 PM','gem','Shilpgram','Rural arts and crafts village.'],['6:30 PM','gem','Bagore ki Haveli dance show','Traditional Rajasthani folk performance.']],
 [['7:30 AM','gem','Kumbhalgarh Fort','Second-longest continuous wall in the world, about 85 km away.'],['1:00 PM','food','Local lunch near Kumbhalgarh','Simple Rajasthani food.'],['3:30 PM','gem','Ranakpur Jain Temple','Finely carved marble temple.'],['6:30 PM','photo','Monsoon Palace sunset on return','Best valley sunset view.']]]},

'Shimla':{best:'March to June, December to January for snow',stayArea:'Near Mall Road or The Ridge, or Mashobra for quiet',
 food:[['Himachali dham','Local restaurants'],['Chha gosht & siddu','Traditional eateries'],['Cakes & snacks','Baljees on Mall Road'],['Coffee and snacks','Indian Coffee House, Mall Road']],
 famous:['The Ridge & Christ Church','Jakhoo Temple','Mall Road','Kalka-Shimla toy train (UNESCO)'],
 gems:['Mashobra','Naldehra','Annandale','Chadwick Falls (best in monsoon)'],
 photo:['Ridge at sunset','Viceregal Lodge','Kufri valley views'],
 tips:['Keep belongings safe from monkeys at Jakhoo','Vehicles are restricted on Mall Road','Toy train tickets sell out, book early'],
 stops:[
 [['9:00 AM','sight','Jakhoo Temple','Hilltop temple with panoramic views. Watch for monkeys.'],['11:30 AM','sight','The Ridge & Christ Church','Colonial landmarks.'],['1:30 PM','food','Lunch at Baljees or Indian Coffee House','Classic Mall Road experience.'],['4:30 PM','sight','Mall Road & Lakkar Bazaar','Shopping and street snacks.']],
 [['9:00 AM','sight','Viceregal Lodge','Grand colonial architecture and gardens.'],['11:30 AM','sight','Kufri','Snow fun in winter, hills in summer.'],['2:00 PM','food','Himachali lunch','Try dham or siddu.'],['5:00 PM','photo','Kufri / Fagu valley views','Sunset over the mountains.']],
 [['9:00 AM','gem','Mashobra','Peaceful forests and walks.'],['12:00 PM','gem','Naldehra','Famous golf course and pine forests.'],['2:30 PM','food','Cafe lunch in Naldehra','Hot soup and local food.'],['5:00 PM','gem','Annandale','Open ground with history, quiet evening.']]]}
};

const TYPE={sight:['🏛','Must-see'],gem:['💎','Hidden gem'],food:['🍽','Food stop'],photo:['📸','Photo spot']};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function renderItinerary(){
 const city=$('#iDest').value,days=+$('#iDays').value,I=ITIN[city];
 const out=$('#itOut');
 if(!I){out.innerHTML='<p>Itinerary coming soon for this place.</p>';return}
 const hs=H.filter(h=>h[1]===city).sort((a,b)=>a[2]-b[2]);
 const nights=Math.max(days-1,1);
 const cheap=hs[0];
 let n=0;
 const steps=I.stops.slice(0,days).map((day,di)=>`
  <div class="day"><h3>Day ${di+1}</h3>${day.map((s,si)=>{
   n++;const t=TYPE[s[1]];
   const next=day[si+1]?`<div class="then">Then → ${esc(day[si+1][2])}</div>`:(I.stops[di+1]&&di+1<days?'<div class="then">Rest well. Day '+(di+2)+' starts tomorrow →</div>':'');
   return `<div class="step"><div class="num">${n}</div><div class="body"><div class="meta"><span class="time">${esc(s[0])}</span><span class="tag t-${s[1]}">${t[0]} ${t[1]}</span></div><h4>${esc(s[2])}</h4><p>${esc(s[3])}</p>${next}</div></div>`}).join('')}</div>`).join('');
 const list=a=>'<ul class="ck">'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
 out.innerHTML=`
  <div class="sum card in"><h3>${esc(city)}: ${days}-day plan</h3>
   <div class="chips"><span class="tag">📅 Best time: ${esc(I.best)}</span><span class="tag">🛏 Stay: ${esc(I.stayArea)}</span>${cheap?`<span class="tag">💰 Stay from ₹${(cheap[2]*nights).toLocaleString('en-IN')} (${nights} night${nights>1?'s':''}, 1 room)</span>`:''}</div>
   <button class="btn sm" id="itRoute">🗺 Show route to ${esc(city)}</button></div>
  <div class="itgrid"><div class="timeline"><h3 class="blk">Step-by-step plan</h3>${steps}</div>
  <aside>
   <div class="card in"><h3>🍽 Must-try food</h3><ul class="ck">${I.food.map(f=>`<li><b>${esc(f[0])}</b><br><small>${esc(f[1])}</small></li>`).join('')}</ul></div>
   <div class="card in"><h3>⭐ Famous places</h3>${list(I.famous)}</div>
   <div class="card in"><h3>💎 Hidden gems</h3>${list(I.gems)}</div>
   <div class="card in"><h3>📸 Photo spots</h3>${list(I.photo)}</div>
   <div class="card in"><h3>🛏 Where to stay</h3><ul class="ck">${hs.map(h=>`<li><b>${esc(h[0])}</b> · ₹${h[2].toLocaleString('en-IN')}/night · ⭐ ${h[3]}<br><small>${esc(h[4])}</small></li>`).join('')||'<li>See hotels section</li>'}</ul></div>
   <div class="card in"><h3>💡 Local tips</h3>${list(I.tips)}</div>
  </aside></div>
  <p style="font-size:.8rem;color:var(--mut)">Timings and entry rules can change. Check locally before you go.</p>`;
 $('#itRoute').onclick=()=>{$('#rTo').value=city;drawMap();$('#route').scrollIntoView()};
}
opt($('#iDest'),Object.keys(ITIN));
$('#iDest').onchange=$('#iDays').onchange=renderItinerary;
$('#iGo').onclick=renderItinerary;
renderItinerary();
function planTrip(city){$('#iDest').value=city;renderItinerary();$('#itinerary').scrollIntoView()}
