// First screen: hold the bridge photo for a short scroll while the drawn reinforcement fades in.
// Without this script, or with reduced motion, the first screen is the plain photo.
(()=>{
const journey=document.querySelector(".journey"),first=journey.querySelector(".first"),hero=journey.querySelector(".hero"),steel=journey.querySelector(".steel"),nav=document.querySelector(".nav");
const ok=matchMedia("(prefers-reduced-motion:no-preference) and (min-height:480px)");
let queued=false,ready=false;
function draw(){
  queued=false;
  const navH=nav.offsetHeight,heroH=hero.offsetHeight;
  const pin=Math.min(navH,innerHeight-heroH); // a first screen taller than the window scrolls to its end, then holds
  first.style.setProperty("--pin",pin+"px");
  const travel=journey.offsetHeight-first.offsetHeight;
  const t=ok.matches&&ready&&travel>0?Math.min(1,Math.max(0,(pin-journey.getBoundingClientRect().top)/(travel*.75))):0;
  hero.style.setProperty("--p",(t*t*(3-2*t)).toFixed(3));
}
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(draw)}};
function setup(){
  journey.classList.toggle("live",ok.matches);
  if(ok.matches&&!steel.src){steel.onload=()=>{ready=true;ask()};steel.src="img/bridge-rebar.webp"}
  ask();
}
addEventListener("scroll",ask,{passive:true});
addEventListener("resize",ask);
new ResizeObserver(ask).observe(hero);
ok.addEventListener("change",setup);
setup();
})();
