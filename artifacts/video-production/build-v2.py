from pathlib import Path
root=Path('artifacts/video-production')
source=(root/'film.js').read_text(encoding='utf-8')
source=source.replace('const cuts=[0,22,40,66,86,132,154,176,192,200];','const cuts=[0,32,56,68,80,99,112,151,180,200];')
source=source.replace('function scene(n,t){','function baseScene(n,t){',1)
source=source.replace('let salar,area,app,overview,history,wetlands;','let salar,area,app,overview,history,wetlands,geo;')
custom=r'''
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
'''
source=source.replace('window.renderFrame=t=>',custom+'\nwindow.renderFrame=t=>',1)
source=source.replace("app=document.createElement('video');", "geo=document.createElement('video');geo.src='/artifacts/video-production/raw/geojson.webm';geo.muted=true;geo.preload='auto';geo.playsInline=true;await new Promise((resolve,reject)=>{geo.onloadeddata=resolve;geo.onerror=reject});\n app=document.createElement('video');")
source=source.replace('let appStarted=false;','let appStarted=false,geoStarted=false;')
source=source.replace('app.currentTime=4;await new Promise(resolve=>{app.onseeked=resolve});','app.currentTime=4;await new Promise(resolve=>{app.onseeked=resolve});geo.currentTime=2;await new Promise(resolve=>{geo.onseeked=resolve});')
source=source.replace('if(t>=86&&!appStarted)', 'if(t>=56&&!geoStarted){geoStarted=true;geo.play()}if(t>=68&&!geo.paused)geo.pause();if(t>=80&&!appStarted)')
source=source.replace('if(t>=132&&!app.paused)','if(t>=99&&!app.paused)')
(root/'film-v2.js').write_text(source,encoding='utf-8')
(root/'index-v2.html').write_text((root/'index.html').read_text(encoding='utf-8').replace('film.js','film-v2.js'),encoding='utf-8')
render=(root/'render.mjs').read_text(encoding='utf-8').replace('storyboard','storyboard-v2').replace('SATY-master.webm','SATY-master-v2.webm').replace('index.html','index-v2.html').replace('[9,29,54,74,90,144,166,183,197]','[18,44,63,75,89,106,135,168,194]')
render=render.replace('app.currentTime=4;await new Promise(resolve=>app.onseeked=resolve)','app.currentTime=4;await new Promise(resolve=>app.onseeked=resolve);geo.currentTime=8;await new Promise(resolve=>geo.onseeked=resolve)')
(root/'render-v2.mjs').write_text(render,encoding='utf-8')
export=(root/'export.py').read_text(encoding='utf-8').replace('SATY-master.webm','SATY-master-v2.webm').replace("artifacts/video/SATY-pitch-3m20.mp4","artifacts/video-v2/SATY-pitch-nuevo-3m20.mp4").replace('cuts=[0,22,40,66,86,132,154,176,192,200]','cuts=[0,32,56,68,80,99,112,151,180,200]').replace("names=['01-territorio','02-sentinel','03-metodo-calidad','04-contexto-ndwi','05-sistema-real','06-trazabilidad','07-serie-experimental','08-validacion','09-cierre']","names=['01-problema','02-solucion','03-geojson','04-procesamiento','05-resultados-reales','06-publicacion-autorizada','07-diferenciales','08-tocomar-futuro','09-cierre']").replace('[9,29,54,74,96,144,166,183,197]','[18,44,63,75,89,106,135,168,194]')
(root/'export-v2.py').write_text(export,encoding='utf-8')
print('V2 construida: nuevo pitch, importación real, tres diferenciales y Tocomar futuro.')
