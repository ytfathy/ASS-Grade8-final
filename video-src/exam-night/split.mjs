import fs from 'node:fs';const md=fs.readFileSync(process.argv[2],'utf8').replace(/\r/g,'');const ref=JSON.parse(fs.readFileSync(process.argv[3]||'scene-texts.json'));
const got=md.split(/\n\*\*مشهد [^\n]*\*\*\n/).slice(1).map(b=>b.split(/\n## /)[0].split('\n').map(x=>x.trim()).filter(Boolean).join('\n'));
console.log('scenes',got.length,'edited:',got.map((g,i)=>g!==ref[i]?i+1:0).filter(Boolean).join(',')||'none');
fs.mkdirSync('wav',{recursive:true});got.forEach((g,i)=>fs.writeFileSync(`wav/s${String(i+1).padStart(2,'0')}.txt`,g));
