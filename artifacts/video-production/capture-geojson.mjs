import {createRequire} from 'node:module';
import {mkdirSync,renameSync} from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PACKAGE || 'playwright');
mkdirSync('artifacts/video-production/raw',{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1920,height:1080},recordVideo:{dir:'artifacts/video-production/raw',size:{width:1920,height:1080}}});
const page=await context.newPage();
await page.goto('http://127.0.0.1:5173/?demo=1');
await page.waitForFunction(()=>document.querySelector('.satellite-stage img')?.naturalWidth>0);
await page.evaluate(()=>{
 document.querySelector('.recording-header>a').firstChild.textContent='SATY ';
 const style=document.createElement('style');style.textContent='.evolution,.advanced-workspace:not(#new-analysis),.site-footer{display:none}#new-analysis{margin:35px 6vw;min-height:850px}.analysis-card{margin:15px 25px!important;padding:35px}.analysis-heading h2{font-size:30px}.analysis-heading p:not(.eyebrow){font-size:17px}.analysis-form{margin-top:35px;gap:25px}.analysis-form label{font-size:16px}.analysis-form input:not([type=file]){font-size:18px;padding:13px}.analysis-form input[type=file]{font-size:16px}.file-summary,.feedback,.api-hint{font-size:15px}.form-actions button{font-size:16px}.recording-header>a:last-child{visibility:hidden}';document.head.append(style);
 document.querySelector('#new-analysis').open=true;window.scrollTo(0,0);
});
await page.waitForTimeout(1500);
await page.getByLabel('Nombre del salar').pressSequentially('Salar del Hombre Muerto',{delay:80});
await page.waitForTimeout(1000);
await page.locator('input[type=file]').setInputFiles('sample-data/wetlands.geojson');
await page.waitForTimeout(1600);
await page.getByLabel('Desde (opcional)').fill('2023-01-01');
await page.waitForTimeout(700);
await page.getByLabel('Hasta (opcional)').fill('2025-12-31');
await page.waitForTimeout(2500);
await page.screenshot({path:'artifacts/video-production/geojson-preview.png'});
// Recording stops before submitting: this demonstrates the real import UI, not a fabricated fresh analysis.
const video=page.video();await context.close();renameSync(await video.path(),'artifacts/video-production/raw/geojson.webm');await browser.close();
console.log('Importación real GeoJSON grabada, sin simular procesamiento.');
