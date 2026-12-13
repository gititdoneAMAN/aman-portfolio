// A two-tone alpine night landscape shared by the display and Star Catch.
(() => {
  const surface=document.createElement('canvas');
  surface.width=240;surface.height=135;
  const g=surface.getContext('2d');
  const snow='#f4f8ff', sky='#001853', ice='#8db4ec';
  let seed=511;
  function rand(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
  function dot(x,y,c,w=1,h=1){
    g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),w,h);
  }
  function disc(cx,cy,r,c){
    for(let y=-r;y<=r;y++){
      const dx=Math.round(Math.sqrt(r*r-y*y));dot(cx-dx,cy+y,c,2*dx+1);
    }
  }
  const tones=['#000f3c','#00144e','#001a5b','#00206b','#052b79','#123d89','#27549b','#4270b4','#719fda','#a8c7f5','#d9e9ff'];
  tones.forEach((c,i)=>dot(0,i*8,c,240,9));
  for(let i=0;i<145;i++)dot(rand(240),rand(63),tones[5+rand(6)]);
  for(let i=0;i<14;i++){let x=rand(240),y=rand(55);dot(x-1,y,ice,3);dot(x,y-1,snow,1,3)}
  for(let i=0;i<27;i++)dot(58+i,28-i*.38,i<8?snow:ice);
  disc(147,44,24,'#5e87c3');disc(147,44,22,'#bbd6ff');disc(147,44,20,snow);
  for(let i=0;i<21;i++){
    let x=rand(240),y=39+rand(32);
    dot(x,y,'#a9c6f6',rand(38)+6);dot(x-2,y+2,ice,rand(24)+4);
  }
  function ridge(points,base,light){
    let last=0,offset=0;
    for(let i=1;i<points.length;i++){
      let [x,y]=points[i-1],[x2,y2]=points[i];
      for(let k=x;k<x2;k++){
        offset=Math.round(.68*offset+rand(3)-1);
        const top=Math.round(y+(k-x)/(x2-x)*(y2-y))+offset;
        dot(k,top,base,1,98-top);
        const n=rand(4)+(y2>y?5:0)+Math.max(0,Math.floor((63-top)/2));
        for(let j=0;j<n;j++)if(j===0||rand(n)>j*.86)dot(k,top+j,light);
        if(y2>y&&rand(4)===0)dot(k,top+n,light,1,rand(5));
        last=top;
      }
    }
  }
  ridge([[0,52],[19,42],[62,61],[79,50],[111,70],[139,61],[171,71],[208,37],[240,51]],'#547bb9','#daeaff');
  ridge([[0,38],[26,60],[54,45],[71,55],[91,40],[114,67],[134,76],[166,62],[183,71],[214,48],[240,42]],'#1e488e','#a8c9fb');
  ridge([[0,48],[47,64],[63,59],[105,79],[146,90],[185,74],[220,65],[240,42]],'#0d3279','#6189c3');
  function pine(x,y,h,c){
    dot(x,y-h,c,1,h);
    for(let j=3;j<h-2;j++){
      let w=Math.floor(j*.195*(.8+rand(7)/10));
      dot(x-w,y-h+j,c,w*2+1);
      if(j%4<2)dot(x-w-1,y-h+j+1,c,w*2+3);
    }
  }
  for(let x=0;x<240;x++){
    let z=Math.floor(Math.abs(x-141)*.15);dot(x,94-z,sky,1,7+z);
    if(rand(3)===0)pine(x,96-z,4+rand(z+4),sky);
  }
  dot(0,98,'#164087',240,37);
  for(let i=0;i<340;i++){
    let x=rand(240),y=98+rand(37);
    dot(x,y,tones[4+rand(4)],rand(14)+1);
  }
  for(let i=0;i<84;i++){
    let y=rand(37);dot(135-y/3+rand(18+y*.62),98+y,tones[8+rand(3)],2+rand(12));
  }
  for(let x=0;x<240;x++){
    const y=Math.round(132-Math.abs(x-130)*.23)+rand(3);
    dot(x,y,sky,1,136-y);
    if((x<93||x>190)&&rand(3)!==0)pine(x,y,5+rand(24),sky);
  }
  for(const [x,h] of [[1,91],[17,73],[35,67],[58,42],[76,24],[214,47],[236,86]])pine(x,126,h,'#000e37');
  window.nightScene=surface;

  const dialog=document.querySelector('dialog'), play=document.querySelector('#play'), screen=dialog.querySelector('canvas');
  const ctx=screen.getContext('2d'), status=document.querySelector('#game-status');
  ctx.imageSmoothingEnabled=false;
  const pressed=new Set();
  let x=235,y=223,t=30,score=0,stars=[],mode='ready',last=0,next=0,frame;
  function draw(){
    ctx.drawImage(surface,0,0,480,270);
    ctx.fillStyle='rgba(0,21,76,.62)';ctx.fillRect(0,0,480,270);
    ctx.textAlign='center';ctx.fillStyle=snow;ctx.font='600 21px Chakra, monospace';
    ctx.fillText('Stars  '+score,63,29);ctx.fillText(Math.ceil(t)+'s',431,29);
    ctx.font='30px monospace';
    stars.forEach(s=>ctx.fillText('✦',s.x,s.y+9));
    ctx.beginPath();ctx.moveTo(x,y-15);ctx.lineTo(x+16,y+11);ctx.lineTo(x,y+6);ctx.lineTo(x-16,y+11);ctx.closePath();ctx.fill();
    if(mode!=='running'){
      ctx.fillStyle='#00206bec';ctx.fillRect(0,105,480,60);ctx.fillStyle=snow;ctx.font='600 29px Chakra, monospace';
      ctx.fillText(mode==='ready'?'Ready to launch':mode==='done'?score+' stars collected':'Paused',240,145);
    }
  }
  function bound(){x=Math.min(464,Math.max(x,16));y=Math.min(254,Math.max(y,50))}
  function state(m){
    mode=m;pressed.clear();cancelAnimationFrame(frame);last=0;
    play.textContent={ready:'Start game',running:'Pause',paused:'Resume',done:'Play again'}[m];
    status.textContent=m==='done'?score+' stars':'';
    draw();
    if(m==='running')frame=requestAnimationFrame(update);
  }
  function update(now){
    if(mode!=='running')return;
    const dt=last?Math.min((now-last)/1000,.08):0;
    last=now;t=Math.max(0,t-dt);
    x+=dt*300*(pressed.has('ArrowRight')-pressed.has('ArrowLeft'));
    y+=dt*260*(pressed.has('ArrowDown')-pressed.has('ArrowUp'));bound();
    next-=dt;
    if(next<=0){stars.push({x:20+Math.random()*440,y:-5});next=.55+t*.01}
    stars=stars.filter(s=>{
      s.y+=dt*(152-t*2);
      if(Math.abs(x-s.x)<23&&Math.abs(y-s.y)<21){score++;window.chime(784,988);return false}
      return s.y<284;
    });
    if(t<=0){state('done');window.chime(523,440,330);return}
    draw();frame=requestAnimationFrame(update);
  }
  function reset(){stars=[];score=next=0;t=30;x=235;y=223}
  play.onclick=()=>{
    if(mode==='done')reset();
    state(mode==='running'?'paused':'running');window.chime(440,660);
  };
  window.openGame=()=>{reset();dialog.showModal();state('ready');play.focus()};
  document.querySelector('.controls').onclick=window.openGame;
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.onclose=()=>state('ready');
  dialog.onclick=e=>{
    const b=dialog.getBoundingClientRect();
    if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close();
  };
  window.addEventListener('keydown',e=>{
    if(!dialog.open||!e.key.startsWith('Arrow'))return;
    e.preventDefault();pressed.add(e.key);
  });
  window.addEventListener('keyup',e=>pressed.delete(e.key));
  window.addEventListener('blur',()=>{if(mode==='running')state('paused')});
  screen.onpointerdown=e=>{screen.setPointerCapture(e.pointerId);if(mode!=='running')play.click();move(e)};
  screen.onpointermove=e=>{if(screen.hasPointerCapture(e.pointerId))move(e)};
  function move(e){
    const b=screen.getBoundingClientRect();
    x=(e.clientX-b.x)*480/b.width;y=(e.clientY-b.y)*270/b.height;bound();
  }
})();