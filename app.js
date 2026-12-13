(() => {
  const $ = s => document.querySelector(s);
  const audio = $('.audio');
  let soundOn = false, context;
  window.chime = (...tones) => {
    if (!soundOn || !context) return;
    if (context.state === 'suspended') context.resume();
    tones.forEach((tone,i)=>{
      const t = context.currentTime + i*.085;
      const osc = context.createOscillator(), volume = context.createGain();
      osc.type='square';
      osc.frequency.value=tone;
      volume.gain.setValueAtTime(.025,t);
      volume.gain.exponentialRampToValueAtTime(.0001,t+.12);
      osc.connect(volume).connect(context.destination);
      osc.start(t); osc.stop(t+.13);
    });
  };
  audio.onclick = () => {
    context ??= new AudioContext();
    soundOn = !soundOn;
    audio.setAttribute('aria-pressed',String(soundOn));
    audio.title=soundOn?'Turn sound off':'Turn sound on';
    $('use[href="#mute"],use[href="#sound"]').setAttribute('href',soundOn?'#sound':'#mute');
    window.chime(392,523,784);
  };
  const menu = $('.hamburger');
  const setMenu = open => {
    document.body.classList.toggle('menu-open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close menu':'Open menu');
    
  };
  const menuOpen = () => menu.getAttribute('aria-expanded') === 'true';
  menu.onclick=()=>setMenu(!menuOpen());
  document.addEventListener('click', e=>{
    if(!e.target.closest('header')||e.target.closest('a'))setMenu(false);
    if(e.target.closest('a'))window.chime(494,659);
  });
  window.addEventListener('resize',()=>{if(innerWidth>760)setMenu(false)});
  const overview=$('#overview');
  const bar=overview.querySelector('.overview-top');
  const jumps=Array.from(overview.querySelectorAll('[data-section]'));
  const targets=jumps.map(b=>document.getElementById('text-'+b.dataset.section));
  function updateSection(){
    const top=overview.scrollTop+bar.offsetHeight+6;
    let active=Math.max(0,targets.findLastIndex(el=>el.offsetTop<=top));
    if(overview.scrollTop>0&&overview.scrollTop+overview.clientHeight>=overview.scrollHeight-2)active=targets.length-1;
    jumps.forEach((b,i)=>{
      if(i===active)b.setAttribute('aria-current','location');
      else b.removeAttribute('aria-current');
    });
  }
  function showSection(fragment){
    const section=fragment&&document.getElementById('text-'+fragment);
    overview.scrollTop=section?Math.max(0,section.offsetTop-bar.offsetHeight):0;
    updateSection();
  }
  window.textView=(fragment='')=>{
    window.portfolioBoot?.finish();
    setMenu(false);
    if(!overview.open)overview.showModal();
    showSection(fragment);
  };
  document.querySelectorAll('.quick-open,.read-all').forEach(b=>b.onclick=()=>window.textView());
  jumps.forEach(b=>b.onclick=()=>showSection(b.dataset.section));
  overview.addEventListener('scroll',updateSection,{passive:true});
  window.addEventListener('resize',()=>{if(overview.open)updateSection()});
  overview.querySelector('.close').onclick=()=>overview.close();
  overview.addEventListener('click',e=>{
    if(e.target.closest('a[href^="#"],#cooldown'))overview.close();
    if(e.target===overview){
      const r=overview.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)overview.close();
    }
  });
  function openQuickLink(){if(location.hash==='#quick-view')window.textView()}
  overview.addEventListener('close',()=>{
    if(location.hash==='#quick-view')history.replaceState(history.state,'',location.pathname+location.search);
  });
  window.addEventListener('hashchange',openQuickLink);
  openQuickLink();
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
    if(e.key==='Escape'&&menuOpen()){setMenu(false);menu.focus();e.stopImmediatePropagation()}
    if(e.key.toLowerCase()==='m')audio.click();
  });
  let clear;
  $('#copy').onclick=async()=>{
    const email=$('.mail-row a'), result=$('.mail-row output');
    try{await navigator.clipboard.writeText(email.textContent);result.textContent='Copied!';window.pcDisplay?.feedback('EMAIL COPIED')}
    catch{
      const range = document.createRange();
      range.selectNodeContents(email);
      const selected = window.getSelection();
      selected.removeAllRanges();selected.addRange(range);
      result.textContent='Email selected';window.pcDisplay?.feedback('EMAIL SELECTED');
    }
    clearTimeout(clear);clear=setTimeout(()=>result.textContent='',2500);
  };
})();