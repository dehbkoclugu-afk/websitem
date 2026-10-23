import{readFileSync,existsSync,readdirSync}from'node:fs';import{resolve,dirname}from'node:path';
const walk=p=>readdirSync(p,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(p+'/'+d.name):[p+'/'+d.name]);let checked=0;
for(const path of walk('dist').filter(p=>p.endsWith('.html'))){const html=readFileSync(path,'utf8');if(!html.includes('lang="tr"')||!html.includes('<h1>'))throw Error(`Missing document structure: ${path}`);for(const [,url]of html.matchAll(/(?:src|href)="([^"]+)"/g)){if(/^(https?:|mailto:|#)/.test(url))continue;let target=url.split('#')[0];if(!target)continue;target=target.startsWith('/')?resolve('dist','.'+target):resolve(dirname(path),target);if(!existsSync(target))throw Error(`Broken reference: ${path} -> ${url}`);checked++;}}
const apps=JSON.parse(readFileSync('data/apps.json'));if(new Set(apps.map(a=>a.slug)).size!==apps.length)throw Error('Duplicate app slug');for(const a of apps){if(a.storeUrl&&!/^https:\/\/(play.google.com|apps.apple.com)\//.test(a.storeUrl))throw Error('Unexpected store URL');}console.log(`Passed: ${apps.length} unique apps; ${checked} local links/assets verified.`);
for(const path of ['dist/tools/fasttrack-social-funnel/index.html','dist/tools/fasttrack-social-funnel/privacy/index.html','dist/tools/fasttrack-social-funnel/terms/index.html'])if(!existsSync(path))throw Error(`Missing Social Funnel page: ${path}`);
if(!readFileSync('dist/index.html','utf8').includes('href="./tools/fasttrack-social-funnel/"'))throw Error('Missing Social Funnel footer link');
const funnel=readFileSync('dist/tools/fasttrack-social-funnel/index.html','utf8');
const privacy=readFileSync('dist/tools/fasttrack-social-funnel/privacy/index.html','utf8');
const terms=readFileSync('dist/tools/fasttrack-social-funnel/terms/index.html','utf8');
for(const phrase of ['Windows','TikTok','taslak','creator-approved','Privacy','Terms'])if(!funnel.includes(phrase))throw Error(`Missing Social Funnel overview copy: ${phrase}`);
for(const phrase of ['SQLite','Windows Credential Manager','TikTok','Meta','Threads','HTTPS','yedek','silebilir','Social Funnel'])if(!privacy.includes(phrase))throw Error(`Missing Social Funnel privacy copy: ${phrase}`);
for(const phrase of ['Social Funnel','kullanım haklarına','platform kuralları','Sağlık içerikleri','Terms'])if(!terms.includes(phrase))throw Error(`Missing Social Funnel terms copy: ${phrase}`);
if(privacy.includes('RevenueCat')||terms.includes('RevenueCat'))throw Error('Mobile tracker policy leaked into Social Funnel pages');
if(!privacy.includes('kampanya etkinleştirilemez')||!privacy.includes('Instagram ve medya içeren Threads'))throw Error('Privacy copy must explain required media hosting');
if(!privacy.includes('Account identity data is transferred during OAuth connection'))throw Error('English privacy copy must distinguish OAuth connection from content approval');
