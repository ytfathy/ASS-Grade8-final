// npx tsx build.mjs : content.mjs -> scenes, lines, one text per scene, recording groups, and ai-studio/N.txt (one part per lesson)
import fs from 'node:fs';
import { LESSONS, META, INTRO, OUTRO } from './content.mjs';
import { COMMON_QUESTIONS } from '../../src/data/commonQuestions.ts';
const lines = [], scenes = [], groups = [], line = t => lines.push({ text: t }) - 1;
const art = p => { if (!fs.existsSync(`../exam-night/art/${p}.png`)) throw Error('missing picture ' + p); return p; };
if (LESSONS.length !== COMMON_QUESTIONS.length) throw Error('lessons do not match the program');
scenes.push({ k: 'intro', lead: line(INTRO), arts: ['u1l1-main', 'u2l2-saba', 'u2l4-mosque', 'u3l1-rain', 'u4l2-colos'] });
LESSONS.forEach((l, li) => {
  const data = COMMON_QUESTIONS[li];
  if (data.lessonId.replace('_', '') !== l.id || data.questions.length !== l.qs.length) throw Error('order: ' + l.id);
  const base = { li, lid: l.id, lt: l.title }, no = data.lessonTitle.split(':')[0];
  scenes.push({ ...base, k: 'title', unit: data.unitTitle, no, title: l.title, arts: l.arts.split(' ').map(a => art(`${l.id}-${a}`)), lead: line(l.open) });
  l.qs.forEach(([q, say, pic, points], i) => scenes.push({ ...base, k: 'ask', h: `السؤال ${i + 1} من ${l.qs.length}`, n: data.questions[i].phrasings.length, q, art: pic ? art(`${l.id}-${pic}`) : '', lead: line(say), items: points.map(([t, s]) => ({ t, l: line(s) })) }));
});
scenes.push({ k: 'end', lead: line(OUTRO) });
const say = s => [s.lead, ...(s.items || []).map(i => i.l)].map(i => lines[i].text).join('\n');
fs.mkdirSync('wav', { recursive: true }); fs.mkdirSync('ai-studio', { recursive: true });
scenes.forEach((s, i) => { const g = s.k === 'intro' ? 0 : s.k === 'end' ? LESSONS.length - 1 : s.li; (groups[g] ||= []).push(i + 1); fs.writeFileSync(`wav/s${String(i + 1).padStart(2, '0')}.txt`, say(s)); });
// the narrator reads a blank line as a pause, so there is one between each question and its answer
const spoken = s => s.k === 'ask' ? say(s).replace('\n', '\n\n') : say(s);
groups.forEach((ids, g) => fs.writeFileSync(`ai-studio/${g + 1}.txt`, ids.map(i => spoken(scenes[i - 1])).join('\n\n')));
fs.writeFileSync('scenes.json', JSON.stringify(scenes)); fs.writeFileSync('lines.json', JSON.stringify(lines)); fs.writeFileSync('meta.json', JSON.stringify(META)); fs.writeFileSync('groups.json', JSON.stringify({ after: '', groups }));
console.log(scenes.length, 'scenes', lines.length, 'lines; characters per part', groups.map((_, g) => fs.readFileSync(`ai-studio/${g + 1}.txt`, 'utf8').length).join(' '));
