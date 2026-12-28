/* the owner's saved words and photos come from the database. if it is slow or asleep, the last ones seen here are used, then the ones in content.js */
window.SITE_DB=['https://mpvxmhxbvvewgdcmclyw.supabase.co','sb_publishable_qK9k3h-m7OK8diT8eVH-Gg_Uh00Ieb4'];
document.body.classList.add('wt');
(async()=>{let d=null;try{const r=await fetch(SITE_DB[0]+'/rest/v1/site_content?id=eq.1&select=data',{headers:{apikey:SITE_DB[1]},signal:AbortSignal.timeout(2600)});if(r.ok)d=(await r.json())[0]?.data;if(d)try{localStorage.setItem('ns-site',JSON.stringify(d))}catch{}}catch{}
if(!d)try{d=JSON.parse(localStorage.getItem('ns-site'))}catch{}
window.SITE_OWN=d||{};const s=document.createElement('script');s.src='main.js?v=6feb429b';s.onload=s.onerror=()=>document.body.classList.remove('wt');document.body.append(s)})();
