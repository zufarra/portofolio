// Isolated UI fixtures only. These test images never enter portfolio content or public assets.
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const fixture=await build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{MediaGallery}from'./components/media-gallery';import{ProjectMedia}from'./components/project-media';const image=(title)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100"><rect width="160" height="100" fill="#181f1b"/><text x="10" y="50" fill="white">'+title+'</text></svg>');const items=[{src:image('Fixture A'),alt:'Test document A',caption:'First test document'},{src:image('Fixture B'),alt:'Test document B',caption:'Second test document'}];createRoot(document.getElementById('root')).render(<><MediaGallery items={items} layout="collage"/><ProjectMedia initials="FB" label="Fallback test" tone="leaf" media={{src:'data:image/png;base64,broken',alt:'Intentionally invalid test image'}}/></>);`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,write:false,format:'iife',platform:'browser',jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}});

const browser=await chromium.launch({channel:'chrome',headless:true});
try{
  const page=await browser.newPage({viewport:{width:900,height:800}});
  await page.setContent('<html lang="en"><head><title>Isolated gallery tests</title></head><body><div id="root"></div></body></html>');
  await page.addStyleTag({content:(await readFile('app/globals.css','utf8')).replace('@import "tailwindcss";','')+await readFile('app/design.css','utf8')});
  await page.addScriptTag({content:fixture.outputFiles[0].text});
  await page.getByRole('button',{name:'Enlarge: Test document A'}).click();
  const dialog=page.getByRole('dialog');assert.equal(await dialog.isVisible(),true);
  assert.equal(await page.getByRole('button',{name:'Close image viewer'}).evaluate(el=>el===document.activeElement),true);
  await page.keyboard.press('ArrowRight');assert.equal(await dialog.locator('img').getAttribute('alt'),'Test document B');
  await page.getByRole('button',{name:'Previous image'}).click();assert.equal(await dialog.locator('img').getAttribute('alt'),'Test document A');
  await page.keyboard.press('Escape');assert.equal(await dialog.isVisible(),false);
  assert.equal(await page.getByRole('button',{name:'Enlarge: Test document A'}).evaluate(el=>el===document.activeElement),true);
  await page.getByRole('button',{name:'Enlarge: Test document B'}).click();await page.getByRole('button',{name:'Close image viewer'}).click();
  assert.equal(await page.getByRole('button',{name:'Enlarge: Test document B'}).evaluate(el=>el===document.activeElement),true);
  assert.equal(await page.locator('.project-cover').getAttribute('data-fallback'),'true');
  assert.equal(await page.locator('.project-cover img').count(),0);
  await page.setViewportSize({width:320,height:700});await page.getByRole('button',{name:'Enlarge: Test document A'}).click();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  console.log('PASS isolated media: enlarge, keyboard, focus restoration, 320 px viewer, cover fallback.');
}finally{await browser.close();}
