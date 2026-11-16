// Silent rehearsal, never represents a new analysis or a blockchain transaction.
import {createRequire} from 'node:module';
import {mkdirSync, renameSync} from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PACKAGE || 'playwright');
mkdirSync('artifacts/demo',{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1920,height:1080},recordVideo:{dir:'artifacts/demo',size:{width:1920,height:1080}}});
const page=await context.newPage();
try{
  await page.goto('http://127.0.0.1:5173/?demo=1');
  await page.getByRole('heading',{name:'El territorio, a través del tiempo.'}).waitFor();
  await page.waitForFunction(()=>document.querySelector('.satellite-stage img')?.naturalWidth>0);
  await page.waitForTimeout(1800);
  await page.getByRole('button',{name:'Reproducir',exact:false}).click();
  await page.waitForTimeout(7000);
  await page.getByRole('button',{name:'Pausar',exact:false}).click();
  await page.getByRole('button',{name:'Acercar al AOI',exact:false}).click();
  await page.waitForTimeout(2000);
  await page.locator('input[type=range]').fill('15');
  await page.waitForTimeout(2200);
  await page.locator('input[type=range]').fill('0');
  await page.locator('.provenance-panel summary').click();
  await page.locator('.provenance-panel').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1300);
  await page.getByRole('button',{name:'Comprobar integridad local',exact:true}).click();
  await page.waitForTimeout(2200);
  await page.getByRole('checkbox',{name:'Probar con NDWI alterado',exact:false}).check();
  await page.getByRole('button',{name:'Comprobar integridad local',exact:true}).click();
  await page.waitForTimeout(2200);
}finally{
  const video=page.video();
  await context.close();
  renameSync(await video.path(),'artifacts/demo/ensayo-sin-audio.webm');
  await browser.close();
  console.log('Ensayo guardado: artifacts/demo/ensayo-sin-audio.webm');
}
