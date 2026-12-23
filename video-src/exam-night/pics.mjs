// node pics.mjs : puts the pictures from art/ on the scenes of scenes.json (scene number -> title/big picture, or one picture per item)
import fs from 'node:fs';
const big={3:'main',12:'greenmine',19:'egypt',22:'compass',37:'renaissance',41:'med',44:'plant',49:'trees',55:'efforts',58:'map'};
const title={2:'main euplain',7:'hydro nuclear',14:'gate ship',21:'saba maeen',27:'china ajanta',33:'mosque arch',39:'monsoon decid',46:'savanna hot',51:'coral mangrove',57:'alex athens',64:'colos monast'};
const items={5:'siberia asia euplain europe',11:'coal oil gas hydro china wind',15:'water terrain climate',17:'rule zig gate ishtar tablet astro',18:'ship carthage trade purple terraces alphabet',
24:'crown religion woman economy musnad dam',25:'cross swords saif islam',29:'india seal scale telescope',30:'china silk paper inventions herbs kungfu',31:'silkroad ships',34:'quran values open arabic',36:'politics society econ science arch',
40:'rain climate palm noeurope',42:'globe cloud bamboo animals',53:'open med bengal coral mangrove',54:'typhoon avalanche',60:'vote eco phil bust parth',61:'crown alex lighthouse cleo',62:'scroll serapis statue phil',
65:'sword shipc pyramids map',66:'gov wheat ind colos arch',68:'cross monast coptic art'};
const outro=['u1l1-tibet','u1l2-coal','u2l1-alphabet','u2l2-maeen','u2l3-china','u2l4-mosque','u3l1-decid','u3l2-savanna','u3l3-baikal','u4l1-alex','u4l2-colos'];
const S=JSON.parse(fs.readFileSync('scenes.json'));
S.forEach((s,i)=>{const n=i+1,p=x=>`${s.lid}-${x}`;
 if(s.k==='intro')s.arts=['u1l1-main','u2l2-saba','u2l4-mosque','u3l1-rain','u4l2-colos'];
 if(s.k==='outro')s.items.forEach((x,j)=>x.p=outro[j]);
 if(s.k==='title')s.arts=title[n].split(' ').map(p);
 if(s.k==='big')s.art=p(big[n]);
 if(['list','grid','chain','vs'].includes(s.k)){const a=items[n].split(' ');if(a.length!==s.items.length)throw Error(`scene ${n}: ${a.length} pictures for ${s.items.length} items`);s.items.forEach((x,j)=>x.p=p(a[j]));}
 for(const a of [s.art,...(s.arts||[]),...(s.items||[]).map(x=>x.p)])if(a&&!fs.existsSync(`art/${a}.png`))throw Error(`scene ${n}: missing ${a}`);});
fs.writeFileSync('scenes.json',JSON.stringify(S));fs.writeFileSync('meta.json',JSON.stringify({...(await import('./content.mjs')).META,refs:[]}));console.log('pictures ok');
