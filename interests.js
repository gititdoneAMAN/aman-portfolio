// The three cooler fans open distinct, self-contained blueprint illustrations.
(() => {
  const dialog=document.getElementById('hobby');
  const $=s=>dialog.querySelector(s);
  const art=$('.hobby-art'),options=$('.hobby-options'),note=$('.hobby-note');
  const navy='#00206b',ink='#f4f8ff',light='#94bcff';
  const line=(d,color=ink,width=2)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'"/>';
  const repeats=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function svg(label,body){
    art.innerHTML='<svg role="img" aria-label="'+label+'" viewBox="0 0 660 320">'+body+'</svg>';
  }
  function formation(n){
    const squad=[
      [[60,160,'GK']],
      [[170,49,'LB'],[153,121,'CB'],[153,199,'CB'],[170,271,'RB']],
      [[296,160,'DM'],[383,84,'CM'],[383,236,'CM']],
      [[521,46,'LW'],[564,160,'ST'],[521,274,'RW']]
    ];
    const field='<rect x="25" y="14" width="610" height="292"/><circle cx="330" cy="160" r="48"/><circle cx="330" cy="160" r="2"/>'+
      line('M330 14V306 M25 69H119V251H25 M25 117H60V203H25 M119 128Q147 160 119 192 M25 133H10V187H25 M635 69H541V251H635 M635 117H600V203H635 M541 128Q513 160 541 192 M635 133H650V187H635',light);
    const routes=['M170 49L153 121V199L170 271','M296 160L383 84V236Z','M521 46L564 160L521 274'];
    let body='<g stroke="'+light+'" fill="none" opacity=".65">'+field+'</g>';
    body+='<path d="'+routes[n]+'" stroke="'+ink+'" stroke-width="2.4" fill="none" stroke-dasharray="6 6"/>';
    squad.forEach((row,k)=>row.forEach(([x,y,role])=>{
      const on=k===n+1;
      body+='<g transform="translate('+x+' '+y+')"><circle r="21" stroke="'+ink+'" fill="'+(on?ink:navy)+'"/><text y="6" text-anchor="middle" font-size="18" font-weight="600" fill="'+(on?navy:ink)+'">'+role+'</text></g>';
    }));
    svg('A 4-3-3 football pitch with one goalkeeper, four defenders, three midfielders and three forwards',body);
    note.textContent=[
      'The two centre-backs protect the middle. The full-backs can move wide to give the midfield a passing option.',
      'One midfielder sits deeper than the other two. That triangle gives the player on the ball two short passing options.',
      'The wingers stretch the pitch. The centre-forward can drop into the gap or make a run behind the defence.'
    ][n];
  }
  function desert(){
    function cactus(x,y,k){
      return '<g transform="translate('+x+' '+y+') scale('+k+')"><path fill="#001448" stroke="'+light+'" d="M-5 0V-52Q-35-50-35-72V-99Q-29-107-24-99V-76Q-24-65-5-66V-135Q2-147 9-135V-86Q29-82 29-94V-116Q36-125 40-116V-92Q40-68 9-72V0Z"/>'+line('M1-4V-129 M-30-96V-77 M34-111V-91',light,1.1)+'</g>';
    }
    return '<circle cx="412" cy="126" r="77" fill="'+ink+'"/>'+
      repeats(8,i=>line('M315 '+(128+i*8)+'h195',navy,i*.8+1))+
      line('M35 59H210M95 67H302M32 73H153M391 85H555M490 75H653',light,2)+
      '<path d="M0 163L78 147L99 116L117 108L128 69L187 69L192 93L208 95L216 136L267 162L301 164L318 147L326 112H348L359 155L412 178L472 174L516 140L529 105H583L603 148L660 160V320H0Z" fill="#28589e" stroke="'+light+'"/>'+
      repeats(13,i=>line('M'+(129+i*4)+' 75l-3 '+(25+(i*13%57)),navy,2))+
      '<path d="M0 130L67 142L91 165L159 188L234 166L291 192L390 204L462 186L555 164L597 170L660 141V320H0Z" fill="#0c3576" stroke="'+light+'"/>'+
      '<path d="M0 222Q138 197 257 225L434 208Q553 196 660 216V320H0Z" fill="#001448" stroke="'+ink+'"/>'+
      line('M281 212Q515 216 407 239Q235 274 227 320 M290 217Q492 221 400 235Q167 264 96 320',light)+
      repeats(25,i=>line('M'+(i*241%633)+' '+(235+i*13%77)+'h'+(6+i*7%39),light,1.3))+
      cactus(96,249,1.15)+cactus(553,249,.62)+cactus(592,279,1.3)+
      line('M255 67l12 5 12-5M280 51l11 4 12-5M271 92l8 4 8-4',navy,3);
  }
  function coast(){
    function palm(x,y,k){
      const leaf='M0 0Q27-44 81-16L68-14L58-18L61-12L50-11L43-16L44-10L29-11Q14-9 0 0Z';
      return '<g transform="translate('+x+' '+y+') scale('+k+')"><path fill="#001448" stroke="'+light+'" d="M-9 0Q24-96 0-181L6-181Q34-88 7 0Z"/><g transform="translate(0 -178)">'+repeats(8,i=>'<path d="'+leaf+'" transform="rotate('+(i*42-13)+')" fill="#001448" stroke="'+light+'" stroke-width=".8"/>')+'</g></g>';
    }
    return '<circle cx="302" cy="135" r="91" fill="'+ink+'"/>'+
      repeats(11,i=>line('M204 '+(111+i*9)+'h199',navy,1+i*.55))+
      line('M20 133H198M83 123H151M350 86H532M477 93H601',light)+
      repeats(19,i=>{
        const x=i*37-4,h=33+(i*83)%118;
        return '<g transform="translate('+x+' '+(222-h)+')"><path fill="#174285" stroke="'+light+'" d="M0 '+h+'V0H31V'+h+'"/>'+line('M4 -1v-6h17v6M8 -6v-13',light,1.4)+repeats(Math.floor(h/10),j=>line('M4 '+(j*10+6)+'h9m3 0h10',j%3?light:ink,3))+'</g>';
      })+
      '<path d="M0 213H660V320H0Z" fill="#001853"/>'+
      repeats(63,i=>line('M'+(i*187%651)+' '+(219+i*17%92)+'h'+(7+i*21%41),[light,'#3368aa',ink][i%3],2))+
      line('M0 210H660M0 215H660',ink,3)+palm(103,315,1.24)+palm(156,302,.82)+palm(512,311,.91)+palm(589,319,1.23);
  }
  function games(n){
    const title=n?'Grand Theft Auto VI':'Red Dead Redemption 2';
    svg(n?'A palm-lined city waterfront at sunset':'A desert trail through sandstone mesas',n?coast():desert());
    note.textContent=title;
  }
  function batching(n){
    const size=2**n,count=8/size;
    let body='<g fill="'+ink+'" font-size="23" font-weight="600"><text x="36" y="51">8 requests</text><text x="624" y="51" text-anchor="end">'+count+(count===1?' batch':' batches')+'</text></g>';
    body+=repeats(8,i=>'<rect x="'+(41+74*i)+'" y="82" width="56" height="48" stroke="'+light+'" fill="'+navy+'"/><text x="'+(69+74*i)+'" y="113" fill="'+ink+'" font-size="21" text-anchor="middle">0'+(i+1)+'</text>');
    for(let i=0;i<count;i++){
      const x=33+i*74*size,mid=x+37*size;
      for(let j=0;j<size;j++)body+=line('M'+(x+36+74*j)+' 133V149L'+mid+' 199V221',light,1.9);
      body+='<rect x="'+(x+5)+'" y="222" width="'+(size*74-10)+'" height="56" fill="'+ink+'"/><text x="'+mid+'" y="258" font-size="23" font-weight="600" text-anchor="middle" fill="'+navy+'">'+(size>1?size+'×':'1')+'</text>';
    }
    svg('Eight requests grouped into '+count+' batches of '+size,body);
    note.textContent=[
      'One request at a time. Each can start as soon as the model is free, but the model does eight separate runs.',
      'Pair the requests and the model handles eight inputs in four runs. The first request may have to wait for a partner.',
      'Four inputs per batch means two runs. I’m exploring how the time spent filling a batch affects the first response.',
      'All eight inputs travel together. This takes one run, but waiting for every input can delay the earliest request.'
    ][n];
  }
  const views=[
    ['FC Barcelona · 4-3-3','Choose a line of the formation',['Defence','Midfield','Attack'],1,formation],
    ['My game shelf','Choose a game',['RDR2','GTA 6'],0,games],
    ['Inference engineering','Requests per batch',['1','2','4','8'],1,batching]
  ];
  window.openHobby=index=>{
    const [title,label,buttons,start,render]=views[index];
    $('#hobby-title').textContent=title;
    options.replaceChildren();
    options.setAttribute('aria-label',label);
    dialog.dataset.hobby=['football','games','learning'][index];
    function select(n){
      Array.from(options.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)));
      render(n);
    }
    buttons.forEach((name,i)=>{
      const b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);options.append(b);
    });
    select(start);dialog.showModal();dialog.scrollTop=0;$('.close').focus({preventScroll:true});
  };
  $('.close').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  };
})();