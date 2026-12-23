"""After `groups.py split` and asr.py: moves every scene border to where its first word was really heard, then rewrites wav/sNN.wav and asr.json."""
import difflib, json, os, re, wave
import numpy as np

SR = 24000


def norm(s): return re.sub('[^\u0621-\u064A]', '', re.sub('[أإآ]', 'ا', re.sub('[\u064B-\u0652]', '', s)).replace('ى', 'ي').replace('ة', 'ه'))


def load(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16)


def save(p, a):
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.tobytes())


A = json.load(open('asr.json', encoding='utf8'))
for g, ids in enumerate(json.load(open('groups.json'))['groups'], 1):
    if not all(str(i) in A for i in ids): continue
    parts = [load(f'wav/s{i:02d}.wav') for i in ids]; a = np.concatenate(parts); words = []; t = 0
    for i, p in zip(ids, parts): words += [[w, x + t, y + t] for w, x, y in A[str(i)]]; t += len(p) / SR
    heard, owner = '', []
    for k, (w, _, _) in enumerate(words): z = norm(w); heard += z; owner += [k] * len(z)
    text = [norm(open(f'wav/s{i:02d}.txt', encoding='utf8').read()) for i in ids]; full = ''.join(text); at = {}
    for b in difflib.SequenceMatcher(None, full, heard, autojunk=False).get_matching_blocks():
        for c in range(b.size): at[b.a + c] = owner[b.b + c]
    loud = np.convolve(np.abs(a.astype(np.float32)), np.ones(1440) / 1440, 'same'); cuts, first, pos = [0], [0], 0
    for i, z in zip(ids[1:], text):
        pos += len(z); k = at[next(q for q in range(pos, len(full)) if q in at)]
        lo, hi = max(words[k - 1][2] - .25, words[k - 1][1]), min(words[k][1] + .9, words[k][2])  # the transcriber counts the pause as part of the next word
        x = int(lo * SR); m = x + int(np.argmin(loud[x:int(hi * SR)])); cuts.append(m); first.append(k)
        if loud[m] > 60: print('CHECK scene', i, 'no quiet spot, level', round(float(loud[m])))
    cuts.append(len(a)); first.append(len(words)); moved = []
    for n, i in enumerate(ids):
        s, e = cuts[n], cuts[n + 1]
        if abs(e - s - len(parts[n])) > SR * .15: moved.append(i)
        save(f'wav/s{i:02d}.wav', a[s:e]); A[str(i)] = [[w, round(max(0, x - s / SR), 2), round(min(y, e / SR) - s / SR, 2)] for w, x, y in words[first[n]:first[n + 1]]]
    print('group', g, 'changed scenes', moved)
json.dump(A, open('asr.json', 'w', encoding='utf8'), ensure_ascii=False)
