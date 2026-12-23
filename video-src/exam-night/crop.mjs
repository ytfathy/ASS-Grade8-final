// node crop.mjs : cuts the drawings listed in crops.json out of the app's lesson posters -> art/<lesson>-<name>.png, plus sheet-<lesson>.jpg to look at
// crop = [x,y,w,h] measured on the poster scaled so its long side is 1900
import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const src=fs.readFileSync('../../src/data/lessonPosters.ts','utf8'),C=JSON.parse(fs.readFileSync('crops.json'));
fs.mkdirSync('art',{recursive:true});const F=2752/1900;const ff=a=>execFileSync('ffmpeg',['-v','error','-y',...a],{stdio:'inherit'});
for(const [k,d] of Object.entries(C)){const id=k.replace(/^u(\d)l(\d)$/,'u$1_l$2');const m=src.match(new RegExp(`lessonId: '${id}'[\\s\\S]*?imageSrc: '([^']+)'`));const poster='../../public'+m[1];
 const N=Object.entries(d);const flt=N.map(([n,b],i)=>`[0:v]crop=${b.map((_,j)=>Math.round(b[[2,3,0,1][j]]*F)).join(':')}[o${i}]`).join(';');
 ff(['-i',poster,'-filter_complex',flt,...N.flatMap(([n],i)=>['-map',`[o${i}]`,'-frames:v','1',`art/${k}-${n}.png`])]);
 const s=N.map((_,i)=>`[${i}:v]scale=300:210:force_original_aspect_ratio=decrease,pad=310:220:(ow-iw)/2:(oh-ih)/2:red[p${i}]`).join(';')+';'+N.map((_,i)=>`[p${i}]`).join('')+`xstack=inputs=${N.length}:fill=black:layout=${N.map((_,i)=>`${i%5*310}_${(i/5|0)*220}`).join('|')}`;
 ff([...N.flatMap(([n])=>['-i',`art/${k}-${n}.png`]),'-filter_complex',s,'-frames:v','1',`sheet-${k}.jpg`]);}
ff(['-i','../../public/assets/aistudio/WhatsApp_Image_2026-10-28_at_3.07.39_PM_2048e88f.jpeg','-vf','scale=440:-1','-frames:v','1','art/logo.png']);
