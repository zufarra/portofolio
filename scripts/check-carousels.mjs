import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
const origin=(process.argv[2]||'http://127.0.0.1:3000').replace(/\/$/,'');
const browser=await chromium.launch({channel:'chrome',headless:true});
await mkdir('outputs/carousels',{recursive:true});
const page=await browser.newPage({viewport:{width:1920,height:1080},reducedMotion:'no-preference'});
const errors=[];page.on('pageerror',error=>errors.push(error.message));
const configs=[{id:'project-carousel',label:'projects'},{id:'achievement-carousel',label:'achievements'}];
const position=id=>page.locator(`#${id}-viewport`).evaluate(el=>el.scrollLeft);
const settle=()=>page.waitForTimeout(60);
try{
 await page.goto(origin,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 assert.equal(await page.locator('.carousel-controls, .carousel-tools').count(),0,'No carousel control buttons');
 assert.equal(await page.locator('[data-canonical=true] .project-card').count(),4);
 assert.equal(await page.locator('[data-canonical=true] .achievement-card').count(),5);
 await page.waitForFunction(()=>[...document.querySelectorAll('[data-replica=true] a,[data-replica=true] button')].every(el=>el.tabIndex===-1));
 for(const {id,label} of configs){
  const viewport=page.locator(`#${id}-viewport`),root=viewport.locator('..');
  await viewport.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
  await page.waitForFunction(id=>document.querySelector(`#${id}-viewport`).parentElement.dataset.running==='true',id);
  const before=await position(id);await page.waitForTimeout(350);assert.ok(Math.abs((await position(id))-before)>4,`${label} moves on wide desktop`);
  await viewport.hover();const hovered=await position(id);await page.waitForTimeout(300);assert.ok(Math.abs((await position(id))-hovered)>3,'Hover keeps motion running');
  const wheel=await position(id);await page.mouse.wheel(0,10);await page.waitForTimeout(250);assert.ok(Math.abs((await position(id))-wheel)>3,'Ordinary vertical scrolling does not stall autoplay');
  const card=viewport.locator('[data-canonical=true] article').first();
  await card.locator(label==='projects'?'.project-cover':'.documentation-placeholder').click();await settle();
  assert.equal(await root.getAttribute('data-paused'),'true','Card click pauses');
  const paused=await position(id);await page.waitForTimeout(220);assert.ok(Math.abs((await position(id))-paused)<1);
  await card.locator(label==='projects'?'.project-cover':'.documentation-placeholder').click();await settle();
  assert.equal(await root.getAttribute('data-paused'),'false','Second card click resumes');
  const resumed=await position(id);await page.waitForTimeout(250);assert.ok(Math.abs((await position(id))-resumed)>3,'Resumes while pointer stays over the card');
  const period=await viewport.locator('[data-canonical=true]').evaluate(el=>el.getBoundingClientRect().width+20);
  await viewport.evaluate((el,period)=>el.scrollLeft=period*2-2,period);await page.waitForTimeout(450);
  const wrapped=await position(id);assert.ok(wrapped>=period-1&&wrapped<period+50,'Automatic movement wraps seamlessly to the repeated collection');
  await viewport.focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(450);
  assert.equal(await root.getAttribute('data-running'),'false','Keyboard reading pauses motion');
  await page.keyboard.press(' ');await settle();assert.equal(await root.getAttribute('data-running'),'true','Space resumes');
  await page.keyboard.press(' ');await settle();assert.equal(await root.getAttribute('data-paused'),'true','Space pauses');
  await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(id=>document.querySelector(`#${id}-viewport`).parentElement.dataset.reduced==='true',id);
  const reduced=await position(id);await page.waitForTimeout(220);assert.ok(Math.abs((await position(id))-reduced)<1);
  const x=await position(id);await page.keyboard.press('ArrowRight');await page.waitForTimeout(250);assert.ok(Math.abs((await position(id))-x)>20,'Manual keyboard browsing still works');
  await page.emulateMedia({reducedMotion:'no-preference'});await settle();
  const box=await viewport.boundingBox();const url=page.url();const initial=await position(id);
  await page.mouse.move(box.x+240,box.y+65);await page.mouse.down();await page.mouse.move(box.x+110,box.y+65,{steps:12});await page.mouse.up();
  assert.ok(Math.abs((await position(id))-initial)>60,'Desktop dragging works');assert.equal(page.url(),url,'Dragging does not navigate');
  await page.waitForTimeout(250);
  await page.screenshot({path:`outputs/carousels/desktop-${label}.png`});
 }
 // Explicit project actions remain separate from click-to-pause cards.
 await page.locator('#project-carousel-viewport').scrollIntoViewIfNeeded();
 const projectViewport=page.locator('#project-carousel-viewport');
 await projectViewport.evaluate(el=>{el.scrollLeft=el.querySelector('[data-canonical=true]').getBoundingClientRect().width+20;});
 await projectViewport.locator('[data-replica=true]').nth(1).locator('.project-read').first().click();await page.waitForURL('**/projects/excel-generator');
 await page.goto(origin,{waitUntil:'networkidle'});
 await page.locator('#project-carousel-viewport').scrollIntoViewIfNeeded();
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));});
 await settle();assert.equal(await page.locator('#project-carousel-viewport').locator('..').getAttribute('data-running'),'false');
 await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
 for(const width of [320,390,768,1024,1440,1920,2560]){await page.setViewportSize({width,height:1000});await settle();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`No page overflow at ${width}`);}
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
 const phone=await mobile.newPage();await phone.goto(origin,{waitUntil:'networkidle'});const cdp=await mobile.newCDPSession(phone);
 for(const {id,label} of configs){
  const viewport=phone.locator(`#${id}-viewport`),root=viewport.locator('..');await viewport.scrollIntoViewIfNeeded();
  await phone.waitForFunction(id=>document.querySelector(`#${id}-viewport`).parentElement.dataset.running==='true',id);
  const before=await viewport.evaluate(el=>el.scrollLeft);await phone.waitForTimeout(250);assert.ok(Math.abs(await viewport.evaluate(el=>el.scrollLeft)-before)>2,'Autoplay works on phones');
  const card=viewport.locator('[data-canonical=true] article').first();const target=card.locator(label==='projects'?'.project-cover':'.documentation-placeholder');
  await target.tap();await phone.waitForTimeout(100);assert.equal(await root.getAttribute('data-paused'),'true',`Tap pauses ${label} on phones`);
  await target.tap();await phone.waitForTimeout(50);assert.equal(await root.getAttribute('data-paused'),'false','Tap resumes on phones');
  const resumed=await viewport.evaluate(el=>el.scrollLeft);await phone.waitForTimeout(250);assert.ok(Math.abs(await viewport.evaluate(el=>el.scrollLeft)-resumed)>2,'Phone motion actually resumes under the finger position');
  await phone.emulateMedia({reducedMotion:'reduce'});await phone.waitForTimeout(80);
  const box=await viewport.boundingBox();const start=await viewport.evaluate(el=>el.scrollLeft);const x=box.x+250,y=box.y+65;
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  for(let step=1;step<=7;step++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-step*22,y}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await phone.waitForTimeout(250);
  assert.ok(Math.abs(await viewport.evaluate(el=>el.scrollLeft)-start)>30,'Native phone swipe works');
  assert.ok(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await phone.screenshot({path:`outputs/carousels/mobile-${label}.png`});
  await phone.emulateMedia({reducedMotion:'no-preference'});
 }
 await mobile.close();
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const fallback=await nojs.newPage();await fallback.goto(origin);
 assert.equal(await fallback.locator('.project-card').count(),4);assert.equal(await fallback.locator('.achievement-card').count(),5);
 await fallback.locator('#project-carousel-viewport').evaluate(el=>el.scrollLeft=100);assert.ok(await fallback.locator('#project-carousel-viewport').evaluate(el=>el.scrollLeft)>0);
 await nojs.close();assert.deepEqual(errors,[]);
 console.log('PASS: motion on wide desktop and phones, hover keeps playing, card click/tap and Space toggle pause/play, no control buttons, links open details, keyboard/drag/swipe, accessible originals, reduced motion, hidden tab, 320–2560 px, no-JavaScript fallback.');
}catch(error){console.error(JSON.stringify({url:page.url(),errors,message:error.message}));await page.screenshot({path:'outputs/carousels/failure.png'});throw error;}finally{await browser.close();}
