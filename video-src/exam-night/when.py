"""python when.py <scene> <word> ... : where a heard word is, as minute:second in ai-studio/N.wav."""
import json, sys, wave
A = json.load(open('asr.json', encoding='utf8')); G = json.load(open('groups.json'))['groups']
def dur(i):
    with wave.open(f'wav/s{i:02d}.wav') as w: return w.getnframes() / w.getframerate()
for sc, word in zip(sys.argv[1::2], sys.argv[2::2]):
    n, ids = next((n, g) for n, g in enumerate(G, 1) if int(sc) in g); t = sum(dur(i) for i in ids if i < int(sc))
    for w, a, b in A[sc]:
        if word in w: print(n, word, '%d:%02d' % divmod(int(t + a), 60))
