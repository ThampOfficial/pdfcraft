const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const [n,w,h,m] of [['desktop',1280,800,false],['phone',390,844,true]]){
  const c=await b.newContext({viewport:{width:w,height:h},isMobile:m,hasTouch:m});const p=await c.newPage();
  p.on('console',x=>console.log(n,'console',x.type(),x.text().slice(0,300)));p.on('pageerror',e=>console.log(n,'pageerror',String(e).slice(0,300)));
  const cdp=await c.newCDPSession(p);await cdp.send('Network.enable');let bytes=0;cdp.on('Network.loadingFinished',e=>bytes+=e.encodedDataLength);
  const t=Date.now();await p.goto('https://thampofficial.github.io/pdfcraft/?control');
  try{await p.waitForFunction(()=>typeof window.pdfcraft?.request==='function',null,{timeout:180000});console.log(n,'READY ms',Date.now()-t);}catch(e){console.log(n,'NOT READY')}
  await p.waitForTimeout(5000);console.log(n,'transferred MB',(bytes/1e6).toFixed(1));
  const s=await p.screenshot({type:'jpeg',quality:45});for(const x of s.toString('base64').match(/.{1,2000}/g))console.log('IMG_'+n+' '+x);
  await c.close();
 }
 await b.close();
})();
