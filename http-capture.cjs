const { chromium } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch({ executablePath:process.env.CHROME_EXECUTABLE, headless:true, chromiumSandbox:true });
 try {
  const page = await browser.newPage();
  let unavailable = ['UNREADABLE_ALIAS'];
  const mutations=[]; const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  await page.route('**/api/**', async route => {
   const p = new URL(route.request().url()).pathname; let body={};
   if(p==='/api/auth/methods') body={pairing_required:false,oidc:[]};
   else if(p==='/api/status') body={locale:'en',version:'fixture',uptime_seconds:60,paired:true,agents:[]};
   else if(p==='/api/config/sections') body={sections:[{key:'secrets',label:'Secrets',help:'Manage credentials.',has_picker:false,completed:true,ready:true,group:'Operations',is_quickstart:false,shape:'direct_form',cost_category:''}]};
   else if(p==='/api/config/drift') body={drifted:[]};
   else if(p==='/api/config/http-credentials') {
    if(route.request().method()==='POST') { const m=route.request().postDataJSON(); mutations.push(m); assert.deepEqual(m,{name:'UNREADABLE_ALIAS',operation:'delete'}); unavailable=[]; await route.fulfill({status:204}); return; }
    body={encryption_enabled:true,credentials:[{name:'HEALTHY_ALIAS',kind:'api_key',origin:'https://example.test',http_allowed:false}],unavailable_credentials:unavailable};
   } else if(p.includes('/agents')) body={agents:[],aliases:[]};
   else if(p.includes('/sessions')) body={sessions:[]};
   else if(p.includes('/sections/')) body={items:[]};
   else if(p.includes('/props')) body={entries:[],props:[]};
   await route.fulfill({json:body});
  });
  await page.route('**/health',r=>r.fulfill({json:{status:'ok',require_pairing:false}}));
  for(const [name,width,height] of [['desktop',1280,900],['mobile',390,844]]) {
   unavailable=['UNREADABLE_ALIAS'];
   await page.setViewportSize({width,height});
   await page.goto('http://127.0.0.1:5188/config/secrets?tab=api-key-credentials');
   await page.getByText('UNREADABLE_ALIAS',{exact:true}).waitFor();
   await page.getByText('HEALTHY_ALIAS',{exact:true}).waitFor();
   const card=page.locator('div').filter({has:page.getByText('UNREADABLE_ALIAS',{exact:true})}).filter({has:page.getByText('This credential cannot be read.',{exact:false})}).last();
   assert.equal(await card.getByRole('button').count(),1);
   await page.screenshot({path:path.join(__dirname,`${name}-http-unreadable.png`),fullPage:true});
   await card.getByRole('button',{name:'Delete',exact:true}).click();
   await page.screenshot({path:path.join(__dirname,`${name}-http-confirm-delete.png`),fullPage:true});
   await page.getByRole('button',{name:'Delete',exact:true}).last().click();
   await page.getByText('UNREADABLE_ALIAS',{exact:true}).waitFor({state:'detached'});
   await page.getByText('HEALTHY_ALIAS',{exact:true}).waitFor();
  }
  assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(__dirname,'http-capture-result.json'),JSON.stringify({errors,mutations,source:'pr-12408 full App and Config; mocked API catalog; synthetic aliases only'},null,2));
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
