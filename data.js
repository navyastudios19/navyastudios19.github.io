/* asks for the owner's saved words and photos at once, while the page is still coming */
window.SITE_DB=['https://mpvxmhxbvvewgdcmclyw.supabase.co','sb_publishable_qK9k3h-m7OK8diT8eVH-Gg_Uh00Ieb4'];
window.SITE_GET=fetch(SITE_DB[0]+'/rest/v1/site_content?id=eq.1&select=data',{headers:{apikey:SITE_DB[1]},signal:AbortSignal.timeout(12000)}).then(r=>r.ok?r.json():[]).then(x=>x[0]?.data||null).catch(()=>null);
