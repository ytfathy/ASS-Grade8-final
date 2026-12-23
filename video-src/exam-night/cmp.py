# compares what was heard with what was written, scene by scene
import json, re, difflib
A = json.load(open('asr.json', encoding='utf8')); bad = 0
def norm(s):
    s = re.sub(r'[\u064B-\u0652\u0640]', '', s); s = re.sub('[أإآ]', 'ا', s).replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي')
    return re.sub(r'[^\u0621-\u064A0-9 ]', ' ', s).split()
for i in sorted(map(int,A)):
    t = norm(open(f'wav/s{i:02d}.txt', encoding='utf8').read()); h = norm(' '.join(w[0] for w in A[str(i)]))
    r = difflib.SequenceMatcher(None, ''.join(t), ''.join(h)).ratio()
    near = lambda a, b: difflib.SequenceMatcher(None, ''.join(a), ''.join(b)).ratio()
    s, e = near(t[:3], h[:3]), near(t[-3:], h[-3:])
    if r < .85 or s < .6 or e < .6:
        bad += 1; print(i, f'{r:.2f} start {s:.2f} end {e:.2f}\n   T:', ' '.join(t), '\n   H:', ' '.join(h))
print('scenes to look at:', bad)
