// Select the reading layout before the first paint, even when the intro is skipped.
(() => {
  const compact=window.compactPortfolio=matchMedia('(max-width: 960px), (max-width: 1100px) and (pointer: coarse), (max-aspect-ratio: 9/10)');
  document.documentElement.classList.toggle('reader-mode',compact.matches);
  if(compact.matches)return;
  const intro=document.querySelector('.boot');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches || location.hash || scrollY || performance.getEntriesByType('navigation')[0]?.type==='back_forward')return;
  const key='aman-portfolio:boot-seen',revision='2';
  function firstVisit(){
    for(const name of ['localStorage','sessionStorage']){
      try{
        const store=window[name];
        if(store.getItem(key)===revision)return false;
        store.setItem(key,revision);
        return true;
      }catch{/* Restricted storage is optional. */}
    }
    return false;
  }
  if(!firstVisit())return;
  const controller=new AbortController();
  const signal=controller.signal;
  const start=performance.now();
  const timer=setTimeout(finish,4600);
  function finish(){
    if(signal.aborted)return;
    controller.abort();
    clearTimeout(timer);
    intro.hidden=true;
    delete window.portfolioBoot;
    window.dispatchEvent(new Event('paint-rig'));
  }
  // The renderer uses the same clock for the fans and monitor.
  window.portfolioBoot={start,finish};
  intro.hidden=false;
  for(const event of ['click','wheel','scroll','keydown','pagehide']){
    window.addEventListener(event,finish,{capture:true,passive:true,signal});
  }
  motion.addEventListener('change',finish,{signal});
  compact.addEventListener('change',finish,{signal});
})();