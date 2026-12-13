// The 3D monitor uses a local canvas. Landscape pixels are drawn once per time of day.
(() => {
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  canvas.width=720;canvas.height=320;ctx.imageSmoothingEnabled=false;
  const image=document.createElement('canvas'),g=image.getContext('2d');
  image.width=240;image.height=135;
  const colors=['#000e37','#001853','#00206b','#0b3274','#19478a','#265ba1','#4270b4','#6390cd','#87afe9','#a8c9fb','#d6e9ff','#f4f8ff'];
  const motion=matchMedia('(prefers-reduced-motion:reduce)');
  let seed,period='',contact=false,visible=true,notice='',restore,starTimer;
  function rand(n){seed=seed*16807%2147483647;return Math.floor(n*seed/2147483647)}
  function dot(x,y,c,w=1,h=1){g.fillStyle=colors[c];g.fillRect(Math.floor(x),Math.floor(y),w,h)}
  function sky(tones,height){
    tones.forEach((color,i)=>dot(0,i*height,color,240,height+1));
  }
  function sun(x,y,r){
    for(let a=2;a>=0;a--){
      const radius=r+a*3;
      for(let i=-radius;i<=radius;i++){
        const width=Math.floor(Math.sqrt(radius*radius-i*i));
        dot(x-width,y+i,11-a,2*width+1);
      }
    }
  }
  function clouds(c,count,from,band){
    for(let i=0;i<count;i++){
      const x=rand(254)-12,y=from+rand(band),size=rand(30)+14;
      dot(x,y,c,size,2);
      for(let j=0;j<5;j++){
        const h=rand(5)+1;
        dot(x+rand(size-8),y-h,c,rand(11)+4,h+1);
      }
      dot(x+rand(13),y+4,c,rand(20)+4);
    }
  }
  function birds(x,y){
    for(const [u,v] of [[0,0],[12,-8],[24,-2],[29,-11],[8,9]]){
      dot(x+u,y+v,1,2);dot(x+u-2,y+v-1,1,2);dot(x+u+2,y+v-1,1,2);
    }
  }
  function ridge(heights,c,light=0){
    const unit=240/(heights.length-1);
    let jitter=0;
    for(let x=0;x<240;x++){
      const i=Math.floor(x/unit),rise=heights[i+1]-heights[i];
      jitter=Math.round(jitter*.58+rand(3)-1);
      const y=Math.round(heights[i]+rise*(x/unit-i))+jitter;
      dot(x,y,c,1,135-y);
      if(light){
        const n=Math.max(0,Math.round((72-y)*.33))+rand(5);
        for(let j=0;j<n;j++)if(rand(n)>j*.9)dot(x,y+j,rise>0?light:light-2);
      }
    }
  }
  function pine(x,y,h,c){
    dot(x,y-h,c,1,h);
    for(let j=2;j<h-3;j++){
      const width=Math.floor(j*.185*(.73+rand(6)/10));
      dot(x-width,y-h+j,c,width*2+1);
    }
  }
  function lake(start,reflection){
    dot(0,start,6,240,135-start);
    for(let i=0;i<500;i++)dot(rand(240),start+rand(135-start),3+rand(5),2+rand(18));
    for(let i=0;i<108;i++){
      const y=rand(135-start);
      dot(reflection-21+y*.28+rand(28-y*.25),start+y,8+rand(4),rand(14)+3);
    }
  }
  function morning(){
    sky([5,6,7,8,9,10],16);sun(155,56,28);clouds(10,8,6,27);
    ridge([69,43,59,35,53,64,55,68,54,40,52,26,47],7,11);
    ridge([42,57,38,65,78,74,87,65,59,76,54],5,10);
    ridge([51,67,64,91,77,97,82,69,73,55],3,7);
    for(let j=0;j<33;j++)dot(rand(214),79+rand(23),8,6+rand(43));
    ridge([69,91,86,96,109,104,91,89,79],2);
    for(let x=0;x<240;x+=2+rand(4))pine(x,134,12+rand(21)+Math.abs(123-x)*.32,1);
    for(const [x,h] of [[7,85],[29,64],[49,49],[72,45],[194,55],[218,84],[237,95]])pine(x,135,h,0);
    birds(95,26);
  }
  function city(){
    sky([4,5,6,7,8,9,10],16);sun(73,34,17);clouds(11,14,5,49);
    ridge([70,58,76,57,83,53,73,60,76,54,69],7);
    function block(x,y,w,c){
      dot(x,y,c,w,110-y);dot(x,y,c+2,Math.ceil(w*.23),110-y);
      dot(x,y,c+4,w);dot(x+2,y-3,c,Math.max(2,w-4),3);
      if(rand(2))dot(x+3,y-8,c,1,8);
      for(let j=y+3;j<105;j+=4)for(let k=x+Math.floor(w*.28);k<x+w-2;k+=3)
        if(rand(5))dot(k,j,rand(4)?c+2:c+5,2,2);
    }
    for(let x=-3;x<240;x+=5+rand(6))block(x,64+rand(24),8+rand(10),5);
    for(let x=0;x<240;x+=10+rand(7))block(x,46+rand(47),12+rand(9),3);
    block(141,27,17,2);block(145,18,8,3);dot(149,5,1,1,17);
    block(24,35,21,3);block(190,36,14,2);
    for(let x=-5;x<240;x+=16+rand(10))block(x,75+rand(19),21+rand(13),1);
    lake(107,73);
    // Elevated railway and a four-car train.
    for(let x=6;x<240;x+=31){dot(x,108,0,4,27);dot(x-3,108,0,10,5)}
    dot(0,104,0,240,5);dot(0,104,8,240);
    for(let i=0;i<4;i++){
      const x=59+29*i;
      dot(x,96,10,28,8);dot(x,101,5,28,2);dot(x+3,94,9,17,2);
      for(let j=0;j<4;j++)dot(x+2+j*6,97,1,5,3);
    }
    birds(100,22);
  }
  function evening(){
    sky([1,2,3,4,5,6,7,8,9],11);
    for(let i=0;i<48;i++)dot(rand(240),rand(32),7+rand(4));
    sun(105,70,29);clouds(6,10,23,24);
    for(let i=0;i<18;i++)dot(rand(204),53+rand(31),7+rand(3),8+rand(41));
    ridge([59,71,67,82,76,88,74,71,53,64,57],4);
    ridge([68,82,79,89,91,93,86,77,69],2);
    lake(90,105);
    birds(155,34);
    // A sailing boat and its reflection in the lake.
    dot(161,72,0,1,39);
    for(let i=0;i<31;i++){
      const w=Math.floor(i*.53);
      dot(160-w,76+i,10,w);if(i>7)dot(163,76+i,1,Math.floor((i-7)*.62));
    }
    for(let i=0;i<5;i++)dot(142+i*2,109+i,0,39-i*4);
    for(let i=0;i<13;i++)dot(149+rand(10),115+rand(12),2,3+rand(14));
    for(let x=0;x<240;x++){
      const h=Math.max(0,Math.floor(26-Math.min(x,240-x)*.35));
      if(h)dot(x,135-h,1,1,h);
      if(h>9&&rand(4)===0)pine(x,140-h,h*1.8+rand(27),0);
    }
  }
  function wallpaper(hour){
    const next=hour<5||hour>=20?'night':hour<12?'morning':hour<17?'afternoon':'evening';
    if(period===next)return false;
    period=next;seed=173;
    if(period==='morning')morning();
    if(period==='afternoon')city();
    if(period==='evening')evening();
    if(period==='night')g.drawImage(window.nightScene,0,0);
    return true;
  }
  function terminal(){
    ctx.fillStyle=colors[0];ctx.fillRect(0,0,720,320);
    ctx.fillStyle=colors[8];ctx.font='bold 32px monospace';
    ctx.fillText('> ALL COMPONENTS CONNECTED',30,54);
    ctx.fillStyle=colors[11];ctx.fillText('> SYSTEM READY',30,99);
    ctx.fillStyle=colors[5];ctx.fillRect(30,128,660,3);
    ctx.fillStyle=colors[11];ctx.font='bold 56px Chakra, monospace';
    ctx.fillText('Let’s build',30,198);ctx.fillText('something together.',30,259,660);
    ctx.fillStyle=colors[9];ctx.fillRect(31,286,29,6);
    if(notice){
      ctx.fillStyle=colors[0];ctx.fillRect(0,133,720,187);
      ctx.fillStyle=colors[11];ctx.font='bold 53px monospace';
      ctx.fillText('> '+notice,30,210);
      ctx.fillStyle=colors[9];ctx.font='bold 31px monospace';ctx.fillText('amandevbhardwaj@gmail.com',30,272);
    }
  }
  function render(star){
    if(contact)terminal();else ctx.drawImage(image,0,0,720,320);
    if(star!=null&&!contact){
      for(let j=0;j<12;j++){
        const x=Math.round(664-star*410+j*7),y=Math.round(3+star*91-j*1.55);
        ctx.fillStyle=colors[11-Math.floor(j*.6)];ctx.fillRect(x,y,7,j<2?4:2);
      }
    }
    canvas.dataset.scene=contact?'contact':period;
    window.dispatchEvent(new Event('display-frame'));
  }
  function scheduleStar(){
    clearTimeout(starTimer);
    if(period!=='night'||motion.matches||!visible||contact||document.hidden)return;
    let i=0;
    const move=()=>{
      if(++i>16){render();scheduleStar();return}
      render(i/16);starTimer=setTimeout(move,52);
    };
    starTimer=setTimeout(move,6700);
  }
  function refresh(){
    const changed=wallpaper(new Date().getHours());
    if(changed){render();scheduleStar()}
  }
  window.pcDisplay={canvas,
    setScene(end,onScreen){
      if(end===contact&&onScreen===visible)return;
      contact=end;visible=onScreen;
      if(!end){notice='';clearTimeout(restore)}
      render();scheduleStar();
    },
    feedback(label){
      clearTimeout(restore);notice=label;render();
      restore=setTimeout(()=>{notice='';render()},3200);
    }
  };
  refresh();
  motion.addEventListener('change',()=>{render();scheduleStar()});
  document.addEventListener('visibilitychange',()=>{refresh();render();scheduleStar()});
  setInterval(refresh,60000);
  document.fonts.ready.then(()=>{if(contact)render()});
})();