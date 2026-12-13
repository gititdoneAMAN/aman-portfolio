// Keep the desktop timeline and the mobile document on the same section URLs.
(() => {
  const compact=window.compactPortfolio;
  const $=q=>document.querySelector(q);
  const home=$('#home'),stage=$('#stage'),reader=$('.reader'),reach=$('#reach');
  const markers=Array.from(document.querySelectorAll('.waypoint'));
  const mark=id=>markers.find(el=>el.id===id);
  const nav=$('#menu'),links=Array.from(nav.children),story=links[0];
  const sectionNames=['about','experience','projects','interests','contact'];
  const cooler=$('#cooldown');
  let started=false, mobileLinks=[];
  // Reuse the same roles, project links and qualifications shown in Quick view.
  function copySection(id){
    const section=document.getElementById('text-'+id).cloneNode(true);
    section.removeAttribute('id');
    return section;
  }
  function buildReader(){
    const about=copySection('about');
    const profile=about.querySelector('.quick-profile');
    profile.querySelector('h2').textContent='About me';
    profile.querySelector('.quick-role').remove();
    profile.querySelector('.quick-links').remove();
    profile.querySelectorAll('p')[1].before(mark('skills'));
    const facts=about.querySelector('.facts');
    facts.prepend(mark('education'));
    facts.querySelector('ul').before(mark('problem-solving'));
    profile.querySelector('p:last-child').before(mark('open-source'));
    const interests=copySection('interests');
    interests.querySelector('#cooldown').remove();
    const buttons=document.createElement('div');
    buttons.className='interest-links';
    ['Barça 4-3-3','Games','Inference engineering'].forEach((name,i)=>{
      const button=document.createElement('button');
      button.setAttribute('aria-haspopup','dialog');
      button.textContent=name;
      button.onclick=()=>window.openHobby(i);
      buttons.append(button);
    });
    interests.append(buttons);
    const game=document.createElement('button');
    game.className='mobile-game';
    game.innerHTML='<svg><use href="#play-icon"/></svg>Play Star Catch';
    game.onclick=()=>window.openGame();
    interests.append(game);
    reader.replaceChildren(mark('story'),mark('about'),about,
      mark('experience'),copySection('experience'),mark('projects'),copySection('projects'),
      mark('interests'),interests,mark('contact'));
  }
  function indicateSection(){
    if(!compact.matches)return;
    const current=scrollY+innerHeight>=document.documentElement.scrollHeight-5
      ?'contact':sectionNames.findLast(id=>mark(id).getBoundingClientRect().top<innerHeight*.32);
    for(const link of mobileLinks){
      if(link.hash==='#'+current)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  function startPC(){
    if(started)return;
    started=true;
    // Neither the Three.js bundle nor its monitor graphics are requested on phones.
    for(const file of ['display.js','rig.js']){
      const script=document.createElement('script');
      script.async=false;
      script.src=file;
      document.head.append(script);
    }
  }
  function configure(){
    const mobile=compact.matches;
    document.documentElement.classList.toggle('reader-mode',mobile);
    links.forEach(a=>a.removeAttribute('aria-current'));
    if(mobile){
      window.portfolioBoot?.finish();
      home.style.removeProperty('height');
      home.setAttribute('aria-label','Portfolio');
      for(const node of [$('.intro'),reach]){
        node.inert=false;node.style.removeProperty('opacity');node.style.removeProperty('translate');
      }
      for(const node of [$('.base'),$('.explorer'),$('.chapter-labels'),$('#inspection')])node.inert=true;
      buildReader();
      reader.hidden=false;
      story.href='#interests';story.textContent='Interests';
      mobileLinks=[links[1],links[3],links[2],story,links[4]];
      nav.replaceChildren(...mobileLinks);
      $('.skip').href='#about';$('.skip').textContent='Skip to portfolio';
      cooler.textContent='Explore interests';
      const target=markers.find(el=>'#'+el.id===location.hash);
      if(target)target.scrollIntoView({behavior:'instant',block:'start'});
      indicateSection();
    }else{
      reader.hidden=true;
      home.setAttribute('aria-label','Interactive portfolio');
      home.insertBefore(markers.reduce((frag,m)=>{frag.append(m);return frag},document.createDocumentFragment()),stage);
      reader.replaceChildren();
      story.href='#story';story.textContent='My story';nav.replaceChildren(...links);
      $('.skip').textContent='Skip to chapters';
      cooler.innerHTML='<svg><use href="#layers"/></svg>Explore the cooling system';
      startPC();
    }
    window.dispatchEvent(new Event('portfolio-layout'));
  }
  cooler.addEventListener('click',()=>{
    if(compact.matches)requestAnimationFrame(()=>mark('interests').scrollIntoView());
  });
  window.addEventListener('scroll',indicateSection,{passive:true});
  compact.addEventListener('change',configure);
  configure();
})();