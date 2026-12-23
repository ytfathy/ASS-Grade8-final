"""Free Gemini tier = 10 requests a day, so several scenes share one request and the audio is cut back into one wav per scene.
  python groups.py plan            write wav/g1.txt ... from the scenes that have no wav yet
  python groups.py record          wait for groups.json "after", then one request every 25 s; stops at the first error, never retries
  python groups.py split           cut wav/gN.wav into wav/sNN.wav
  python groups.py test            join recorded scenes and check the cuts land where they were joined"""
import glob, json, os, re, subprocess, sys, time, wave
import numpy as np

SR, MAX_REQ = 24000, int(os.environ.get('MAX_REQ', 9))
N = len(glob.glob('wav/s*.txt'))  # run inside the review's folder (reading-review or texts-review)


def read(p): return open(p, encoding='utf-8').read().strip()
def lines(i): return read(f'wav/s{i:02d}.txt').split('\n')
def weight(s): return max(1, len(re.sub(r'[\u064B-\u0652\s.,،:؟!]', '', s)))


def load(p):
    with wave.open(p) as w:
        assert (w.getframerate(), w.getnchannels(), w.getsampwidth()) == (SR, 1, 2)
        return np.frombuffer(w.readframes(w.getnframes()), np.int16)


def save(p, a):
    with wave.open(p, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.astype(np.int16).tobytes())


def pauses(a, shortest=.12):
    h = 240; m = len(a) // h; x = a[:m * h].reshape(m, h).astype(np.float32) / 32768
    r = np.sqrt((x ** 2).mean(1)); quiet = r < max(.004, np.percentile(r, 90) * .045); out = []; i = 0
    while i < m:
        if not quiet[i]: i += 1; continue
        j = i
        while j < m and quiet[j]: j += 1
        if (j - i) * h / SR >= shortest: out.append((i * h / SR, j * h / SR))
        i = j
    return out


def cut_points(a, scenes):
    """scenes: list of line lists. Returns one cut time (middle of a pause) between each pair of scenes.
    Matches every line's length to the speech between pauses; scene borders prefer long pauses."""
    P = pauses(a); total = len(a) / SR
    begin = P[0][1] if P and P[0][0] < .02 else 0; end = P[-1][0] if P and P[-1][1] > total - .03 else total
    P = [p for p in P if p[0] > begin + .02 and p[1] < end - .02]
    seg = [(weight(l), k) for k, s in enumerate(scenes) for l in s]
    pos, quiet = [0.], 0.
    for p, q in P: pos.append(p - begin - quiet); quiet += q - p
    pos.append(end - begin - quiet); J = len(pos) - 1; rate = pos[-1] / sum(w for w, _ in seg)
    best = {(0, 0): (0., None)}; layer = {0: [0]}
    for i in range(len(seg)):
        for j in sorted(set(layer.get(i, []))):
            base = best[i, j][0]
            for n in (1, 2, 3):  # n > 1: lines read with no pause between them (never across a scene border)
                if i + n > len(seg) or any(seg[i + x][1] != seg[i][1] for x in range(1, n)): break
                want = sum(w for w, _ in seg[i:i + n]) * rate; last = i + n == len(seg)
                for k in ([J] if last else range(j + 1, J)):
                    have = pos[k] - pos[j]
                    if have > want * 2.2 + 1.5: break
                    cost = base + (have - want) ** 2 / (.25 + .25 * want) + 1.5 * (n - 1)
                    if not last:
                        border = seg[i + n][1] != seg[i][1]; gap = P[k - 1][1] - P[k - 1][0]
                        cost -= (4 if border else 1.5) * min(1, gap)
                    if cost < best.get((i + n, k), (1e9,))[0]:
                        best[i + n, k] = (cost, (i, j)); layer.setdefault(i + n, []).append(k)
    node = (len(seg), J); cuts = []
    if node not in best: raise SystemExit('could not align this group')
    while best[node][1]:
        prev = best[node][1]
        if prev[0] and seg[prev[0]][1] != seg[prev[0] - 1][1]: p, q = P[prev[1] - 1]; cuts.append(((p + q) / 2, q - p))
        node = prev
    return cuts[::-1]


def plan():
    todo = [i for i in range(1, N + 1) if not os.path.exists(f'wav/s{i:02d}.wav')]
    size = [len(read(f'wav/s{i:02d}.txt')) for i in todo]; groups = []; k = 0
    for g in range(MAX_REQ):
        target = sum(size[k:]) / (MAX_REQ - g); got = 0; cur = []
        while k < len(todo) and (g == MAX_REQ - 1 or got + size[k] / 2 <= target): got += size[k]; cur.append(todo[k]); k += 1
        groups.append(cur)
    for g, ids in enumerate(groups, 1):
        with open(f'wav/g{g}.txt', 'w', encoding='utf-8') as f: f.write('\n\n'.join(read(f'wav/s{i:02d}.txt') for i in ids))
    json.dump({'after': sys.argv[2] if len(sys.argv) > 2 else '', 'groups': groups}, open('groups.json', 'w'))
    print([(ids[0], ids[-1], len(read(f'wav/g{g}.txt'))) for g, ids in enumerate(groups, 1)])


def record():
    d = json.load(open('groups.json'))
    if d['after']:
        when = time.mktime(time.strptime(d['after'], '%Y-%m-%d %H:%M'))
        while time.time() < when: time.sleep(min(60, max(1, when - time.time())))
    for g in range(1, len(d['groups']) + 1):
        b = f'wav/g{g}'
        if os.path.exists(b + '.wav'): continue
        t = time.time()
        r = subprocess.run([sys.executable, '-B', '../gemini_tts.py', b + '.txt', b + '.tmp', '; stay silent for two full seconds at every blank line'], capture_output=True, text=True, encoding='utf8', errors='replace')
        if r.returncode: print('STOPPED at group', g, 'code', r.returncode, r.stderr[:400], flush=True); break
        os.replace(b + '.tmp', b + '.wav'); print('ok group', g, flush=True); time.sleep(max(0, 25 - (time.time() - t)))
    print('have', len(glob.glob('wav/g*.wav')), 'of', len(d['groups']))


def split():
    for g, ids in enumerate(json.load(open('groups.json'))['groups'], 1):
        if not os.path.exists(f'wav/g{g}.wav'): print('missing group', g); continue
        a = load(f'wav/g{g}.wav'); cuts = cut_points(a, [lines(i) for i in ids]); edges = [0] + [int(c * SR) for c, _ in cuts] + [len(a)]
        rate = len(a) / SR / sum(len(read(f'wav/s{i:02d}.txt')) for i in ids); off = []
        for i, x, y in zip(ids, edges, edges[1:]):
            save(f'wav/s{i:02d}.wav', a[x:y]); off.append(round((y - x) / SR / (rate * len(read(f'wav/s{i:02d}.txt'))), 2))
        short = [ids[k + 1] for k, (_, p) in enumerate(cuts) if p < .6]
        print('group', g, 'CHECK start of scenes ' + str(short) if short else 'ok', 'pauses at cuts', [round(p, 2) for _, p in cuts], 'length vs text', off)


def test():
    ids = [i for i in range(1, N + 1) if os.path.exists(f'wav/s{i:02d}.wav')]
    for gap in (.6, 1, 2):
        parts, truth, t = [], [], 0
        for i in ids:
            a = load(f'wav/s{i:02d}.wav'); P = pauses(a); L = len(a) / SR
            x = P[0][1] if P[0][0] < .02 else 0; y = P[-1][0] if P[-1][1] > L - .03 else L
            a = a[int(x * SR):int(y * SR)]; parts += [a, np.zeros(int(gap * SR), np.int16)]; t += len(a) / SR + gap; truth.append(t - gap / 2)
        cuts = cut_points(np.concatenate(parts[:-1]), [lines(i) for i in ids]); err = [abs(c - r) for (c, _), r in zip(cuts, truth)]
        print('gap', gap, 'cuts', len(cuts), 'of', len(ids) - 1, 'worst error', round(max(err), 2), 's'); assert len(cuts) == len(ids) - 1 and max(err) < gap


{'plan': plan, 'record': record, 'split': split, 'test': test}[sys.argv[1]]()
