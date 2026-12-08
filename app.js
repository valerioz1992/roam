const MONTHS=['GEN','FEB','MAR','APR','MAG','GIU','LUG','AGO','SET','OTT','NOV','DIC'];let countries=[],favorites=new Set(),compare=new Set(),onlyFav=false;try{const saved=JSON.parse(localStorage.getItem('roam_favs')||'[]');if(Array.isArray(saved))favorites=new Set(saved.filter(x=>typeof x==='string'))}catch(e){try{localStorage.removeItem('roam_favs')}catch(_){}favorites=new Set()}
const $=id=>document.getElementById(id), esc=s=>String(s??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(c,k)=>c[k]??'';const monthKeys={GEN:'GEN',FEB:'FEB',MAR:'MAR',APR:'APR',MAG:'MAG',GIU:'GIU',LUG:'LUG',AGO:'AGO',SET:'SET',OTT:'OTT',NOV:'NOV',DIC:'DIC'};
function monthMatch(c,m){return !m||String(c[m]||'').toUpperCase()==='X'}
function isNoVisa(c){return /senza visto|visa.?free|esente/i.test(c['Visto per cittadini italiani']||'')}
function isOnline(c){return /online|evisa|e-visa|e.?visa/i.test(c['Modalità richiesta visto']||'')}
function matchesTripType(country,type){if(!type)return true;const c=countries.find(x=>x.Paese===country);return Array.isArray(c?.['Tipi di viaggio'])&&c['Tipi di viaggio'].includes(type)}
function filtered(){let q=$('q').value.toLowerCase().trim(),m=$('month').value,co=$('continent').value,t=$('tripType').value;let a=countries.filter(c=>{let text=String(c.Paese||'').toLowerCase();return(!q||text.includes(q))&&monthMatch(c,m)&&(!co||c.Continente===co)&&matchesTripType(c.Paese,t)&&(!onlyFav||favorites.has(c.Paese))})
let s=$('sort').value;if(s==='az')a.sort((x,y)=>x.Paese.localeCompare(y.Paese,'it'));if(s==='za')a.sort((x,y)=>y.Paese.localeCompare(x.Paese,'it'));return a}
function displayContinent(name){const lang=document.getElementById('languagePicker')?.value||'it';if(lang==='it')return name;const maps={en:{'Africa':'Africa','Asia':'Asia','Europa':'Europe','Europe':'Europe','Nord America':'North America','America del Nord':'North America','Sud America':'South America','America del Sud':'South America','Oceania':'Oceania'},es:{'Africa':'África','Asia':'Asia','Europa':'Europa','Europe':'Europa','Nord America':'América del Norte','America del Nord':'América del Norte','Sud America':'América del Sur','America del Sud':'América del Sur','Oceania':'Oceanía'}};return maps[lang]?.[name]||name}
function displayVisa(value){const lang=document.getElementById('languagePicker')?.value||'it';if(lang==='it')return value;const map={en:{'Nessun visto previsto':'No visa required','Visto richiesto':'Visa required','Senza visto (90 giorni)':'Visa-free (90 days)','Senza visto (30 giorni)':'Visa-free (30 days)','Senza visto':'Visa-free','E-visa richiesto':'e-Visa required','Dato non inserito':'Not provided','Non richiesto per soggiorni turistici nei limiti indicati':'Not required for tourist stays within the stated limits'},es:{'Nessun visto previsto':'No se requiere visado','Visto richiesto':'Se requiere visado','Senza visto (90 giorni)':'Sin visado (90 días)','Senza visto (30 giorni)':'Sin visado (30 días)','Senza visto':'Sin visado','E-visa richiesto':'Se requiere e-Visa','Dato non inserito':'No indicado','Non richiesto per soggiorni turistici nei limiti indicati':'No se requiere para estancias turísticas dentro de los límites indicados'}};return map[lang]?.[value]||value}
function displayCountryName(name){const lang=document.getElementById('languagePicker')?.value||'it';if(lang==='it')return name;let code=COUNTRY_CODES[name]||(String(name).toLowerCase()==='oman'?'OM':'');if(!code&&COUNTRY_FLAGS[name]){const chars=[...COUNTRY_FLAGS[name]].map(ch=>ch.codePointAt(0));if(chars.length===2&&chars.every(n=>n>=127462&&n<=127487))code=String.fromCharCode(...chars.map(n=>n-127397));}if(!code)return name;try{return new Intl.DisplayNames([lang==='es'?'es':'en'],{type:'region'}).of(code)||name}catch(e){return name}}
function render(){let arr=filtered();const lang=$('languagePicker')?.value||'it';$('count').textContent=arr.length+(lang==='es'?' resultados':lang==='en'?' results':' risultati');$('favCount').textContent=favorites.size;$('grid').innerHTML=arr.length?arr.map(c=>{let n=esc(c.Paese),shown=esc(displayCountryName(c.Paese)),fav=favorites.has(c.Paese),checked=compare.has(c.Paese);let visa=esc(displayVisa(c['Visto per cittadini italiani']||'Dato non inserito'));return `<article class="country"><div class="country-photo"><img data-country-photo="${n}" alt="${esc(PHOTO_ARTICLES[c.Paese]||c.Paese)} – ${shown}" loading="lazy"></div><div class="countrytop"><div><div class="continent">${esc(displayContinent(c.Continente))}</div><h3><span class="country-flag" aria-hidden="true">${countryFlag(c.Paese)}</span> ${shown}</h3></div><button class="heart ${fav?'on':''}" aria-label="Preferito" data-fav="${n}">${fav?'♥':'♡'}</button></div><div class="meta"><span class="chip">${esc(c['Periodo migliore']||'Periodo non indicato')}</span></div><div class="countryfoot"><span>${visa}</span><label style="display:flex;align-items:center;gap:6px"><input class="comparecheck" type="checkbox" data-compare="${n}" ${checked?'checked':''}> ${lang==='es'?'Comparar':lang==='en'?'Compare':'Confronta'}</label></div><button class="pill" style="margin-top:12px" data-detail="${n}">${lang==='es'?'Ver ficha →':lang==='en'?'Open details →':'Apri scheda →'}</button></article>`}).join(''):'<div class="empty">'+(lang==='es'?'Ningún destino coincide con los filtros.<br>Prueba a modificarlos.':lang==='en'?'No destination matches the filters.<br>Try changing your search.':'Nessuna destinazione corrisponde ai filtri.<br>Prova a modificare la ricerca.')+'</div>';$('compareCount').textContent=compare.size+(lang==='es'?' seleccionados':lang==='en'?' selected':' selezionati');$('comparebar').classList.toggle('show',compare.size>0);observeCountryPhotos()}

function travelKit(c){
 const country=String(c.Paese||'').trim();
 // Curated country-specific recommendations. Each entry links to the operator,
 // tourism authority or official service page; no generic app list is injected.
 const verified={
 'Cina':{intro:'Cina continentale: Google services, incluso Google Maps, sono bloccati o inaffidabili. Prepara mappe, pagamenti e trasporti prima di partire.',apps:[['Amap / Gaode Maps','Mappe, percorsi e navigazione locale.','https://www.amap.com/'],['Alipay','Pagamenti QR; collega una carta internazionale e completa la verifica prima del viaggio.','https://www.alipay.com/'],['WeChat','Messaggistica e Weixin Pay; utile per servizi locali.','https://www.wechat.com/'],['DiDi','Taxi e ride-hailing, con opzioni per visitatori stranieri.','https://www.didiglobal.com/'],['China Railway 12306','Canale ufficiale per consultare e acquistare biglietti ferroviari.','https://www.12306.cn/en/index.html']],source:'https://english.www.gov.cn/2025special/bizexpatsinchina2025/'},
 'Corea del Sud':{intro:'Google Maps ha funzioni di navigazione limitate: scegli mappe locali e servizi pensati per visitatori.',apps:[['NAVER Map','Mappe, percorsi a piedi e trasporto pubblico.','https://map.naver.com/'],['KakaoMap','Alternativa locale per mappe e trasporti.','https://map.kakao.com/'],['k.ride','Taxi per visitatori internazionali, con interfaccia inglese.','https://kride.kakaomobility.com/'],['VISITKOREA','App ufficiale dell’ente turistico nazionale.','https://english.visitkorea.or.kr/']],source:'https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=1594983'},
 'Giappone':{intro:'Per i trasporti usa gli strumenti ufficiali delle ferrovie e il pianificatore turistico nazionale.',apps:[['Japan Travel by NAVITIME','Pianificazione di itinerari e trasporti per visitatori.','https://japantravel.navitime.com/en/'],['SmartEX','Prenotazione ufficiale dei treni Tokaido, Sanyo e Kyushu Shinkansen.','https://smart-ex.jp/en/index.php'],['Japan Official Travel App','Informazioni e assistenza turistica ufficiale.','https://www.jnto.go.jp/']],source:'https://www.japan.travel/en/plan/'},
 'Hong Kong':{intro:'Per trasporti e pagamenti esistono strumenti locali indicati dall’ente turistico e dagli operatori.',apps:[['HKeMobility','Pianificatore ufficiale del Dipartimento dei Trasporti.','https://www.hkemobility.gov.hk/'],['MTR Mobile','Percorsi, tariffe e informazioni sulla metropolitana.','https://www.mtr.com.hk/en/customer/main/index.html'],['Octopus App for Tourists','Gestione Octopus per pagare trasporti e acquisti.','https://www.octopus.com.hk/en/consumer/mobile-payment/octopus-app/'],['App1933','Percorsi e orari degli autobus KMB.','https://www.kmb.hk/']],source:'https://www.discoverhongkong.com/eng/travel-guide/traveller-essentials/travel-apps.html'},
 'Taiwan':{intro:'Per gli spostamenti urbani controlla gli strumenti ufficiali del trasporto pubblico e la carta EasyCard.',apps:[['Taipei Metro Go','Informazioni della metropolitana di Taipei.','https://english.metro.taipei/'],['Taiwan Railway','Orari e prenotazioni delle ferrovie nazionali.','https://www.railway.gov.tw/tra-tip-web/tip?lang=EN_US'],['EasyCard','Informazioni ufficiali sulla carta per trasporti e pagamenti.','https://www.easycard.com.tw/']],source:'https://eng.taiwan.net.tw/'},
 'Thailandia':{intro:'Grab è una soluzione diffusa per corse e consegne; per i treni usa il canale ufficiale.',apps:[['Grab','Taxi e trasporti nelle città coperte.','https://www.grab.com/th/en/'],['SRT D-Ticket','Biglietti delle ferrovie statali thailandesi.','https://dticket.railway.co.th/'],['Thailand Tourist Police','Assistenza e contatti della polizia turistica.','https://www.touristpolice.go.th/']],source:'https://www.tourismthailand.org/'},
 'Vietnam':{intro:'Per gli spostamenti urbani valuta i servizi locali; acquista i treni attraverso il portale ferroviario ufficiale.',apps:[['Grab','Corse e consegne nelle città coperte.','https://www.grab.com/vn/en/'],['Vexere','Ricerca e prenotazione di autobus e collegamenti.','https://vexere.com/'],['Vietnam Railways','Orari e biglietti ferroviari ufficiali.','https://dsvn.vn/']],source:'https://vietnam.travel/'},
 'Cambogia':{intro:'Per i trasferimenti urbani verifica la copertura sul posto; per i bus confronta operatori e tratte prima di pagare.',apps:[['PassApp','Taxi e tuk-tuk nelle città coperte.','https://www.passapptaxis.com/'],['Grab','Corse nelle aree cambogiane coperte.','https://www.grab.com/kh/en/'],['Cambodia Angkor Air','Informazioni e prenotazioni del vettore nazionale.','https://www.cambodiaangkorair.com/']],source:'https://www.tourismcambodia.com/'},
 'Laos':{intro:'La copertura delle app varia molto fuori dalle città: conferma sempre il trasporto con l’operatore locale.',apps:[['LCR Ticket','Canale di prenotazione della ferrovia Laos-China.','https://www.lcrc.gov.la/'],['LOCA','Servizio locale di mobilità nelle aree coperte.','https://loca.la/']],source:'https://www.tourismlaos.org/'},
 'Malesia':{intro:'Grab è ampiamente usato nelle principali città; per la rete urbana di Kuala Lumpur consulta l’operatore.',apps:[['Grab','Taxi e trasporti nelle aree coperte.','https://www.grab.com/my/'],['PULSE by Prasarana','Informazioni su LRT, MRT, bus e servizi Rapid KL.','https://myrapid.com.my/pulse/'],['KTMB','Orari e biglietti ferroviari.','https://www.ktmb.com.my/']],source:'https://www.malaysia.travel/'},
 'Singapore':{intro:'Il trasporto pubblico è ben integrato: usa le app dell’autorità e degli operatori locali.',apps:[['MyTransport.SG','App ufficiale LTA per pianificare gli spostamenti.','https://www.lta.gov.sg/content/ltagov/en/map/transport.html'],['SimplyGo','Gestione pagamenti e viaggi sui trasporti pubblici.','https://www.simplygo.com.sg/'],['Grab','Taxi e corse nelle aree coperte.','https://www.grab.com/sg/']],source:'https://www.visitsingapore.com/'},
 'India':{intro:'Le app cambiano da città a città. Per i treni usa il sistema ufficiale e verifica i requisiti di registrazione prima della partenza.',apps:[['IRCTC','Portale ufficiale per prenotazioni ferroviarie.','https://www.irctc.co.in/'],['Delhi Metro Sarthi','Informazioni ufficiali per la metropolitana di Delhi.','https://www.delhimetrorail.com/'],['Uber India','Corse nelle città in cui il servizio è disponibile.','https://www.uber.com/in/en/']],source:'https://www.incredibleindia.gov.in/'},
 'Indonesia':{intro:'Le app di mobilità sono soprattutto urbane e la copertura cambia tra isole e città.',apps:[['Gojek','Trasporti e servizi locali nelle aree coperte.','https://www.gojek.com/en-id/'],['Grab Indonesia','Corse e consegne nelle aree coperte.','https://www.grab.com/id/en/'],['Access by KAI','Biglietti ferroviari dell’operatore nazionale.','https://booking.kai.id/']],source:'https://www.indonesia.travel/'},
 'Filippine':{intro:'Per i trasferimenti urbani verifica copertura e condizioni locali; per i voli interni controlla direttamente il vettore.',apps:[['Grab Philippines','Corse nelle città coperte.','https://www.grab.com/ph/'],['LTFRB','Informazioni e servizi dell’autorità del trasporto terrestre.','https://ltfrb.gov.ph/'],['Philippine Airlines','Prenotazioni e aggiornamenti voli.','https://www.philippineairlines.com/']],source:'https://philippines.travel/'},
 'Emirati Arabi Uniti':{intro:'Le app per il trasporto cambiano in parte tra Dubai e gli altri emirati.',apps:[['S’hail','Pianificatore e pagamenti del trasporto pubblico di Dubai.','https://www.rta.ae/wps/portal/rta/ae/public-transport/s-hail'],['Careem','Taxi e corse in più città degli Emirati.','https://www.careem.com/'],['RTA Dubai','Servizi e informazioni ufficiali sulla mobilità di Dubai.','https://www.rta.ae/']],source:'https://visitdubai.com/'},
 'oman':{intro:'A Muscat controlla le linee e gli orari dell’operatore nazionale; fuori dai centri urbani organizza i trasferimenti in anticipo.',apps:[['Mwasalat','Orari, linee e servizi dell’operatore nazionale.','https://mwasalat.om/'],['Otaxi','Prenotazione taxi nelle aree servite.','https://otaxi.om/']],source:'https://experienceoman.om/'},
 'Qatar':{intro:'Per Doha usa i canali ufficiali della rete metro e dell’operatore taxi.',apps:[['Qatar Rail','Informazioni e pianificazione per metro e tram.','https://www.qr.com.qa/'],['Karwa','Taxi e trasporto su richiesta.','https://www.karwa.qa/']],source:'https://visitqatar.com/'},
 'Arabia Saudita':{intro:'Per città e pellegrinaggi esistono strumenti specifici: verifica requisiti e disponibilità prima di partire.',apps:[['Nusuk','Piattaforma ufficiale per servizi legati a Hajj e Umrah.','https://www.nusuk.sa/'],['SAPTCO','Autobus interurbani e informazioni di viaggio.','https://saptco.com.sa/'],['Careem','Corse nelle città coperte.','https://www.careem.com/']],source:'https://www.visitsaudi.com/'},
 'Giordania':{intro:'Per i collegamenti tra le principali località turistiche consulta gli operatori; in città verifica le aree coperte dai taxi via app.',apps:[['JETT','Autobus e collegamenti turistici interurbani.','https://www.jett.com.jo/'],['Careem','Corse nelle città coperte.','https://www.careem.com/']],source:'https://international.visitjordan.com/'},
 'Israele':{intro:'Verifica sempre la situazione di sicurezza e la disponibilità dei trasporti prima di muoverti.',apps:[['Moovit','Pianificazione del trasporto pubblico; verifica avvisi e servizio effettivo.','https://moovitapp.com/'],['Rav-Kav Online','Ricarica e gestione della carta trasporti.','https://ravkavonline.co.il/en/']],source:'https://www.gov.il/en/departments/ministry_of_tourism'},
 'Turchia':{intro:'A Istanbul usa gli strumenti ufficiali per il trasporto pubblico; per i taxi controlla sempre licenza e tassametro.',apps:[['İstanbulkart','Carta e servizi per i trasporti di Istanbul.','https://www.istanbulkart.istanbul/'],['Metro İstanbul','Linee, orari e informazioni della metropolitana.','https://www.metro.istanbul/'],['BiTaksi','Taxi prenotabili nelle città servite.','https://bitaksi.com/']],source:'https://goturkiye.com/'},
 'Georgia':{intro:'A Tbilisi verifica gli strumenti ufficiali per il trasporto urbano; fuori città pianifica i trasferimenti con operatori affidabili.',apps:[['Tbilisi Transport Company','Rete, orari e informazioni sul trasporto pubblico.','https://ttc.com.ge/'],['Bolt','Corse nelle città in cui il servizio è attivo.','https://bolt.eu/']],source:'https://georgia.travel/'},
 'Kazakistan':{intro:'Le app disponibili variano tra città; usa mappe locali e controlla i servizi di mobilità nella città di arrivo.',apps:[['2GIS','Mappe dettagliate e ricerca di luoghi in molte città kazake.','https://2gis.kz/'],['Yandex Go','Taxi e mobilità nelle città coperte.','https://go.yandex/'],['KTZ','Informazioni e prenotazioni ferroviarie nazionali.','https://railways.kz/']],source:'https://qaztravel.kz/'},
 'Uzbekistan':{intro:'Per i treni usa il portale ufficiale; nelle città verifica la disponibilità dei servizi di ride-hailing.',apps:[['Uzrailway tickets','Biglietti e informazioni delle ferrovie uzbeke.','https://eticket.railway.uz/'],['Yandex Go','Taxi nelle città coperte.','https://go.yandex/']],source:'https://uzbekistan.travel/'},
 'Nepal':{intro:'A Kathmandu le app di corsa possono essere utili; per trekking e aree remote non sostituiscono guide, permessi e mappe offline.',apps:[['Pathao','Mobilità nelle aree urbane coperte.','https://pathao.com/np/'],['Nepal Tourism Board','Informazioni turistiche e avvisi ufficiali.','https://ntb.gov.np/']],source:'https://ntb.gov.np/'},
 'Sri Lanka':{intro:'Per i trasporti usa gli orari ufficiali ferroviari e verifica le app di corsa nella zona in cui soggiorni.',apps:[['Sri Lanka Railways','Orari e informazioni ufficiali dei treni.','https://railway.gov.lk/'],['PickMe','Taxi e trasporti nelle aree coperte.','https://pickme.lk/'],['Sri Lanka Tourism','Informazioni turistiche ufficiali.','https://www.srilanka.travel/']],source:'https://www.srilanka.travel/'},
 'Francia':{intro:'Per treni e trasporti urbani usa gli operatori ufficiali della città e della tratta.',apps:[['SNCF Connect','Biglietti e orari ferroviari nazionali.','https://www.sncf-connect.com/'],['Île-de-France Mobilités','Trasporto pubblico nell’area di Parigi.','https://www.iledefrance-mobilites.fr/']],source:'https://www.france.fr/'},
 'Germania':{intro:'Per i treni nazionali e regionali consulta l’operatore ferroviario ufficiale.',apps:[['DB Navigator','Orari e biglietti ferroviari e trasporto locale integrato.','https://www.bahn.com/en/booking-information/db-navigator'],['BVG Fahrinfo','Trasporti pubblici di Berlino.','https://www.bvg.de/en']],source:'https://www.germany.travel/'},
 'Italia':{intro:'Per i treni prenota direttamente dagli operatori; per il trasporto urbano usa l’app della città.',apps:[['Trenitalia','Treni nazionali e regionali.','https://www.trenitalia.com/'],['Italo','Alta velocità.','https://www.italotreno.com/'],['Muoversi in Toscana','Informazioni sul trasporto pubblico regionale toscano.','https://www.regione.toscana.it/-/muoversi-in-toscana']],source:'https://www.italia.it/'},
 'Spagna':{intro:'Per le tratte ferroviarie confronta gli operatori e acquista direttamente dal vettore.',apps:[['Renfe','Treni nazionali e alta velocità.','https://www.renfe.com/es/en'],['TMB App','Metro e autobus di Barcellona.','https://www.tmb.cat/en/barcelona-fares-metro-bus/t-mobilitat'],['Consorcio Regional de Transportes de Madrid','Trasporto pubblico dell’area di Madrid.','https://www.crtm.es/']],source:'https://www.spain.info/'},
 'Regno Unito':{intro:'A Londra usa l’app ufficiale TfL; per treni e autobus regionali controlla gli operatori della tratta.',apps:[['TfL Go','Pianificazione e stato dei trasporti di Londra.','https://tfl.gov.uk/maps_/tfl-go'],['National Rail','Orari e informazioni ferroviarie nazionali.','https://www.nationalrail.co.uk/']],source:'https://www.visitbritain.com/'},
 'Paesi Bassi':{intro:'Per treni e trasporti locali usa il pianificatore nazionale.',apps:[['NS','Orari e biglietti ferroviari.','https://www.ns.nl/en'],['9292','Pianificazione del trasporto pubblico nei Paesi Bassi.','https://9292.nl/en/']],source:'https://www.holland.com/'},
 'Svizzera':{intro:'SBB è il riferimento nazionale per treni e gran parte dei collegamenti con i mezzi pubblici.',apps:[['SBB Mobile','Orari e biglietti per treni, bus, battelli e trasporti urbani.','https://www.sbb.ch/en/travel-information/apps/sbb-mobile.html']],source:'https://www.myswitzerland.com/'},
 'Austria':{intro:'Per i collegamenti ferroviari nazionali usa l’app ufficiale ÖBB.',apps:[['ÖBB Tickets','Orari e biglietti ferroviari.','https://www.oebb.at/en/'],['WienMobil','Trasporto pubblico di Vienna.','https://www.wienerlinien.at/web/wl-en/wienmobil-app']],source:'https://www.austria.info/'},
 'Polonia':{intro:'Per i treni usa il vettore nazionale; nelle città controlla l’app del trasporto locale.',apps:[['PKP Intercity','Biglietti e orari dei treni a lunga percorrenza.','https://www.intercity.pl/en/'],['Jakdojade','Pianificazione e biglietti in molte città polacche.','https://jakdojade.pl/']],source:'https://www.poland.travel/'},
 'Portogallo':{intro:'Per i treni usa CP; a Lisbona controlla i canali ufficiali dei trasporti urbani.',apps:[['CP','Orari e biglietti ferroviari.','https://www.cp.pt/passageiros/en'],['Navegante','Informazioni sulla mobilità dell’area metropolitana di Lisbona.','https://www.navegante.pt/']],source:'https://www.visitportugal.com/'},
 'Grecia':{intro:'Per traghetti e trasporti urbani verifica orari e biglietti direttamente con gli operatori.',apps:[['OASA Telematics','Percorsi e tempi del trasporto pubblico di Atene.','https://www.oasa.gr/en/'],['Ferryhopper','Ricerca e prenotazione traghetti.','https://www.ferryhopper.com/']],source:'https://www.visitgreece.gr/'},
 'Irlanda':{intro:'Per autobus e treni consulta gli operatori ufficiali e verifica le tariffe della tratta.',apps:[['Transport for Ireland','Pianificazione del trasporto pubblico nazionale.','https://www.transportforireland.ie/'],['Irish Rail','Orari e biglietti ferroviari.','https://www.irishrail.ie/']],source:'https://www.ireland.com/'},
 'Danimarca':{intro:'Rejseplanen pianifica i trasporti pubblici in tutto il Paese.',apps:[['Rejseplanen','Percorsi e orari di bus, treni e metro.','https://www.rejseplanen.dk/webapp/index.html']],source:'https://www.visitdenmark.com/'},
 'Svezia':{intro:'Per i trasporti nazionali usa il pianificatore e i vettori della tratta.',apps:[['SJ','Prenotazione dei treni a lunga percorrenza.','https://www.sj.se/en'],['SL','Trasporto pubblico nell’area di Stoccolma.','https://sl.se/en/in-english']],source:'https://visitsweden.com/'},
 'Norvegia':{intro:'Entur integra la pianificazione dei trasporti pubblici nazionali.',apps:[['Entur','Percorsi e biglietti per trasporti pubblici.','https://entur.no/'],['Vy','Treni e autobus dell’operatore Vy.','https://www.vy.no/en']],source:'https://www.visitnorway.com/'},
 'Finlandia':{intro:'Per Helsinki usa HSL; per gli spostamenti nazionali controlla gli operatori ferroviari.',apps:[['HSL','Trasporto pubblico nell’area di Helsinki.','https://www.hsl.fi/en'],['VR Matkalla','Treni nazionali e biglietti.','https://www.vr.fi/en']],source:'https://www.visitfinland.com/'},
 'Belgio':{intro:'Per i treni nazionali usa SNCB/NMBS e per i trasporti urbani l’operatore locale.',apps:[['SNCB/NMBS','Orari e biglietti ferroviari nazionali.','https://www.belgiantrain.be/en'],['STIB-MIVB','Trasporto pubblico di Bruxelles.','https://www.stib-mivb.be/']],source:'https://www.visitflanders.com/'},
 'Repubblica Ceca':{intro:'A Praga usa l’app ufficiale PID Lítačka; per i treni consulta il vettore.',apps:[['PID Lítačka','Biglietti e pianificazione dei trasporti di Praga e regione.','https://pidlitacka.cz/en'],['České dráhy','Treni nazionali e internazionali.','https://www.cd.cz/en/']],source:'https://www.visitczechia.com/'},
 'Romania':{intro:'Per i treni consulta l’operatore nazionale; i trasporti urbani dipendono dalla città.',apps:[['CFR Călători','Orari e biglietti ferroviari.','https://www.cfrcalatori.ro/en/'],['Info TB','Trasporto pubblico di Bucarest.','https://www.stb.ro/']],source:'https://www.romania.travel/'},
 'Croazia':{intro:'Per i treni usa HŽPP; per i traghetti verifica gli orari dell’operatore nazionale.',apps:[['HŽPP','Orari e biglietti ferroviari.','https://www.hzpp.hr/en'],['Jadrolinija','Traghetti e collegamenti tra isole.','https://www.jadrolinija.hr/en']],source:'https://croatia.hr/en-gb'},
 'Canada':{intro:'Le app per i mezzi sono spesso provinciali o cittadine: verifica la città prima di scaricarle.',apps:[['Transit','Pianificazione del trasporto pubblico nelle città supportate.','https://transitapp.com/'],['VIA Rail','Treni intercity e prenotazioni.','https://www.viarail.ca/en']],source:'https://travel.destinationcanada.com/'},
 'USA':{intro:'Non esiste un’unica app di trasporto valida in tutto il Paese: scegli in base alla città e alla tratta.',apps:[['Amtrak','Treni intercity e prenotazioni.','https://www.amtrak.com/'],['Transit','Trasporto pubblico nelle città supportate.','https://transitapp.com/'],['Uber','Corse nelle aree coperte.','https://www.uber.com/']],source:'https://www.visittheusa.com/'},
 'Messico':{intro:'La copertura dei servizi varia molto tra città e regioni; usa gli operatori ufficiali per gli autobus interurbani.',apps:[['ADO','Orari e biglietti autobus nel sud-est e in altre tratte servite.','https://www.ado.com.mx/'],['Metrobús CDMX','Informazioni sul sistema BRT di Città del Messico.','https://www.metrobus.cdmx.gob.mx/'],['Uber','Corse nelle città coperte.','https://www.uber.com/mx/en/']],source:'https://www.visitmexico.com/'},
 'Brasile':{intro:'In molte città sono disponibili app locali per taxi e corse; verifica copertura e sicurezza del punto di prelievo.',apps:[['99','Taxi e corse in molte città brasiliane.','https://99app.com/'],['Uber Brasil','Corse nelle aree coperte.','https://www.uber.com/br/pt-br/'],['Buser','Autobus interurbani sulle tratte disponibili.','https://www.buser.com.br/']],source:'https://www.visitbrasil.com/'},
 'Argentina':{intro:'Per Buenos Aires controlla SUBE e i canali ufficiali dei trasporti; fuori dalla capitale i servizi cambiano.',apps:[['SUBE','Gestione della carta per il trasporto pubblico.','https://www.argentina.gob.ar/sube'],['Trenes Argentinos','Orari e biglietti ferroviari.','https://www.argentina.gob.ar/transporte/trenes']],source:'https://www.argentina.travel/'},
 'Cile':{intro:'A Santiago consulta gli strumenti ufficiali RED; per le tratte interurbane verifica gli operatori.',apps:[['RED Movilidad','Informazioni sul trasporto pubblico di Santiago.','https://www.red.cl/'],['Metro de Santiago','Linee e informazioni della metropolitana.','https://www.metro.cl/']],source:'https://chile.travel/'},
 'Colombia':{intro:'Per Bogotá usa i canali ufficiali TransMilenio; per altre città verifica l’operatore locale.',apps:[['TransMiApp','Percorsi e informazioni TransMilenio a Bogotá.','https://www.transmilenio.gov.co/'],['Uber Colombia','Corse nelle città coperte.','https://www.uber.com/co/en/']],source:'https://colombia.travel/'},
 'Perù':{intro:'Per le tratte turistiche acquista i biglietti direttamente dagli operatori ferroviari e verifica i trasporti urbani locali.',apps:[['PeruRail','Treni per Machu Picchu e altre tratte servite.','https://www.perurail.com/'],['Inca Rail','Servizi ferroviari per Machu Picchu.','https://incarail.com/']],source:'https://www.peru.travel/'},
 'Australia':{intro:'Il trasporto pubblico è gestito per stato e città: scarica l’app della destinazione precisa.',apps:[['Transport for NSW / Opal Travel','Trasporti pubblici nel New South Wales e a Sydney.','https://transportnsw.info/apps/opal-travel'],['PTV','Trasporto pubblico nello Stato di Victoria e Melbourne.','https://www.ptv.vic.gov.au/'],['Translink','Trasporto pubblico nel Queensland.','https://translink.com.au/']],source:'https://www.australia.com/'},
 'Nuova Zelanda':{intro:'Le app del trasporto sono regionali; verifica la città e le tratte prima di partire.',apps:[['AT Mobile','Trasporto pubblico di Auckland.','https://at.govt.nz/bus-train-ferry/at-mobile-app'],['Metlink','Trasporto pubblico nell’area di Wellington.','https://www.metlink.org.nz/'],['InterCity','Autobus interurbani.','https://www.intercity.co.nz/']],source:'https://www.newzealand.com/'},
 'Sud Africa':{intro:'Per i trasferimenti urbani verifica copertura, orari e sicurezza; per il Gautrain usa l’app ufficiale.',apps:[['Gautrain','Orari, biglietti e informazioni del treno rapido Gauteng.','https://www.gautrain.co.za/'],['Uber South Africa','Corse nelle città coperte.','https://www.uber.com/za/en/'],['Bolt','Corse nelle città coperte.','https://bolt.eu/']],source:'https://www.southafrica.net/'},
 'Kenya':{intro:'Nelle città sono disponibili servizi di mobilità e pagamenti locali; verifica le condizioni di registrazione.',apps:[['Little','Taxi e mobilità in Kenya.','https://little.bz/'],['Kenya Railways','Orari e biglietti ferroviari, incluso Madaraka Express.','https://krc.co.ke/'],['M-PESA','Servizi di pagamento mobile; verifica requisiti per visitatori.','https://www.safaricom.co.ke/personal/m-pesa']],source:'https://magicalkenya.com/'},
 'Marocco':{intro:'Per i treni consulta ONCF; nelle città verifica disponibilità e condizioni delle app taxi.',apps:[['ONCF Voyages','Orari e biglietti ferroviari nazionali.','https://www.oncf-voyages.ma/'],['Careem','Corse nelle città marocchine coperte, se disponibili.','https://www.careem.com/']],source:'https://www.visitmorocco.com/'},
 'Egitto':{intro:'Per i trasporti urbani controlla la copertura effettiva delle app; per i treni consulta le ferrovie nazionali.',apps:[['Egyptian National Railways','Informazioni e biglietti ferroviari.','https://enr.gov.eg/'],['Uber Egypt','Corse nelle città servite.','https://www.uber.com/eg/en/']],source:'https://www.egypt.travel/'}
 };
 const entry=verified[country];
 const title='App e servizi consigliati per '+country;
 const noData='Per questa destinazione ROAM non ha ancora una selezione di app locali sufficientemente verificata. Non mostriamo una lista generica: controlla il sito dell’ente turistico nazionale e dell’operatore di trasporto della città che visiterai.';
 const list=entry?'<p>'+esc(entry.intro)+'</p><ul style="padding-left:19px;line-height:1.7">'+entry.apps.map(x=>'<li><strong>'+esc(x[0])+'</strong> — '+esc(x[1])+' <a href="'+esc(x[2].trim())+'" target="_blank" rel="noopener noreferrer">Sito ufficiale ↗</a></li>').join('')+'</ul><small>Riferimento turistico / istituzionale: <a href="'+esc(entry.source)+'" target="_blank" rel="noopener noreferrer">consulta la fonte ↗</a></small>':'<p>'+noData+'</p>';
 const official=(c.Lingue||[]).filter(Boolean);
 const useful=country==='Cina'?['Cinese mandarino; prepara traduzione offline']:country==='Corea del Sud'?['Coreano; inglese nelle principali aree turistiche']:country==='Giappone'?['Giapponese; inglese nelle principali aree turistiche']:[];
 const escList=arr=>arr.length?arr.map(esc).join(', '):'Non specificate nel database';
 const titleLang='App utili verificate per destinazione';
 const payBody='Verifica prima della partenza accettazione delle carte, commissioni e necessità di contanti. Non presumere che i pagamenti digitali internazionali funzionino con i sistemi QR locali.';
 return '<section class="travel-kit" style="margin-top:18px;padding:18px;border:1px solid var(--line);border-radius:18px;background:#fff"><div class="eyebrow">ROAM · TRAVEL KIT</div><div class="detailbox"><small>Lingue ufficiali (database)</small><strong>'+escList(official)+'</strong></div><div class="detailbox" style="margin-top:9px"><small>Lingue utili al viaggiatore</small><strong>'+escList(useful)+'</strong></div><h4>Carte, contanti e pagamenti</h4><p>'+payBody+'</p><h4>'+titleLang+'</h4>'+list+'<small style="color:var(--muted)">Le app possono cambiare disponibilità, funzioni e requisiti di registrazione. Controlla sempre compatibilità e condizioni prima della partenza.</small></section>';
}
function detail(c){const currencyCode=(c.Valute||[]).map(v=>v.codice).find(Boolean)||'';let fields=[['Continente',c.Continente],['Periodo migliore',c['Periodo migliore']],['Visto per cittadini italiani',c['Visto per cittadini italiani']],['Modalità richiesta visto',c['Modalità richiesta visto']],['Costo visto / autorizzazione',c['Costo visto']||'Da verificare sul portale ufficiale'],['Nota costo visto',c['Nota costo visto']||'La tariffa può variare in base a durata, ingressi e modalità di richiesta. Verifica il costo aggiornato sul portale ufficiale.'],['Budget giornaliero','Stima editoriale da completare'],['Durata consigliata','Da definire in base all’itinerario'],['Esperienze','Da completare con contenuti verificati'],['Clima','Consulta il periodo migliore indicato e le fonti meteo locali'],['Completezza del dato visto',String(c['Visto per cittadini italiani']||'').trim()?'Presente nel database, da verificare su fonte ufficiale':'Dato non inserito'],['Capitale',c.Capitale],['Lingue', (c.Lingue||[]).join(', ')],['Valuta',(c.Valute||[]).map(v=>v.nome+' ('+v.codice+')').join(', ')],['Fuso orario',(c.Fuso_orario||[]).join(', ')],['Popolazione',c.Popolazione?Number(c.Popolazione).toLocaleString('it-IT'):'Dato non disponibile'],['Superficie',c.Superficie_km2?Number(c.Superficie_km2).toLocaleString('it-IT')+' km²':'Dato non disponibile']];$('detailContent').innerHTML='<div class="detail-photo"><img data-country-photo="'+esc(c.Paese)+'" alt="'+esc(PHOTO_ARTICLES[c.Paese]||c.Paese)+' – immagine rappresentativa di '+esc(c.Paese)+'"></div><div class="detailhead"><div><div class="eyebrow">Scheda destinazione</div><h2>'+esc(c.Paese)+'</h2></div><button class="close" onclick="$(\'detail\').close()">×</button></div><div class="detailgrid">'+fields.map(([k,v])=>'<div class="detailbox"><small>'+esc(k)+'</small><strong>'+esc(v||'Non disponibile')+'</strong></div>').join('')+'</div>'+(c['Fonte costo visto']?'<p class="note"><a href="'+esc(c['Fonte costo visto'])+'" target="_blank" rel="noopener noreferrer">Fonte ufficiale per visto e tariffe ↗</a></p>':'')+'<section class="rating-panel"><div class="eyebrow">Valutazione ROAM</div><div class="rating-top"><strong>— <span>/ 5</span></strong><span class="rating-status">Valutazione in corso</span></div><p>Il punteggio sarà pubblicato quando i criteri saranno supportati da dati verificabili. Nessuna valutazione inventata.</p><div class="rating-criteria"><span>Attrattività turistica</span><span>Rapporto qualità/prezzo</span><span>Facilità di organizzazione</span><span>Sicurezza</span><span>Accessibilità</span></div><small>La sicurezza sarà valutata separatamente dagli avvisi ufficiali aggiornati.</small></section><section class="currency-panel" data-currency="'+esc(currencyCode)+'"><div class="eyebrow">Cambio valuta</div><h3>Euro ↔ valuta locale</h3><div class="currency-converter"><label for="currencyEuro">Importo in euro (€)</label><input id="currencyEuro" type="number" min="0" step="any" value="100" inputmode="decimal" oninput="convertCurrency(\'eur\')"><label for="currencyLocal">Importo in valuta locale ('+esc(currencyCode)+')</label><input id="currencyLocal" type="number" min="0" step="any" value="" inputmode="decimal" oninput="convertCurrency(\'local\')"></div><div id="currencyResult">'+(currencyCode?'Recupero del tasso di cambio…':'Valuta non disponibile nel database')+'</div><small id="currencySource">Tassi di riferimento · Frankfurter</small></section><section style="margin-top:18px;padding:16px;border:1px solid var(--line);border-radius:15px;background:#fbfcf9"><div class="eyebrow">Prima di partire</div><h3 style="margin:7px 0 10px;font-size:18px">Controlli pratici per '+esc(c.Paese)+'</h3><ul style="padding-left:19px;margin:0;color:var(--muted);font-size:13px;line-height:1.7"><li>Verifica quale documento è accettato e la sua validità residua.</li><li>Controlla requisiti di ingresso, eventuale visto e modalità di richiesta.</li><li>Consulta gli avvisi di sicurezza, la situazione sanitaria e le indicazioni sulla mobilità.</li><li>Annota i contatti dell’Ambasciata o del Consolato italiano.</li></ul><p style="margin:13px 0 0"><a href="https://www.viaggiaresicuri.it/" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:var(--ink);color:white;text-decoration:none;border-radius:30px;padding:10px 14px;font-size:13px;font-weight:700">Apri Viaggiare Sicuri ↗</a> <a href="https://www.viaggiaresicuri.it/approfondimenti-insights/documentidiviaggio" target="_blank" rel="noopener noreferrer" style="display:inline-block;color:var(--teal);font-size:13px;margin:10px 0 0 8px">Documenti di viaggio ↗</a></p></section>'+(function(){try{return travelKit(c)}catch(err){console.error('ROAM travel kit error:',err);return '<section class="travel-kit"><h3>Travel kit</h3><p>Informazioni sulle app temporaneamente non disponibili.</p></section>'}})()+'<p class="note">I dati su periodo e visto riportati sopra provengono dal database ROAM e non sono verificati in tempo reale. La sezione “Prima di partire” è una checklist: consulta le fonti ufficiali per le regole aggiornate e specifiche di '+esc(c.Paese)+'. Il portale Viaggiare Sicuri del Ministero degli Affari Esteri pubblica informazioni su requisiti di ingresso, sicurezza, salute, mobilità e contatti diplomatici.</p>';$('detail').showModal();observeCountryPhotos();if(currencyCode)loadCurrencyRate(currencyCode)}
const currencyCache=new Map();let activeCurrencyRate=null,activeCurrencyCode='';
async function loadCurrencyRate(code){
 const target=$('currencyResult'),source=$('currencySource');if(!target||!code)return;
 activeCurrencyCode=code;target.textContent='Recupero del tasso di cambio…';
 try{
  let data=currencyCache.get('EUR');
  if(!data){const response=await fetch('https://open.er-api.com/v6/latest/EUR');if(!response.ok)throw new Error('Tasso non disponibile');data=await response.json();if(data.result!=='success'||!data.rates)throw new Error('Tasso non disponibile');currencyCache.set('EUR',data)}
  if(activeCurrencyCode!==code)return;
  const rate=Number(data.rates?.[code]);if(!Number.isFinite(rate)||rate<=0)throw new Error('Tasso non disponibile');
  activeCurrencyRate=rate;const euro=$('currencyEuro'),local=$('currencyLocal');
  if(euro&&local){euro.value='100';local.value=(100*rate).toFixed(2)}
  target.innerHTML='<strong>1 EUR = '+rate.toLocaleString('it-IT',{maximumFractionDigits:5})+' '+esc(code)+'</strong><br><span>1 '+esc(code)+' = '+(1/rate).toLocaleString('it-IT',{maximumFractionDigits:6})+' EUR</span>';
  if(source)source.textContent='Fonte: ExchangeRate-API · tasso aggiornato il '+new Date(data.time_last_update_utc).toLocaleDateString('it-IT')+' · tasso indicativo, non include commissioni';
 }catch(e){activeCurrencyRate=null;target.textContent='Cambio temporaneamente non disponibile per questa valuta. Riprova più tardi.';if(source)source.textContent='Fonte: ExchangeRate-API · nessun dato ricevuto'}
}
function convertCurrency(side){
 const euro=$('currencyEuro'),local=$('currencyLocal');if(!euro||!local||!activeCurrencyRate)return;
 if(side==='eur'){const amount=Number(euro.value);local.value=euro.value===''?'':(amount*activeCurrencyRate).toFixed(2)}
 else{const amount=Number(local.value);euro.value=local.value===''?'':(amount/activeCurrencyRate).toFixed(2)}
}
const photoCache=new Map(),photoPending=new Set();
const PHOTO_ARTICLES={
'Giappone':'Mount Fuji','Egitto':'Giza pyramid complex','Thailandia':'Phi Phi Islands','Nuova Zelanda':'Aoraki Mount Cook','Perù':'Machu Picchu','Marocco':'Chefchaouen','Sud Africa':'Table Mountain','Islanda':'Skógafoss','Norvegia':'Lofoten',
'Italia':'Dolomites','Francia':'Mont Saint-Michel','Spagna':'Alhambra','Portogallo':'Pena Palace','Grecia':'Santorini','Turchia':'Cappadocia','Regno Unito':'Scottish Highlands','Irlanda':'Cliffs of Moher','Germania':'Neuschwanstein Castle','Svizzera':'Matterhorn','Austria':'Hallstatt','Polonia':'Tatra Mountains','Croazia':'Plitvice Lakes National Park','Slovenia':'Lake Bled','Montenegro':'Bay of Kotor','Albania':'Ksamil','Romania':'Bran Castle','Bulgaria':'Rila Monastery',
'Stati Uniti':'Grand Canyon','USA':'Grand Canyon','Canada':'Moraine Lake','Messico':'Chichen Itza','Costa Rica':'Arenal Volcano','Panama':'Panama Canal','Guatemala':'Tikal','Cuba':'Viñales Valley','Giamaica':'Dunns River Falls','Bahamas':'Exuma Cays','Brasile':'Iguazu Falls','Argentina':'Perito Moreno Glacier','Cile':'Torres del Paine National Park','Bolivia':'Salar de Uyuni','Ecuador':'Galápagos Islands','Uruguay':'Colonia del Sacramento',
'Kenya':'Maasai Mara','Tanzania':'Mount Kilimanjaro','Namibia':'Sossusvlei','Botswana':'Okavango Delta','Zambia':'Victoria Falls','Zimbabwe':'Victoria Falls','Uganda':'Bwindi Impenetrable National Park','Ruanda':'Volcanoes National Park Rwanda','Etiopia':'Lalibela','Ghana':'Cape Coast Castle','Senegal':'Lake Retba','Madagascar':'Avenue of the Baobabs','Mauritius':'Le Morne Brabant','Seychelles':'Anse Source d’Argent','Capo Verde':'Pico do Fogo','Oman':'Wadi Shab','Giordania':'Petra','Emirati Arabi Uniti':'Burj Khalifa','Arabia Saudita':'AlUla','Qatar':'Doha skyline','India':'Taj Mahal','Nepal':'Annapurna Range','Pakistan':'Hunza Valley','Sri Lanka':'Sigiriya','Maldive':'Baa Atoll','Indonesia':'Borobudur','Vietnam':'Ha Long Bay','Cambogia':'Angkor Wat','Laos':'Kuang Si Falls','Filippine':'Palawan','Malaysia':'Mount Kinabalu','Singapore':'Gardens by the Bay','Cina':'Zhangjiajie National Forest Park','Corea del Sud':'Seoraksan National Park','Taiwan':'Taroko National Park','Australia':'Uluru','Figi':'Yasawa Islands','Polinesia Francese':'Bora Bora'
};
const COUNTRY_FLAGS={'Italia':'🇮🇹','Giappone':'🇯🇵','Egitto':'🇪🇬','Thailandia':'🇹🇭','Francia':'🇫🇷','Spagna':'🇪🇸','USA':'🇺🇸','Australia':'🇦🇺','Nuova Zelanda':'🇳🇿','India':'🇮🇳','Cina':'🇨🇳','Brasile':'🇧🇷','Perù':'🇵🇪','Messico':'🇲🇽','Grecia':'🇬🇷','Turchia':'🇹🇷','Marocco':'🇲🇦','Sud Africa':'🇿🇦','Kenya':'🇰🇪','Tanzania':'🇹🇿','Islanda':'🇮🇸','Norvegia':'🇳🇴','Svizzera':'🇨🇭','Germania':'🇩🇪','Regno Unito':'🇬🇧','Portogallo':'🇵🇹','Paesi Bassi':'🇳🇱','Irlanda':'🇮🇪','Croazia':'🇭🇷','Capo Verde':'🇨🇻','Maldive':'🇲🇻','Indonesia':'🇮🇩','Vietnam':'🇻🇳','Cambogia':'🇰🇭','Nepal':'🇳🇵','Giordania':'🇯🇴','Emirati Arabi Uniti':'🇦🇪','Singapore':'🇸🇬','Corea del Sud':'🇰🇷','Argentina':'🇦🇷','Cile':'🇨🇱','Bolivia':'🇧🇴','Canada':'🇨🇦','Finlandia':'🇫🇮','Austria':'🇦🇹','Polonia':'🇵🇱','Cuba':'🇨🇺','Giamaica':'🇯🇲','Seychelles':'🇸🇨','Mauritius':'🇲🇺','Madagascar':'🇲🇬','Oman':'🇴🇲','Qatar':'🇶🇦','Arabia Saudita':'🇸🇦','Uzbekistan':'🇺🇿','Georgia':'🇬🇪','Armenia':'🇦🇲','Albania':'🇦🇱','Montenegro':'🇲🇪','Romania':'🇷🇴','Bulgaria':'🇧🇬','Serbia':'🇷🇸','Taiwan':'🇹🇼','Filippine':'🇵🇭','Sri Lanka':'🇱🇰','Laos':'🇱🇦','Myanmar':'🇲🇲','Pakistan':'🇵🇰','Ghana':'🇬🇭','Senegal':'🇸🇳','Namibia':'🇳🇦','Botswana':'🇧🇼','Zambia':'🇿🇲','Zimbabwe':'🇿🇼','Uganda':'🇺🇬','Ruanda':'🇷🇼','Etiopia':'🇪🇹','Tunisia':'🇹🇳','Panama':'🇵🇦','Costa Rica':'🇨🇷','Guatemala':'🇬🇹','Ecuador':'🇪🇨','Uruguay':'🇺🇾','Bahamas':'🇧🇸','Figi':'🇫🇯','Polinesia Francese':'🇵🇫'};
const COUNTRY_CODES={
'Algeria':'DZ','Angola':'AO','Benin':'BJ','Burkina Faso':'BF','Burundi':'BI','Camerun':'CM','Ciad':'TD','Comore':'KM','Congo':'CG','Congo Rep. Dem.':'CD',"Costa d'Avorio":'CI','Gibuti':'DJ','Eritrea':'ER','Gabon':'GA','Gambia':'GM','Guinea':'GN','Guinea-Bissau':'GW','Lesotho':'LS','Liberia':'LR','Libia':'LY','Malawi':'MW','Mali':'ML','Mauritania':'MR','Mozambico':'MZ','Niger':'NE','Nigeria':'NG','São Tomé e Príncipe':'ST','Sierra Leone':'SL','Somalia':'SO','Sudan del sud':'SS','Sudan':'SD','Togo':'TG',
'Afghanistan':'AF','Azerbaijan':'AZ','Bahrein':'BH','Bangladesh':'BD','Bhutan':'BT','Brunei':'BN','Corea del Nord':'KP','Iran':'IR','Iraq':'IQ','Israele':'IL','Kazakistan':'KZ','Kuwait':'KW','Kirghizistan':'KG','Libano':'LB','Malesia':'MY','Mongolia':'MN','Palestina':'PS','Siria':'SY','Tagikistan':'TJ','Timor Est':'TL','Turkmenistan':'TM','Yemen':'YE',
'Belize':'BZ','El Salvador':'SV','Haiti':'HT','Honduras':'HN','Nicaragua':'NI','Repubblica Dominicana':'DO','Trinidad e Tobago':'TT','Colombia':'CO','Guyana':'GY','Paraguay':'PY','Suriname':'SR','Venezuela':'VE',
'Andorra':'AD','Belgio':'BE','Bielorussia':'BY','Bosnia-Erzegovina':'BA','Cipro':'CY','Città del Vaticano':'VA','Danimarca':'DK','Estonia':'EE','Kosovo':'XK','Lettonia':'LV','Liechtenstein':'LI','Lituania':'LT','Lussemburgo':'LU','Macedonia del Nord':'MK','Malta':'MT','Moldavia':'MD','Principato di Monaco':'MC','Russia':'RU','San Marino':'SM','Slovacchia':'SK','Slovenia':'SI','Svezia':'SE','Ucraina':'UA','Ungheria':'HU',
'Kiribati':'KI','Isole Marshall':'MH','Micronesia':'FM','Palau':'PW','Papua Nuova Guinea':'PG','Samoa':'WS','Isole Salomone':'SB','Tonga':'TO','Vanuatu':'VU','Myanmar':'MM'
};
function flagFromCode(code){return String.fromCodePoint(...[...code.toUpperCase()].map(ch=>127397+ch.charCodeAt(0)))}
function countryFlag(name){const key=String(name||'').trim().toLocaleLowerCase('it');const flagKey=Object.keys(COUNTRY_FLAGS).find(k=>k.toLocaleLowerCase('it')===key);if(flagKey)return COUNTRY_FLAGS[flagKey];const codeKey=Object.keys(COUNTRY_CODES).find(k=>k.toLocaleLowerCase('it')===key);return codeKey?flagFromCode(COUNTRY_CODES[codeKey]):'🌍'}
async function fetchCountryPhoto(name){
 if(photoCache.has(name))return photoCache.get(name);
 if(photoPending.has(name))return null;
 photoPending.add(name);
 let result=null;
 const localNames=new Set(['Afghanistan','Albania','Algeria','Andorra','Angola']);
 if(localNames.has(name)){
  const localUrl='./assets/country-photos/'+encodeURIComponent(name)+'.webp';
  try{const check=await fetch(localUrl,{method:'HEAD',cache:'no-store'});if(check.ok){photoPending.delete(name);photoCache.set(name,localUrl);return localUrl;}}catch(e){}
 }
 const article=PHOTO_ARTICLES[name];
 const queries=article
  ? [name+' '+article+' landscape',article+' '+name+' travel photography',name+' iconic landscape']
  : [name+' landscape travel photography',name+' famous natural landmark',name+' national park scenery',name+' coast mountain waterfall'];
 const excluded=/(flag|map|coat of arms|logo|icon|seal|emblem|locator|blank map|outline map|satellite image|airport diagram|political map|flag of)/i;
 const countryTokens=name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(t=>t.length>2);
 for(const term of queries){
  try{
   const url='https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent(term)+'&gsrnamespace=6&gsrlimit=40&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1400&format=json&origin=*';
   const response=await fetch(url);
   if(!response.ok)continue;
   const data=await response.json();
   const pages=Object.values(data.query?.pages||{});
   const candidates=pages.filter(p=>{
    const info=p.imageinfo?.[0],title=p.title||'';
    if(!info?.thumburl||info.width<1200||info.height<650||excluded.test(title)||/\.svg($|\?)/i.test(info.thumburl))return false;
    const meta=info.extmetadata||{};
    const license=meta.LicenseShortName?.value||meta.UsageTerms?.value||'';
    return Boolean(license);
   }).map(p=>{
    const info=p.imageinfo[0],meta=info.extmetadata||{};
    const title=(p.title||'').toLowerCase();
    const description=(meta.ImageDescription?.value||'').replace(/<[^>]*>/g,' ').toLowerCase();
    const categories=(p.categories||[]).map(c=>c.title||'').join(' ').toLowerCase();
    const evidence=title+' '+description+' '+categories;
    let score=0;
    for(const token of countryTokens)if(evidence.includes(token))score+=8;
    if(article&&evidence.includes(article.toLowerCase()))score+=12;
    if(/landscape|mountain|waterfall|beach|coast|island|national park|valley|lake|desert|temple|old town|bay|fjord|volcano|historic|heritage/i.test(evidence))score+=4;
    if(/tourism|travel|scenery|panorama/i.test(evidence))score+=2;
    if(/\.(jpg|jpeg|webp)$/i.test(info.thumburl))score+=1;
    return {url:info.thumburl,score,title:p.title,license:meta.LicenseShortName?.value||''};
   }).sort((x,y)=>y.score-x.score);
   if(candidates.length&&candidates[0].score>=8){result=candidates[0].url;break;}
  }catch(e){}
 }
 photoPending.delete(name);
 photoCache.set(name,result);
 return result;
}
function observeCountryPhotos(){const imgs=document.querySelectorAll('img[data-country-photo]:not([data-photo-observed])');if(!('IntersectionObserver'in window)){imgs.forEach(img=>loadPhoto(img));return}const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);loadPhoto(entry.target)}})},{rootMargin:'250px'});imgs.forEach(img=>{img.dataset.photoObserved='1';observer.observe(img)})}
async function loadPhoto(img){const name=img.dataset.countryPhoto;if(!name)return;const src=await fetchCountryPhoto(name);if(src&&img.isConnected){img.src=src;img.closest('.country-photo,.detail-photo')?.classList.add('loaded')}else if(img.isConnected){img.closest('.country-photo,.detail-photo')?.classList.add('no-photo')}}
function updateFav(name){favorites.has(name)?favorites.delete(name):favorites.add(name);localStorage.setItem('roam_favs',JSON.stringify([...favorites]));render()}
fetch(new URL('./countries.json?build=16',document.baseURI),{cache:'reload'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status+' durante il caricamento di countries.json');return r.json()}).then(data=>{if(!Array.isArray(data)||!data.length)throw new Error('Il database ricevuto è vuoto o non valido');countries=data;$('total').textContent=countries.length;$('seasonCoverage').textContent=countries.filter(c=>String(c['Periodo migliore']||'').trim()).length+'/'+countries.length;$('visaCoverage').textContent=countries.filter(c=>String(c['Visto per cittadini italiani']||'').trim()).length+'/'+countries.length;$('methodCoverage').textContent=countries.filter(c=>String(c['Modalità richiesta visto']||'').trim()).length+'/'+countries.length;let continents=[...new Set(countries.map(c=>c.Continente).filter(Boolean))].sort();continents.forEach(v=>$('continent').insertAdjacentHTML('beforeend',`<option>${esc(v)}</option>`));render()}).catch(error=>{console.error('ROAM database load failed:',error);$('count').textContent='Errore nel caricamento';$('grid').innerHTML='<div class="empty"><strong>Non riesco a caricare le destinazioni.</strong><br>'+esc(error.message)+'<br><small>Controlla la connessione e riprova.</small></div>'});
['q','month','continent','tripType','sort'].forEach(id=>$(id).addEventListener(id==='q'?'input':'change',render));$('grid').addEventListener('click',e=>{let f=e.target.closest('[data-fav]'),d=e.target.closest('[data-detail]');if(f)updateFav(f.dataset.fav);if(d){let c=countries.find(x=>x.Paese===d.dataset.detail);if(c)detail(c)}});$('grid').addEventListener('change',e=>{let c=e.target.closest('[data-compare]');if(c){if(c.checked){if(compare.size>=3){c.checked=false;alert('Puoi confrontare al massimo 3 Paesi.');return}compare.add(c.dataset.compare)}else compare.delete(c.dataset.compare);render()}});
$('favNav').onclick=()=>{onlyFav=!onlyFav;$('favBtn').classList.toggle('active',onlyFav);$('allBtn').classList.toggle('active',!onlyFav);render();window.scrollTo({top:document.querySelector('.filters').offsetTop-20,behavior:'smooth'})};$('favBtn').onclick=()=>{onlyFav=!onlyFav;$('favBtn').classList.toggle('active',onlyFav);$('allBtn').classList.toggle('active',!onlyFav);render()};$('allBtn').onclick=()=>{onlyFav=false;$('favBtn').classList.remove('active');$('allBtn').classList.add('active');render()};$('reset').onclick=()=>{$('q').value='';['month','continent','tripType'].forEach(id=>$(id).value='');onlyFav=false;$('favBtn').classList.remove('active');$('allBtn').classList.add('active');render()};$('clearCompare').onclick=()=>{compare.clear();render()};$('compareBtn').onclick=()=>{let chosen=countries.filter(c=>compare.has(c.Paese));let fields=['Continente','Periodo migliore','Visto per cittadini italiani','Modalità richiesta visto',...MONTHS];$('compareContent').innerHTML=`<div class="detailhead"><div><div class="eyebrow">ROAM</div><h2>Confronta destinazioni</h2></div><button class="close" onclick="$('compareDialog').close()">×</button></div><div style="overflow:auto"><table class="comparetable"><thead><tr><th>Caratteristica</th>${chosen.map(c=>`<th>${esc(c.Paese)}</th>`).join('')}</tr></thead><tbody>${fields.map(k=>`<tr><td>${esc(k)}</td>${chosen.map(c=>`<td>${esc(c[k]??'Non disponibile')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;$('compareDialog').showModal()};

// ROAM transport estimator: geocoding + road routing, with clearly labelled heuristic fare ranges.
const routeFrom=$('routeFrom'),routeTo=$('routeTo'),routeMode=$('routeMode'),routeError=$('routeError'),routeResults=$('routeResults');
const money=n=>'€'+Math.round(n).toLocaleString('it-IT');
async function geocodePlace(q){const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(q)+'&count=1&language=it&format=json');if(!r.ok)throw new Error('Servizio di ricerca località non disponibile.');const d=await r.json();if(!d.results?.length)throw new Error('Non trovo una località per “'+q+'”. Prova con città e Paese.');return d.results[0]}
function wgs84ToGcj02(lon,lat){const a=6378245.0,ee=0.00669342162296594323;if(lon<72.004||lon>137.8347||lat<0.8293||lat>55.8271)return [lon,lat];let dLat=transformLat(lon-105,lat-35),dLon=transformLon(lon-105,lat-35);const rad=lat/180*Math.PI,magic=Math.sin(rad);const magic2=1-ee*magic*magic,sqrt=Math.sqrt(magic2);dLat=dLat*180/((a*(1-ee))/(magic2*sqrt)*Math.PI);dLon=dLon*180/(a/sqrt*Math.cos(rad)*Math.PI);return [lon+dLon,lat+dLat]}
function transformLat(x,y){let r=-100+2*x+3*y+0.2*y*y+0.1*x*y+0.2*Math.sqrt(Math.abs(x));r+=(20*Math.sin(6*x*Math.PI)+20*Math.sin(2*x*Math.PI))*2/3;r+=(20*Math.sin(y*Math.PI)+40*Math.sin(y/3*Math.PI))*2/3;r+=(160*Math.sin(y/12*Math.PI)+320*Math.sin(y*Math.PI/30))*2/3;return r}
function transformLon(x,y){let r=300+x+2*y+0.1*x*x+0.1*x*y+0.1*Math.sqrt(Math.abs(x));r+=(20*Math.sin(6*x*Math.PI)+20*Math.sin(2*x*Math.PI))*2/3;r+=(20*Math.sin(x*Math.PI)+40*Math.sin(x/3*Math.PI))*2/3;r+=(150*Math.sin(x/12*Math.PI)+300*Math.sin(x/30*Math.PI))*2/3;return r}
function amapNavigationUrl(from,to){const [flon,flat]=wgs84ToGcj02(from.longitude,from.latitude),[tlon,tlat]=wgs84ToGcj02(to.longitude,to.latitude);const f=flon+','+flat+','+encodeURIComponent(from.name||'Partenza'),t=tlon+','+tlat+','+encodeURIComponent(to.name||'Destinazione');return 'https://uri.amap.com/navigation?from='+f+'&to='+t+'&mode=car&coordinate=gaode&callnative=1'}
function haversine(a,b){const rad=x=>x*Math.PI/180,R=6371,dLat=rad(b.latitude-a.latitude),dLon=rad(b.longitude-a.longitude),v=Math.sin(dLat/2)**2+Math.cos(rad(a.latitude))*Math.cos(rad(b.latitude))*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(v))}
function makeRouteCard(name,icon,min,max,duration,detail,tag,link){return '<article class="route-result '+(tag?'best':'')+'"><div class="route-result-head"><h3>'+icon+' '+name+'</h3>'+(tag?'<span class="rating-status">'+tag+'</span>':'')+'</div><div class="route-price">'+money(min)+' – '+money(max)+'</div><p>Prezzo indicativo per persona · sola andata</p><p><strong>Tempo orientativo:</strong> '+duration+'</p><p>'+detail+'</p><a href="'+link+'" target="_blank" rel="noopener noreferrer">Verifica tratte e tariffe ↗</a></article>'}
async function openRouteSearch(){const from=routeFrom.value.trim(),to=routeTo.value.trim();routeError.textContent='';routeResults.innerHTML='';if(!from||!to){routeError.textContent='Inserisci sia il luogo di partenza sia la destinazione.';(!from?routeFrom:routeTo).focus();return}const button=$('routeSearch');button.disabled=true;button.textContent='Calcolo in corso…';try{const [a,b]=await Promise.all([geocodePlace(from),geocodePlace(to)]);const kmAir=haversine(a,b);if(kmAir<1)throw new Error('Partenza e destinazione sembrano coincidere.');const chinaRoute=a.country_code==='CN'&&b.country_code==='CN';const chinaDestination=b.country_code==='CN';const map=chinaRoute?amapNavigationUrl(a,b):chinaDestination?'https://www.amap.com/search?query='+encodeURIComponent(to):'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(from)+'&destination='+encodeURIComponent(to);const rr='https://www.rome2rio.com/map/'+encodeURIComponent(from)+'/'+encodeURIComponent(to);let kmRoad=kmAir*1.25,driveHours=kmRoad/85;try{const r=await fetch('https://router.project-osrm.org/route/v1/driving/'+a.longitude+','+a.latitude+';'+b.longitude+','+b.latitude+'?overview=false');if(r.ok&&!chinaRoute){const d=await r.json();if(d.routes?.[0]){kmRoad=d.routes[0].distance/1000;driveHours=d.routes[0].duration/3600}}}catch(e){}const mode=routeMode.value,cards=[];if(mode==='all'||mode==='car'){const fuel=kmRoad*0.065*1.85;cards.push(makeRouteCard('Auto','🚗',fuel+kmRoad*.04,fuel+kmRoad*.12,(driveHours*1.15).toFixed(1).replace('.',',')+'–'+(driveHours*1.4).toFixed(1).replace('.',',')+' h','Carburante stimato con consumo 6,5 l/100 km e carburante a 1,85 €/l; pedaggi e parcheggi esclusi.',false,map))}if(mode==='all'||mode==='bus'){const lo=Math.max(8,kmRoad*.045),hi=Math.max(18,kmRoad*.095);cards.push(makeRouteCard('Autobus','🚌',lo,hi,Math.ceil(kmRoad/65*10)/10+'–'+Math.ceil(kmRoad/50*10)/10+' h','Fascia modellata sulla distanza: non conferma che esista una corsa diretta.',false,rr))}if(mode==='all'||mode==='train'){const lo=Math.max(12,kmRoad*.07),hi=Math.max(25,kmRoad*.17);cards.push(makeRouteCard('Treno','🚆',lo,hi,Math.ceil(kmRoad/100*10)/10+'–'+Math.ceil(kmRoad/65*10)/10+' h','Stima generica: dipende da rete ferroviaria, cambi, anticipo e classe.',false,rr))}if(mode==='all'||mode==='plane'){const lo=Math.max(35,70+kmAir*.045),hi=Math.max(90,170+kmAir*.12);cards.push(makeRouteCard('Aereo','✈️',lo,hi,(kmAir/750+2.5).toFixed(1).replace('.',',')+'–'+(kmAir/600+3.5).toFixed(1).replace('.',',')+' h','Include un margine convenzionale per aeroporto; bagagli, transfer e disponibilità non verificati.',false,rr))}routeResults.innerHTML=cards.join('')+'<p class="route-disclaimer">Stime automatiche sperimentali basate su distanza e coefficienti medi, non su inventario di operatori. Non attestano l’esistenza di un collegamento, né includono necessariamente cambi, supplementi, pedaggi o stagionalità. Per prezzi e orari effettivi apri Rome2Rio o il servizio cartografico indicato nel collegamento. Distanza stradale da OpenStreetMap/OSRM quando disponibile; località da Open-Meteo Geocoding.</p>'}catch(error){routeError.textContent=error.message||'Non riesco a calcolare il percorso. Riprova o controlla i nomi delle località.'}finally{button.disabled=false;button.innerHTML='Calcola alternative <span>→</span>'}}
$('routeSearch').addEventListener('click',openRouteSearch);$('routeSwap').addEventListener('click',()=>{const v=routeFrom.value;routeFrom.value=routeTo.value;routeTo.value=v;routeError.textContent='';routeResults.innerHTML=''});[routeFrom,routeTo].forEach(input=>input.addEventListener('keydown',e=>{if(e.key==='Enter')openRouteSearch()}));
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
$('surpriseBtn').onclick=()=>{let pool=filtered();if(!pool.length){alert('Nessuna destinazione disponibile con i filtri attuali.');return}detail(pool[Math.floor(Math.random()*pool.length)])};

$('shareBtn').addEventListener('click',async()=>{const shareData={title:'ROAM — Find your next destination',text:'Scopri ROAM: esplora destinazioni e trova il momento giusto per partire.',url:window.location.href};if(navigator.share){try{await navigator.share(shareData);return}catch(error){if(error&&error.name==='AbortError')return}}try{await navigator.clipboard.writeText(shareData.url);alert('Link di ROAM copiato! Ora puoi incollarlo su WhatsApp o dove vuoi.')}catch(error){window.prompt('Copia il link di ROAM:',shareData.url)}});

/* ROAM install experience */
let roamInstallPrompt=null;
const installDialog=document.getElementById('installDialog');
const installAction=document.getElementById('installAction');
const installHelp=document.getElementById('installHelp');
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
const isSmartphone=()=>/Android.*Mobile|iPhone|iPod|Windows Phone|Mobile/i.test(navigator.userAgent)&&!/iPad/i;
const isAppleMobile=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function showInstallHelp(){
 const apple=isAppleMobile();
 installHelp.innerHTML=apple
 ? '<strong>Su iPhone o iPad:</strong><br>1. Tocca il pulsante Condividi in Safari.<br>2. Scorri e scegli “Aggiungi alla schermata Home”.<br>3. Conferma con “Aggiungi”.'
 : '<strong>Per installare ROAM:</strong><br>Apri il menu del browser (⋮ su Chrome o Edge) e scegli “Installa app” oppure “Aggiungi a schermata Home”. Se la voce non compare, prova con Chrome aggiornato.';
 installHelp.classList.add('show');
 installAction.textContent='Ho capito';
}
function openInstallDialog(){if(!isStandalone()&&installDialog&&!installDialog.open)installDialog.showModal()}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();roamInstallPrompt=event;installAction.textContent='Installa ROAM';});
window.addEventListener('appinstalled',()=>{roamInstallPrompt=null;if(installDialog?.open)installDialog.close();const nav=document.getElementById('installNav');if(nav)nav.hidden=true;});
document.getElementById('installNav')?.addEventListener('click',openInstallDialog);
installAction?.addEventListener('click',async()=>{
 if(roamInstallPrompt){
  const promptEvent=roamInstallPrompt;roamInstallPrompt=null;
  await promptEvent.prompt();
  const choice=await promptEvent.userChoice;
  if(choice?.outcome==='accepted'){installDialog.close();return;}
  installAction.textContent='Riprova installazione';
  return;
 }
 if(installHelp.classList.contains('show')){installDialog.close();return;}
 showInstallHelp();
});
document.getElementById('installLater')?.addEventListener('click',()=>installDialog.close());
const installNav=document.getElementById('installNav');
if(isStandalone()||!isSmartphone()){if(installNav)installNav.hidden=true;}
else{if(installNav)installNav.hidden=false;window.addEventListener('load',()=>setTimeout(openInstallDialog,250));}


/* ROAM multilingual interface */
(()=>{
 const picker=document.getElementById('languagePicker');
 if(!picker)return;
 const translations={
 en:{
 'FIND YOUR NEXT DESTINATION':'FIND YOUR NEXT DESTINATION','✨ Ottimizza il mio viaggio':'✨ Optimize my trip','Carica itinerario Cina · 21 giorni':'Load China itinerary · 21 days','↓ Installa app':'↓ Install app','♡ Preferiti ':'♡ Favorites ','Azzera filtri':'Reset filters',
 'Il mondo, a portata di viaggio':'The world, within reach','La prossima meta':'Your next destination','inizia da qui.':'starts here.',
 'Esplora le destinazioni, filtra in base al periodo e alle tue esigenze, salva i luoghi che ti ispirano e confrontali.':'Explore destinations, filter by season and your needs, save places that inspire you and compare them.',
 'DESTINAZIONI NEL DATABASE':'DESTINATIONS IN DATABASE','Completezza dei dati':'Data completeness','Paesi con periodo indicato':'Countries with best season listed','Paesi con dato visto':'Countries with visa information','Paesi con modalità visto':'Countries with visa method',
 'Pianifica gli spostamenti':'Plan your journey','Come arrivare':'How to get there','Stima le alternative di viaggio e confronta i costi orientativi. Per tariffe e orari reali verifica poi gli operatori.':'Estimate travel options and compare indicative costs. Check operators for actual fares and schedules.',
 'Da dove parti?':'Where are you leaving from?','Città o aeroporto':'City or airport','Inverti partenza e destinazione':'Swap origin and destination','Dove vuoi arrivare?':'Where do you want to go?','Mezzo':'Transport','Tutti i mezzi':'All transport','Aereo':'Flight','Treno':'Train','Autobus':'Bus','Auto':'Car','Calcola alternative':'Compare options',
 'Le fasce sono stime orientative, non tariffe disponibili.':'Price ranges are estimates, not available fares.','Filtri di ricerca':'Search filters','Cerca destinazione':'Search destination','Es. Giappone':'E.g. Japan','Mese':'Month','Tutti i mesi':'All months','Continente':'Continent','Tutti':'All','Tipo di viaggio':'Trip type','Tutti i tipi':'All types','Mare':'Beach','Natura':'Nature','Safari':'Safari','Cultura e storia':'Culture and history','Avventura':'Adventure','Montagna':'Mountains','Città e vita urbana':'Cities and urban life','On the road':'Road trip','Relax':'Relax',
 'Tutti i Paesi':'All countries','↗ Condividi ROAM':'↗ Share ROAM','♡ Solo preferiti':'♡ Favorites only','✦ Sorprendimi':'✦ Surprise me','Ordina':'Sort','Esplora le destinazioni':'Explore destinations','Caricamento destinazioni…':'Loading destinations…',
 'Porta ROAM con te':'Take ROAM with you','Installa l’app sul telefono per ritrovare le tue destinazioni e pianificare i prossimi viaggi in modo rapido.':'Install the app on your phone to access your destinations and plan your next trips quickly.','Installa ROAM':'Install ROAM','Continua sul sito':'Continue to website','Confronta':'Compare','selezionati':'selected','Scheda destinazione':'Destination overview','Prima di partire':'Before you go','Controlli pratici per':'Practical checks for','Apri Viaggiare Sicuri ↗':'Open Viaggiare Sicuri ↗','Documenti di viaggio ↗':'Travel documents ↗','Valutazione ROAM':'ROAM rating','Valutazione in corso':'Rating in progress','Cambio valuta':'Currency exchange','Euro ↔ valuta locale':'Euro ↔ local currency','Non disponibile':'Not available','Dato non disponibile':'Data unavailable','Dato non inserito':'Not entered','Periodo non indicato':'Season not specified','Confronta destinazioni':'Compare destinations','Carburante stimato':'Estimated fuel','Prezzo indicativo per persona · sola andata':'Indicative price per person · one way','Tempo orientativo:':'Estimated time:','Verifica tratte e tariffe ↗':'Check routes and fares ↗',
 'Nessuna destinazione corrisponde ai filtri.':'No destinations match your filters.','Prova a modificare la ricerca.':'Try changing your search.','Apri scheda →':'Open details →','Preferito':'Favorite','Paese':'Country','Continente':'Continent','Periodo migliore':'Best time to visit','Visto per cittadini italiani':'Visa for Italian citizens','Modalità richiesta visto':'Visa application method','Costo visto / autorizzazione':'Visa / travel authorisation fee','Nota costo visto':'Visa fee note','Budget giornaliero':'Daily budget','Durata consigliata':'Recommended duration','Esperienze':'Experiences','Clima':'Climate','Completezza del dato visto':'Visa data completeness','Capitale':'Capital','Lingue':'Languages','Valuta':'Currency','Fuso orario':'Time zone','Popolazione':'Population','Superficie':'Area',
 'Verifica quale documento è accettato e la sua validità residua.':'Check which travel document is accepted and its remaining validity.','Controlla requisiti di ingresso, eventuale visto e modalità di richiesta.':'Check entry requirements, any visa and application method.','Consulta gli avvisi di sicurezza, la situazione sanitaria e le indicazioni sulla mobilità.':'Check safety notices, health information and mobility guidance.','Annota i contatti dell’Ambasciata o del Consolato italiano.':'Save the contact details of the Italian Embassy or Consulate.','Nessuna valutazione inventata.':'No invented ratings.','Recupero del tasso di cambio…':'Loading exchange rate…','Cambio temporaneamente non disponibile. Riprova più tardi.':'Exchange rate temporarily unavailable. Try again later.','Calcolo in corso…':'Calculating…','Inserisci sia il luogo di partenza sia la destinazione.':'Enter both your origin and destination.','Non trovo una località per':'Could not find a location for','Prova con città e Paese.':'Try a city and country.','Partenza e destinazione sembrano coincidere.':'Origin and destination appear to be the same.'
 },
 es:{
 'FIND YOUR NEXT DESTINATION':'ENCUENTRA TU PRÓXIMO DESTINO','✨ Ottimizza il mio viaggio':'✨ Optimiza mi viaje','Carica itinerario Cina · 21 giorni':'Cargar itinerario de China · 21 días','↓ Installa app':'↓ Instalar app','♡ Preferiti ':'♡ Favoritos ','Azzera filtri':'Restablecer filtros',
 'Il mondo, a portata di viaggio':'El mundo, al alcance de un viaje','La prossima meta':'Tu próximo destino','inizia da qui.':'empieza aquí.',
 'Esplora le destinazioni, filtra in base al periodo e alle tue esigenze, salva i luoghi che ti ispirano e confrontali.':'Explora destinos, filtra por temporada y necesidades, guarda los lugares que te inspiran y compáralos.',
 'DESTINAZIONI NEL DATABASE':'DESTINOS EN LA BASE DE DATOS','Completezza dei dati':'Completitud de los datos','Paesi con periodo indicato':'Países con mejor época indicada','Paesi con dato visto':'Países con información de visado','Paesi con modalità visto':'Países con método de visado',
 'Pianifica gli spostamenti':'Planifica tus desplazamientos','Come arrivare':'Cómo llegar','Stima le alternative di viaggio e confronta i costi orientativi. Per tariffe e orari reali verifica poi gli operatori.':'Calcula alternativas de viaje y compara costes aproximados. Consulta a los operadores para conocer tarifas y horarios reales.',
 'Da dove parti?':'¿Desde dónde sales?','Città o aeroporto':'Ciudad o aeropuerto','Inverti partenza e destinazione':'Intercambiar origen y destino','Dove vuoi arrivare?':'¿Adónde quieres llegar?','Mezzo':'Transporte','Tutti i mezzi':'Todos los medios','Aereo':'Avión','Treno':'Tren','Autobus':'Autobús','Auto':'Coche','Calcola alternative':'Calcular alternativas',
 'Le fasce sono stime orientative, non tariffe disponibili.':'Los rangos son estimaciones, no tarifas disponibles.','Filtri di ricerca':'Filtros de búsqueda','Cerca destinazione':'Buscar destino','Es. Giappone':'Ej. Japón','Mese':'Mes','Tutti i mesi':'Todos los meses','Continente':'Continente','Tutti':'Todos','Tipo di viaggio':'Tipo de viaje','Tutti i tipi':'Todos los tipos','Mare':'Playa','Natura':'Naturaleza','Safari':'Safari','Cultura e storia':'Cultura e historia','Avventura':'Aventura','Montagna':'Montaña','Città e vita urbana':'Ciudades y vida urbana','On the road':'Por carretera','Relax':'Relax',
 'Tutti i Paesi':'Todos los países','↗ Condividi ROAM':'↗ Compartir ROAM','♡ Solo preferiti':'♡ Solo favoritos','✦ Sorprendimi':'✦ Sorpréndeme','Ordina':'Ordenar','Esplora le destinazioni':'Explora los destinos','Caricamento destinazioni…':'Cargando destinos…',
 'Porta ROAM con te':'Lleva ROAM contigo','Installa l’app sul telefono per ritrovare le tue destinazioni e pianificare i prossimi viaggi in modo rapido.':'Instala la app en tu móvil para acceder a tus destinos y planificar tus próximos viajes rápidamente.','Installa ROAM':'Instalar ROAM','Continua sul sito':'Continuar en el sitio','Confronta':'Comparar','selezionati':'seleccionados','Scheda destinazione':'Ficha del destino','Prima di partire':'Antes de viajar','Controlli pratici per':'Comprobaciones prácticas para','Apri Viaggiare Sicuri ↗':'Abrir Viaggiare Sicuri ↗','Documenti di viaggio ↗':'Documentos de viaje ↗','Valutazione ROAM':'Valoración ROAM','Valutazione in corso':'Valoración en curso','Cambio valuta':'Cambio de divisa','Euro ↔ valuta locale':'Euro ↔ moneda local','Non disponibile':'No disponible','Dato non disponibile':'Dato no disponible','Dato non inserito':'No introducido','Periodo non indicato':'Temporada no indicada','Confronta destinazioni':'Comparar destinos','Prezzo indicativo per persona · sola andata':'Precio orientativo por persona · solo ida','Tempo orientativo:':'Tiempo estimado:','Verifica tratte e tariffe ↗':'Consultar rutas y tarifas ↗',
 'Nessuna destinazione corrisponde ai filtri.':'Ningún destino coincide con los filtros.','Prova a modificare la ricerca.':'Prueba a cambiar la búsqueda.','Apri scheda →':'Abrir ficha →','Preferito':'Favorito','Paese':'País','Periodo migliore':'Mejor época','Visto per cittadini italiani':'Visado para ciudadanos italianos','Modalità richiesta visto':'Método de solicitud del visado','Costo visto / autorizzazione':'Coste del visado / autorización','Nota costo visto':'Nota sobre el coste del visado','Budget giornaliero':'Presupuesto diario','Durata consigliata':'Duración recomendada','Esperienze':'Experiencias','Clima':'Clima','Completezza del dato visto':'Completitud de los datos de visado','Capitale':'Capital','Lingue':'Idiomas','Valuta':'Moneda','Fuso orario':'Zona horaria','Popolazione':'Población','Superficie':'Superficie',
 'Verifica quale documento è accettato e la sua validità residua.':'Comprueba qué documento se acepta y su vigencia restante.','Controlla requisiti di ingresso, eventuale visto e modalità di richiesta.':'Consulta los requisitos de entrada, el visado y cómo solicitarlo.','Consulta gli avvisi di sicurezza, la situazione sanitaria e le indicazioni sulla mobilità.':'Consulta las alertas de seguridad, la situación sanitaria y las indicaciones de movilidad.','Annota i contatti dell’Ambasciata o del Consolato italiano.':'Guarda los contactos de la Embajada o el Consulado italiano.','Nessuna valutazione inventata.':'Sin valoraciones inventadas.','Recupero del tasso di cambio…':'Obteniendo el tipo de cambio…','Cambio temporaneamente non disponibile. Riprova più tardi.':'Cambio temporalmente no disponible. Inténtalo más tarde.','Calcolo in corso…':'Calculando…','Inserisci sia il luogo di partenza sia la destinazione.':'Introduce el origen y el destino.','Prova con città e Paese.':'Prueba con una ciudad y un país.','Partenza e destinazione sembrano coincidere.':'El origen y el destino parecen coincidir.'
 }};
 Object.assign(translations.en,{
  'Importo in euro (€)':'Amount in euros (€)','Importo in valuta locale':'Amount in local currency','Tasso indicativo, non include commissioni':'Indicative rate; fees not included',
  'Confronta':'Compare','Confronta:':'Compare:','Seleziona':'Select','risultati':'results','Risultati':'Results',
  'DESTINAZIONI NEL DATABASE':'DESTINATIONS IN DATABASE','Paesi con il periodo migliore per visitare':'Countries with the best time to visit',
  'Paesi che richiedono il visto':'Countries requiring a visa','Da definire':'To be defined','Da verificare su fonte ufficiale':'Check official source',
  'Da verificare su Viaggiare Sicuri':'Check Viaggiare Sicuri','Visto richiesto':'Visa required','Online o all’arrivo':'Online or on arrival',
  'All’arrivo':'On arrival','UE':'EU','GEN':'JAN','FEB':'FEB','MAR':'MAR','APR':'APR','MAG':'MAY','GIU':'JUN','LUG':'JUL','AGO':'AUG','SET':'SEP','OTT':'OCT','NOV':'NOV','DIC':'DEC',
  'Europa':'Europe','Africa':'Africa','Asia':'Asia','America del Nord':'North America','America del Sud':'South America','Oceania':'Oceania','Caraibi':'Caribbean',
  'Confronta':'Compare','Confronta destinazioni':'Compare destinations','Selezionati':'Selected','Nessuna destinazione disponibile con i filtri attuali.':'No destination matches the current filters.',
  'Carburante e pedaggi esclusi.':'Fuel and tolls excluded.','Stima editoriale da completare':'Editorial estimate to be completed','Da definire in base all’itinerario':'To be defined based on the itinerary',
  'Da completare con contenuti verificati':'To be completed with verified content','Consulta il periodo migliore indicato e le fonti meteo locali':'Check the recommended season and local weather sources',
  'Presente nel database, da verificare su fonte ufficiale':'Present in the database; verify with an official source',
  'Valuta non disponibile nel database':'Currency not available in the database'
 });
 Object.assign(translations.es,{
  'Importo in euro (€)':'Importe en euros (€)','Importo in valuta locale':'Importe en moneda local','Tasso indicativo, non include commissioni':'Tipo indicativo; no incluye comisiones',
  'Confronta':'Comparar','Confronta:':'Comparar:','Seleziona':'Seleccionar','risultati':'resultados','Risultati':'Resultados',
  'DESTINAZIONI NEL DATABASE':'DESTINOS EN LA BASE DE DATOS','Paesi con il periodo migliore per visitare':'Países con la mejor época para visitar',
  'Paesi che richiedono il visto':'Países que requieren visado','Da definire':'Por definir','Da verificare su fonte ufficiale':'Consultar fuente oficial',
  'Da verificare su Viaggiare Sicuri':'Consultar Viaggiare Sicuri','Visto richiesto':'Se requiere visado','Online o all’arrivo':'Online o a la llegada',
  'All’arrivo':'A la llegada','UE':'UE','GEN':'ENE','FEB':'FEB','MAR':'MAR','APR':'ABR','MAG':'MAY','GIU':'JUN','LUG':'JUL','AGO':'AGO','SET':'SEP','OTT':'OCT','NOV':'NOV','DIC':'DIC',
  'Europa':'Europa','Africa':'África','Asia':'Asia','America del Nord':'América del Norte','America del Sud':'América del Sur','Oceania':'Oceanía','Caraibi':'Caribe',
  'Confronta':'Comparar','Confronta destinazioni':'Comparar destinos','Selezionati':'Seleccionados','Nessuna destinazione disponibile con i filtri attuali.':'No hay destinos disponibles con los filtros actuales.',
  'Stima editoriale da completare':'Estimación editorial pendiente','Da definire in base all’itinerario':'Por definir según el itinerario',
  'Da completare con contenuti verificati':'Pendiente de contenido verificado','Consulta il periodo migliore indicato e le fonti meteo locali':'Consulta la mejor época indicada y las fuentes meteorológicas locales',
  'Presente nel database, da verificare su fonte ufficiale':'Incluido en la base de datos; verificar con una fuente oficial',
  'Valuta non disponibile nel database':'Moneda no disponible en la base de datos'
 });
 Object.assign(translations.en,{'Che tipo di viaggio cerchi?':'What kind of trip are you looking for?','Tutti gli interessi':'All interests','Cultura e città':'Culture and cities','Mare e spiagge':'Sea and beaches','Natura':'Nature','Avventura':'Adventure','Montagna':'Mountains','Safari':'Safari','On the road':'Road trip','Interessi':'Interests','Crea un itinerario giorno per giorno →':'Create a day-by-day itinerary →','Traccia di viaggio per':'Trip outline for','Base indicativa':'Suggested base','giorni':'days','Questa è una traccia tematica generata dai dati ROAM, non un itinerario verificato con attrazioni, distanze o orari. Controlla collegamenti, condizioni locali e sicurezza prima di partire.':'This is a thematic outline generated from ROAM data, not a verified itinerary with attractions, distances or schedules. Check transport, local conditions and safety before travelling.'});
Object.assign(translations.en,{'Dove posso andare con il mio budget?':'Where can I go with my budget?','Costruiamo il tuo viaggio':'Let’s build your trip','Budget massimo totale (€)':'Maximum total budget (€)','Giorni di viaggio':'Trip duration (days)','Quando vuoi partire?':'When would you like to go?','Qualsiasi mese':'Any month','Aeroporto / città di partenza':'Departure city / airport','Trova le destinazioni →':'Find destinations →','Una stima, non una promessa.':'An estimate, not a promise.','Destinazioni compatibili':'Destinations that may fit','Stima totale':'Estimated total','Salva nei preferiti':'Save to favourites','Torna a esplora':'Back to explore','Stime per persona, utili per orientarti: non sono prezzi di voli o alloggi disponibili.':'Per-person estimates to help you plan; these are not live flight or accommodation prices.','Nessuna destinazione rientra nella stima per questi parametri.':'No destination fits the estimate with these settings.','Modifica budget, durata o mese e riprova.':'Try changing your budget, duration or month.','Volo stimato':'Estimated flight','Spese giornaliere':'Daily expenses','Visto':'Visa'});
Object.assign(translations.es,{'Che tipo di viaggio cerchi?':'¿Qué tipo de viaje buscas?','Tutti gli interessi':'Todos los intereses','Cultura e città':'Cultura y ciudades','Mare e spiagge':'Mar y playas','Natura':'Naturaleza','Avventura':'Aventura','Montagna':'Montaña','Safari':'Safari','On the road':'Por carretera','Interessi':'Intereses','Crea un itinerario giorno per giorno →':'Crear itinerario día a día →','Traccia di viaggio per':'Propuesta de viaje para','Base indicativa':'Base orientativa','giorni':'días','Questa è una traccia tematica generata dai dati ROAM, non un itinerario verificato con attrazioni, distanze o orari. Controlla collegamenti, condizioni locali e sicurezza prima di partire.':'Esta es una propuesta temática basada en los datos de ROAM, no un itinerario verificado con atracciones, distancias u horarios. Comprueba transporte, condiciones locales y seguridad antes de viajar.'});
Object.assign(translations.es,{'Dove posso andare con il mio budget?':'¿Adónde puedo ir con mi presupuesto?','Costruiamo il tuo viaggio':'Construyamos tu viaje','Budget massimo totale (€)':'Presupuesto total máximo (€)','Giorni di viaggio':'Días de viaje','Quando vuoi partire?':'¿Cuándo quieres viajar?','Qualsiasi mese':'Cualquier mes','Aeroporto / città di partenza':'Ciudad / aeropuerto de salida','Trova le destinazioni →':'Buscar destinos →','Una stima, non una promessa.':'Una estimación, no una promesa.','Destinazioni compatibili':'Destinos que podrían encajar','Stima totale':'Coste estimado','Salva nei preferiti':'Guardar en favoritos','Torna a esplora':'Volver a explorar','Stime per persona, utili per orientarti: non sono prezzi di voli o alloggi disponibili.':'Estimaciones por persona para orientarte; no son precios reales de vuelos ni alojamientos.','Nessuna destinazione rientra nella stima per questi parametri.':'Ningún destino encaja con estos parámetros.','Modifica budget, durata o mese e riprova.':'Cambia el presupuesto, la duración o el mes e inténtalo de nuevo.','Volo stimato':'Vuelo estimado','Spese giornaliere':'Gastos diarios','Visto':'Visado'});
const originals=new WeakMap();
 const attrs=new WeakMap();
 const lang=localStorage.getItem('roam_language')||'it';
 function translateNode(node){
  if(node.nodeType===Node.TEXT_NODE){
   if(!originals.has(node))originals.set(node,node.nodeValue);
   const original=originals.get(node);
   const dict=translations[picker.value]||{};
   let value=dict[original]||original;
   if(picker.value!=='it'&&value===original){
    const keys=Object.keys(dict).sort((a,b)=>b.length-a.length);
    for(const key of keys){if(key&&value.includes(key))value=value.split(key).join(dict[key]);}
   }
   if(picker.value!=='it'){
    value=value.replace(/^(\d+) risultati$/,'$1 results').replace(/^(\d+) resultados$/,'$1 resultados');
    if(picker.value==='es')value=value.replace(/^(\d+) results$/,'$1 resultados');
    if(picker.value==='en')value=value.replace(/^(\d+) selezionati$/,'$1 selected');
    if(picker.value==='es')value=value.replace(/^(\d+) selezionati$/,'$1 seleccionados');
   }
   if(node.nodeValue!==value)node.nodeValue=value;
  }else if(node.nodeType===Node.ELEMENT_NODE){
   for(const name of ['placeholder','title','aria-label']){
    if(node.hasAttribute(name)){
     let map=attrs.get(node);if(!map){map={};attrs.set(node,map)}
     if(!(name in map))map[name]=node.getAttribute(name);
     const original=map[name],value=(translations[picker.value]||{})[original]||original;
     if(node.getAttribute(name)!==value)node.setAttribute(name,value);
    }
   }
   if(node.childNodes)node.childNodes.forEach(translateNode);
  }
 }
 function applyLanguage(value){
  picker.value=value;localStorage.setItem('roam_language',value);
  document.documentElement.lang=value;
  document.querySelectorAll('.language-flag').forEach(button=>button.classList.toggle('active',button.dataset.language===value));
  translateNode(document.body);
  if(typeof render==='function'&&countries.length)render();
 }
 picker.addEventListener('change',()=>applyLanguage(picker.value));
 window.roamSetLanguage=applyLanguage;
 const observer=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(translateNode)));
 observer.observe(document.body,{childList:true,characterData:true,subtree:true});
 applyLanguage(['it','en','es'].includes(lang)?lang:'it');
})();


/* ROAM navigation: isolated, defensive handlers */
(()=>{
 const byId=id=>document.getElementById(id);
 const trigger=byId('menuTrigger'),drawer=byId('menuDrawer'),backdrop=byId('menuBackdrop');
 const showHome=()=>{
  byId('routePage')?.classList.remove('active');
  byId('diyPage')?.classList.remove('active');
  byId('budgetPage')?.classList.remove('active');
  byId('bucketPage')?.classList.remove('active');
  const home=byId('homeMain');
  if(home)home.hidden=false;
  window.scrollTo({top:0,behavior:'smooth'});
 };
 if(trigger&&drawer&&backdrop){
  const close=()=>{drawer.classList.remove('open');backdrop.classList.remove('open');drawer.setAttribute('aria-hidden','true');trigger.setAttribute('aria-expanded','false');document.body.style.overflow=''};
  const open=()=>{drawer.classList.add('open');backdrop.classList.add('open');drawer.setAttribute('aria-hidden','false');trigger.setAttribute('aria-expanded','true');document.body.style.overflow='hidden'};
  trigger.addEventListener('click',e=>{e.preventDefault();drawer.classList.contains('open')?close():open()});
  byId('menuClose')?.addEventListener('click',close);
  backdrop.addEventListener('click',close);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  byId('menuExplore')?.addEventListener('click',()=>{close();showHome()});
  byId('menuFavorites')?.addEventListener('click',()=>{close();showHome();byId('favBtn')?.click();byId('favNav')?.scrollIntoView({behavior:'smooth',block:'center'})});
  byId('menuRoute')?.addEventListener('click',()=>{close();const home=byId('homeMain'),page=byId('routePage');if(home&&page){byId('diyPage')?.classList.remove('active');home.hidden=true;page.classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}});
  byId('routeBack')?.addEventListener('click',showHome);
  byId('openDiy')?.addEventListener('click',()=>{close();const home=byId('homeMain'),page=byId('diyPage');if(home&&page){byId('routePage')?.classList.remove('active');home.hidden=true;page.classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}});
  byId('diyBack')?.addEventListener('click',showHome);
  byId('openBudget')?.addEventListener('click',()=>{close();const home=byId('homeMain'),page=byId('budgetPage');if(home&&page){byId('routePage')?.classList.remove('active');byId('diyPage')?.classList.remove('active');home.hidden=true;page.classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}});
  byId('budgetBack')?.addEventListener('click',showHome);
  byId('openBucket')?.addEventListener('click',()=>{close();const home=byId('homeMain'),page=byId('bucketPage');if(home&&page){byId('routePage')?.classList.remove('active');byId('diyPage')?.classList.remove('active');byId('budgetPage')?.classList.remove('active');home.hidden=true;page.classList.add('active');window.scrollTo({top:0,behavior:'smooth'});if(window.roamRenderBucket)window.roamRenderBucket();setTimeout(()=>{window.roamBucketMap?.invalidateSize();window.roamFitBucketMap?.()},180)}});
  byId('bucketBack')?.addEventListener('click',showHome);
 }
 const form=byId('diyForm'),result=byId('diyResult'),legsBox=byId('diyLegs');
 if(form&&result&&legsBox){
  const storeKey='roam_trips_v2',legacyKey='roam_diy_itinerary_v1';
  const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const modes=[['plane','✈️ Volo'],['train','🚆 Treno'],['bus','🚌 Autobus'],['car','🚗 Auto'],['ferry','⛴️ Traghetto'],['other','＋ Altro']];
  let legs=[{mode:'plane',to:'',date:'',notes:''}],trips=[],activeTripId=null;
  const makeId=()=>('trip-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8));
  const readForm=()=>({origin:byId('diyOrigin').value,startDate:byId('diyStartDate').value,legs:legs.map(x=>({...x})),duration:byId('diyDuration').value,budget:byId('diyBudget').value,style:byId('diyStyle').value,company:byId('diyCompany').value,notes:byId('diyNotes').value,smartCountry:byId('diySmartCountry').value,smartDays:byId('diySmartDays').value,smartFocus:byId('diySmartFocus').value,smartTransport:byId('diySmartTransport').value,smartBudget:byId('diySmartBudget').value});
  const tripTitle=t=>{const d=t.data||{},dest=(d.legs||[]).filter(x=>x.to).slice(-1)[0]?.to||d.smartCountry||'Nuovo viaggio';return String(dest).split(',')[0]||'Nuovo viaggio'};
  const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify({version:2,activeTripId,trips}))}catch(e){console.warn('ROAM: impossibile salvare i viaggi',e)}};
  const renderTrips=()=>{const host=byId('diyTripsList');if(!host)return;host.innerHTML=trips.map(t=>'<article class="diy-trip-card '+(t.id===activeTripId?'is-active':'')+'"><button type="button" class="diy-trip-open" data-open-trip="'+safe(t.id)+'"><strong>'+safe(t.name||tripTitle(t))+'</strong><span>'+safe(t.data?.duration||'Durata da definire')+' · '+((t.data?.legs||[]).length)+' tratte</span></button><div class="diy-trip-actions"><button type="button" data-duplicate-trip="'+safe(t.id)+'">Duplica</button><button type="button" data-delete-trip="'+safe(t.id)+'">Elimina</button></div></article>').join('')||'<p class="diy-help">Non hai ancora viaggi salvati. Crea il primo qui sotto.</p>';const active=trips.find(t=>t.id===activeTripId);const label=byId('diyActiveTripLabel');if(label)label.textContent=active?(active.name||tripTitle(active)):'Nessun viaggio selezionato'};
  const applyTrip=t=>{const d=t?.data||{};byId('diyOrigin').value=d.origin||'';byId('diyStartDate').value=d.startDate||'';byId('diyDuration').value=d.duration||'Una settimana';byId('diyBudget').value=d.budget||'Medio · 700–1.500 €';byId('diyStyle').value=d.style||'Un po’ di tutto';byId('diyCompany').value=d.company||'Da solo';byId('diyNotes').value=d.notes||'';byId('diySmartCountry').value=d.smartCountry||'Cina';byId('diySmartDays').value=d.smartDays||'21';byId('diySmartFocus').value=d.smartFocus||'balanced';byId('diySmartTransport').value=d.smartTransport||'balanced';byId('diySmartBudget').value=d.smartBudget||'Medio · 700–1.500 €';legs=Array.isArray(d.legs)&&d.legs.length?d.legs.map(x=>({mode:modes.some(m=>m[0]===x.mode)?x.mode:'plane',to:x.to||'',date:x.date||'',notes:x.notes||''})):[{mode:'plane',to:'',date:'',notes:''}];render();result.innerHTML=t?.resultHTML||'';if(t?.dayPlan)result.querySelectorAll('[data-roam-day]').forEach(field=>{const key=field.dataset.roamDay;if(Object.prototype.hasOwnProperty.call(t.dayPlan,key))field.value=t.dayPlan[key]});result.classList.toggle('show',!!t?.resultHTML)};
  const save=()=>{const t=trips.find(x=>x.id===activeTripId);if(!t)return;t.data=readForm();t.resultHTML=result.innerHTML;t.updatedAt=new Date().toISOString();persist();renderTrips()};
  const newTrip=(name='Nuovo viaggio',data=null)=>{const t={id:makeId(),name,data:data||{origin:'',startDate:'',legs:[{mode:'plane',to:'',date:'',notes:''}],duration:'Una settimana',budget:'Medio · 700–1.500 €',style:'Un po’ di tutto',company:'Da solo',notes:'',smartCountry:'Cina',smartDays:'21',smartFocus:'balanced',smartTransport:'balanced',smartBudget:'Medio · 700–1.500 €'},dayPlan:{},resultHTML:'',createdAt:new Date().toISOString()};trips.unshift(t);activeTripId=t.id;applyTrip(t);persist();renderTrips();return t};
  const openTrip=id=>{save();const t=trips.find(x=>x.id===id);if(!t)return;activeTripId=id;applyTrip(t);persist();renderTrips()};
  const load=()=>{try{const raw=JSON.parse(localStorage.getItem(storeKey)||'null');if(raw&&Array.isArray(raw.trips)){trips=raw.trips;activeTripId=raw.activeTripId}}catch(e){}if(!trips.length){let legacy=null,dayPlan={};try{legacy=JSON.parse(localStorage.getItem(legacyKey)||'null')}catch(e){}try{dayPlan=JSON.parse(localStorage.getItem('roamChinaDayPlanV1')||'{}')||{}}catch(e){}const t=newTrip(legacy?.legs?.length?'Viaggio importato':'Il mio primo viaggio',legacy?{...legacy,smartCountry:'Cina',smartDays:'21',smartFocus:'balanced',smartTransport:'balanced',smartBudget:legacy.budget||'Medio · 700–1.500 €'}:null);t.dayPlan=dayPlan;persist()}let active=trips.find(t=>t.id===activeTripId);if(!active){active=trips[0];activeTripId=active.id}applyTrip(active);renderTrips()};
  byId('diyNewTrip')?.addEventListener('click',()=>{save();newTrip()});
  byId('diyTripsList')?.addEventListener('click',e=>{const open=e.target.closest('[data-open-trip]'),dup=e.target.closest('[data-duplicate-trip]'),del=e.target.closest('[data-delete-trip]');if(open){openTrip(open.dataset.openTrip);return}if(dup){const source=trips.find(t=>t.id===dup.dataset.duplicateTrip);if(!source)return;save();const copy=JSON.parse(JSON.stringify(source));copy.id=makeId();copy.name=(source.name||tripTitle(source))+' · copia';copy.createdAt=new Date().toISOString();trips.unshift(copy);activeTripId=copy.id;applyTrip(copy);persist();renderTrips();return}if(del){const t=trips.find(x=>x.id===del.dataset.deleteTrip);if(!t||!confirm('Eliminare definitivamente questo viaggio?'))return;trips=trips.filter(x=>x.id!==t.id);if(activeTripId===t.id){activeTripId=null;if(trips.length){activeTripId=trips[0].id;applyTrip(trips[0])}else newTrip()}persist();renderTrips()}});

  const render=()=>{let from=byId('diyOrigin').value.trim();legsBox.innerHTML=legs.map((leg,i)=>{const origin=from||'Inserisci il punto di partenza';const options=modes.map(([v,label])=>'<option value="'+v+'" '+(leg.mode===v?'selected':'')+'>'+label+'</option>').join('');const card='<article class="diy-leg" data-leg="'+i+'"><div class="diy-leg-top"><span class="diy-leg-title">TRATTA '+(i+1)+' · '+(modes.find(m=>m[0]===leg.mode)?.[1]||'Spostamento')+'</span>'+(legs.length>1?'<button type="button" class="diy-leg-remove" data-remove-leg="'+i+'">Rimuovi</button>':'')+'</div><div class="diy-leg-fields"><div class="field"><label>Partenza</label><div class="diy-leg-origin" data-origin-for="'+(i+1)+'">'+safe(origin)+'</div></div><div class="field"><label for="diyLegTo'+i+'">Arrivo</label><input id="diyLegTo'+i+'" data-leg-field="to" data-index="'+i+'" placeholder="Es. Tokyo, Bangkok…" value="'+safe(leg.to)+'" required></div><div class="field"><label for="diyLegMode'+i+'">Mezzo di trasporto</label><select id="diyLegMode'+i+'" data-leg-field="mode" data-index="'+i+'">'+options+'</select></div><div class="field"><label for="diyLegDate'+i+'">Data della tratta (facoltativa)</label><input id="diyLegDate'+i+'" type="date" data-leg-field="date" data-index="'+i+'" value="'+safe(leg.date)+'"></div><div class="field diy-leg-wide"><label for="diyLegNotes'+i+'">Nota (facoltativa)</label><input id="diyLegNotes'+i+'" data-leg-field="notes" data-index="'+i+'" placeholder="Es. volo diretto, scalo, pernottamento…" value="'+safe(leg.notes)+'"></div></div></article>';from=leg.to.trim()||origin;return card}).join('');byId('diyLegCount').textContent=legs.length+(legs.length===1?' tratta':' tratte')};
  load();render();
  byId('diyOptimize')?.addEventListener('click',()=>{
   const country=byId('diySmartCountry').value.trim().toLowerCase();
   if(!/^(cina|china|repubblica popolare cinese)$/.test(country)){
    result.innerHTML='<h3>Destinazione non ancora disponibile</h3><p>Per ora l’ottimizzatore contiene percorsi strutturati per la Cina. Per gli altri Paesi preferisco non inventare tappe e collegamenti: li aggiungeremo con dati verificati.</p>';
    result.classList.add('show');result.scrollIntoView({behavior:'smooth',block:'nearest'});return;
   }
   const days=Number(byId('diySmartDays').value),focus=byId('diySmartFocus').value,transport=byId('diySmartTransport').value;
   byId('diyOrigin').value='Pechino, Cina';
   byId('diyDuration').value=days===14?'10–14 giorni':'Oltre 2 settimane';
   byId('diyBudget').value=byId('diySmartBudget').value;
   byId('diyStyle').value=focus==='culture'?'Città, cultura e gastronomia':focus==='nature'?'Avventura e natura':focus==='cities'?'Città, cultura e gastronomia':'Un po’ di tutto';
   const leg=(mode,to,notes)=>({mode,to,date:'',notes});
   if(days===14){
    legs=[
     leg('train','Xi’an, Cina','Giorni 1–3 Pechino; treno AV per Xi’an, indicativamente 4,5–6 ore; giorni 4–5 Xi’an'),
     leg('train','Chengdu, Cina','Giorni 6–7; treno AV indicativamente 3–4 ore'),
     leg(transport==='train'?'train':'plane','Zhangjiajie, Cina','Giorni 8–10; collegamento da verificare: valutare volo o treno con cambio'),
     leg('plane','Shanghai, Cina','Giorni 11–14; volo consigliato per risparmiare tempo')
    ];
    if(focus==='culture')legs[2]=leg('train','Luoyang, Cina','Giorni 8–10; alternativa culturale con Grotte di Longmen, poi collegamento verso Shanghai da verificare');
    if(focus==='cities')legs[2]=leg('train','Chongqing, Cina','Giorni 8–10; treno AV da Chengdu circa 1–2 ore, poi volo per Shanghai');
   }else if(days===21){
    legs=[
     leg('train','Xi’an, Cina','Giorni 1–4 Pechino; treno AV indicativamente 4,5–6 ore; giorni 5–7 Xi’an'),
     leg('train','Chengdu, Cina','Giorni 8–10; treno AV indicativamente 3–4 ore'),
     leg('train','Chongqing, Cina','Giorni 11–12; treno AV indicativamente 1–2 ore'),
     leg(transport==='fast'?'plane':'train','Zhangjiajie, Cina','Giorni 13–16; collegamento da verificare, possibile cambio; se si privilegia il tempo valutare un volo'),
     leg('plane','Shanghai, Cina','Giorni 17–21; volo interno consigliato, in alternativa treno lungo')
    ];
    if(focus==='culture')legs.splice(3,1,leg('train','Luoyang, Cina','Giorni 13–16; Grotte di Longmen e patrimonio storico, collegamenti da verificare'));
    if(focus==='nature')legs.splice(2,1,leg('train','Zhangjiajie, Cina','Giorni 11–15; parco nazionale e Tianmen Mountain'),leg('train','Fenghuang, Cina','Giorni 16–17; borgo storico, collegamento da verificare'),leg('plane','Shanghai, Cina','Giorni 18–21; volo consigliato'));
   }else{
    legs=[
     leg('train','Xi’an, Cina','Giorni 1–4 Pechino; treno AV indicativamente 4,5–6 ore; giorni 5–7 Xi’an'),
     leg('train','Chengdu, Cina','Giorni 8–11; treno AV indicativamente 3–4 ore'),
     leg('train','Chongqing, Cina','Giorni 12–14; treno AV indicativamente 1–2 ore'),
     leg('train','Zhangjiajie, Cina','Giorni 15–18; collegamento da verificare, possibili cambi'),
     leg('train','Guilin, Cina','Giorni 19–22; collegamento ferroviario da verificare; paesaggi carsici e Yangshuo'),
     leg('plane','Shanghai, Cina','Giorni 23–28; volo interno consigliato')
    ];
    if(focus==='culture')legs.splice(4,1,leg('train','Hangzhou, Cina','Giorni 19–22; Lago dell’Ovest e templi, collegamento ferroviario da verificare'));
    if(focus==='cities')legs.splice(2,1,leg('train','Guangzhou, Cina','Giorni 12–15; gastronomia e città, treno AV da verificare'),leg('train','Shanghai, Cina','Giorni 16–28; Shanghai e possibili escursioni a Suzhou e Hangzhou'));
   }
   if(transport==='train')legs=legs.map((l,i)=>({...l,mode:i===legs.length-1?'train':l.mode==='plane'?'train':l.mode}));
   if(transport==='fast'&&legs.length)legs[legs.length-1].mode='plane';
   render();save();
   const note='Percorso preliminare di '+days+' giorni, orientato a '+(focus==='culture'?'storia e cultura':focus==='nature'?'natura e paesaggi':focus==='cities'?'città e gastronomia':'un mix di esperienze')+'. I tempi sono stime indicative: tratte, cambi, stazioni e disponibilità vanno verificati sulle date effettive.';
   const activities={
    'Pechino':['Arrivo, sistemazione e passeggiata serale','Città Proibita e Piazza Tian’anmen: verificare accessi e prenotazioni','Grande Muraglia: scegliere una sezione e dedicare la giornata all’escursione','Tempio del Cielo e quartieri tradizionali degli hutong'],
    'Xi’an':['Trasferimento e passeggiata nel quartiere musulmano','Esercito di Terracotta e mausoleo di Qin Shi Huang','Mura cittadine, Torre della Campana e Torre del Tamburo'],
    'Chengdu':['Centro storico, People’s Park e case da tè','Centro di ricerca e allevamento del panda gigante: controllare prenotazione e orari','Tempio Wuhou e Jinli, oppure escursione a Dujiangyan'],
    'Chongqing':['Jiefangbei, Hongyadong e lungofiume','Liziba, funivia sullo Yangtze e panorama serale'],
    'Zhangjiajie':['Trasferimento e visita leggera della città','Parco forestale nazionale: area Yuanjiajie e panorami delle formazioni rocciose','Golden Whip Stream e sentieri del parco','Tianmen Mountain: verificare funivia e accessi'],
    'Shanghai':['Arrivo e passeggiata sul Bund','Giardino Yu e città vecchia','Pudong, Lujiazui e vista sullo skyline','Concessione francese e Wukang Road','Giornata flessibile: museo, Zhujiajiao o tempo libero'],
    'Luoyang':['Centro storico e sistemazione','Grotte di Longmen','Tempio del Cavallo Bianco e museo cittadino'],
    'Fenghuang':['Arrivo e passeggiata nel centro storico','Case tradizionali, ponti e passeggiata lungo il fiume Tuo'],
    'Guilin':['Arrivo e passeggiata lungo i laghi cittadini','Escursione panoramica sul fiume Li: verificare disponibilità e condizioni','Escursione a Yangshuo e paesaggi carsici','Giornata flessibile per terrazze di riso o relax, secondo stagione'],
    'Hangzhou':['Lago dell’Ovest e passeggiata lungo la riva','Tempio Lingyin e villaggio del tè Longjing','Giornata flessibile tra parchi, musei e quartieri storici'],
    'Guangzhou':['Shamian e quartiere storico di Xiguan','Chen Clan Ancestral Hall e cucina cantonese','Canton Tower e lungofiume delle Perle']
   };
   const cities=['Pechino'].concat(legs.map(l=>l.to.split(',')[0].trim()));
   const route=cities.filter((v,i)=>i===0||v!==cities[i-1]);
   const weights=route.map(city=>city==='Pechino'?(days===14?3:4):city==='Shanghai'?(days===14?3:days===21?4:5):city==='Zhangjiajie'?(days===14?2:4):city==='Xi’an'?(days===14?2:3):city==='Chengdu'?3:city==='Chongqing'?2:city==='Guilin'?4:city==='Fenghuang'?2:city==='Luoyang'?3:city==='Hangzhou'?3:city==='Guangzhou'?3:2);
   const sum=weights.reduce((a,b)=>a+b,0);
   const allocation=weights.map(w=>Math.max(1,Math.floor(days*w/sum)));
   while(allocation.reduce((a,b)=>a+b,0)<days){const ix=allocation.indexOf(Math.min(...allocation));allocation[ix]++;}
   while(allocation.reduce((a,b)=>a+b,0)>days){const ix=allocation.findIndex(v=>v>1);if(ix<0)break;allocation[ix]--;}
   let day=1;const cards=[];
   route.forEach((city,i)=>{const ideas=activities[city]||['Giornata libera per esplorare la città e scegliere un’attività in base ai propri interessi'];for(let j=0;j<allocation[i]&&day<=days;j++,day++){cards.push({day:day,city:city,activity:ideas[j%ideas.length]});}});
   const activeTrip=trips.find(t=>t.id===activeTripId);const saved=activeTrip?.dayPlan||{};
   result.innerHTML='<h3>Itinerario ottimizzato · Cina 🇨🇳</h3><p>'+note+'</p><p><strong>'+legs.length+' trasferimenti</strong> · '+safe(byId('diySmartBudget').value)+'</p><p class="diy-help">ROAM ha compilato il pianificatore: puoi modificare città, mezzi e note, poi salvare il viaggio. Non sono orari o tariffe in tempo reale.</p>'+dayHtml;
   result.classList.add('show');result.scrollIntoView({behavior:'smooth',block:'nearest'});save();
  });
  result.addEventListener('input',e=>{const field=e.target.closest('[data-roam-day]');if(!field)return;const t=trips.find(x=>x.id===activeTripId);if(!t)return;t.dayPlan=t.dayPlan||{};t.dayPlan[field.dataset.roamDay]=field.value;save()});
  byId('diyChinaPreset')?.addEventListener('click',()=>{
   byId('diyOrigin').value='Pechino, Cina';
   byId('diyDuration').value='Oltre 2 settimane';
   byId('diyStyle').value='Un po’ di tutto';
   legs=[
    {mode:'train',to:'Xi’an, Cina',date:'',notes:'Giorni 1–4 Pechino; treno AV indicativamente 4,5–6 ore; giorni 5–7 Xi’an'},
    {mode:'train',to:'Chengdu, Cina',date:'',notes:'Giorni 8–10; treno AV indicativamente 3–4 ore'},
    {mode:'train',to:'Chongqing, Cina',date:'',notes:'Giorni 11–12; treno AV indicativamente 1–2 ore'},
    {mode:'train',to:'Zhangjiajie, Cina',date:'',notes:'Giorni 13–16; collegamento da verificare, possibile cambio e tempi più lunghi'},
    {mode:'plane',to:'Shanghai, Cina',date:'',notes:'Giorni 17–21; volo interno consigliato, in alternativa treno lungo'}
   ];
   render();save();
   result.innerHTML='<h3>Itinerario Cina caricato 🇨🇳</h3><p>Ho inserito 5 tratte e una durata di 21 giorni. Puoi modificare città, mezzi e note prima di premere “Salva il mio itinerario”.</p><p class="diy-help">Tempi di percorrenza indicativi: controlla disponibilità, stazioni e orari sui canali ufficiali prima di prenotare.</p>';
   result.classList.add('show');
   save();
   result.scrollIntoView({behavior:'smooth',block:'nearest'});
  });
  byId('diyAddLeg')?.addEventListener('click',()=>{const last=legs[legs.length-1];if(!last.to.trim()){byId('diyLegTo'+(legs.length-1))?.focus();return}legs.push({mode:'plane',to:'',date:'',notes:''});render();save();byId('diyLegTo'+(legs.length-1))?.focus()});
  legsBox.addEventListener('input',e=>{const el=e.target;if(!el.matches('[data-leg-field]'))return;const i=Number(el.dataset.index),key=el.dataset.legField;if(legs[i]){legs[i][key]=el.value;if(key==='to'){const next=legsBox.querySelector('[data-origin-for="'+(i+1)+'"]');if(next)next.textContent=el.value.trim()||'Inserisci il punto di partenza'}save()}});
  legsBox.addEventListener('change',e=>{const el=e.target;if(!el.matches('[data-leg-field]'))return;const i=Number(el.dataset.index),key=el.dataset.legField;if(legs[i]){legs[i][key]=el.value;if(key==='mode')render();save()}});
  legsBox.addEventListener('click',e=>{const btn=e.target.closest('[data-remove-leg]');if(!btn)return;legs.splice(Number(btn.dataset.removeLeg),1);if(!legs.length)legs=[{mode:'plane',to:'',date:'',notes:''}];render();save()});
  byId('diyOrigin')?.addEventListener('input',()=>{render();save()});
  form.querySelectorAll('input,select').forEach(el=>el.addEventListener('change',save));
  form.addEventListener('submit',event=>{event.preventDefault();const origin=byId('diyOrigin').value.trim();if(!origin){byId('diyOrigin').focus();return}const missing=legs.findIndex(l=>!l.to.trim());if(missing>=0){byId('diyLegTo'+missing)?.focus();return}save();let from=origin;const rows=legs.map((l,i)=>{const mode=modes.find(m=>m[0]===l.mode)?.[1]||'Spostamento',line='<div class="diy-summary-leg"><strong>'+safe(from)+' → '+safe(l.to)+'</strong><p>'+safe(mode)+(l.date?' · '+safe(l.date):'')+(l.notes?' · '+safe(l.notes):'')+'</p></div>';from=l.to;return line}).join('');result.innerHTML='<h3>Il tuo itinerario prende forma ✨</h3><p><strong>'+safe(origin)+(byId('diyStartDate').value?' · '+safe(byId('diyStartDate').value):'')+'</strong></p>'+rows+'<p>'+safe(byId('diyDuration').value)+' · '+safe(byId('diyBudget').value)+'</p><p>'+safe(byId('diyStyle').value)+' · '+safe(byId('diyCompany').value)+'</p>'+(byId('diyNotes').value.trim()?'<p><strong>Da ricordare:</strong> '+safe(byId('diyNotes').value)+'</p>':'')+'<p class="diy-help">Itinerario salvato su questo dispositivo. Puoi tornare a modificarlo quando vuoi.</p>';result.classList.add('show');save()});
 }
})();
/* ROAM budget discovery: transparent regional estimates */
(()=>{
 const form=$('budgetForm'),out=$('budgetResults');if(!form||!out)return;
 const low=new Set(['Albania','Bosnia and Herzegovina','Bulgaria','Cambodia','Laos','Vietnam','Nepal','India','Indonesia','Thailand','Morocco','Tunisia','Egypt','Georgia','Armenia','Serbia','North Macedonia','Montenegro','Moldova','Uzbekistan','Kyrgyzstan','Sri Lanka','Philippines','Bolivia','Guatemala','Nicaragua','Honduras','El Salvador','Paraguay']);
 const high=new Set(['Switzerland','Norway','Iceland','Denmark','Sweden','Finland','Luxembourg','Monaco','Singapore','Japan','South Korea','Australia','New Zealand','United States','Canada','United Kingdom','Ireland','France','Netherlands','Belgium','Austria','Germany']);
 const daily=c=>low.has(c.Paese)?38:high.has(c.Paese)?105:65;
 const flight=c=>{const a=String(c.Continente||'').toLowerCase();if(/europa|europe/.test(a))return 180;if(/africa/.test(a))return 330;if(/asia/.test(a))return 520;if(/oceania/.test(a))return 900;if(/sud|south/.test(a))return 720;if(/nord|north|america/.test(a))return 650;return 500};
 const last=localStorage.getItem('roam_budget_params');if(last){try{const p=JSON.parse(last);if(p.amount)$('budgetAmount').value=p.amount;if(p.days)$('budgetDays').value=p.days;if(p.month)$('budgetMonth').value=p.month;if(p.origin)$('budgetOrigin').value=p.origin;if(p.interest)$('budgetInterest').value=p.interest}catch(e){}}
 form.addEventListener('submit',e=>{e.preventDefault();const amount=Math.max(200,Number($('budgetAmount').value)||0),days=Math.max(2,Number($('budgetDays').value)||7),month=$('budgetMonth').value,origin=$('budgetOrigin').value.trim(),interest=$('budgetInterest').value;localStorage.setItem('roam_budget_params',JSON.stringify({amount,days,month,origin,interest}));
 const pool=countries.filter(c=>(!month||monthMatch(c,month))&&(!interest||(c['Tipi di viaggio']||[]).includes(interest))).map(c=>{const f=flight(c),d=daily(c),total=Math.round((f+d*days)*1.1);return{c,f,d,total}}).filter(x=>x.total<=amount).sort((a,b)=>a.total-b.total).slice(0,12);
 const lang=$('languagePicker')?.value||'it',en=lang==='en',es=lang==='es',tr=(it,eng,esp)=>en?eng:es?esp:it;
 if(!pool.length){out.innerHTML='<div class="budget-empty"><strong>'+tr('Nessuna destinazione rientra nella stima per questi parametri.','No destination fits the estimate with these settings.','Ningún destino encaja con estos parámetros.')+'</strong><br>'+tr('Modifica budget, durata o mese e riprova.','Try changing your budget, duration or month.','Cambia el presupuesto, la duración o el mes e inténtalo de nuevo.')+'</div>';return}
 out.innerHTML='<h3>'+tr('Destinazioni compatibili','Destinations that may fit','Destinos que podrían encajar')+' · '+pool.length+'</h3>'+pool.map(({c,f,d,total})=>{const name=esc(c.Paese),saved=favorites.has(c.Paese),visa=esc(displayVisa(c['Visto per cittadini italiani']||'Dato non inserito'));return '<article class="budget-card"><div><h3>'+esc(countryFlag(c.Paese))+' '+esc(displayCountryName(c.Paese))+'</h3><p>'+esc(displayContinent(c.Continente))+' · '+esc(c['Periodo migliore']||'Periodo da verificare')+'</p><p>'+tr('Volo stimato','Estimated flight','Vuelo estimado')+': '+f+' € · '+tr('Spese giornaliere','Daily expenses','Gastos diarios')+': '+d+' €</p><p>'+tr('Visto','Visa','Visado')+': '+visa+'</p><p>'+tr('Interessi','Travel styles','Estilos de viaje')+': '+esc((c['Tipi di viaggio']||[]).join(' · ')||'—')+'</p><p class="budget-disclaimer">'+tr('Stima indicativa: non è una tariffa verificata e può variare molto in base a stagione e prenotazione.','Indicative estimate, not a verified fare; actual costs vary by season and booking.','Estimación orientativa, no es una tarifa verificada; los costes reales varían según temporada y reserva.')+'</p><button type="button" class="budget-plan-btn" data-build-itinerary="'+name+'">'+tr('Crea un itinerario giorno per giorno →','Build a day-by-day outline →','Crear un itinerario día a día →')+'</button><div class="budget-itinerary" data-itinerary-for="'+name+'" hidden></div></div><div style="text-align:right"><div class="budget-total">'+total.toLocaleString(lang==='it'?'it-IT':lang==='es'?'es-ES':'en-US')+' €</div><p>'+tr('Stima totale','Estimated total','Coste estimado')+'</p><button type="button" class="budget-save" data-budget-fav="'+name+'">'+(saved?'♥':tr('Salva nei preferiti','Save to favourites','Guardar en favoritos'))+'</button></div></article>'}).join('');
 out.querySelectorAll('[data-budget-fav]').forEach(btn=>btn.addEventListener('click',()=>{const name=btn.dataset.budgetFav;if(favorites.has(name))favorites.delete(name);else favorites.add(name);localStorage.setItem('roam_favs',JSON.stringify([...favorites]));$('favCount').textContent=favorites.size;btn.textContent=favorites.has(name)?'♥':tr('Salva nei preferiti','Save to favourites','Guardar en favoritos')}));out.querySelectorAll('[data-build-itinerary]').forEach(btn=>btn.addEventListener('click',()=>{const name=btn.dataset.buildItinerary,c=countries.find(x=>x.Paese===name),panel=out.querySelector('[data-itinerary-for="'+name+'"]');if(!c||!panel)return;const totalDays=Math.max(2,Number($('budgetDays').value)||7),types=c['Tipi di viaggio']||[],kind=interest||types[0]||'city',capital=c.Capital||c.Capitalita||c.Capitale||'',labels={culture:['Arrivo e primo orientamento','Centro storico e luoghi culturali','Musei, quartieri e tradizioni locali','Escursione o seconda località','Esperienze gastronomiche e tempo libero'],beach:['Arrivo e sistemazione','Costa e spiagge della zona','Giornata di mare e attività all’aperto','Escursione costiera o località vicina','Relax e rientro'],nature:['Arrivo e ambientamento','Area naturale e paesaggi','Escursione nella natura','Seconda area o attività outdoor','Giornata flessibile e rientro'],adventure:['Arrivo e preparazione','Prima attività outdoor','Giornata di avventura','Escursione o attività alternativa','Recupero e rientro'],mountain:['Arrivo e ambientamento','Sentiero panoramico adatto al livello','Giornata in montagna','Secondo itinerario o borgo di valle','Rientro'],safari:['Arrivo e trasferimento alla base','Prima esperienza naturalistica guidata','Giornata dedicata alla fauna','Seconda area o attività naturalistica','Rientro'],roadtrip:['Arrivo e ritiro del mezzo','Prima tappa e trasferimento','Seconda tappa lungo il percorso','Terza tappa e soste panoramiche','Rientro'],city:['Arrivo e orientamento','Centro e quartieri principali','Cultura, musei e mercati','Escursione nei dintorni','Tempo libero e rientro']},sequence=labels[kind]||labels.city,days=[];for(let i=1;i<=totalDays;i++){const title=sequence[Math.min(i-1,sequence.length-1)]||'Giornata flessibile e rientro';days.push('<li><strong>Giorno '+i+':</strong> '+title+'</li>')}panel.innerHTML='<h4>'+tr('Traccia di viaggio per','Suggested trip outline for','Propuesta de viaje para')+' '+esc(displayCountryName(name))+'</h4><p>'+tr('Base indicativa','Suggested base','Base orientativa')+': <strong>'+esc(capital||tr('da scegliere','to be selected','por elegir'))+'</strong> · '+totalDays+' '+tr('giorni','days','días')+'</p><ol>'+days.join('')+'</ol><p class="budget-disclaimer">'+tr('Questa è una traccia tematica generata dai dati ROAM, non un itinerario verificato con attrazioni, distanze o orari. Controlla collegamenti, condizioni locali e sicurezza prima di partire.','This is a thematic outline generated from ROAM data, not a verified itinerary with attractions, distances or schedules. Check transport, local conditions and safety before travelling.','Esta es una propuesta temática basada en los datos de ROAM, no un itinerario verificado con atracciones, distancias u horarios. Comprueba transporte, condiciones locales y seguridad antes de viajar.')+'</p>';panel.hidden=false;btn.setAttribute('aria-expanded','true')}));
 });
})();

/* ROAM Bucket List: device-local visited and wishlist collections */
(()=>{
 const read=(key)=>{try{const a=JSON.parse(localStorage.getItem(key)||'[]');return new Set(Array.isArray(a)?a.filter(x=>typeof x==='string'):[])}catch(e){return new Set()}};
 let visited=read('roam_bucket_visited'),wish=read('roam_bucket_wish'),mapLayer=null,geoFeatures=null,mapStarted=false;
 const save=()=>{localStorage.setItem('roam_bucket_visited',JSON.stringify([...visited]));localStorage.setItem('roam_bucket_wish',JSON.stringify([...wish]))};
 const iso=name=>{if(COUNTRY_CODES[name])return COUNTRY_CODES[name];const flag=COUNTRY_FLAGS[name];if(flag){const chars=[...flag].map(ch=>ch.codePointAt(0));if(chars.length===2&&chars.every(n=>n>=127462&&n<=127487))return String.fromCharCode(...chars.map(n=>n-127397));}return ''};
 const codeNames=new Map(),nameIndex=new Map();
 const normName=value=>String(value||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'');
 const lang=()=> $('languagePicker')?.value||'it';
 const countryLabel=name=>displayCountryName(name);
 const render=()=>{
  const total=countries.length,vc=visited.size,wc=wish.size;
  $('bucketVisitedCount').textContent=vc;$('bucketWishCount').textContent=wc;$('bucketProgress').textContent=(total?Math.round(vc/total*100):0)+'%';
  $('bucketVisitedLabel').textContent=vc+' Paesi';$('bucketWishLabel').textContent=wc+' Paesi';
  const item=(name,type)=>'<div class="bucket-item"><span>'+esc(countryFlag(name))+' '+esc(countryLabel(name))+'</span><button type="button" data-bucket-move="'+esc(name)+'" data-target="'+(type==='visited'?'wish':'visited')+'">'+(type==='visited'?'Sposta in “Da visitare”':'Segna come visitato')+'</button><button type="button" data-bucket-remove="'+esc(name)+'" data-type="'+type+'" aria-label="Rimuovi">×</button></div>';
  $('bucketWishList').innerHTML=[...wish].sort((a,b)=>a.localeCompare(b,'it')).map(n=>item(n,'wish')).join('')||'<p class="bucket-empty">La tua lista dei desideri è ancora vuota.</p>';
  $('bucketVisitedList').innerHTML=[...visited].sort((a,b)=>a.localeCompare(b,'it')).map(n=>item(n,'visited')).join('')||'<p class="bucket-empty">Il tuo viaggio è appena cominciato. Aggiungi il primo Paese!</p>';
  if(mapLayer&&geoFeatures)mapLayer.setStyle(featureStyle);
 };
 const featureCode=f=>{const p=f.properties||{};return String(p.ISO_A2||p.ISO_A2_EH||p.iso_a2||p.ISO3166_1_Alpha_2||p['ISO3166-1-Alpha-2']||'').toUpperCase()};
 const resolveFeatureName=f=>{const p=f.properties||{};return codeNames.get(featureCode(f))||nameIndex.get(normName(p.NAME_IT))||nameIndex.get(normName(p.ADMIN))||nameIndex.get(normName(p.NAME))||nameIndex.get(normName(p.NAME_LONG))||null};
 const featureStyle=f=>{const name=resolveFeatureName(f);return {color:'#c6cdd1',weight:.85,opacity:1,fillOpacity:1,fillColor:name&&visited.has(name)?'#24645a':name&&wish.has(name)?'#d5a83f':'#ffffff'}};
 const initMap=()=>{
  if(mapStarted)return;if(!window.L){$('bucketMapHelp').textContent='La mappa interattiva richiede una connessione per caricare il servizio cartografico. Puoi comunque gestire le tue liste qui sopra.';return}
  mapStarted=true;window.roamBucketMap=L.map('bucketMap',{scrollWheelZoom:false,worldCopyJump:true,zoomSnap:.25,zoomDelta:.25,minZoom:.5}).setView([20,0],1);window.roamFitBucketMap=()=>{if(!window.roamBucketMap)return;window.roamBucketMap.fitBounds([[-82,-180],[85,180]],{padding:[12,12],animate:false});};
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:6,attribution:'© OpenStreetMap'}).addTo(window.roamBucketMap);
  fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson').then(r=>{if(!r.ok)throw new Error('GeoJSON non disponibile');return r.json()}).then(data=>{
   geoFeatures=data.features||[];mapLayer=L.geoJSON(data,{style:featureStyle,onEachFeature:(feature,layer)=>{const p=feature.properties||{},name=resolveFeatureName(feature);layer.bindTooltip(p.NAME_IT||p.ADMIN||p.NAME||'Paese');layer.on('click',()=>{if(name){$('bucketCountry').value=name;$('bucketMapHelp').textContent=countryLabel(name)+' selezionato. Scegli se aggiungerlo ai Paesi da visitare o a quelli visitati.'}else{$('bucketMapHelp').textContent='Questo territorio non è presente nell’elenco delle destinazioni ROAM.'}})}}).addTo(window.roamBucketMap);window.roamFitBucketMap?.();
  }).catch(()=>{$('bucketMapHelp').textContent='Non è stato possibile caricare la cartina. Le tue liste restano disponibili e salvate sul dispositivo.'});
 };
 const populate=()=>{const select=$('bucketCountry');if(!select||!countries.length)return;select.innerHTML='<option value="">Seleziona un Paese…</option>'+countries.slice().sort((a,b)=>a.Paese.localeCompare(b.Paese,'it')).map(c=>'<option value="'+esc(c.Paese)+'">'+esc(countryFlag(c.Paese))+' '+esc(countryLabel(c.Paese))+'</option>').join('');};
 const add=(type)=>{const name=$('bucketCountry').value;if(!name)return; if(type==='visited'){visited.add(name);wish.delete(name)}else{wish.add(name);visited.delete(name)}save();render();$('bucketMapHelp').textContent=countryLabel(name)+(type==='visited'?' aggiunto ai Paesi visitati.':' aggiunto alla lista dei desideri.')};
 $('bucketAddWish')?.addEventListener('click',()=>add('wish'));$('bucketAddVisited')?.addEventListener('click',()=>add('visited'));
 document.addEventListener('click',e=>{const move=e.target.closest('[data-bucket-move]'),remove=e.target.closest('[data-bucket-remove]');if(move){const n=move.dataset.bucketMove;if(move.dataset.target==='visited'){visited.add(n);wish.delete(n)}else{wish.add(n);visited.delete(n)}save();render()}if(remove){const n=remove.dataset.bucketRemove;(remove.dataset.type==='visited'?visited:wish).delete(n);save();render()}});
 const start=()=>{countries.forEach(c=>{const code=iso(c.Paese);if(code)codeNames.set(code,c.Paese);nameIndex.set(normName(c.Paese),c.Paese)});populate();render();initMap()};
 window.roamRenderBucket=start;
 if(countries.length)start();else{const check=setInterval(()=>{if(countries.length){clearInterval(check);start()}},250);setTimeout(()=>clearInterval(check),15000)}
})();


/* ROAM live flights: SerpApi Google Flights through the protected Cloudflare Worker */
(()=>{
 const WORKER='https://roam-flights-api.valerio-z-1992.workers.dev';
 const escFlight=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const CITY_AIRPORTS={'pisa':['PSA'],'firenze':['FLR'],'bologna':['BLQ'],'milano':['MXP','LIN','BGY'],'roma':['FCO','CIA'],'venezia':['VCE','TSF'],'napoli':['NAP'],'torino':['TRN'],'madrid':['MAD'],'barcellona':['BCN'],'londra':['LHR','LGW','STN','LTN','LCY'],'parigi':['CDG','ORY','BVA'],'amsterdam':['AMS'],'bruxelles':['BRU','CRL'],'berlino':['BER'],'monaco':['MUC'],'francoforte':['FRA'],'zurigo':['ZRH'],'ginevra':['GVA'],'vienna':['VIE'],'praga':['PRG'],'varsavia':['WAW'],'cracovia':['KRK'],'budapest':['BUD'],'atene':['ATH'],'lisbona':['LIS'],'porto':['OPO'],'dublino':['DUB'],'copenaghen':['CPH'],'stoccolma':['ARN','BMA'],'oslo':['OSL'],'helsinki':['HEL'],'istanbul':['IST','SAW'],'new york':['JFK','LGA','EWR'],'los angeles':['LAX'],'miami':['MIA'],'tokyo':['HND','NRT'],'bangkok':['BKK','DMK'],'singapore':['SIN'],'dubai':['DXB']};
 const resolveCity=value=>{const raw=String(value||'').replace(/[\\u200B-\\u200D\\uFEFF]/g,'').trim(),key=raw.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();const airport=CITY_AIRPORTS[key]||(key==='pisa'?['PSA']:null);if(airport)return airport.join(',');if(/^[a-z]{3}$/i.test(raw))return raw.toUpperCase();throw new Error('Seleziona una città presente nell’elenco: '+raw)};
 const fmtDuration=m=>{const n=Number(m);if(!Number.isFinite(n))return '';const h=Math.floor(n/60),r=n%60;return h+' h'+(r?' '+r+' min':'')};
 const exploreMinDurationHours=country=>{
  const c=String(country||'').trim().toLowerCase();
  if(['australia','nuova zelanda','new zealand'].includes(c))return 11;
  if(['giappone','japan','corea del sud','south korea','cina','china','india','thailandia','thailand','vietnam','singapore','indonesia','filippine','philippines','malesia','malaysia'].includes(c))return 4.5;
  if(['stati uniti','united states','usa','canada','messico','mexico','brasile','brazil','argentina','cile','chile','peru','perù','colombia'].includes(c))return 5.5;
  if(['sudafrica','south africa','kenya','tanzania','namibia','botswana','zambia','zimbabwe','etiopia','ethiopia'].includes(c))return 3.5;
  if(['marocco','morocco','tunisia','algeria','egitto','egypt','senegal','capo verde','cape verde'].includes(c))return 2;
  return 0;
 };
 const plausibleExploreDuration=(d,departure)=>{
  const minutes=Number(d.flight_duration),minHours=exploreMinDurationHours(d.country);
  if(!minHours||!Number.isFinite(minutes)||minutes<=0)return true;
  // Apply this sanity check only when the departure is a known European airport.
  const europeanOrigins=new Set(['PSA','FLR','BLQ','MXP','LIN','BGY','FCO','CIA','VCE','TSF','NAP','TRN','MAD','BCN','LHR','LGW','STN','LTN','LCY','CDG','ORY','BVA','AMS','BRU','CRL','BER','MUC','FRA','ZRH','GVA','VIE','PRG','WAW','KRK','BUD','ATH','LIS','OPO','DUB','CPH','ARN','BMA','OSL','HEL','IST','SAW']);
  const originCodes=String(departure||'').split(',');
  return !originCodes.some(code=>europeanOrigins.has(code.trim()))||minutes>=minHours*60;
 };
 const flightList=data=>[...(Array.isArray(data.best_flights)?data.best_flights:[]),...(Array.isArray(data.other_flights)?data.other_flights:[])].slice(0,8);
 function renderFlightResults(target,data){
  if(data.error){target.innerHTML='<div class="flight-message">'+escFlight(data.error)+(data.details?' · '+escFlight(data.details):'')+'</div>';return}
  const items=flightList(data);
  if(!items.length){target.innerHTML='<div class="flight-message">La ricerca è stata completata, ma il provider non ha restituito voli per questa combinazione. Prova un altro aeroporto o una data diversa.</div>';return}
  const link=data.search_metadata?.google_flights_url||'https://www.google.com/travel/flights';
  target.innerHTML=items.map((item,i)=>{
   const flights=Array.isArray(item.flights)?item.flights:[];
   const airlines=[...new Set(flights.map(f=>f.airline).filter(Boolean))].join(', ')||'Compagnia non indicata';
   const first=flights[0]||{},last=flights[flights.length-1]||{};
   const depart=first.departure_airport?.time||'',arrive=last.arrival_airport?.time||'';
   const stops=flights.length?Math.max(0,flights.length-1):null;
   const stopText=stops===null?'':stops===0?'Diretto':stops+' scali';
   const price=Number(item.price);
   return '<article class="flight-card"><h4>'+escFlight(airlines)+'</h4><div class="flight-price">'+(Number.isFinite(price)?price.toLocaleString('it-IT')+' €':'Prezzo da verificare')+'</div><div class="flight-meta">'+(depart&&arrive?escFlight(depart)+' → '+escFlight(arrive)+' · ':'')+(item.total_duration?escFlight(fmtDuration(item.total_duration))+' · ':'')+escFlight(stopText)+'</div><a class="flight-link" href="'+escFlight(link)+'" target="_blank" rel="noopener noreferrer">Apri e verifica su Google Flights ↗</a></article>';
  }).join('')+'<div class="flight-message">Risultati forniti da Google Flights tramite SerpApi. Prezzi, disponibilità, bagagli e condizioni vanno verificati sul sito del venditore.</div>';
 }
 function renderExploreResults(target,data,departure){
  const destinations=Array.isArray(data.destinations)?data.destinations:[];
  if(data.error){target.innerHTML='<div class="flight-message">'+escFlight(data.error)+'</div>';return}
  if(!destinations.length){target.innerHTML='<div class="flight-message">Non ho trovato mete con questi parametri. Prova un’altra partenza o date flessibili.</div>';return}
  const priced=destinations.filter(d=>d.flight_price!==null&&d.flight_price!==undefined&&String(d.flight_price).trim()!==''&&Number.isFinite(Number(d.flight_price))&&Number(d.flight_price)>0);
  const valid=priced.filter(d=>plausibleExploreDuration(d,departure));
  const rejected=priced.length-valid.length;
  if(!valid.length){
   target.innerHTML='<div class="flight-message">Il servizio ha restituito destinazioni, ma nessuna ha dati sufficientemente coerenti per essere classificata come offerta. Ho escluso '+rejected+' risultato/i con durata incompatibile con la distanza. Riprova più tardi o verifica direttamente Google Flights.</div>';
   return;
  }
  const sorted=valid.sort((a,b)=>Number(a.flight_price)-Number(b.flight_price));
  const items=sorted.slice(0,20);
  target.innerHTML='<div class="flight-explore-grid">'+items.map(d=>{
   const price=Number(d.flight_price),duration=d.flight_duration?fmtDuration(d.flight_duration):'',stops=Number.isFinite(Number(d.number_of_stops))?(Number(d.number_of_stops)===0?'Diretto':d.number_of_stops+' scali'):'';
   const href=d.link||d.serpapi_link||'https://www.google.com/travel/explore';
   return '<article class="flight-explore-card">'+(d.thumbnail?'<img loading="lazy" src="'+escFlight(d.thumbnail)+'" alt="">':'')+'<h4>'+escFlight(d.name||'Destinazione')+'</h4><div class="flight-explore-meta">'+escFlight(d.country||'')+'</div><div class="flight-explore-price">'+price.toLocaleString('it-IT')+' €</div><div class="flight-explore-meta">'+(duration?escFlight(duration)+' · ':'Durata non indicata · ')+escFlight(stops)+(d.start_date?' · '+escFlight(d.start_date):'')+'</div><a href="'+escFlight(href)+'" target="_blank" rel="noopener noreferrer">Verifica voli e date ↗</a></article>';
  }).join('')+'</div><div class="flight-message">Risultati ordinati per prezzo. '+(rejected?'Esclusi '+rejected+' risultati con durate palesemente incompatibili. ':'')+'Le tariffe e la disponibilità vanno sempre confermate dal venditore: questa lista non garantisce che siano tutte le mete più economiche.</div>';
 }
 async function exploreAnywhere(button){
  const panel=button.closest('.flight-search-panel'),origin=panel?.querySelector('[name="departure_city"]'),date=panel?.querySelector('[name="outbound_date"]'),ret=panel?.querySelector('[name="return_date"]'),adults=panel?.querySelector('[name="adults"]'),target=panel?.querySelector('[data-flight-results]');
  if(!origin||!target)return;
  let departure_id;
  try{departure_id=resolveCity(origin.value)}catch(e){target.innerHTML='<div class="flight-message">'+escFlight(e.message)+'</div>';origin.focus();return}
  const values={departure_id,adults:Number(adults?.value||1)};
  if(date?.value)values.outbound_date=date.value;
  if(ret?.value){if(!values.outbound_date||ret.value<values.outbound_date){target.innerHTML='<div class="flight-message">Per indicare il ritorno, scegli prima una data di partenza valida.</div>';return}values.return_date=ret.value}
  const old=button.textContent;button.disabled=true;button.textContent='Cerco le mete più convenienti…';target.innerHTML='<div class="flight-message">Sto cercando destinazioni in tutto il mondo. Attendi qualche secondo…</div>';
  try{const response=await fetch(WORKER+'/explore',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});const data=await response.json();if(!response.ok)throw new Error(data.error||'Ricerca destinazioni non disponibile');renderExploreResults(target,data,departure_id)}
  catch(error){target.innerHTML='<div class="flight-message">'+escFlight(error.message||'Errore durante la ricerca delle destinazioni.')+'</div>'}
  finally{button.disabled=false;button.textContent=old||'🌍 Ovunque · trova le mete più economiche'}
 }
 async function requestFlight(values,target){
  const response=await fetch(WORKER+'/search',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'Il servizio voli non ha completato la ricerca.');
  renderFlightResults(target,data);
 }
 async function searchFlight(form,button,target){
  const fd=new FormData(form),trip=String(fd.get('trip_type')||'one_way'),adults=Number(fd.get('adults')||1);
  button.disabled=true;const original=button.textContent;button.textContent='Ricerca in corso…';
  target.innerHTML='<div class="flight-message">Sto interrogando Google Flights. Attendi qualche secondo…</div>';
  try{
   if(trip==='multi_city'){
    const rows=[...form.querySelectorAll('[data-multi-leg]')];
    if(!rows.length)throw new Error('Aggiungi almeno una tratta.');
    for(let i=0;i<rows.length;i++){
     const row=rows[i],departure_id=resolveCity(row.querySelector('[data-multi-from]').value),arrival_id=resolveCity(row.querySelector('[data-multi-to]').value),outbound_date=row.querySelector('[data-multi-date]').value;
     if(!departure_id.split(',').every(code=>/^[A-Z]{3}$/.test(code))||!arrival_id.split(',').every(code=>/^[A-Z]{3}$/.test(code))||departure_id===arrival_id||!/^\d{4}-\d{2}-\d{2}$/.test(outbound_date))throw new Error('Controlla città e data della tratta '+(i+1)+'.');
    }
    target.innerHTML='';
    for(let i=0;i<rows.length;i++){
     const row=rows[i],departure_id=resolveCity(row.querySelector('[data-multi-from]').value),arrival_id=resolveCity(row.querySelector('[data-multi-to]').value),outbound_date=row.querySelector('[data-multi-date]').value;
     const section=document.createElement('section');section.className='flight-leg-results';section.innerHTML='<h4>Tratta '+(i+1)+': '+escFlight(departure_id)+' → '+escFlight(arrival_id)+'</h4><div class="flight-results-inner"></div>';target.appendChild(section);
     await requestFlight({departure_id,arrival_id,outbound_date,trip_type:'one_way',adults},section.querySelector('.flight-results-inner'));
    }
   }else{
    const departure_id=resolveCity(fd.get('departure_city')),arrival_id=resolveCity(fd.get('arrival_city')),outbound_date=String(fd.get('outbound_date')||''),return_date=String(fd.get('return_date')||'');
    if(!departure_id.split(',').every(code=>/^[A-Z]{3}$/.test(code))||!arrival_id.split(',').every(code=>/^[A-Z]{3}$/.test(code))||departure_id===arrival_id)throw new Error('Inserisci due città diverse presenti nell’elenco.');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(outbound_date))throw new Error('Seleziona una data di partenza valida.');
    if(trip==='round_trip'&&(!/^\d{4}-\d{2}-\d{2}$/.test(return_date)||return_date<outbound_date))throw new Error('Seleziona una data di ritorno successiva alla partenza.');
    const values={departure_id,arrival_id,outbound_date,trip_type:trip,adults};
    if(trip==='round_trip')values.return_date=return_date;
    await requestFlight(values,target);
   }
  }catch(error){target.innerHTML='<div class="flight-message">'+escFlight(error.message||'Errore di connessione al servizio voli.')+'</div>'}
  finally{button.disabled=false;button.textContent=original||'Cerca voli →'}
 }
 document.addEventListener('change',event=>{
  const select=event.target.closest('[data-trip-type]');if(!select)return;
  const form=select.closest('form'),single=form.querySelector('[data-single-flight]'),multi=form.querySelector('[data-multicity]'),ret=form.querySelector('[data-return-date]');
  const isMulti=select.value==='multi_city';single.hidden=isMulti;multi.hidden=!isMulti;ret.hidden=select.value!=='round_trip';
  single.querySelectorAll('input').forEach(input=>input.required=!isMulti&&(input.name!=='return_date'||select.value==='round_trip'));
  if(isMulti&&!form.querySelector('[data-multi-leg]'))form.querySelector('[data-multicity-legs]').insertAdjacentHTML('beforeend',multiLegMarkup());
 });
 function multiLegMarkup(){return '<div class="flight-fields" data-multi-leg><label>Città di partenza<input data-multi-from list="roam-airport-cities" placeholder="Pisa" autocomplete="off" required></label><label>Città di arrivo<input data-multi-to list="roam-airport-cities" placeholder="Madrid" autocomplete="off" required></label><label>Data<input data-multi-date type="date" required></label></div>'}
 document.addEventListener('click',event=>{
  const add=event.target.closest('[data-add-flight-leg]');if(!add)return;
  const form=add.closest('form'),box=form.querySelector('[data-multicity-legs]');box.insertAdjacentHTML('beforeend',multiLegMarkup());
 });
 document.addEventListener('click',event=>{const button=event.target.closest('[data-explore-anywhere]');if(button){event.preventDefault();exploreAnywhere(button)}});
 document.addEventListener('submit',event=>{
  const form=event.target.closest('[data-flight-search-form]');if(!form)return;
  event.preventDefault();const button=form.querySelector('button[type="submit"]'),target=form.querySelector('[data-flight-results]');
  if(button&&target)searchFlight(form,button,target);
 });
})();
