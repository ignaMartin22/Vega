import {createRequire} from 'node:module';
import {writeFileSync,appendFileSync,mkdirSync} from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PACKAGE || 'playwright');
mkdirSync('artifacts/video-production/storyboard-v2',{recursive:true});
const output='artifacts/video-production/SATY-master-v2.webm';
const browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
page.on('pageerror',error=>console.error(error));
await page.goto('http://127.0.0.1:8767/artifacts/video-production/index-v2.html');
await page.evaluate(()=>window.ready);
await page.evaluate(async()=>{app.currentTime=4;await new Promise(resolve=>app.onseeked=resolve);geo.currentTime=8;await new Promise(resolve=>geo.onseeked=resolve)});
for(const [n,t]of [18,44,63,75,89,106,135,168,194].entries()){
  await page.evaluate(t=>window.renderFrame(t),t);
  await page.screenshot({path:`artifacts/video-production/storyboard-v2/${String(n+1).padStart(2,'0')}.png`});
}
if(!process.argv.includes('--preview')){
  writeFileSync(output,'');
  await page.exposeFunction('saveChunk',base64=>appendFileSync(output,Buffer.from(base64,'base64')));
  const interval=setInterval(async()=>{try{console.log(`Render: ${Math.round(await page.evaluate(()=>window.filmTime||0))}/200 s`)}catch{}},20000);
  try{console.log(await page.evaluate(()=>window.startFilm()));}finally{clearInterval(interval)}
}
await browser.close();
