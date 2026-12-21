import {readFileSync,writeFileSync} from 'node:fs';
const src=readFileSync('scripts/traffic.js','utf8').trim().replaceAll('\r\n','\n');
for(const name of ['buddy','lumi','852hz']){
 const p='dist/'+name+'/index.html', h=readFileSync(p,'utf8');
 const sep=h.includes('\r\n')?'\r\n':'\n';
 const tag=('<script data-cey-traffic>\n'+src+'\n</script>\n').replaceAll('\n',sep);
 const clean=h.replace(/<script data-cey-traffic>[\s\S]*?<\/script>\r?\n/,'');
 if(!clean.includes('<script>')) throw Error(p);
 writeFileSync(p,clean.replace('<script>',()=>tag+'<script>'));
}
