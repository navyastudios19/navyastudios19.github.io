/* the website always gets a laptop's width here; a narrower screen shows it scaled down to fit */
const W=1280,f=document.getElementById('s'),fit=()=>{const k=Math.min(1,innerWidth/W);f.style.width=innerWidth/k+'px';f.style.height=innerHeight/k+'px';f.style.transform=k<1?`scale(${k})`:'none'};
fit();addEventListener('resize',fit);f.src='/'+location.hash;
