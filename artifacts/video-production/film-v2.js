/* Original vector animation + genuine application footage. No voice, subtitle track or caption overlay. */
const canvas=document.querySelector('canvas'), c=canvas.getContext('2d');
const W=1920,H=1080,DURATION=200;
const C={paper:'#f1f3eb',ink:'#173d3b',teal:'#3d9e8b',mint:'#a4d7bc',gold:'#d9b472',muted:'#7a9487',red:'#b97565'};
const cuts=[0,32,56,68,80,99,112,151,180,200];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
const lerp=(a,b,p)=>a+(b-a)*p;
function line(points,color=C.teal,width=3,dash=[]){c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.setLineDash([]);}
function circle(x,y,r,color,fill=true){c.beginPath();c.arc(x,y,Math.max(.1,r),0,Math.PI*2);if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=2;c.stroke()}}
function round(x,y,w,h,r=20,fill=C.paper,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}}
function text(s,x,y,size=26,color=C.ink,align='left',weight=400){c.fillStyle=color;c.textAlign=align;c.font=`${weight} ${size}px "Segoe UI",sans-serif`;c.fillText(s,x,y)}
function tag(s,x,y,color=C.muted){text(s,x,y,19,color,'center',500)}
function logo(x,y,scale=1,color=C.ink){c.save();c.translate(x,y);c.scale(scale,scale);c.strokeStyle=color;c.lineWidth=3;c.beginPath();c.moveTo(0,-33);c.bezierCurveTo(-14,-12,-27,0,-24,15);c.bezierCurveTo(-20,43,20,43,24,15);c.bezierCurveTo(27,0,14,-12,0,-33);c.stroke();line([[-16,15],[-5,9],[2,-2],[10,10],[21,15]],color,2);line([[0,-2],[0,29]],color,2);c.restore()}
function brand(dark=false){logo(99,83,.6,dark?C.paper:C.ink);text('SATY',132,97,28,dark?C.paper:C.ink,'left',600);line([[82,1015],[1838,1015]],dark?'#36554b':'#d3ded0',1);}
function background(dark=false){c.fillStyle=dark?'#102f2e':C.paper;c.fillRect(0,0,W,H);c.save();c.strokeStyle=dark?'#24463e':'#dce4d6';c.globalAlpha=.45;c.lineWidth=1;for(let x=0;x<W;x+=80){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=80){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.restore();brand(dark)}
function orbital(x,y,r,t,color=C.teal){c.save();c.translate(x,y);c.rotate(t);c.strokeStyle=color;c.lineWidth=1.5;for(let n=0;n<3;n++){c.save();c.rotate(n*Math.PI/3);c.beginPath();c.ellipse(0,0,r,r*.45,0,0,Math.PI*2);c.stroke();c.restore()}c.restore()}
function satellite(x,y,s=1,angle=-.25){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);round(-34,-34,68,68,8,C.paper,C.teal);round(-160,-28,105,56,3,'#285c56',C.mint);round(55,-28,105,56,3,'#285c56',C.mint);for(let i=1;i<5;i++){line([[-160+i*21,-28],[-160+i*21,28]],C.mint,1);line([[55+i*21,-28],[55+i*21,28]],C.mint,1)}circle(0,0,15,C.gold);line([[0,-34],[0,-70],[25,-90]],C.teal,4);c.restore()}
function mountain(t,dark=false){const base=dark?'#416b59':'#c0d2bb';c.fillStyle=base;c.beginPath();c.moveTo(0,800);[[0,610],[170,450],[330,590],[540,300],[700,500],[930,350],[1160,540],[1370,320],[1620,510],[1820,390],[1920,550],[1920,1080],[0,1080]].forEach(p=>c.lineTo(...p));c.fill();c.fillStyle=dark?'#244e43':'#8fb29d';c.beginPath();c.moveTo(0,1080);[[0,800],[340,570],[620,790],[970,510],[1200,740],[1530,530],[1920,720],[1920,1080]].forEach(p=>c.lineTo(...p));c.fill();c.fillStyle=dark?'#6e8b67':'#ddd9b9';c.beginPath();c.ellipse(1060,880,700,130,-.1,0,Math.PI*2);c.fill();for(let i=0;i<6;i++){c.beginPath();c.strokeStyle=dark?'#9cb698':'#edf1da';c.lineWidth=2;c.ellipse(1050,870,400+i*55,40+i*13,-.1,0,Math.PI*2);c.stroke()}const yy=855+Math.sin(t*.3)*3;c.fillStyle=C.teal;c.beginPath();c.ellipse(900,yy,190,43,-.2,0,Math.PI*2);c.fill();}
function person(x,y,s=1,color=C.ink){circle(x,y-35*s,17*s,color,false);c.strokeStyle=color;c.lineWidth=3*s;c.beginPath();c.arc(x,y+16*s,38*s,Math.PI,Math.PI*2);c.stroke();line([[x-38*s,y+16*s],[x+38*s,y+16*s]],color,3*s)}
function building(x,y,s=1,color=C.ink){round(x-43*s,y-65*s,86*s,95*s,4,null,color);for(let j=0;j<3;j++)for(let i=0;i<3;i++)round(x+(-25+i*25)*s,y+(-45+j*25)*s,10*s,10*s,1,color);}
function leaf(x,y,s=1,color=C.teal){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,36);c.bezierCurveTo(-65,9,-40,-45,26,-58);c.bezierCurveTo(44,-4,44,20,0,36);c.strokeStyle=color;c.lineWidth=4;c.stroke();line([[0,50],[7,0],[26,-58]],color,3);c.restore()}
function documentIcon(x,y,s=1,color=C.teal){round(x-36*s,y-48*s,72*s,96*s,6,C.paper,color);for(let i=0;i<4;i++)line([[x-22*s,y+(-23+i*16)*s],[x+(i===3?6:22)*s,y+(-23+i*16)*s]],color,3*s)}
function shield(x,y,s=1,color=C.teal){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-60);c.lineTo(49,-38);c.lineTo(44,23);c.quadraticCurveTo(32,50,0,65);c.quadraticCurveTo(-32,50,-44,23);c.lineTo(-49,-38);c.closePath();c.strokeStyle=color;c.lineWidth=4;c.stroke();line([[-22,0],[-5,18],[26,-20]],color,4);c.restore()}
function flow(x1,y1,x2,y2,t,color=C.teal){line([[x1,y1],[x2,y2]],color,2,[7,10]);for(let j=0;j<3;j++){let p=(t*.12+j/3)%1;circle(lerp(x1,x2,p),lerp(y1,y2,p),5,color)}}
function fitImage(img,x,y,w,h,cover=false,zoom=1){if(!img?.width&&!img?.videoWidth)return;const iw=img.videoWidth||img.width,ih=img.videoHeight||img.height;const s=(cover?Math.max(w/iw,h/ih):Math.min(w/iw,h/ih))*zoom;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(img,x+(w-iw*s)/2,y+(h-ih*s)/2,iw*s,ih*s);c.restore()}
function reveal(p,fn){c.save();c.globalAlpha=ease(p);fn();c.restore()}
let salar,area,app,overview,history,wetlands,geo;
function baseScene(n,t){
 const u=t-cuts[n];
 if(n===0){background();mountain(t);const p=ease(u/5);c.save();c.globalAlpha=p*.35;fitImage(salar,1060,180,670,670,true,1+u*.002);c.restore();orbital(1450,470,330,t*.025,'#7b9f83');text('PUNA',85,245,82,C.ink,'left',300);reveal((u-2)/3,()=>{person(310,376,1.1);building(550,376,1.1);person(790,376,1.1);flow(360,360,490,360,t,C.muted);flow(610,360,730,360,t,C.muted)});for(let k=0;k<4;k++){const x=270+k*350,y=750+Math.sin(k*1.9)*70;circle(x,y,9,C.paper);circle(x,y,20+((t*.8+k)%1)*25,'#eaf3e099',false)}
 }else if(n===1){background(true);c.save();c.globalAlpha=.7;fitImage(salar,100,190,1720,740,true,1+u*.003);c.restore();const sx=lerp(260,1560,ease(u/18)),sy=240+Math.sin(u*.15)*35;c.fillStyle='#a4d7bc15';c.beginPath();c.moveTo(sx,sy+40);c.lineTo(sx-260,920);c.lineTo(sx+310,920);c.closePath();c.fill();line([[sx,sy+40],[sx-260,920]],'#a4d7bc77',2);line([[sx,sy+40],[sx+310,920]],'#a4d7bc77',2);satellite(sx,sy,1.05);tag('Sentinel-2 L2A',sx,sy-100,C.paper);for(let k=0;k<5;k++){const y=380+((u*42+k*110)%490);line([[sx-130,y],[sx+170,y]],'#c7efda44',1)}
 }else if(n===2){background();const p=ease(u/4);round(120,230,620,620,28,'#dce7d7');fitImage(area,140,250,580,580,false);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=165+i*65,y=275+j*65,valid=(i*7+j*3)%11>2;c.save();c.globalAlpha=clamp((u-2-i*.12-j*.09)/2)*.65;round(x,y,56,56,3,valid?C.teal:C.paper,valid?'#b6dbc4':C.red);if(!valid){line([[x+12,y+12],[x+44,y+44]],C.red,2);line([[x+44,y+12],[x+12,y+44]],C.red,2)}c.restore()}
  flow(780,440,990,440,t);flow(780,660,990,660,t,C.gold);reveal((u-3)/3,()=>{round(1030,292,660,115,14,'#d6e8d2');text('B03',1070,363,42);text('Verde',1620,360,26,C.teal,'right');round(1030,477,660,115,14,'#e8ddc2');text('B08',1070,548,42);text('Infrarrojo cercano',1620,545,26,'#8e7753','right');text('NDWI',1360,750,105,C.ink,'center',300);line([[1160,805],[1560,805]],C.teal,3);circle(1160+((Math.sin(t*.35)+1)/2)*400,805,11,C.teal)});
  reveal((u-15)/4,()=>{round(140,894,1640,65,10,'#e7ecdf');for(let k=0;k<28;k++){if(k===11||k===19){circle(190+k*55,926,9,C.muted,false)}else{circle(190+k*55,926,9,C.teal)}}});
 }else if(n===3){background();orbital(960,530,365,t*.018,'#b3c5b2');round(235,265,610,550,35,'#e0e9dc');round(1075,265,610,550,35,'#e0e9dc');c.fillStyle=C.teal;for(let k=0;k<4;k++){c.beginPath();for(let x=280;x<800;x+=5){const y=440+k*65+Math.sin(x*.025+t*.7+k)*14;x===280?c.moveTo(x,y):c.lineTo(x,y)}c.strokeStyle=C.teal;c.lineWidth=4;c.stroke()};leaf(1360,520,2);leaf(1450,610,1.25);text('NDWI',960,188,58,C.ink,'center',300);tag('Agua libre en superficie',540,745);tag('Vegetación · contexto',1380,745);reveal((u-7)/3,()=>{circle(960,535,70,C.paper);c.strokeStyle=C.gold;c.lineWidth=6;c.beginPath();c.arc(960,535,53,0,Math.PI*2);c.stroke();line([[998,572],[1050,625]],C.gold,9)});
 }else if(n===4){background(true);const video=app.readyState>=2?app:overview;round(42,137,1836,864,16,'#e6eae0');c.save();c.beginPath();c.roundRect(45,140,1830,858,12);c.clip();fitImage(video,45,140,1830,858,false);c.restore();text('SATY',960,98,34,C.paper,'center',400);
 }else if(n===5){background(true);const xs=[330,750,1170,1590];for(let i=0;i<4;i++){reveal((u-i*2)/2,()=>{round(xs[i]-135,350,270,330,24,'#193f3a','#3b6153');if(i===0)documentIcon(xs[i],488,1.25,C.mint);if(i===1){person(xs[i]-28,500,1.1,C.mint);circle(xs[i]+45,510,38,'#d9b47233');line([[xs[i]+22,510],[xs[i]+40,527],[xs[i]+70,485]],C.gold,5)}if(i===2){text('#',xs[i],535,110,C.mint,'center',300);for(let k=0;k<5;k++)line([[xs[i]-78,575+k*9],[xs[i]-35+((k*37)%110),575+k*9]],'#77ac8b',2)}if(i===3){for(let k=0;k<3;k++){round(xs[i]-70+k*22,430+k*45,100,60,8,null,C.mint)} }tag(['Observación','Revisión','Hash','Avalanche Fuji'][i],xs[i],735,C.mint)});if(i<3)reveal((u-i*2-1)/2,()=>flow(xs[i]+150,515,xs[i+1]-150,515,t,C.mint))}orbital(960,520,550,t*.012,'#294c41');
 }else if(n===6){background();text('2023 — 2025',960,222,58,C.ink,'center',300);const rowsBy=[1,2,3].map(id=>history.filter(row=>row.wetlandId===id));for(let k=0;k<3;k++){const x=150+k*565;round(x,300,500,520,24,'#e5ebdf');const rows=rowsBy[k];text(String(rows.length),x+55,395,64,C.ink,'left',300);tag('AOI '+(k+1),x+400,383);const points=rows.map((r,i)=>[x+45+i/(rows.length-1)*410,620-r.ndwi/10000*130]);line(points.slice(0,Math.max(2,Math.floor(ease(u/9)*points.length))),C.teal,3);points.forEach(([px,py],i)=>reveal((u-i*.12-k*.5)/2,()=>circle(px,py,4,C.teal)));for(let i=0;i<rows.length;i++)reveal((u-i*.08-k)/2,()=>circle(x+50+(i%12)*34,710+Math.floor(i/12)*28,5,C.muted))}text('105',960,940,82,C.teal,'center',300);
 }else if(n===7){background();const xs=[310,745,1180,1615];const labels=['Geometría','Validación','Auditoría','Prueba de sistema'];for(let i=0;i<4;i++){reveal((u-i*1.8)/2,()=>{circle(xs[i],515,126,'#e0e8d9');if(i===0){line([[xs[i]-70,540],[xs[i]-35,440],[xs[i]+65,465],[xs[i]+75,550],[xs[i]-70,540]],C.teal,4);for(const [dx,dy]of[[-70,25],[-35,-75],[65,-50],[75,35]])circle(xs[i]+dx,515+dy,7,C.gold)}if(i===1){leaf(xs[i]-15,520,1.2);circle(xs[i]+35,500,55,C.teal,false);line([[xs[i]+75,540],[xs[i]+118,583]],C.teal,8)}if(i===2){documentIcon(xs[i]-20,500,1.15);shield(xs[i]+42,550,.7)}if(i===3){round(xs[i]-75,455,150,100,8,null,C.teal);line([[xs[i],555],[xs[i],580],[xs[i]-50,580],[xs[i]+50,580]],C.teal,4);circle(xs[i]+95,505,7,C.gold,false)}tag(labels[i],xs[i],715)});if(i<3)flow(xs[i]+145,515,xs[i+1]-145,515,t)}
 }else{background(true);orbital(960,480,330,t*.018,'#335b4a');logo(960,430,3.5,C.mint);text('SATY',960,735,115,C.paper,'center',400);reveal((u-2)/2,()=>{text('Observación de la Tierra',960,810,28,C.mint,'center',300);text('Copernicus Sentinel-2 · Earth Search / Element 84',960,950,18,'#93aa98','center',400)});}
}

// V2 follows the corrected pitch: problem, solution, import, processing, results,
// authorized traceability, three differentiators, future Tocomar pilot, closing.
function scene(n,t){
 const u=t-cuts[n];
 if(n===0){
  background();mountain(t);text('PUNA',110,245,82,C.ink,'left',300);
  reveal((u-1)/3,()=>{leaf(375,385,1.05);leaf(455,450,.65);for(let k=0;k<3;k++){c.beginPath();c.strokeStyle=C.teal;c.lineWidth=3;c.ellipse(700,425+k*24,130,15,-.1,0,Math.PI*2);c.stroke()}});
  for(let k=0;k<4;k++){const x=330+k*380,y=770+Math.sin(k*1.9)*70;circle(x,y,8,C.paper);circle(x,y,18+((t*.35+k)%1)*40,'#eaf3e099',false);if(k<3)line([[x+30,y],[x+340,770+Math.sin((k+1)*1.9)*70]],'#e0eadbaa',2,[5,14])}
  reveal((u-9)/4,()=>{round(1070,195,640,300,20,'#e8eedf');for(let i=0;i<12;i++){const x=1125+i*48;circle(x,385-Math.sin(i*.8)*65,6,i===3||i===7||i===10?C.muted:C.teal,i!==3&&i!==7&&i!==10)}line([[1115,450],[1660,450]],'#bdd0bb',2)});
 }else if(n===1){baseScene(1,t)}
 else if(n===2){background(true);round(42,137,1836,864,16,'#e6eae0');c.save();c.beginPath();c.roundRect(45,140,1830,858,12);c.clip();fitImage(geo,45,140,1830,858,false);c.restore();text('GeoJSON',960,98,34,C.paper,'center',400)}
 else if(n===3){baseScene(2,t-12)}
 else if(n===4){baseScene(4,t)}
 else if(n===5){baseScene(5,t)}
 else if(n===6){
  background();const xs=[350,960,1570];const labels=['Observación satelital','Flexibilidad geográfica','Trazabilidad'];
  for(let i=0;i<3;i++){reveal((u-i*2)/2.5,()=>{round(xs[i]-235,250,470,580,28,'#e1e9dc');if(i===0){orbital(xs[i],460,150,t*.025,'#99b89d');satellite(xs[i],455,.8,-.15+Math.sin(u*.2)*.08)}if(i===1){for(let k=0;k<3;k++){const cx=xs[i]-100+k*100,cy=420+(k%2)*85;const a=Math.sin(u*.23+k)*15;line([[cx-45,cy+45],[cx-35+a,cy-35],[cx+30,cy-45+a],[cx+52,cy+22],[cx-45,cy+45]],k===1?C.teal:C.muted,3);circle(cx-35+a,cy-35,5,C.gold)}}if(i===2){documentIcon(xs[i]-42,450,1.2);shield(xs[i]+55,510,1.1)}tag(labels[i],xs[i],720)});}
  reveal((u-11)/3,()=>{person(840,930,.65,C.muted);leaf(960,915,.45,C.teal);documentIcon(1070,915,.5,C.muted);line([[870,920],[930,920]],C.muted,2,[4,6]);line([[990,920],[1040,920]],C.muted,2,[4,6])});
 }else if(n===7){
  background();text('PUNA ARGENTINA',110,235,46,C.ink,'left',300);
  round(140,325,620,530,30,'#e3eadb');text('Tocomar',450,430,54,C.ink,'center',300);tag('Piloto · validación pendiente',450,482);
  const poly=[[250,675],[320,555],[515,570],[650,700],[470,780],[250,675]];line(poly,C.teal,4,[10,10]);for(const [x,y]of poly.slice(0,-1))circle(x,y,7,C.gold);
  const ys=[390,590,790],labels=['Geometría','Datos satelitales','Resultados'];for(let k=0;k<3;k++){reveal((u-2-k*2)/3,()=>{circle(1045,ys[k],55,'#d9e5d4');if(k===0)line([[1017,ys[k]+20],[1023,ys[k]-25],[1072,ys[k]-17],[1075,ys[k]+18],[1017,ys[k]+20]],C.teal,3);if(k===1)satellite(1045,ys[k],.28);if(k===2)documentIcon(1045,ys[k],.65);text(labels[k],1140,ys[k]+10,30,C.ink);flow(790,590,975,ys[k],t,C.muted)});}
  reveal((u-15)/3,()=>{for(let j=0;j<3;j++){const x=1610,y=430+j*140;circle(x,y,45,'#dce7d5');if(j===0)person(x,y+10,.6,C.teal);if(j===1)building(x,y+10,.55,C.teal);if(j===2)leaf(x,y+5,.5,C.teal);flow(1430,590,x-60,y,t,C.muted)}});
 }else{
  background(true);orbital(960,440,300,t*.018,'#335b4a');logo(960,370,2.7,C.mint);text('SATY',960,625,112,C.paper,'center',400);
  const labels=['Observar el agua','Comprender sus cambios','Generar evidencia'];for(let k=0;k<3;k++)reveal((u-1.5-k*1.5)/2,()=>{const x=410+k*550;circle(x,790,35,'#234a3e');if(k===0){c.beginPath();c.ellipse(x,790,19,7,0,0,Math.PI*2);c.strokeStyle=C.mint;c.lineWidth=2;c.stroke()}if(k===1){circle(x-5,786,13,C.mint,false);line([[x+5,797],[x+20,810]],C.mint,3)}if(k===2)documentIcon(x,790,.38,C.mint);tag(labels[k],x,870,C.mint)});
  text('Copernicus Sentinel-2 · Earth Search / Element 84',960,965,18,'#93aa98','center',400);
 }
}

window.renderFrame=t=>{const n=Math.min(8,cuts.findIndex((v,i)=>t>=v&&t<cuts[i+1]));scene(Math.max(0,n),t);if(n>0 && t-cuts[n]<.7){const alpha=1-ease((t-cuts[n])/.7);c.save();c.globalAlpha=alpha;c.fillStyle=C.paper;c.fillRect(0,0,W,H);c.restore()}};
async function loadImage(url){const image=new Image();image.src=url;await image.decode();return image}
window.ready=(async()=>{
 [salar,area,overview]=await Promise.all([loadImage('/frontend/public/demo/assets/0-0.png'),loadImage('/frontend/public/demo/assets/1-0.png'),loadImage('/artifacts/video-production/app-overview.png')]);
 history=await(await fetch('/sample-data/measurements.json')).json();wetlands=await(await fetch('/sample-data/wetlands.geojson')).json();
 geo=document.createElement('video');geo.src='/artifacts/video-production/raw/geojson.webm';geo.muted=true;geo.preload='auto';geo.playsInline=true;await new Promise((resolve,reject)=>{geo.onloadeddata=resolve;geo.onerror=reject});
 app=document.createElement('video');app.src='/artifacts/video-production/raw/app.webm';app.muted=true;app.preload='auto';app.playsInline=true;await new Promise((resolve,reject)=>{app.onloadeddata=resolve;app.onerror=reject});renderFrame(0);return true;
})();
window.startFilm=async()=>{
 await window.ready;
 const stream=canvas.captureStream(30);
 const mime=MediaRecorder.isTypeSupported('video/webm;codecs=vp9')?'video/webm;codecs=vp9':'video/webm;codecs=vp8';
 const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:12000000});
 let chunkChain=Promise.resolve();
 recorder.ondataavailable=event=>{if(event.data.size)chunkChain=chunkChain.then(async()=>{const bytes=new Uint8Array(await event.data.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));await window.saveChunk(btoa(binary))})};
 let appStarted=false,geoStarted=false;
 app.currentTime=4;await new Promise(resolve=>{app.onseeked=resolve});geo.currentTime=2;await new Promise(resolve=>{geo.onseeked=resolve});
 await new Promise(resolve=>{recorder.onstop=resolve;recorder.start(1000);const start=performance.now();function step(){const t=(performance.now()-start)/1000;if(t>=56&&!geoStarted){geoStarted=true;geo.play()}if(t>=68&&!geo.paused)geo.pause();if(t>=80&&!appStarted){appStarted=true;app.play()}if(t>=99&&!app.paused)app.pause();renderFrame(Math.min(199.99,t));window.filmTime=t;if(t<DURATION)requestAnimationFrame(step);else recorder.stop()}requestAnimationFrame(step)});
 await chunkChain;stream.getTracks().forEach(track=>track.stop());return {duration:DURATION,mime};
};
