window.SITE_DB=['https://mpvxmhxbvvewgdcmclyw.supabase.co','sb_publishable_qK9k3h-m7OK8diT8eVH-Gg_Uh00Ieb4'];
/* the page never waits long: if the database is slow, the words last seen on this phone are used, then the ones in content.js */
document.body.classList.add('wt');
(async()=>{const edit=new URLSearchParams(location.search).has('edit');let c=null;try{c=JSON.parse(localStorage.getItem('ns-site'))}catch{}
for(let n=0;!window.SITE_GET&&n<30;n++)await new Promise(r=>setTimeout(r,40));const get=window.SITE_GET||Promise.resolve(null);get.then(d=>{if(d)try{localStorage.setItem('ns-site',JSON.stringify(d))}catch{}});
window.SITE_OWN=await Promise.race([get,new Promise(r=>setTimeout(r,edit?12000:c?500:1300,null))])||c||{};
const s=document.createElement('script');s.src='main.js?v=af64442f';s.onload=s.onerror=()=>document.body.classList.remove('wt');document.body.append(s)})();
